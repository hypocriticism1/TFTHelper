import { CHAMPIONS, ITEMS, TRAITS } from "../data/catalog.ts";
import { COMPS } from "../data/comps.ts";
import { BEST_ACTIONS } from "../data/bestActions.ts";
import {
  AUGMENT_PATTERNS,
  CAROUSEL_STAGE_2_TO_4,
  CREEP_PACKAGES,
  ENCOUNTERS,
  GUIDE_FINISHES,
  GUIDE_READ,
  ORB_GRANTS,
  POOL_CHAMPIONS_18,
  POOL_COPIES_18,
  REROLL_GOLD,
  SELL_GOLD,
  SHOP_ODDS_18,
  SHOP_SLOTS_18,
  STAGE5_CLEAR,
  START_LEVEL,
  WIN_GOLD,
  XP_BUY_AMOUNT,
  XP_BUY_GOLD,
  XP_PER_ROUND,
  XP_TO_REACH,
  baseGold,
  interestGold,
  orbTable,
  roundList,
  streakGold,
  type CreepOrb,
  type GuideFinish,
} from "../data/published.ts";
import { TRAIT_SIDE } from "../data/snapshot.ts";
import type { Comp } from "../data/types.ts";
import { bindField, fieldScore, milestoneBoardOk, resetField, starFactor } from "./fieldStrength.ts";
import { carryFallbackIds, storedTankItems, tankItemUnit } from "./gear.ts";

export const TRIALS = 400;

export type ShopAction = "reroll" | "level" | "save";

export type RoundAction = { stage: string; action: ShopAction };

/**
 * 상점이 고를 때 보는 상태. 특징은 이미 시뮬레이터에 있는 골드, 보드, 공개 확률만 쓴다.
 */
export type DecisionView = {
  features: readonly number[];
  roundIndex: number;
  roundCount: number;
  stage: string;
  /** 지금 상점이 받쳐 주는 덱의 저장 행동. 네트워크가 비우면 이 행동을 쓴다. */
  hint?: ShopAction;
};

export type DecisionPolicy = (view: DecisionView) => ShopAction;

export const DECISION_FEATURE_COUNT = 29;

const ACTION_SET: ReadonlySet<string> = new Set(["reroll", "level", "save"]);

function asAction(value: ShopAction): ShopAction {
  return ACTION_SET.has(value) ? value : "save";
}

/** A published unlock the shop trial can actually see. Anything else stays a quoted step. */
export type UnlockCheck =
  | { kind: "holder"; unitId: string; copies: number; items: number }
  | { kind: "trait-items"; traits: readonly string[]; items: number }
  | { kind: "component"; componentId: string; holders: readonly string[] }
  | { kind: "gold"; gold: number }
  | { kind: "front" };

export type UnlockDef = {
  championId: string;
  /** Exact Korean sentence from the set 19 locale file. */
  text: string;
  textUrl: string;
  /** Exact English sentence from the champion page, when that page states one. */
  english: string;
  englishUrl: string;
  /** Minimum level from a page that states one. Null when that page does not. */
  level: number | null;
  levelText: string | null;
  readOn: string;
  note: string;
  check: UnlockCheck | null;
};

export type UnlockStep = {
  championId: string;
  text: string;
  textUrl: string;
  english: string;
  englishUrl: string;
  level: number | null;
  levelText: string | null;
  readOn: string;
  note: string;
  /** Null when this trial does not roll the condition. */
  hits: number | null;
};

const ROUNDS = roundList();
const ACTIONS: readonly ShopAction[] = ["reroll", "level", "save"];

type SimChampion = { id: string; cost: number; traits: readonly string[] };
type SimTrait = { id: string; breakpoints: readonly number[] };
type SimItem = { id: string; kind: string; recipe?: readonly [string, string] };

export type SimRoster = {
  champions: readonly SimChampion[];
  traits: readonly SimTrait[];
  items: readonly SimItem[];
  traitSide: Readonly<Record<string, "damage" | "tank">>;
  itemSide: Readonly<Record<string, "damage" | "tank">>;
  /** Units that roll in the shop. Unlock-only units stay out when this list leaves them out. */
  poolChampions: readonly SimChampion[];
  comps: readonly Comp[];
  guides: readonly GuideFinish[];
  actions: Readonly<Record<string, readonly RoundAction[]>>;
  poolKey: (id: string) => string;
  marks: (compId: string) => Readonly<Record<string, ShopAction>>;
  /** Published unlock lines. Units here are not added to the shop. */
  unlocks?: readonly UnlockDef[];
};

let champById = new Map<string, SimChampion>(CHAMPIONS.map((unit) => [unit.id, unit]));
let traitById = new Map<string, SimTrait>(TRAITS.map((trait) => [trait.id, trait]));
let itemById = new Map<string, SimItem>(ITEMS.map((item) => [item.id, item]));
let COMPONENTS = ITEMS.filter((item) => item.kind === "component" && !item.id.includes("Spatula") && !item.id.includes("FryingPan")).map((item) => item.id).sort();
let COMPLETED: string[] = [];
let compTraits = new Map<string, Set<string>>();
let poolIdsByCost: Record<number, string[]> = { 1: [], 2: [], 3: [], 4: [], 5: [] };
let initialPool: Record<string, number> = {};
let activeRoster: SimRoster | null = null;

function traitsOf(comp: Comp): Set<string> {
  const cached = compTraits.get(comp.id);
  if (cached) return cached;
  const traits = new Set(comp.units.flatMap((id) => champById.get(id)?.traits ?? []));
  compTraits.set(comp.id, traits);
  return traits;
}

function poolKey(id: string): string {
  return activeRoster?.poolKey(id) ?? (id.includes("Lux") ? "DA_Lux18_Base" : id);
}

function costOf(id: string): number {
  const unit = champById.get(id);
  if (!unit) throw new Error(`unknown champion ${id}`);
  return unit.cost;
}

function shares(comp: Comp, id: string): boolean {
  return champById.get(id)?.traits.some((trait) => traitsOf(comp).has(trait)) ?? false;
}

function unitSides(id: string): { damage: boolean; tank: boolean } {
  let damage = false;
  let tank = false;
  for (const trait of champById.get(id)?.traits ?? []) {
    const side = (activeRoster?.traitSide ?? TRAIT_SIDE)[trait];
    if (side === "damage") damage = true;
    if (side === "tank") tank = true;
  }
  return { damage, tank };
}

function componentIdsOf(items: readonly SimItem[]): string[] {
  return items
    .filter((item) => item.kind === "component" && !item.id.includes("Spatula") && !item.id.includes("FryingPan"))
    .map((item) => item.id)
    .sort();
}

function completedIdsOf(items: readonly SimItem[], components: readonly string[]): string[] {
  const pool = new Set(components);
  return items
    .filter((item) => item.kind === "completed" && item.recipe?.every((part) => pool.has(part)))
    .map((item) => item.id)
    .sort();
}

function fillPool(units: readonly SimChampion[]) {
  poolIdsByCost = { 1: [], 2: [], 3: [], 4: [], 5: [] };
  initialPool = {};
  const seen = new Set<string>();
  for (const unit of units) {
    const key = poolKey(unit.id);
    if (seen.has(key)) continue;
    seen.add(key);
    initialPool[key] = POOL_COPIES_18[unit.cost] ?? 0;
    poolIdsByCost[unit.cost]?.push(key);
  }
  for (const cost of [1, 2, 3, 4, 5]) poolIdsByCost[cost]?.sort();
}

function applyRoster(roster: SimRoster | null) {
  activeRoster = roster;
  compTraits = new Map();
  const champions = roster?.champions ?? CHAMPIONS;
  const traits = roster?.traits ?? TRAITS;
  const items = roster?.items ?? ITEMS;
  champById = new Map(champions.map((unit) => [unit.id, unit]));
  traitById = new Map(traits.map((trait) => [trait.id, trait]));
  itemById = new Map(items.map((item) => [item.id, item]));
  COMPONENTS = componentIdsOf(items);
  COMPLETED = completedIdsOf(items, COMPONENTS);
  fillPool(roster?.poolChampions ?? CHAMPIONS);
  if (roster) {
    bindField({ champions, traits, traitSide: roster.traitSide, itemSide: roster.itemSide });
  } else {
    resetField();
  }
}

applyRoster(null);

/** Run `fn` against one set, then put the Set 18 roster back. */
export function withRoster<T>(roster: SimRoster, fn: () => T): T {
  applyRoster(roster);
  try {
    return fn();
  } finally {
    applyRoster(null);
  }
}

export function poolCountsMatch(): boolean {
  if (activeRoster) return [1, 2, 3, 4, 5].every((cost) => (poolIdsByCost[cost]?.length ?? 0) > 0);
  return [1, 2, 3, 4, 5].every((cost) => poolIdsByCost[cost]?.length === POOL_CHAMPIONS_18[cost]);
}

function mulberry32(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let next = Math.imul(value ^ (value >>> 15), 1 | value);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(text: string): number {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function pickWeighted(rng: () => number, weights: readonly number[]): number {
  let total = 0;
  for (const weight of weights) total += weight;
  let roll = rng() * total;
  for (let index = 0; index < weights.length; index += 1) {
    roll -= weights[index] ?? 0;
    if (roll < 0) return index;
  }
  return weights.length - 1;
}

function sellValue(cost: number, copies: number): number {
  const table = SELL_GOLD[cost];
  if (!table) return 0;
  let left = copies;
  const threes = Math.floor(left / 9);
  left -= threes * 9;
  const twos = Math.floor(left / 3);
  left -= twos * 3;
  return threes * (table[3] ?? 0) + twos * (table[2] ?? 0) + left * (table[1] ?? 0);
}

export function shopRounds(until: string): string[] {
  const start = ROUNDS.findIndex((step) => step.id === "2-1");
  const end = ROUNDS.findIndex((step) => step.id === until);
  if (start < 0 || end < start) throw new Error(`bad span ${until}`);
  return ROUNDS.slice(start, end + 1)
    .filter((step) => step.kind !== "carousel")
    .map((step) => step.id);
}

export function guideFor(compId: string): GuideFinish {
  const guides = activeRoster?.guides ?? GUIDE_FINISHES;
  const guide = guides.find((row) => row.compId === compId);
  if (!guide) throw new Error(`no guide finish for ${compId}`);
  return guide;
}

const FAST8: Readonly<Record<string, ShopAction>> = {
  "2-5": "level",
  "3-2": "level",
  "3-5": "level",
  "4-1": "level",
  "4-2": "reroll",
};

const ALUNE: Readonly<Record<string, ShopAction>> = {
  "2-5": "level",
  "3-2": "level",
  "3-5": "level",
  "4-2": "level",
  "4-5": "reroll",
  "4-6": "reroll",
  "5-1": "level",
};

export function guideSeed(compId: string): RoundAction[] {
  const guide = guideFor(compId);
  const marks = activeRoster?.marks(compId) ?? (compId === "da-18-alune" ? ALUNE : FAST8);
  return shopRounds(guide.stage).map((stage) => ({ stage, action: marks[stage] ?? "save" }));
}

export function actionsCover(compId: string, actions: readonly RoundAction[]): boolean {
  const rounds = shopRounds(guideFor(compId).stage);
  if (actions.length !== rounds.length) return false;
  return actions.every((row, index) => row.stage === rounds[index] && ACTIONS.includes(row.action));
}

function actionLabel(action: ShopAction): string {
  if (action === "reroll") return "리롤";
  if (action === "level") return "레벨";
  return "50골드 이자";
}

export function summarizeActions(actions: readonly RoundAction[]): string {
  const groups: { start: string; end: string; action: ShopAction }[] = [];
  for (const row of actions) {
    const last = groups[groups.length - 1];
    if (last && last.action === row.action) last.end = row.stage;
    else groups.push({ start: row.stage, end: row.stage, action: row.action });
  }
  return groups
    .map((group) => `${group.start === group.end ? group.start : `${group.start}~${group.end}`} ${actionLabel(group.action)}`)
    .join(", ");
}

type SimState = {
  gold: number;
  xp: number;
  level: number;
  cheaper: boolean;
  pool: Record<string, number>;
  owned: Record<string, number>;
  components: string[];
  completed: string[];
  winStreak: number;
  lossStreak: number;
  kept: string[];
  componentPool: Record<string, number>;
};

function freshState(): SimState {
  return {
    gold: 0,
    xp: 0,
    level: START_LEVEL,
    cheaper: false,
    pool: { ...initialPool },
    owned: {},
    components: [],
    completed: [],
    winStreak: 0,
    lossStreak: 0,
    kept: [],
    componentPool: Object.fromEntries(COMPONENTS.map((id) => [id, 1])),
  };
}

function gainUnit(state: SimState, id: string, copies = 1) {
  const key = poolKey(id);
  for (let copy = 0; copy < copies; copy += 1) {
    if ((state.pool[key] ?? 0) <= 0) return;
    state.pool[key] = (state.pool[key] ?? 0) - 1;
    state.owned[id] = (state.owned[id] ?? 0) + 1;
  }
}

function levelUp(state: SimState) {
  while (state.level < 10) {
    const base = XP_TO_REACH[state.level + 1];
    if (!base) break;
    const need = state.cheaper ? Math.max(0, base - 2) : base;
    if (need > 0 && state.xp < need) break;
    if (need > 0) state.xp -= need;
    state.level += 1;
  }
}

function randomOfCost(state: SimState, rng: () => number, cost: number): string | null {
  const ids = (poolIdsByCost[cost] ?? []).filter((id) => (state.pool[id] ?? 0) > 0);
  if (!ids.length) return null;
  const index = pickWeighted(rng, ids.map((id) => state.pool[id] ?? 0));
  return ids[index] ?? null;
}

function openEncounter(state: SimState, encounterId: string, rng: () => number) {
  if (encounterId === "cheaper") state.cheaper = true;
  if (encounterId === "two-cost") {
    const id = randomOfCost(state, rng, 2);
    if (id) gainUnit(state, id);
  }
  if (encounterId === "three-cost") {
    const id = randomOfCost(state, rng, 3);
    if (id) gainUnit(state, id);
  }
  if (encounterId === "howling") {
    for (let copy = 0; copy < 5; copy += 1) {
      const id = randomOfCost(state, rng, 1);
      if (id) gainUnit(state, id);
    }
  }
}

function sellJunk(state: SimState, comp: Comp) {
  for (const id of Object.keys(state.owned)) {
    if (shares(comp, id)) continue;
    const copies = state.owned[id] ?? 0;
    state.gold += sellValue(costOf(id), copies);
    const key = poolKey(id);
    state.pool[key] = (state.pool[key] ?? 0) + copies;
    delete state.owned[id];
  }
}

/** Cores, then the stored tank items, then the carry's next stored items. No second copy, and no item that list does not already name. */
function targetIds(comp: Comp): string[] {
  const ids = [...comp.carryItems, ...storedTankItems(comp), ...carryFallbackIds(comp)];
  const seen = new Set<string>();
  const targets: string[] = [];
  for (const id of ids) {
    if (seen.has(id) || !itemById.get(id)?.recipe) continue;
    seen.add(id);
    targets.push(id);
  }
  return targets;
}

function craft(state: SimState, comp: Comp) {
  let moved = true;
  while (moved) {
    moved = false;
    for (const id of targetIds(comp)) {
      if (state.completed.includes(id)) continue;
      const recipe = itemById.get(id)?.recipe;
      if (!recipe) continue;
      const bag = state.components.slice();
      const first = bag.indexOf(recipe[0]);
      if (first < 0) continue;
      bag.splice(first, 1);
      const second = bag.indexOf(recipe[1]);
      if (second < 0) continue;
      bag.splice(second, 1);
      state.components = bag;
      state.completed.push(id);
      moved = true;
      break;
    }
  }
}

function recipesFor(comp: Comp, completed: readonly string[]): [string, string][] {
  const recipes: [string, string][] = [];
  for (const id of targetIds(comp)) {
    if (completed.includes(id)) continue;
    const recipe = itemById.get(id)?.recipe;
    if (recipe) recipes.push([recipe[0], recipe[1]]);
  }
  return recipes;
}

function chooseComponent(bag: readonly string[], recipes: readonly [string, string][]): string {
  for (const [left, right] of recipes) {
    if (bag.includes(left) && !bag.includes(right)) return right;
    if (bag.includes(right) && !bag.includes(left)) return left;
  }
  for (const [left, right] of recipes) {
    if (!bag.includes(left)) return left;
    if (!bag.includes(right)) return right;
  }
  return COMPONENTS[0] ?? "";
}

const GLOVES = "DA_ThiefsGloves";

function drawComponent(state: SimState, rng: () => number): string | null {
  const ids = COMPONENTS.filter((id) => (state.componentPool[id] ?? 0) > 0);
  if (!ids.length) return null;
  const index = pickWeighted(rng, ids.map((id) => state.componentPool[id] ?? 0));
  const id = ids[index];
  if (!id) return null;
  state.componentPool[id] = (state.componentPool[id] ?? 0) - 1;
  state.components.push(id);
  return id;
}

function drawOffers(rng: () => number, source: readonly string[], count: number): string[] {
  const bag = source.slice();
  const offers: string[] = [];
  for (let n = 0; n < count && bag.length > 0; n += 1) {
    const index = Math.floor(rng() * bag.length);
    const id = bag.splice(index, 1)[0];
    if (id) offers.push(id);
  }
  return offers;
}

function consumeRecipe(bag: string[], recipe: readonly [string, string]): number {
  let got = 0;
  for (const part of recipe) {
    const index = bag.indexOf(part);
    if (index < 0) continue;
    bag.splice(index, 1);
    got += 1;
  }
  return got;
}

function countDone(ids: readonly string[], done: readonly string[]): number {
  return ids.filter((id) => done.includes(id)).length;
}

function countParts(ids: readonly string[], done: readonly string[], bag: string[]): number {
  let parts = 0;
  for (const id of ids) {
    if (done.includes(id)) continue;
    const recipe = itemById.get(id)?.recipe;
    if (recipe) parts += consumeRecipe(bag, recipe);
  }
  return parts;
}

/**
 * Cores, then stored tank items, then parts of those, then the carry table's next items.
 * A finished core still outranks a fallback. A tank item the comp does not store adds nothing.
 */
function itemOutcome(components: readonly string[], completed: readonly string[], comp: Comp): number[] {
  const bag = components.slice();
  const done = completed.slice();
  let moved = true;
  while (moved) {
    moved = false;
    for (const id of targetIds(comp)) {
      if (done.includes(id)) continue;
      const recipe = itemById.get(id)?.recipe;
      if (!recipe || consumeRecipe(bag.slice(), recipe) < 2) continue;
      consumeRecipe(bag, recipe);
      done.push(id);
      moved = true;
      break;
    }
  }
  const tanks = storedTankItems(comp);
  const fallbacks = carryFallbackIds(comp).filter((id) => !comp.carryItems.includes(id) && !tanks.includes(id));
  return [
    countDone(comp.carryItems, done),
    countDone(tanks, done),
    countParts(comp.carryItems, done, bag),
    countParts(tanks, done, bag),
    countDone(fallbacks, done),
    countParts(fallbacks, done, bag),
  ];
}

function betterOutcome(left: readonly number[], right: readonly number[]): boolean {
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return (left[index] ?? 0) > (right[index] ?? 0);
  }
  return false;
}

/** First offer wins a tie. The draw order is the offer order. */
export function helpfulAnvilPick(
  kind: "component" | "completed",
  offers: readonly string[],
  components: readonly string[],
  completed: readonly string[],
  comp: Comp,
): string | null {
  let best: string | null = null;
  let bestKey: readonly number[] | null = null;
  for (const id of offers) {
    const key = kind === "component" ? itemOutcome([...components, id], completed, comp) : itemOutcome(components, [...completed, id], comp);
    if (!bestKey || betterOutcome(key, bestKey)) {
      best = id;
      bestKey = key;
    }
  }
  return best;
}

export const ANVIL_OFFERS = 4;

function takeComponentAnvil(state: SimState, comp: Comp, rng: () => number) {
  const offers = drawOffers(rng, COMPONENTS, ANVIL_OFFERS);
  const pick = helpfulAnvilPick("component", offers, state.components, state.completed, comp);
  if (pick) state.components.push(pick);
}

function takeCompletedAnvil(state: SimState, comp: Comp, rng: () => number) {
  const offers = drawOffers(rng, COMPLETED, ANVIL_OFFERS);
  const pick = helpfulAnvilPick("completed", offers, state.components, state.completed, comp);
  if (pick) state.completed.push(pick);
}

function gainUniformCost(state: SimState, rng: () => number, cost: number) {
  const ids = (poolIdsByCost[cost] ?? []).filter((id) => (state.pool[id] ?? 0) > 0);
  if (!ids.length) return;
  const id = ids[Math.floor(rng() * ids.length)];
  if (id) gainUnit(state, id);
}

function openOrb(state: SimState, comp: Comp, stage: number, color: CreepOrb, rng: () => number) {
  const table = orbTable(stage, color);
  const row = table[pickWeighted(rng, table.map((entry) => entry.weight))];
  if (!row) return;
  state.gold += row.gold;
  if (row.gloves && itemById.has(GLOVES)) state.completed.push(GLOVES);
  for (const cost of row.champions) gainUniformCost(state, rng, cost);
  for (let copy = 0; copy < row.componentAnvils; copy += 1) takeComponentAnvil(state, comp, rng);
  for (let copy = 0; copy < row.completedAnvils; copy += 1) takeCompletedAnvil(state, comp, rng);
}

/** Full clear of one creep stage. Stage 1 is granted once, on 1-4. */
function giveCreep(state: SimState, comp: Comp, stage: number, rng: () => number) {
  if (stage >= 2 && stage <= 4) {
    for (const id of COMPONENTS) state.componentPool[id] = (state.componentPool[id] ?? 0) + 1;
  }
  if (stage >= 5) {
    for (const color of STAGE5_CLEAR.orbs) openOrb(state, comp, stage, color, rng);
    for (let copy = 0; copy < STAGE5_CLEAR.completedAnvils; copy += 1) takeCompletedAnvil(state, comp, rng);
    craft(state, comp);
    return;
  }
  const table = CREEP_PACKAGES[stage];
  if (!table) return;
  const row = table[pickWeighted(rng, table.map((entry) => entry.weight))];
  if (!row) return;
  for (let copy = 0; copy < row.components; copy += 1) drawComponent(state, rng);
  for (let copy = 0; copy < row.componentAnvils; copy += 1) takeComponentAnvil(state, comp, rng);
  for (const color of row.orbs) openOrb(state, comp, stage, color, rng);
  craft(state, comp);
}

function giveCarousel(state: SimState, comp: Comp, rng: () => number) {
  const index = pickWeighted(rng, CAROUSEL_STAGE_2_TO_4.map((row) => row.weight));
  const grant = CAROUSEL_STAGE_2_TO_4[index]?.grant;
  if (grant === "choose") {
    const pick = chooseComponent(state.components, recipesFor(comp, state.completed));
    if (pick) state.components.push(pick);
  } else if (grant === "random" && COMPONENTS.length) {
    const pick = COMPONENTS[Math.floor(rng() * COMPONENTS.length)] ?? COMPONENTS[0];
    if (pick) state.components.push(pick);
  }
  craft(state, comp);
}

type FieldUnit = { championId: string; copies: number };

function bestHolder(units: readonly FieldUnit[], side: "damage" | "tank"): string | null {
  let best: string | null = null;
  let bestWeight = -1;
  for (const unit of units) {
    const sides = unitSides(unit.championId);
    if (side === "damage" && !sides.damage) continue;
    if (side === "tank" && !sides.tank) continue;
    const weight = costOf(unit.championId) * starFactor(unit.copies);
    if (weight > bestWeight) {
      best = unit.championId;
      bestWeight = weight;
    }
  }
  return best;
}

function equipItems(comp: Comp, units: readonly FieldUnit[], completed: readonly string[]): string[] {
  const fielded = new Set(units.map((unit) => unit.championId));
  const load = new Map<string, number>();
  const placed: string[] = [];
  const place = (itemId: string, holder: string | null) => {
    if (!holder || !fielded.has(holder) || !completed.includes(itemId)) return;
    if ((load.get(holder) ?? 0) >= 3) return;
    load.set(holder, (load.get(holder) ?? 0) + 1);
    placed.push(itemId);
  };
  const carryHolder = fielded.has(comp.carryId) ? comp.carryId : bestHolder(units, "damage");
  for (const itemId of comp.carryItems) place(itemId, carryHolder);
  const tankHolder = fielded.has(comp.tankId) ? comp.tankId : bestHolder(units, "tank");
  for (const itemId of comp.tankItems) place(itemId, tankHolder);
  return placed;
}

/**
 * The deck is finished only when the carry is wearing 3 items and the tank is wearing
 * the tank items this comp already stores. A missing core is filled from the carry's
 * stored table, in that table's order. An empty tank list is not replaced.
 */
export function finishGear(
  comp: Comp,
  units: readonly { championId: string }[],
  completed: readonly string[],
): { ok: boolean; carryIds: string[]; tankIds: string[]; itemIds: string[] } {
  const fielded = new Set(units.map((unit) => unit.championId));
  const have = (id: string) => completed.includes(id);
  const carryIds: string[] = [];
  if (fielded.has(comp.carryId)) {
    for (const id of comp.carryItems) {
      if (have(id)) carryIds.push(id);
    }
    if (carryIds.length < 3) {
      for (const id of carryFallbackIds(comp)) {
        if (carryIds.length >= 3) break;
        if (have(id) && !carryIds.includes(id)) carryIds.push(id);
      }
    }
  }
  const wanted = storedTankItems(comp);
  const tankUnit = tankItemUnit(comp);
  const tankIds: string[] = [];
  if (wanted.length > 0 && tankUnit && fielded.has(tankUnit) && tankUnit !== comp.carryId) {
    for (const id of wanted) {
      if (have(id) && !carryIds.includes(id)) tankIds.push(id);
    }
  }
  const carryOk = carryIds.length === 3;
  const tankOk = wanted.length === 0 || tankIds.length === wanted.length;
  return { ok: carryOk && tankOk, carryIds, tankIds, itemIds: [...carryIds, ...tankIds] };
}

function betterKey(left: readonly number[], right: readonly number[]): boolean {
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return (left[index] ?? 0) > (right[index] ?? 0);
  }
  return false;
}

function fieldBoard(state: SimState, comp: Comp): { units: FieldUnit[]; items: string[] } {
  const slots = state.level;
  const candidates = Object.keys(state.owned).filter((id) => (state.owned[id] ?? 0) > 0 && shares(comp, id));
  const chosen: string[] = [];
  if ((state.owned[comp.carryId] ?? 0) > 0 && candidates.includes(comp.carryId)) chosen.push(comp.carryId);
  while (chosen.length < slots) {
    let best: string | null = null;
    let bestKey: number[] | null = null;
    for (const id of candidates) {
      if (chosen.includes(id)) continue;
      const next = [...chosen, id];
      const units = next.map((unit) => ({ championId: unit, copies: state.owned[unit] ?? 0 }));
      const items = equipItems(comp, units, state.completed);
      const score = fieldScore(units, items);
      const key = [
        score.damage > 0 && score.tank > 0 ? 1 : 0,
        score.activeTraits.some((trait) => traitsOf(comp).has(trait)) ? 1 : 0,
        score.breakpoints,
        Math.round(score.strength * 10),
        comp.units.includes(id) ? 1 : 0,
        (state.owned[id] ?? 0) >= 3 ? 1 : 0,
        state.kept.includes(id) ? 1 : 0,
        -costOf(id),
      ];
      if (!best || !bestKey || betterKey(key, bestKey) || (key.every((value, index) => value === bestKey?.[index]) && id < best)) {
        best = id;
        bestKey = key;
      }
    }
    if (!best) break;
    chosen.push(best);
  }
  const units = chosen.map((id) => ({ championId: id, copies: state.owned[id] ?? 0 }));
  return { units, items: equipItems(comp, units, state.completed) };
}

function copyCap(comp: Comp, guide: GuideFinish, id: string): number {
  if (id === comp.carryId) return guide.carryCopies;
  return 3;
}

function completesTrait(comp: Comp, ownedIds: readonly string[], id: string): boolean {
  if (ownedIds.includes(id)) return false;
  const counts = new Map<string, number>();
  for (const owned of ownedIds) {
    for (const trait of champById.get(owned)?.traits ?? []) counts.set(trait, (counts.get(trait) ?? 0) + 1);
  }
  const traits = traitsOf(comp);
  for (const trait of champById.get(id)?.traits ?? []) {
    if (!traits.has(trait)) continue;
    const have = counts.get(trait) ?? 0;
    const def = traitById.get(trait);
    if (def?.breakpoints.some((point) => have < point && have + 1 >= point)) return true;
  }
  return false;
}

function offerValue(
  state: SimState,
  comp: Comp,
  guide: GuideFinish,
  id: string,
  action: ShopAction,
  board: { full: boolean; strong: boolean; needDamage: boolean; needTank: boolean },
): number {
  if (!shares(comp, id)) return 0;
  const have = state.owned[id] ?? 0;
  if (have >= copyCap(comp, guide, id)) return 0;
  const needCarry = id === comp.carryId && have < guide.carryCopies;
  const needFinal = comp.units.includes(id) && have < 1;
  if (board.strong && board.full && !needCarry && !(action !== "reroll" && needFinal)) return 0;
  const sides = unitSides(id);
  let value = 1;
  if (needCarry) value += 500;
  if (needFinal) value += 200;
  if (!board.full && have < 1) value += 80;
  if (completesTrait(comp, Object.keys(state.owned), id)) value += 70;
  if (board.needDamage && sides.damage) value += 50;
  if (board.needTank && sides.tank) value += 50;
  if (have > 0) value += 30;
  return value;
}

function rollShop(state: SimState, rng: () => number): string[] {
  const slots: string[] = [];
  const odds = SHOP_ODDS_18[state.level] ?? SHOP_ODDS_18[10];
  if (!odds) return slots;
  for (let slot = 0; slot < SHOP_SLOTS_18; slot += 1) {
    const cost = pickWeighted(rng, odds) + 1;
    const id = randomOfCost(state, rng, cost);
    if (!id) continue;
    state.pool[id] = (state.pool[id] ?? 0) - 1;
    slots.push(id);
  }
  return slots;
}

function buyShop(state: SimState, slots: readonly string[], comp: Comp, guide: GuideFinish, action: ShopAction) {
  const field = fieldBoard(state, comp);
  const score = fieldScore(field.units, field.items);
  const board = {
    full: field.units.length >= state.level,
    strong: milestoneBoardOk(comp, field.units, field.items, state.level),
    needDamage: score.damage <= 0,
    needTank: score.tank <= 0,
  };
  const bought = slots.map(() => false);
  const order = slots
    .map((id, index) => ({ id, index, value: offerValue(state, comp, guide, id, action, board) }))
    .sort((left, right) => right.value - left.value || left.index - right.index);
  for (const row of order) {
    if (bought[row.index]) continue;
    const have = state.owned[row.id] ?? 0;
    if (have >= copyCap(comp, guide, row.id)) continue;
    const value = offerValue(state, comp, guide, row.id, action, board);
    if (value <= 0) continue;
    const price = costOf(row.id);
    if (state.gold < price) continue;
    if (action === "save" && state.gold >= 50 && state.gold - price < 50) continue;
    state.gold -= price;
    state.owned[row.id] = have + 1;
    bought[row.index] = true;
  }
  slots.forEach((id, index) => {
    if (!bought[index]) state.pool[id] = (state.pool[id] ?? 0) + 1;
  });
}

function buyOneLevel(state: SimState) {
  const target = Math.min(10, state.level + 1);
  let guard = 0;
  while (state.level < target && state.gold >= XP_BUY_GOLD && guard < 30) {
    guard += 1;
    state.gold -= XP_BUY_GOLD;
    state.xp += XP_BUY_AMOUNT;
    levelUp(state);
  }
}

function carryReady(state: SimState, comp: Comp, guide: GuideFinish): boolean {
  const have = state.owned[comp.carryId] ?? 0;
  const odds = SHOP_ODDS_18[state.level]?.[costOf(comp.carryId) - 1] ?? 0;
  return have >= guide.carryCopies || odds <= 0;
}

function rerollRound(state: SimState, rng: () => number, comp: Comp, guide: GuideFinish) {
  let slots = rollShop(state, rng);
  buyShop(state, slots, comp, guide, "reroll");
  let guard = 0;
  while (guard < 36) {
    const field = fieldBoard(state, comp);
    if (milestoneBoardOk(comp, field.units, field.items, state.level) && carryReady(state, comp, guide)) break;
    if (state.gold < REROLL_GOLD) break;
    guard += 1;
    state.gold -= REROLL_GOLD;
    slots = rollShop(state, rng);
    buyShop(state, slots, comp, guide, "reroll");
  }
}

function remember(state: SimState, comp: Comp) {
  state.kept = fieldBoard(state, comp).units.map((unit) => unit.championId);
}

const POLICY =
  "라운드마다 리롤, 레벨, 50골드 이자 중 하나만 고른다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 유물 모루, 뒤집개, 스패튤라는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 가장 비싼 기물(리롤은 가장 비싼 3성)에 그 조합에 저장된 탱커 아이템을 둔다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다.";

const SET19_POLICY =
  " 세트 19에서 해금 문장이 적힌 기물은 그 페이지에 상점 확률이 없어 풀에 넣지 않는다. 공개된 해금 문장은 빌드업의 단계다.";

export type BuildPath = {
  compId: string;
  compName: string;
  avgPlace: number;
  games: number;
  pathId: string;
  label: string;
  summary: string;
  policy: string;
  trials: number;
  seed: number;
  guide: { stage: string; level: number; url: string; readOn: string; text: string };
  actions: RoundAction[];
  chainHits: number;
  milestones: {
    stage: string;
    level: number;
    title: string;
    kind: "board" | "final";
    note: string;
    units: { championId: string; copies: number; temporary: boolean }[];
    itemIds: string[];
    strength: number;
    damage: number;
    tank: number;
    ratio: number;
    breakpoints: number;
    hits: number;
    priorHits: number;
    hitsGivenPrior: number;
  }[];
  /** Set 19 only. Set 18 paths leave this off. */
  unlocks?: UnlockStep[];
};

type Snap = { stage: string; level: number; units: FieldUnit[]; itemIds: string[] };

type Play = {
  chain: boolean;
  levelOk: boolean[];
  finalOk: boolean;
  snaps: Map<number, Snap>;
  deadline: Snap | null;
  granted: string[];
};

function unlocksFor(comp: Comp): UnlockDef[] {
  const defs = activeRoster?.unlocks ?? [];
  return comp.units.flatMap((id) => {
    const def = defs.find((row) => row.championId === id);
    return def ? [def] : [];
  });
}

function placeableItems(state: SimState): number {
  return state.components.length + state.completed.length;
}

function meetsUnlock(state: SimState, check: UnlockCheck, combatGold: number | null): boolean {
  if (check.kind === "front") return true;
  if (check.kind === "gold") return combatGold != null && combatGold >= check.gold;
  if (check.kind === "holder") {
    return (state.owned[check.unitId] ?? 0) >= check.copies && placeableItems(state) >= check.items;
  }
  if (check.kind === "trait-items") {
    if (placeableItems(state) < check.items) return false;
    return Object.entries(state.owned).some(([id, copies]) => {
      if (copies <= 0) return false;
      return champById.get(id)?.traits.some((trait) => check.traits.includes(trait)) ?? false;
    });
  }
  if (!state.components.includes(check.componentId)) return false;
  return Object.entries(state.owned).some(([id, copies]) => copies > 0 && check.holders.includes(id));
}

/** Grant one copy outside the shop. The pool is unchanged. */
function applyUnlocks(state: SimState, comp: Comp, combatGold: number | null, got: Set<string>) {
  for (const def of unlocksFor(comp)) {
    if (!def.check || got.has(def.championId)) continue;
    if ((state.owned[def.championId] ?? 0) > 0) continue;
    if (def.level != null && state.level < def.level) continue;
    if (!meetsUnlock(state, def.check, combatGold)) continue;
    state.owned[def.championId] = 1;
    got.add(def.championId);
  }
}

function boardLevels(guide: GuideFinish): number[] {
  const levels: number[] = [];
  for (let level = 4; level < guide.level; level += 1) levels.push(level);
  return levels;
}

function buildDecisionView(
  state: SimState,
  comp: Comp,
  guide: GuideFinish,
  stage: string,
  roundIndex: number,
  roundCount: number,
  leveledNaturally: boolean,
): DecisionView {
  const field = fieldBoard(state, comp);
  const score = fieldScore(field.units, field.items);
  const strong = milestoneBoardOk(comp, field.units, field.items, state.level);
  const carryCost = costOf(comp.carryId);
  const odds = (SHOP_ODDS_18[state.level] ?? SHOP_ODDS_18[10])?.[carryCost - 1] ?? 0;
  const nextLevel = Math.min(10, state.level + 1);
  const baseNeed = state.level >= 10 ? 0 : (XP_TO_REACH[nextLevel] ?? 0);
  const need = state.cheaper ? Math.max(0, baseNeed - 2) : baseNeed;
  const xpProgress = need <= 0 ? 1 : Math.min(1, state.xp / need);
  const missingXp = Math.max(0, need - state.xp);
  const levelCost = state.level >= 10 ? 0 : Math.ceil(missingXp / XP_BUY_AMOUNT) * XP_BUY_GOLD;
  let found = 0;
  let twoStar = 0;
  for (const id of comp.units) {
    const copies = state.owned[id] ?? 0;
    if (copies > 0) found += 1;
    if (copies >= 3) twoStar += 1;
  }
  const unitCount = Math.max(1, comp.units.length);
  const itemGoal = Math.max(1, comp.carryItems.length + comp.tankItems.length);
  const poolMax = POOL_COPIES_18[carryCost] ?? 1;
  const poolLeft = state.pool[poolKey(comp.carryId)] ?? 0;
  const minGold = guide.minGold;
  const features = [
    Math.min(3, state.gold / 50),
    state.level / 10,
    xpProgress,
    leveledNaturally ? 1 : 0,
    state.cheaper ? 1 : 0,
    field.units.length >= state.level ? 1 : 0,
    strong ? 1 : 0,
    score.damage > 0 ? 1 : 0,
    score.tank > 0 ? 1 : 0,
    Math.min(1, (state.owned[comp.carryId] ?? 0) / Math.max(1, guide.carryCopies)),
    odds / 100,
    found / unitCount,
    twoStar / unitCount,
    Math.max(0, guide.level - state.level) / 8,
    state.gold >= 50 ? 1 : 0,
    state.gold >= 50 ? 1 : (state.gold % 10) / 10,
    !leveledNaturally && state.gold >= XP_BUY_GOLD && state.level < guide.level ? 1 : 0,
    levelCost / 40,
    state.gold >= 50 && state.gold - levelCost < 50 ? 1 : 0,
    Math.min(1, state.winStreak / 6),
    Math.min(1, state.lossStreak / 6),
    Math.min(1, state.completed.length / itemGoal),
    Math.min(1, state.components.length / 8),
    Math.min(1, score.strength / 40),
    roundCount <= 1 ? 0 : (roundCount - 1 - roundIndex) / (roundCount - 1),
    poolLeft / poolMax,
    field.units.some((unit) => unit.championId === comp.carryId) ? 1 : 0,
    minGold <= 0 || state.gold >= minGold ? 1 : 0,
    minGold <= 0 ? 1 : Math.min(1, state.gold / minGold),
  ];
  if (features.length !== DECISION_FEATURE_COUNT) throw new Error("decision feature width");
  return { features, roundIndex, roundCount, stage };
}

function playTrial(
  comp: Comp,
  guide: GuideFinish,
  actions: readonly RoundAction[],
  rng: () => number,
  record: boolean,
  policy?: DecisionPolicy,
): Play {
  const state = freshState();
  const encounter = ENCOUNTERS[pickWeighted(rng, ENCOUNTERS.map((row) => row.weight))] ?? ENCOUNTERS[0];
  if (!encounter) throw new Error("encounter table is empty");
  openEncounter(state, encounter.id, rng);
  sellJunk(state, comp);
  const actionAt = new Map(actions.map((row) => [row.stage, row.action]));
  const plan = policy ? shopRounds(guide.stage) : null;
  const planIndex = plan ? new Map(plan.map((id, index) => [id, index])) : null;
  const start = ROUNDS.findIndex((step) => step.id === "2-1");
  const end = ROUNDS.findIndex((step) => step.id === guide.stage);
  const levels = boardLevels(guide);
  const seen = new Set<number>();
  const lastOk = new Map<number, boolean>();
  const snaps = new Map<number, Snap>();
  const granted = new Set<string>();
  let deadline: Snap | null = null;
  for (let index = 0; index < ROUNDS.length; index += 1) {
    const step = ROUNDS[index];
    if (!step) break;
    state.gold += baseGold(step.stage, step.round);
    const levelAtStart = state.level;
    state.xp += XP_PER_ROUND;
    levelUp(state);
    const leveledNaturally = state.level > levelAtStart;
    sellJunk(state, comp);
    if (step.kind === "carousel" && step.stage >= 2 && step.stage <= 4) giveCarousel(state, comp, rng);
    else if (step.kind !== "carousel") {
      const planned = planIndex?.get(step.id);
      const action =
        policy && plan && planned !== undefined
          ? asAction(policy(buildDecisionView(state, comp, guide, step.id, planned, plan.length, leveledNaturally)))
          : (actionAt.get(step.id) ?? "save");
      if (action === "level") {
        if (!leveledNaturally) buyOneLevel(state);
        buyShop(state, rollShop(state, rng), comp, guide, "level");
      } else if (action === "reroll") rerollRound(state, rng, comp, guide);
      else buyShop(state, rollShop(state, rng), comp, guide, "save");
      remember(state, comp);
    }
    if (step.kind === "combat" || step.kind === "augment") {
      const win = rng() < 0.5;
      if (win) {
        state.winStreak += 1;
        state.lossStreak = 0;
      } else {
        state.lossStreak += 1;
        state.winStreak = 0;
      }
      state.gold += (win ? WIN_GOLD : 0) + streakGold(win ? state.winStreak : state.lossStreak);
    }
    if (step.kind === "creep" || step.id === "1-4") giveCreep(state, comp, step.stage, rng);
    const combatGold = step.kind === "combat" ? state.gold : null;
    state.gold += interestGold(state.gold);
    if (index >= start && index <= end) {
      applyUnlocks(state, comp, combatGold, granted);
      const field = fieldBoard(state, comp);
      const ok = milestoneBoardOk(comp, field.units, field.items, state.level);
      if (state.level >= 4 && state.level < guide.level) {
        seen.add(state.level);
        lastOk.set(state.level, ok);
        if (record) snaps.set(state.level, { stage: step.id, level: state.level, units: field.units, itemIds: field.items });
      }
      if (index === end) {
        const carry = state.owned[comp.carryId] ?? 0;
        const onBoard = field.units.some((unit) => unit.championId === comp.carryId);
        const gear = finishGear(comp, field.units, state.completed);
        const finalOk = state.level >= guide.level && state.gold >= guide.minGold && carry >= guide.carryCopies && onBoard && ok && gear.ok;
        if (record) deadline = { stage: step.id, level: state.level, units: field.units, itemIds: gear.ok ? gear.itemIds : field.items };
        const levelOk = levels.map((level) => seen.has(level) && lastOk.get(level) === true);
        return { chain: levelOk.every(Boolean) && finalOk, levelOk, finalOk, snaps, deadline, granted: [...granted] };
      }
    }
  }
  throw new Error(`${comp.id} missed ${guide.stage}`);
}

function scored(units: readonly FieldUnit[], itemIds: readonly string[]) {
  return fieldScore(units, itemIds);
}

export function runPath(comp: Comp, actions: readonly RoundAction[], trials = TRIALS): BuildPath {
  const guide = guideFor(comp.id);
  if (!actionsCover(comp.id, actions)) throw new Error(`${comp.id} actions do not cover ${guide.stage}`);
  const levels = boardLevels(guide);
  const count = levels.length + 1;
  const hits = Array.from({ length: count }, () => 0);
  const priorHits = Array.from({ length: count }, () => 0);
  const hitsGivenPrior = Array.from({ length: count }, () => 0);
  let chainHits = 0;
  let example: Play | null = null;
  const fallback = new Map<number, Snap>();
  const unlockDefs = unlocksFor(comp);
  const unlockHits = new Map<string, number>();
  for (const def of unlockDefs) {
    if (def.check) unlockHits.set(def.championId, 0);
  }
  const seed = hashSeed(comp.id);
  for (let trial = 0; trial < trials; trial += 1) {
    const rng = mulberry32(seed + trial * 997);
    const played = playTrial(comp, guide, actions, rng, example === null);
    if (played.chain) chainHits += 1;
    if (played.chain && !example) example = played;
    for (const id of played.granted) unlockHits.set(id, (unlockHits.get(id) ?? 0) + 1);
    if (!example) {
      for (let index = 0; index < levels.length; index += 1) {
        const level = levels[index];
        if (level == null || fallback.has(level) || played.levelOk[index] !== true) continue;
        const snap = played.snaps.get(level);
        if (snap) fallback.set(level, snap);
      }
    }
    let prior = true;
    for (let index = 0; index < levels.length; index += 1) {
      const got = played.levelOk[index] === true;
      if (prior) priorHits[index] = (priorHits[index] ?? 0) + 1;
      if (got) hits[index] = (hits[index] ?? 0) + 1;
      if (prior && got) hitsGivenPrior[index] = (hitsGivenPrior[index] ?? 0) + 1;
      if (!got) prior = false;
    }
    const finalIndex = levels.length;
    if (prior) priorHits[finalIndex] = (priorHits[finalIndex] ?? 0) + 1;
    if (played.finalOk) hits[finalIndex] = (hits[finalIndex] ?? 0) + 1;
    if (prior && played.finalOk) hitsGivenPrior[finalIndex] = (hitsGivenPrior[finalIndex] ?? 0) + 1;
  }
  const milestones = [
    ...levels.map((level, index) => {
      const snap = example?.snaps.get(level) ?? fallback.get(level);
      const units = snap?.units ?? [];
      const itemIds = snap?.itemIds ?? [];
      const score = scored(units, itemIds);
      return {
        stage: snap?.stage ?? "",
        level,
        title: `레벨 ${level} 강한 보드`,
        kind: "board" as const,
        note: "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        units: units.map((unit) => ({ ...unit, temporary: !comp.units.includes(unit.championId) })),
        itemIds: [...itemIds],
        strength: score.strength,
        damage: score.damage,
        tank: score.tank,
        ratio: score.ratio,
        breakpoints: score.breakpoints,
        hits: hits[index] ?? 0,
        priorHits: priorHits[index] ?? 0,
        hitsGivenPrior: hitsGivenPrior[index] ?? 0,
      };
    }),
    (() => {
      const units = example?.deadline?.units ?? [];
      const itemIds = example?.deadline?.itemIds ?? [];
      const score = scored(units, itemIds);
      return {
        stage: guide.stage,
        level: guide.level,
        title: `${guide.stage} 최종 덱`,
        kind: "final" as const,
        note: guide.text,
        units: units.map((unit) => ({ ...unit, temporary: !comp.units.includes(unit.championId) })),
        itemIds: [...itemIds],
        strength: score.strength,
        damage: score.damage,
        tank: score.tank,
        ratio: score.ratio,
        breakpoints: score.breakpoints,
        hits: hits[levels.length] ?? 0,
        priorHits: priorHits[levels.length] ?? 0,
        hitsGivenPrior: hitsGivenPrior[levels.length] ?? 0,
      };
    })(),
  ];
  return {
    compId: comp.id,
    compName: comp.name,
    avgPlace: comp.avgPlace,
    games: comp.games,
    pathId: "best",
    label: "최고 확률",
    summary: summarizeActions(actions),
    policy: POLICY + (unlockDefs.length ? SET19_POLICY : ""),
    trials,
    seed,
    guide: { stage: guide.stage, level: guide.level, url: guide.url, readOn: guide.readOn ?? GUIDE_READ.readOn, text: guide.text },
    actions: actions.map((row) => ({ ...row })),
    chainHits,
    milestones,
    ...(unlockDefs.length
      ? {
          unlocks: unlockDefs.map((def) => ({
            championId: def.championId,
            text: def.text,
            textUrl: def.textUrl,
            english: def.english,
            englishUrl: def.englishUrl,
            level: def.level,
            levelText: def.levelText,
            readOn: def.readOn,
            note: def.note,
            hits: def.check ? (unlockHits.get(def.championId) ?? 0) : null,
          })),
        }
      : {}),
  };
}

function planActions(compId: string): RoundAction[] {
  return shopRounds(guideFor(compId).stage).map((stage) => ({ stage, action: "save" }));
}

/** Same seeds as `countChain`: `hash(comp) + trial * 997`, one trial. */
export function chainAtTrial(comp: Comp, policy: DecisionPolicy, trial: number): boolean {
  const guide = guideFor(comp.id);
  const rng = mulberry32(hashSeed(comp.id) + trial * 997);
  return playTrial(comp, guide, planActions(comp.id), rng, false, policy).chain;
}

/** Reach count for a state-dependent policy. Trial 0 matches the stored-path seed. */
export function countChainWithPolicy(comp: Comp, policy: DecisionPolicy, trials = TRIALS): number {
  let hits = 0;
  for (let trial = 0; trial < trials; trial += 1) {
    if (chainAtTrial(comp, policy, trial)) hits += 1;
  }
  return hits;
}

export const ANY_DECK_SLOTS = 5;
/** 슬롯 6개 × 5덱 + 공유 17개. 라운드 원-핫은 네트워크가 붙인다. */
export const ANY_DECK_FEATURE_COUNT = 47;

export type AnyDeckPlay = {
  any: boolean;
  /** Comp ids whose own finish line was met by their guide stage. */
  finished: readonly string[];
  /** Locked comp's own chain, when the target never switches. */
  lockedChain: boolean;
};

export function storedTopIds(): string[] {
  return storedTopComps().map((comp) => comp.id);
}

function storedTopComps(): Comp[] {
  const comps = activeRoster?.comps ?? topSampledComps();
  const guides = activeRoster?.guides ?? GUIDE_FINISHES;
  return comps.filter((comp) => guides.some((row) => row.compId === comp.id));
}

function storedActionAt(compId: string, stage: string): ShopAction {
  const list = (activeRoster?.actions ?? BEST_ACTIONS)[compId];
  return list?.find((row) => row.stage === stage)?.action ?? "save";
}

function sellJunkAny(state: SimState, comps: readonly Comp[]) {
  for (const id of Object.keys(state.owned)) {
    if (comps.some((comp) => shares(comp, id))) continue;
    const copies = state.owned[id] ?? 0;
    state.gold += sellValue(costOf(id), copies);
    const key = poolKey(id);
    state.pool[key] = (state.pool[key] ?? 0) + copies;
    delete state.owned[id];
  }
}

function betterDeck(left: readonly number[], right: readonly number[]): boolean {
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return (left[index] ?? 0) > (right[index] ?? 0);
  }
  return false;
}

type DeckTrack = {
  comp: Comp;
  guide: GuideFinish;
  end: number;
  judged: boolean;
  chain: boolean;
};

function tracksFor(comps: readonly Comp[]): DeckTrack[] {
  return comps.map((comp) => {
    const guide = guideFor(comp.id);
    const end = ROUNDS.findIndex((step) => step.id === guide.stage);
    if (end < 0) throw new Error(`bad stage ${guide.stage}`);
    return { comp, guide, end, judged: false, chain: false };
  });
}

function deckScore(state: SimState, track: DeckTrack): { key: number[]; carryProgress: number; unitFraction: number; strong: boolean } {
  const guide = track.guide;
  const carry = state.owned[track.comp.carryId] ?? 0;
  const carryProgress = Math.min(1, carry / Math.max(1, guide.carryCopies));
  let found = 0;
  for (const id of track.comp.units) {
    if ((state.owned[id] ?? 0) > 0) found += 1;
  }
  const unitFraction = found / Math.max(1, track.comp.units.length);
  const field = fieldBoard(state, track.comp);
  const strong = milestoneBoardOk(track.comp, field.units, field.items, state.level);
  const open = !track.judged;
  const key = [open ? 1 : 0, carryProgress, unitFraction, strong ? 1 : 0];
  return { key, carryProgress, unitFraction, strong };
}

function shopSupport(track: DeckTrack, slots: readonly string[]): number {
  let score = 0;
  for (const id of slots) {
    if (id === track.comp.carryId) score += 3;
    else if (track.comp.units.includes(id)) score += 2;
    else if (shares(track.comp, id)) score += 1;
  }
  return score;
}

function buyerForShop(state: SimState, tracks: readonly DeckTrack[], slots: readonly string[], lastId: string | null): DeckTrack {
  let best: DeckTrack | null = null;
  let bestKey: number[] | null = null;
  for (const track of tracks) {
    if (track.judged) continue;
    const ownedCarry = state.owned[track.comp.carryId] ?? 0;
    const shopCarry = slots.filter((id) => id === track.comp.carryId).length;
    const carrySignal = Math.min(1, (ownedCarry + shopCarry) / Math.max(1, track.guide.carryCopies));
    const owned = deckScore(state, track);
    const key = [owned.key[0] ?? 0, carrySignal, owned.unitFraction, owned.strong ? 1 : 0, track.comp.id === lastId ? 1 : 0, shopSupport(track, slots)];
    const tied = bestKey !== null && key.every((value, index) => value === bestKey?.[index]);
    if (!best || !bestKey || betterDeck(key, bestKey) || (tied && track.comp.id < best.comp.id)) {
      best = track;
      bestKey = key;
    }
  }
  if (!best) throw new Error("no stored deck");
  return best;
}

function majorityAction(tracks: readonly DeckTrack[], stage: string): ShopAction {
  const votes: Record<ShopAction, number> = { reroll: 0, level: 0, save: 0 };
  for (const track of tracks) {
    if (track.judged) continue;
    votes[storedActionAt(track.comp.id, stage)] += 1;
  }
  let best: ShopAction = "save";
  let bestVotes = votes.save;
  for (const action of ["level", "reroll"] as const) {
    if (votes[action] > bestVotes) {
      best = action;
      bestVotes = votes[action];
    }
  }
  return best;
}

function rerollAny(state: SimState, rng: () => number, tracks: readonly DeckTrack[], lastId: string | null): DeckTrack {
  let slots = rollShop(state, rng);
  let buyer = buyerForShop(state, tracks, slots, lastId);
  buyShop(state, slots, buyer.comp, buyer.guide, "reroll");
  let guard = 0;
  while (guard < 36) {
    const field = fieldBoard(state, buyer.comp);
    if (milestoneBoardOk(buyer.comp, field.units, field.items, state.level) && carryReady(state, buyer.comp, buyer.guide)) break;
    if (state.gold < REROLL_GOLD) break;
    guard += 1;
    state.gold -= REROLL_GOLD;
    slots = rollShop(state, rng);
    buyer = buyerForShop(state, tracks, slots, buyer.comp.id);
    buyShop(state, slots, buyer.comp, buyer.guide, "reroll");
  }
  return buyer;
}

function chooseDeck(state: SimState, tracks: readonly DeckTrack[], lock: DeckTrack | null): DeckTrack {
  if (lock) return lock;
  let best: DeckTrack | null = null;
  let bestKey: number[] | null = null;
  for (const track of tracks) {
    if (track.judged) continue;
    const key = deckScore(state, track).key;
    const tied = bestKey !== null && key.every((value, index) => value === bestKey?.[index]);
    if (!best || !bestKey || betterDeck(key, bestKey) || (tied && track.comp.id < best.comp.id)) {
      best = track;
      bestKey = key;
    }
  }
  if (!best) throw new Error("no stored deck");
  return best;
}

function anyDeckFeatures(
  state: SimState,
  tracks: readonly DeckTrack[],
  target: DeckTrack,
  roundIndex: number,
  roundCount: number,
  leveledNaturally: boolean,
  sharedSeen: ReadonlySet<number>,
  sharedLast: ReadonlyMap<number, boolean>,
): number[] {
  const slots: number[] = [];
  for (let slot = 0; slot < ANY_DECK_SLOTS; slot += 1) {
    const track = tracks[slot];
    if (!track) {
      slots.push(0, 0, 0, 0, 0, 0);
      continue;
    }
    const snap = deckScore(state, track);
    slots.push(
      1,
      snap.carryProgress,
      snap.unitFraction,
      snap.strong ? 1 : 0,
      Math.max(0, track.guide.level - state.level) / 8,
      track.judged ? 0 : 1,
    );
  }
  const nextLevel = Math.min(10, state.level + 1);
  const baseNeed = state.level >= 10 ? 0 : (XP_TO_REACH[nextLevel] ?? 0);
  const need = state.cheaper ? Math.max(0, baseNeed - 2) : baseNeed;
  const xpProgress = need <= 0 ? 1 : Math.min(1, state.xp / need);
  const missingXp = Math.max(0, need - state.xp);
  const levelCost = state.level >= 10 ? 0 : Math.ceil(missingXp / XP_BUY_AMOUNT) * XP_BUY_GOLD;
  const carryCost = costOf(target.comp.carryId);
  const odds = (SHOP_ODDS_18[state.level] ?? SHOP_ODDS_18[10])?.[carryCost - 1] ?? 0;
  let needLevels = 0;
  let gotLevels = 0;
  for (const level of sharedSeen) {
    if (level >= target.guide.level) continue;
    needLevels += 1;
    if (sharedLast.get(level) === true) gotLevels += 1;
  }
  const features = [
    Math.min(3, state.gold / 50),
    state.level / 10,
    xpProgress,
    leveledNaturally ? 1 : 0,
    state.cheaper ? 1 : 0,
    !leveledNaturally && state.gold >= XP_BUY_GOLD && state.level < target.guide.level ? 1 : 0,
    levelCost / 40,
    state.gold >= 50 && state.gold - levelCost < 50 ? 1 : 0,
    state.gold >= 50 ? 1 : 0,
    state.gold >= 50 ? 1 : (state.gold % 10) / 10,
    Math.min(1, state.winStreak / 6),
    Math.min(1, state.lossStreak / 6),
    roundCount <= 1 ? 0 : (roundCount - 1 - roundIndex) / (roundCount - 1),
    Math.min(1, state.components.length / 8),
    tracks.indexOf(target) / ANY_DECK_SLOTS,
    needLevels === 0 ? 1 : gotLevels / needLevels,
    odds / 100,
    ...slots,
  ];
  if (features.length !== ANY_DECK_FEATURE_COUNT) throw new Error(`any-deck features ${features.length}`);
  return features;
}

/**
 * 한 판에서 저장된 상위 덱을 오간다.
 * 레벨마다 그때 노리던 덱의 강한 보드를 이정표로 두고, 가이드 단계에 아무 덱이나 끝나면 성공이다.
 * lockId가 있으면 그 덱만 산다.
 */
function playAnyDeck(rng: () => number, policy: DecisionPolicy | null, lockId: string | null): AnyDeckPlay {
  const comps = storedTopComps();
  if (comps.length === 0) throw new Error("no stored decks");
  if (comps.length > ANY_DECK_SLOTS) throw new Error(`too many stored decks ${comps.length}`);
  const tracks = tracksFor(comps);
  const lock = lockId ? (tracks.find((track) => track.comp.id === lockId) ?? null) : null;
  if (lockId && !lock) throw new Error(`unknown deck ${lockId}`);
  const horizon = Math.max(...tracks.map((track) => (lock && track !== lock ? -1 : track.end)));
  const horizonStage = ROUNDS[horizon]?.id;
  if (!horizonStage) throw new Error("missing horizon");
  const plan = shopRounds(horizonStage);
  const planIndex = new Map(plan.map((id, index) => [id, index]));
  const state = freshState();
  const encounter = ENCOUNTERS[pickWeighted(rng, ENCOUNTERS.map((row) => row.weight))] ?? ENCOUNTERS[0];
  if (!encounter) throw new Error("encounter table is empty");
  openEncounter(state, encounter.id, rng);
  const focus = lock ? [lock.comp] : comps;
  if (lock) sellJunk(state, lock.comp);
  else sellJunkAny(state, focus);
  const start = ROUNDS.findIndex((step) => step.id === "2-1");
  const sharedSeen = new Set<number>();
  const sharedLast = new Map<number, boolean>();
  const granted = new Set<string>();
  let lockedChain = false;
  let lastBuyer: DeckTrack | null = null;
  for (let index = 0; index < ROUNDS.length; index += 1) {
    const step = ROUNDS[index];
    if (!step) break;
    state.gold += baseGold(step.stage, step.round);
    const levelAtStart = state.level;
    state.xp += XP_PER_ROUND;
    levelUp(state);
    const leveledNaturally = state.level > levelAtStart;
    if (lock) sellJunk(state, lock.comp);
    else sellJunkAny(state, focus);
    const target = chooseDeck(state, tracks, lock);
    let pursued = target;
    if (step.kind === "carousel" && step.stage >= 2 && step.stage <= 4) giveCarousel(state, target.comp, rng);
    else if (step.kind !== "carousel") {
      const planned = planIndex.get(step.id);
      const hint = lock
        ? storedActionAt(lock.comp.id, step.id)
        : storedActionAt((lastBuyer ?? target).comp.id, step.id);
      const hinted = lastBuyer || lock ? hint : majorityAction(tracks, step.id);
      const action =
        policy && planned !== undefined
          ? asAction(
              policy({
                features: anyDeckFeatures(state, tracks, lastBuyer ?? target, planned, plan.length, leveledNaturally, sharedSeen, sharedLast),
                roundIndex: planned,
                roundCount: plan.length,
                stage: step.id,
                hint: hinted,
              }),
            )
          : hinted;
      const buyAs = (slots: readonly string[]) => (lock ? lock : buyerForShop(state, tracks, slots, lastBuyer?.comp.id ?? null));
      if (action === "level") {
        if (!leveledNaturally) buyOneLevel(state);
        const slots = rollShop(state, rng);
        pursued = buyAs(slots);
        buyShop(state, slots, pursued.comp, pursued.guide, "level");
      } else if (action === "reroll") {
        if (lock) rerollRound(state, rng, lock.comp, lock.guide);
        else pursued = rerollAny(state, rng, tracks, lastBuyer?.comp.id ?? null);
      } else {
        const slots = rollShop(state, rng);
        pursued = buyAs(slots);
        buyShop(state, slots, pursued.comp, pursued.guide, "save");
      }
      if (!lock) lastBuyer = pursued;
      remember(state, pursued.comp);
    }
    if (step.kind === "combat" || step.kind === "augment") {
      const win = rng() < 0.5;
      if (win) {
        state.winStreak += 1;
        state.lossStreak = 0;
      } else {
        state.lossStreak += 1;
        state.winStreak = 0;
      }
      state.gold += (win ? WIN_GOLD : 0) + streakGold(win ? state.winStreak : state.lossStreak);
    }
    const combatGold = step.kind === "combat" ? state.gold : null;
    state.gold += interestGold(state.gold);
    if (index >= start && index <= horizon) {
      if (lock) applyUnlocks(state, lock.comp, combatGold, granted);
      else {
        for (const track of tracks) {
          if (!track.judged) applyUnlocks(state, track.comp, combatGold, granted);
        }
      }
      if (state.level >= 4 && tracks.some((track) => !track.judged && state.level < track.guide.level)) {
        const field = fieldBoard(state, pursued.comp);
        const ok = milestoneBoardOk(pursued.comp, field.units, field.items, state.level);
        sharedSeen.add(state.level);
        sharedLast.set(state.level, ok);
      }
      for (const track of tracks) {
        if (track.judged || index !== track.end) continue;
        if (lock && track !== lock && track.end > lock.end) continue;
        const field = fieldBoard(state, track.comp);
        const ok = milestoneBoardOk(track.comp, field.units, field.items, state.level);
        const carry = state.owned[track.comp.carryId] ?? 0;
        const onBoard = field.units.some((unit) => unit.championId === track.comp.carryId);
        const finalOk = state.level >= track.guide.level && state.gold >= track.guide.minGold && carry >= track.guide.carryCopies && onBoard && ok;
        const levels = boardLevels(track.guide);
        const milestonesOk = levels.every((level) => sharedSeen.has(level) && sharedLast.get(level) === true);
        track.chain = milestonesOk && finalOk;
        track.judged = true;
        if (lock && track === lock) lockedChain = track.chain;
      }
      if (index === horizon) {
        return { any: tracks.some((track) => track.chain), finished: tracks.filter((track) => track.chain).map((track) => track.comp.id), lockedChain };
      }
    }
  }
  throw new Error("any-deck missed the horizon");
}

/** 세트 공용 시드. 고정 목표와 갈아타기 목표가 같은 400판을 본다. */
export function anyDeckSeed(setId: string, trial: number): number {
  return hashSeed(`any-deck:${setId}`) + trial * 997;
}

export function anyDeckAtTrial(setId: string, trial: number, policy: DecisionPolicy | null, lockId: string | null = null): AnyDeckPlay {
  return playAnyDeck(mulberry32(anyDeckSeed(setId, trial)), policy, lockId);
}

export function countAnyDeck(setId: string, policy: DecisionPolicy | null, trials = TRIALS, lockId: string | null = null): number {
  let hits = 0;
  for (let trial = 0; trial < trials; trial += 1) {
    if (anyDeckAtTrial(setId, trial, policy, lockId).any) hits += 1;
  }
  return hits;
}

export function chainAtSeed(comp: Comp, seed: number): boolean {
  const guide = guideFor(comp.id);
  const actions = (activeRoster?.actions ?? BEST_ACTIONS)[comp.id];
  if (!actions) throw new Error(`no stored actions for ${comp.id}`);
  return playTrial(comp, guide, actions, mulberry32(seed), false).chain;
}

export function countChain(comp: Comp, actions: readonly RoundAction[], trials: number): number {
  const guide = guideFor(comp.id);
  if (!actionsCover(comp.id, actions)) throw new Error(`${comp.id} actions do not cover ${guide.stage}`);
  const seed = hashSeed(comp.id);
  let hits = 0;
  for (let trial = 0; trial < trials; trial += 1) {
    const rng = mulberry32(seed + trial * 997);
    if (playTrial(comp, guide, actions, rng, false).chain) hits += 1;
  }
  return hits;
}

export function topSampledComps(): Comp[] {
  const comps = activeRoster?.comps ?? COMPS;
  return comps
    .filter((comp) => comp.games >= 200)
    .slice()
    .sort((a, b) => a.avgPlace - b.avgPlace || b.games - a.games || a.id.localeCompare(b.id))
    .slice(0, 3);
}

export function pathSignature(paths: readonly BuildPath[]) {
  return paths.map((path) => ({
    compId: path.compId,
    pathId: path.pathId,
    trials: path.trials,
    seed: path.seed,
    chainHits: path.chainHits,
    actions: path.actions.map((row) => `${row.stage}:${row.action}`).join(","),
    milestones: path.milestones.map((step) => ({
      stage: step.stage,
      level: step.level,
      kind: step.kind,
      hits: step.hits,
      priorHits: step.priorHits,
      hitsGivenPrior: step.hitsGivenPrior,
      strength: Math.round(step.strength * 1000),
      units: step.units.map((unit) => `${unit.championId}:${unit.copies}`).join(","),
      items: step.itemIds.join(","),
    })),
    ...(path.unlocks?.length
      ? { unlocks: path.unlocks.map((step) => `${step.championId}:${step.hits ?? "skip"}`).join(",") }
      : {}),
  }));
}

export function simulateBuildups(trials = TRIALS): BuildPath[] {
  if (!poolCountsMatch()) throw new Error("pool champion counts do not match the published table");
  const results: BuildPath[] = [];
  const comps = activeRoster ? activeRoster.comps : topSampledComps();
  for (const comp of comps) {
    const actions = (activeRoster?.actions ?? BEST_ACTIONS)[comp.id];
    if (!actions) throw new Error(`no stored actions for ${comp.id}`);
    results.push(runPath(comp, actions, trials));
  }
  return results;
}

export function publishedTablesHold(): boolean {
  const shopSums = Object.values(SHOP_ODDS_18).every((row) => row.reduce((sum, value) => sum + value, 0) === 100);
  const patternSum = AUGMENT_PATTERNS.reduce((sum, row) => sum + row.weight, 0);
  const encounterSum = ENCOUNTERS.reduce((sum, row) => sum + row.weight, 0);
  const carouselSum = CAROUSEL_STAGE_2_TO_4.reduce((sum, row) => sum + row.weight, 0);
  const xpToEight = [3, 4, 5, 6, 7, 8].reduce((sum, level) => sum + (XP_TO_REACH[level] ?? 0), 0);
  const packageSums = [10000, 10000, 10025, 10103];
  const packagesHold = [1, 2, 3, 4].every((stage, index) => {
    const rows = CREEP_PACKAGES[stage] ?? [];
    return rows.reduce((sum, row) => sum + row.weight, 0) === packageSums[index];
  });
  const orbsHold = Object.values(ORB_GRANTS).every((rows) => rows.reduce((sum, row) => sum + row.weight, 0) === 100);
  return shopSums && patternSum === 999 && encounterSum === 103 && carouselSum === 100 && packagesHold && orbsHold && xpToEight === 130 && COMPONENTS.length === 8 && COMPLETED.length === 36;
}
