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
  ARTIFACT_IDS,
  FRYING_PAN_ID,
  ORB_GRANTS,
  POOL_CHAMPIONS_18,
  POOL_COPIES_18,
  REROLL_GOLD,
  SELL_GOLD,
  SHOP_ODDS_18,
  SHOP_SLOTS_18,
  SPATULA_ID,
  ITEM_BENCH,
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
import { AUGMENT_OFFERS, type ItemGrant } from "../data/itemAugments.ts";
import { TRAIT_SIDE } from "../data/snapshot.ts";
import { itemSide } from "../data/guide.ts";
import { lateCapFor } from "../data/lateCaps.ts";
import { SET19_UNLOCKS } from "../data/set19Guides.ts";
import type { Comp } from "../data/types.ts";
import { bindField, fieldScore, milestoneBoardOk, milestoneBoardOkWithScore, resetField, starFactor, traitCounts } from "./fieldStrength.ts";
import { carryFallbackIds, storedTankItems, tankItemUnit } from "./gear.ts";
import { blocksNextLevel, levelEssential, protectedGold, stillWanted } from "./shopPolicy.ts";
import { assignRivals, type LobbyMode } from "./lobbyAssign.ts";
import { eliminationOrder, liveScore, lockedPlaceFit, LOBBY_START_HP, pairAlive, playerDamage, winProbability, type LiveBoard } from "./lobbyHealth.ts";
import { ensemblePlace, lobbyExcludeKey, pseudoPlace, STAGE_MARKS, type ScoreMode, type ScoreSet } from "./pseudoScore.ts";
import { hyperpopAction, hyperpopPins, openersFor } from "./unlockPlan.ts";
import { altsFor, carrySwaps, tankSwaps } from "./altItems.ts";
import { classifyItemMiss, type ItemMiss } from "./itemMiss.ts";
import { heldOpensThisLoot, reforgeBatch, rollSameKind, wearRole } from "./itemTools.ts";
import { ANVIL_OFFERS, craftSaveFor, JHIN_PART_ROUNDS, SHOP_RULES } from "./shopRules.ts";

export { ANVIL_OFFERS };
import {
  LULU_CASTS,
  LULU_TRAIT_COMBATS,
  SERAPHINE_DEADLINE,
  SERAPHINE_REROLLS,
  TEEMO_HYPE,
  TEEMO_TRAIT_COMBATS,
  THRESH_CAPTIVATE_SECONDS,
  THRESH_TRAIT_COMBATS,
  TRISTANA_KILLS,
  TRISTANA_TRAIT_COMBATS,
  captivateSeconds,
  hyperpopCasts,
  hyperpopHype,
  hyperpopKills,
  shopWeight,
  stageBefore,
  withRightmost,
} from "./unlockProgress.ts";

export const TRIALS = 400;

export const SHOP_ACTIONS = ["reroll", "level", "save", "split"] as const;

export type ShopAction = (typeof SHOP_ACTIONS)[number];

export type RoundAction = { stage: string; action: ShopAction };

/** A published unlock the shop trial can actually see. Anything else stays a quoted step. */
export type UnlockCheck =
  | { kind: "holder"; unitId: string; copies: number; items: number }
  | { kind: "trait-items"; traits: readonly string[]; items: number }
  | { kind: "component"; componentId: string; holders: readonly string[] }
  | { kind: "gold"; gold: number }
  | { kind: "front" }
  | { kind: "non-unique-traits"; count: number }
  | { kind: "streak"; winStreak: number; lossStreak: number };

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
const ACTIONS: readonly ShopAction[] = SHOP_ACTIONS;

type SimChampion = { id: string; cost: number; shopGold?: number; traits: readonly string[] };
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

const NO_SIDES: { readonly damage: boolean; readonly tank: boolean } = { damage: false, tank: false };
const SET19_UNLOCK_SET: ReadonlySet<string> = new Set(SET19_UNLOCKS);
let champById = new Map<string, SimChampion>(CHAMPIONS.map((unit) => [unit.id, unit]));
let champSides = new Map<string, { readonly damage: boolean; readonly tank: boolean }>();
let traitById = new Map<string, SimTrait>(TRAITS.map((trait) => [trait.id, trait]));
let itemById = new Map<string, SimItem>(ITEMS.map((item) => [item.id, item]));
let COMPONENTS = ITEMS.filter((item) => item.kind === "component" && !item.id.includes("Spatula") && !item.id.includes("FryingPan")).map((item) => item.id).sort();
let COMPLETED: string[] = [];
let compTraits = new Map<string, Set<string>>();
let unlocksByComp = new Map<string, UnlockDef[]>();
const lateCapAddCache = new Map<string, ReadonlySet<string>>();
const lateCapDropCache = new Map<string, ReadonlySet<string>>();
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

function priceOf(id: string): number {
  const unit = champById.get(id);
  if (!unit) throw new Error(`unknown champion ${id}`);
  return unit.shopGold ?? unit.cost;
}

function lateCapAddSet(comp: Comp): ReadonlySet<string> {
  const cached = lateCapAddCache.get(comp.id);
  if (cached) return cached;
  const cap = lateCapFor(comp.id);
  const set = new Set<string>();
  if (cap) {
    for (const opt of cap.capOptions) {
      for (const id of opt.addIds) set.add(id);
    }
  }
  if (comp.id.startsWith("s19-")) {
    set.add("DA_Smeech19");
    set.add("DA_Rakan19");
  }
  lateCapAddCache.set(comp.id, set);
  return set;
}

function lateCapDropSet(comp: Comp): ReadonlySet<string> {
  const cached = lateCapDropCache.get(comp.id);
  if (cached) return cached;
  const cap = lateCapFor(comp.id);
  const set = new Set<string>();
  if (cap) {
    for (const opt of cap.capOptions) {
      for (const id of opt.dropIds) set.add(id);
    }
  }
  lateCapDropCache.set(comp.id, set);
  return set;
}

function shares(comp: Comp, id: string): boolean {
  return champById.get(id)?.traits.some((trait) => traitsOf(comp).has(trait)) ?? false;
}

function unitSides(id: string): { readonly damage: boolean; readonly tank: boolean } {
  return champSides.get(id) ?? NO_SIDES;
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
  unlocksByComp = new Map();
  const champions = roster?.champions ?? CHAMPIONS;
  const traits = roster?.traits ?? TRAITS;
  const items = roster?.items ?? ITEMS;
  const tSides = roster?.traitSide ?? TRAIT_SIDE;
  champById = new Map(champions.map((unit) => [unit.id, unit]));
  const nextSides = new Map<string, { readonly damage: boolean; readonly tank: boolean }>();
  for (const unit of champions) {
    let damage = false;
    let tank = false;
    for (const trait of unit.traits) {
      const side = tSides[trait];
      if (side === "damage") damage = true;
      else if (side === "tank") tank = true;
    }
    nextSides.set(unit.id, { damage, tank });
  }
  champSides = nextSides;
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
  const table = SELL_GOLD[cost] ?? (cost > 1 ? [0, cost, 3 * cost - 1, 9 * cost - 1] : [0, 1, 3, 9]);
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
  if (action === "split") return "리롤 후 레벨";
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
  /** Gold paid for units, XP, and paid rerolls. Income is not subtracted. */
  spent: number;
  /** Paid 2-gold refreshes. The free shop each round is not included. */
  rerolls: number;
  /** Component Buffet: a later component from the eight becomes a component anvil. */
  buffet: boolean;
  /** Tiers for 2-1, 3-2, and 4-2. Null until item grants roll them. */
  augmentTiers: readonly ["Silver" | "Gold" | "Prismatic", "Silver" | "Gold" | "Prismatic", "Silver" | "Gold" | "Prismatic"] | null;
  augmentIndex: number;
  /** Levels already given a Caretaker anvil. */
  levelAnvils: number[];
  pending: GrantPending[];
  /** Components already given by Component Quest, so the next one is a different one. */
  questSeen: string[];
  /** Unlock units added to this trial's shop, in unlock order. */
  shopExtra: string[];
  /** Rightmost-slot guarantees still waiting for the next rollShop. */
  guarantee: string[];
  /** Stage id when the unit unlocked into the shop. Empty when the flag is off. */
  unlockedStage: Record<string, string>;
  captivate: number;
  casts: number;
  kills: number;
  hype: number;
  /** Paid rerolls before 2-4. Seraphine's quest, not the lifetime reroll counter. */
  seraphineRerolls: number;
  /** Player combats with Classical at its 2-piece breakpoint. Used when unlockPath is on. */
  classicalRounds: number;
  /** Player combats with Hyperpop at its 2-piece breakpoint. Used when hyperpopUnlock is on. */
  hyperpopRounds: number;
  /** Round id of the shop currently being rolled. Recording only. */
  shopStage: string;
  /** Round id of the loop currently playing. The Jhin glove-bow window reads this. */
  roundId: string;
  /** The guarantee rollShop just tried to place. Recording only. */
  lastPromise: { id: string; placed: boolean } | null;
  /** One row per guaranteed shop. Recording only. It does not change what is bought. */
  promiseShops: PromiseShop[];
  /**
   * Components received, items combined from those components, and completed items
   * that did not consume components. Null unless the trial is diagnosing a miss.
   * Nothing in the shop reads this.
   */
  itemTrace: ItemTrace | null;
  /** Reforgers in hand. Granted only while itemReforge is on. */
  reforgers: number;
  /** Magnetic removers in hand. Granted only while itemRemover is on. */
  removers: number;
  /** Completed items still on a temporary holder. They do not fill the finish until a remover moves them. */
  away: string[];
  /** Item ids the previous reforger replaced. The next roll cannot return these. */
  reforgeBan: string[];
  /** Anvils waiting for a later carousel or creep. Empty while holdAnvil is off. */
  held: HeldAnvil[];
  /** How many carousel or creep drops this trial has already started. */
  lootEpoch: number;
  /** True inside 8-player health lobbies (enabling post-completion Level 9/10 cap & 4-cost 3★ scouting). */
  inLobby: boolean;
};

type HeldAnvil = { kind: "component" | "completed"; epoch: number; pool?: readonly Comp[] };

type ItemTrace = {
  received: string[];
  crafted: string[];
  granted: string[];
};

type PromiseShop = {
  stage: string;
  id: string;
  placed: boolean;
  rightmost: boolean;
  gold: number;
  level: number;
  action: string;
  floor: number;
  bought: boolean;
  reason: string;
};

type GrantPending =
  | { kind: "level-anvil"; levels: number[]; since: number }
  | { kind: "at-level"; level: number; grant: ItemGrant }
  | { kind: "after-combats"; left: number; grant: ItemGrant }
  | { kind: "next-rounds"; left: number; grant: ItemGrant }
  | { kind: "win-components"; left: number };

function freshState(sharedPool?: Record<string, number>): SimState {
  return {
    gold: 0,
    xp: 0,
    level: START_LEVEL,
    cheaper: false,
    pool: sharedPool ?? { ...initialPool },
    owned: {},
    components: [],
    completed: [],
    winStreak: 0,
    lossStreak: 0,
    kept: [],
    componentPool: Object.fromEntries(COMPONENTS.map((id) => [id, 1])),
    spent: 0,
    rerolls: 0,
    buffet: false,
    augmentTiers: null,
    augmentIndex: 0,
    levelAnvils: [],
    pending: [],
    questSeen: [],
    shopExtra: [],
    guarantee: [],
    unlockedStage: {},
    captivate: 0,
    casts: 0,
    kills: 0,
    hype: 0,
    seraphineRerolls: 0,
    classicalRounds: 0,
    hyperpopRounds: 0,
    shopStage: "",
    roundId: "",
    lastPromise: null,
    promiseShops: [],
    itemTrace: null,
    reforgers: 0,
    removers: 0,
    away: [],
    reforgeBan: [],
    held: [],
    lootEpoch: 0,
    inLobby: false,
  };
}

function traceItem(state: SimState, kind: keyof ItemTrace, id: string) {
  state.itemTrace?.[kind].push(id);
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

function shopIdsOfCost(state: SimState, cost: number): readonly string[] {
  const base = poolIdsByCost[cost] ?? [];
  if (!SHOP_RULES.unlockShop || state.shopExtra.length === 0) return base;
  const extra = state.shopExtra.filter((id) => costOf(id) === cost && !base.includes(id));
  return extra.length > 0 ? [...base, ...extra] : base;
}

const scratchShopIds: string[] = [];
const scratchShopWeights: number[] = [];

function randomOfCost(state: SimState, rng: () => number, cost: number): string | null {
  const all = shopIdsOfCost(state, cost);
  let len = 0;
  let total = 0;
  for (let i = 0; i < all.length; i += 1) {
    const id = all[i]!;
    const count = state.pool[id] ?? 0;
    if (count <= 0) continue;
    const w = shopWeight(count, Boolean(state.unlockedStage[id]), state.owned[id] ?? 0);
    scratchShopIds[len] = id;
    scratchShopWeights[len] = w;
    total += w;
    len += 1;
  }
  if (len === 0) return null;
  let roll = rng() * total;
  for (let index = 0; index < len; index += 1) {
    roll -= scratchShopWeights[index] ?? 0;
    if (roll < 0) return scratchShopIds[index] ?? null;
  }
  return scratchShopIds[len - 1] ?? null;
}

function openEncounter(state: SimState, encounterId: string, rng: () => number, comp?: Comp, pool?: readonly Comp[]) {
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
  // Codex, read 2026-12-04 KST: https://tftcodex.com/tools/rules.html (page dated 25 Sep 2026, patch 18.3 files).
  // "Start with a completed item anvil." "Start with 2 component anvils."
  // Item Forge ("2 completed item anvils") and Emblem Ensemble ("3 random emblems") stay ungranted.
  if (!SHOP_RULES.itemGrants || !comp) return;
  if (encounterId === "completed-anvil") takeCompletedAnvil(state, comp, rng, pool);
  if (encounterId === "component-anvils") {
    takeComponentAnvil(state, comp, rng, pool);
    takeComponentAnvil(state, comp, rng, pool);
  }
}

function sellJunk(state: SimState, comp: Comp) {
  const capAdd = state.inLobby ? lateCapAddSet(comp) : null;
  for (const id of Object.keys(state.owned)) {
    if (shares(comp, id) || (capAdd != null && capAdd.has(id))) continue;
    const copies = state.owned[id] ?? 0;
    state.gold += sellValue(priceOf(id), copies);
    const key = poolKey(id);
    state.pool[key] = (state.pool[key] ?? 0) + copies;
    delete state.owned[id];
  }
}

/** Cores, then the stored tank items, then the carry's next stored items. No second copy, and no item that list does not already name. */
function targetIds(comp: Comp): string[] {
  const alts = SHOP_RULES.altItems
    ? [...carrySwaps(comp.id).flatMap((row) => row.accept), ...tankSwaps(comp.id).flatMap((row) => row.accept)]
    : [];
  const ids = [...comp.carryItems, ...storedTankItems(comp), ...carryFallbackIds(comp), ...alts];
  const seen = new Set<string>();
  const targets: string[] = [];
  for (const id of ids) {
    if (seen.has(id) || !itemById.get(id)?.recipe) continue;
    seen.add(id);
    targets.push(id);
  }
  return targets;
}

type CarryPick = { id: string; core: boolean; index: number };

function carryPicks(comp: Comp): CarryPick[] {
  const picks: CarryPick[] = [];
  const seen = new Set<string>();
  const push = (id: string, core: boolean, index: number) => {
    if (seen.has(id)) return;
    seen.add(id);
    picks.push({ id, core, index });
  };
  comp.carryItems.forEach((id, index) => push(id, true, index));
  carryFallbackIds(comp).forEach((id, index) => push(id, false, index));
  if (SHOP_RULES.altItems) {
    for (const row of carrySwaps(comp.id)) row.accept.forEach((id, index) => push(id, false, 50 + index));
  }
  return picks;
}

function haveCopy(completed: readonly string[], id: string, used: readonly string[]): boolean {
  return completed.includes(id) && !used.includes(id);
}

/** One completed item for this stored slot: the stored item, or a guide substitute when that flag is on. */
function slotFilled(comp: Comp, completed: readonly string[], itemId: string, kind: "carry" | "tank", used: readonly string[]): string | null {
  if (haveCopy(completed, itemId, used)) return itemId;
  if (!SHOP_RULES.altItems) return null;
  for (const alt of altsFor(comp.id, itemId, kind)) {
    if (haveCopy(completed, alt, used)) return alt;
  }
  return null;
}

/** Item half of the finish, with no board check. The unit gate stays outside this. */
function storedItemsReady(comp: Comp, completed: readonly string[]): boolean {
  const carryIds: string[] = [];
  for (const id of comp.carryItems) {
    const filled = slotFilled(comp, completed, id, "carry", carryIds);
    if (filled) carryIds.push(filled);
  }
  if (carryIds.length < 3) {
    for (const id of carryFallbackIds(comp)) {
      if (carryIds.length >= 3) break;
      if (haveCopy(completed, id, carryIds)) carryIds.push(id);
    }
  }
  const wanted = storedTankItems(comp);
  const tankIds: string[] = [];
  for (const id of wanted) {
    if (comp.carryItems.includes(id)) continue;
    const filled = slotFilled(comp, completed, id, "tank", [...carryIds, ...tankIds]);
    if (filled) tankIds.push(filled);
  }
  return carryIds.length === 3 && (wanted.length === 0 || tankIds.length === wanted.length);
}

function payCraft(bag: string[], completed: readonly string[], id: string): boolean {
  if (completed.includes(id)) return true;
  const recipe = itemById.get(id)?.recipe;
  if (!recipe) return false;
  const trial = bag.slice();
  if (consumeRecipe(trial, recipe) < 2) return false;
  bag.splice(0, bag.length, ...trial);
  return true;
}

function pickKey(trio: readonly CarryPick[]): number[] {
  const cores = trio.filter((row) => row.core).map((row) => row.index);
  const falls = trio.filter((row) => !row.core).map((row) => row.index);
  const score = (values: number[]) => {
    const padded = values.slice(0, 3);
    while (padded.length < 3) padded.push(100);
    return padded.map((value) => 100 - value);
  };
  return [cores.length, ...score(cores), ...score(falls)];
}

/**
 * Completed items to combine from the held components.
 * Null while those components cannot finish the carry's 3 slots and the stored tank items.
 * A missing core is filled only from the carry's stored table, in that table's order.
 * No second copy, and no item those lists do not already name.
 */
export function slamWhenReady(components: readonly string[], completed: readonly string[], comp: Comp): string[] | null {
  const picks = carryPicks(comp);
  if (picks.length < 3) return null;
  const tanks = storedTankItems(comp);
  let best: CarryPick[] | null = null;
  let bestKey: number[] | null = null;
  let bestPaid: string[] | null = null;
  for (let i = 0; i < picks.length; i += 1) {
    for (let j = i + 1; j < picks.length; j += 1) {
      for (let k = j + 1; k < picks.length; k += 1) {
        const trio = [picks[i]!, picks[j]!, picks[k]!];
        const carryIds = trio.map((row) => row.id);
        if (tanks.some((id) => carryIds.includes(id))) continue;
        const bag = components.slice();
        const owned = completed.slice();
        let payable = true;
        for (const id of carryIds) {
          if (!payCraft(bag, owned, id)) {
            payable = false;
            break;
          }
          if (!owned.includes(id)) owned.push(id);
        }
        if (payable) {
          for (const id of tanks) {
            if (owned.includes(id) || payCraft(bag, owned, id)) {
              if (!owned.includes(id)) owned.push(id);
              continue;
            }
            const alt = SHOP_RULES.altItems ? altsFor(comp.id, id, "tank").find((candidate) => !owned.includes(candidate) && !carryIds.includes(candidate) && payCraft(bag, owned, candidate)) : undefined;
            if (!alt) {
              payable = false;
              break;
            }
            if (!owned.includes(alt)) owned.push(alt);
          }
        }
        if (!payable || !storedItemsReady(comp, owned)) continue;
        const key = pickKey(trio);
        if (!bestKey || betterKey(key, bestKey)) {
          best = trio;
          bestKey = key;
          bestPaid = owned.filter((id) => !completed.includes(id));
        }
      }
    }
  }
  if (!best || !bestPaid) return null;
  return bestPaid;
}

/**
 * One payable stored item at a time.
 * Carry cores come first, then the carry table's next items until 3 slots are filled, then stored tank items.
 * An item those lists do not name is not combined.
 */
function replacedSlot(comp: Comp, itemId: string): string | null {
  for (const row of [...carrySwaps(comp.id), ...tankSwaps(comp.id)]) {
    if (row.accept.includes(itemId)) return row.insteadOf;
  }
  return null;
}

/** True when this craft would take a component an unfinished core or stored tank still needs. The slot this item replaces is not protected. */
function stealsNeed(comp: Comp, itemId: string, bag: readonly string[], owned: readonly string[]): boolean {
  const recipe = itemById.get(itemId)?.recipe;
  if (!recipe) return true;
  const replaced = replacedSlot(comp, itemId);
  const trial = bag.slice();
  if (consumeRecipe(trial, recipe) < 2) return true;
  const protectedIds = [
    ...comp.carryItems.filter((id) => id !== replaced),
    ...storedTankItems(comp).filter((id) => !comp.carryItems.includes(id) && id !== replaced),
  ];
  for (const id of protectedIds) {
    if (owned.includes(id)) continue;
    const need = itemById.get(id)?.recipe;
    if (!need) continue;
    for (const part of need) {
      if (!recipe.includes(part)) continue;
      const still = need.filter((piece) => piece === part).length;
      const left = trial.filter((piece) => piece === part).length;
      if (left < still) return true;
    }
  }
  return false;
}

export function slamStaged(components: readonly string[], completed: readonly string[], comp: Comp): string[] | null {
  const bag = components.slice();
  const owned = completed.slice();
  const made: string[] = [];
  const cores = comp.carryItems.filter((id) => itemById.get(id)?.recipe);
  const fallbacks = carryFallbackIds(comp).filter((id) => !cores.includes(id) && itemById.get(id)?.recipe);
  const tanks = storedTankItems(comp).filter((id) => !cores.includes(id) && itemById.get(id)?.recipe);
  const altCarry = SHOP_RULES.altItems
    ? carrySwaps(comp.id).flatMap((row) => row.accept).filter((id) => itemById.get(id)?.recipe && !cores.includes(id) && !fallbacks.includes(id))
    : [];
  const altTanks = SHOP_RULES.altItems
    ? tankSwaps(comp.id).flatMap((row) => row.accept).filter((id) => itemById.get(id)?.recipe && !cores.includes(id) && !tanks.includes(id) && !altCarry.includes(id))
    : [];
  let moved = true;
  while (moved) {
    moved = false;
    const carrySlots = [...cores, ...fallbacks, ...altCarry].filter((id) => owned.includes(id)).length;
    const fillers = carrySlots >= 3 ? [] : [...fallbacks, ...altCarry];
    const order = [...cores, ...fillers, ...tanks, ...altTanks];
    for (const id of order) {
      if (owned.includes(id)) continue;
      const replaced = replacedSlot(comp, id);
      if (replaced && (owned.includes(replaced) || altsFor(comp.id, replaced, comp.carryItems.includes(replaced) ? "carry" : "tank").some((alt) => owned.includes(alt)))) continue;
      const extra = !cores.includes(id) && !tanks.includes(id);
      if (extra && craftSaveFor(comp.id) && stealsNeed(comp, id, bag, owned)) continue;
      if (extra && !craftSaveFor(comp.id) && replaced && stealsNeed(comp, id, bag, owned)) continue;
      if (!payCraft(bag, owned, id)) continue;
      owned.push(id);
      made.push(id);
      moved = true;
      break;
    }
  }
  return made.length > 0 ? made : null;
}

/** The unit that has to be on the field for the stored tank items. */
export function finishTankId(comp: Comp): string | null {
  if (!SHOP_RULES.stagedCraft) return tankItemUnit(comp);
  return comp.tankId ? comp.tankId : null;
}

/** Hold components. The staged rule combines one payable stored item at a time. Off, the whole finish has to be payable. */
function craft(state: SimState, comp: Comp) {
  const plan = SHOP_RULES.stagedCraft
    ? slamStaged(state.components, state.completed, comp)
    : slamWhenReady(state.components, state.completed, comp);
  if (!plan?.length) return;
  const bag = state.components.slice();
  const made: string[] = [];
  for (const id of plan) {
    const recipe = itemById.get(id)?.recipe;
    if (!recipe) return;
    const trial = bag.slice();
    if (consumeRecipe(trial, recipe) < 2) return;
    bag.splice(0, bag.length, ...trial);
    made.push(id);
  }
  state.components = bag;
  for (const id of made) {
    state.completed.push(id);
    traceItem(state, "crafted", id);
    parkCrafted(state, comp, id);
  }
}

/** A slammed item sits on a holder. The final carry or tank can wear it immediately. Otherwise it waits for a remover. */
function parkCrafted(state: SimState, comp: Comp, id: string) {
  if (!SHOP_RULES.itemRemover) return;
  const role = wearRole(comp, id);
  if (role === "carry" && (state.owned[comp.carryId] ?? 0) === 0) state.away.push(id);
  if (role === "tank") {
    const tank = finishTankId(comp);
    if (!tank || (state.owned[tank] ?? 0) === 0) state.away.push(id);
  }
}

/**
 * One remover unequips the temporary holder.
 * Carry items move once the carry is owned. Tank items move once the tank is owned.
 * Until then the item stays out of the finish gate.
 */
function tryRelocate(state: SimState, comp: Comp) {
  if (!SHOP_RULES.itemRemover || state.away.length === 0 || state.removers < 1) return;
  const carryOwned = (state.owned[comp.carryId] ?? 0) > 0;
  const tank = finishTankId(comp);
  const tankOwned = Boolean(tank && (state.owned[tank] ?? 0) > 0);
  let moved = false;
  state.away = state.away.filter((id) => {
    const role = wearRole(comp, id);
    if (role === "carry" && carryOwned) {
      moved = true;
      return false;
    }
    if (role === "tank" && tankOwned) {
      moved = true;
      return false;
    }
    return true;
  });
  if (moved) state.removers -= 1;
}

function visibleCompleted(state: SimState): string[] {
  if (!SHOP_RULES.itemRemover || state.away.length === 0) return state.completed;
  const away = state.away.slice();
  return state.completed.filter((id) => {
    const index = away.indexOf(id);
    if (index < 0) return true;
    away.splice(index, 1);
    return false;
  });
}

function finishBag(state: SimState, comp: Comp): readonly string[] {
  tryRelocate(state, comp);
  return visibleCompleted(state);
}

/** Identical components share a slot. Removers share one slot and reforgers share one. Completed items and anvils do not. */
function itemSlots(state: SimState): number {
  return (
    new Set(state.components).size +
    state.completed.length +
    state.held.length +
    (state.reforgers > 0 ? 1 : 0) +
    (state.removers > 0 ? 1 : 0)
  );
}

function replaceOne(items: string[], from: string, to: string): boolean {
  const index = items.indexOf(from);
  if (index < 0) return false;
  items.splice(index, 1, to);
  return true;
}

const GLOVES = "DA_ThiefsGloves";

function drawComponent(state: SimState, rng: () => number, comp: Comp, pool?: readonly Comp[]): string | null {
  if (state.buffet) {
    takeComponentAnvil(state, comp, rng, pool);
    return null;
  }
  const ids = COMPONENTS.filter((id) => (state.componentPool[id] ?? 0) > 0);
  if (!ids.length) return null;
  const index = pickWeighted(rng, ids.map((id) => state.componentPool[id] ?? 0));
  const id = ids[index];
  if (!id) return null;
  state.componentPool[id] = (state.componentPool[id] ?? 0) - 1;
  state.components.push(id);
  traceItem(state, "received", id);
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

/** Combine held components into this comp's stored recipes, in that same order. */
function assembled(components: readonly string[], completed: readonly string[], comp: Comp): { done: string[]; bag: string[] } {
  const bag = components.slice();
  const done = completed.slice();
  let moved = true;
  while (moved) {
    moved = false;
    for (const id of targetIds(comp)) {
      if (done.includes(id)) continue;
      const replaced = SHOP_RULES.altItems ? replacedSlot(comp, id) : null;
      if (replaced && (done.includes(replaced) || altsFor(comp.id, replaced, comp.carryItems.includes(replaced) ? "carry" : "tank").some((alt) => done.includes(alt)))) continue;
      const recipe = itemById.get(id)?.recipe;
      if (!recipe || consumeRecipe(bag.slice(), recipe) < 2) continue;
      consumeRecipe(bag, recipe);
      done.push(id);
      moved = true;
      break;
    }
  }
  return { done, bag };
}

/**
 * Cores, then stored tank items, then parts of those, then the carry table's next items.
 * A finished core still outranks a fallback. A tank item the comp does not store adds nothing.
 */
function itemOutcome(components: readonly string[], completed: readonly string[], comp: Comp): number[] {
  const { done, bag } = assembled(components, completed, comp);
  const tanks = storedTankItems(comp);
  const fallbacks = carryFallbackIds(comp).filter((id) => !comp.carryItems.includes(id) && !tanks.includes(id));
  const carryScore = SHOP_RULES.altItems ? comp.carryItems.filter((id) => slotFilled(comp, done, id, "carry", [])).length : countDone(comp.carryItems, done);
  const tankScore = SHOP_RULES.altItems
    ? storedTankItems(comp).filter((id) => !comp.carryItems.includes(id) && slotFilled(comp, done, id, "tank", [])).length
    : countDone(tanks, done);
  return [
    carryScore,
    tankScore,
    countParts(comp.carryItems, done, bag),
    countParts(tanks, done, bag),
    countDone(fallbacks, done),
    countParts(fallbacks, done, bag),
  ];
}

/**
 * How close this comp is to its item finish with the items already held.
 * A full finish (3 carry slots, then every stored tank item) outranks a longer partial list.
 * Missing cores are filled only from the carry table's next items. No other item is added.
 */
function progressKey(comp: Comp, components: readonly string[], completed: readonly string[]): number[] {
  const { done } = assembled(components, completed, comp);
  const cores = comp.carryItems.filter((id) => done.includes(id));
  const fallbacks = carryFallbackIds(comp).filter((id) => !comp.carryItems.includes(id) && done.includes(id));
  const carryIds = [...cores, ...fallbacks];
  if (SHOP_RULES.altItems && carryIds.length < 3) {
    for (const row of carrySwaps(comp.id)) {
      if (done.includes(row.insteadOf)) continue;
      for (const alt of row.accept) {
        if (carryIds.length >= 3) break;
        if (done.includes(alt) && !carryIds.includes(alt)) carryIds.push(alt);
      }
    }
  }
  const carryShown = carryIds.slice(0, 3);
  const wanted = storedTankItems(comp);
  const tankIds = wanted.filter((id) => done.includes(id) && !carryShown.includes(id));
  if (SHOP_RULES.altItems) {
    for (const id of wanted) {
      if (done.includes(id) || comp.carryItems.includes(id)) continue;
      const alt = altsFor(comp.id, id, "tank").find((candidate) => done.includes(candidate) && !carryShown.includes(candidate) && !tankIds.includes(candidate));
      if (alt) tankIds.push(alt);
    }
  }
  const carryDone = carryShown.length === 3;
  const tankDone = wanted.length === 0 || tankIds.length === wanted.length;
  return [carryDone && tankDone ? 1 : 0, carryShown.length, tankIds.length, ...itemOutcome(components, completed, comp)];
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

function bestProgress(comps: readonly Comp[], components: readonly string[], completed: readonly string[]): number[] {
  let best: number[] | null = null;
  for (const comp of comps) {
    const key = progressKey(comp, components, completed);
    if (!best || betterKey(key, best)) best = key;
  }
  return best ?? [];
}

/** First offer wins a tie. The deck list is already ranked, so a tied deck keeps the earlier one. */
function pickOffer(
  comps: readonly Comp[],
  kind: "component" | "completed",
  offers: readonly string[],
  components: readonly string[],
  completed: readonly string[],
): string | null {
  let best: string | null = null;
  let bestKey: number[] | null = null;
  for (const id of offers) {
    const key =
      kind === "component"
        ? bestProgress(comps, [...components, id], completed)
        : bestProgress(comps, components, [...completed, id]);
    if (!bestKey || betterKey(key, bestKey)) {
      best = id;
      bestKey = key;
    }
  }
  return best;
}

/** Components still missing from these recipes, in list order. Copies already in the bag are spent first. */
function missingParts(itemIds: readonly string[], completed: readonly string[], bag: readonly string[]): string[] {
  const have = bag.slice();
  const missing: string[] = [];
  for (const id of itemIds) {
    if (completed.includes(id)) continue;
    const recipe = itemById.get(id)?.recipe;
    if (!recipe) continue;
    for (const part of recipe) {
      const index = have.indexOf(part);
      if (index >= 0) have.splice(index, 1);
      else if (COMPONENTS.includes(part)) missing.push(part);
    }
  }
  return missing;
}

/**
 * 82% and 15% carousel pick.
 * A missing carry-core component comes before a fallback component, and that comes before a tank component.
 * The 3% row does not use this. It stays a uniform draw from the eight.
 */
export function chooseCoreFirst(comp: Comp, bag: readonly string[], completed: readonly string[]): string {
  const coreMissing = missingParts(comp.carryItems, completed, bag);
  if (coreMissing[0]) return coreMissing[0];
  const openSlots = Math.max(0, 3 - comp.carryItems.filter((id) => completed.includes(id)).length);
  const fallbacks: string[] = [];
  for (const id of carryFallbackIds(comp)) {
    if (comp.carryItems.includes(id) || completed.includes(id)) continue;
    if (fallbacks.length >= openSlots) break;
    fallbacks.push(id);
  }
  const fallbackMissing = missingParts(fallbacks, completed, bag);
  if (fallbackMissing[0]) return fallbackMissing[0];
  const tankMissing = missingParts(
    storedTankItems(comp).filter((id) => !comp.carryItems.includes(id)),
    completed,
    bag,
  );
  if (tankMissing[0]) return tankMissing[0];
  return chooseFor([comp], bag, completed);
}

/**
 * 82/15 carousel pick while gapCarousel is on.
 * The component the unfinished cores and stored tanks are shortest on, then the core-first pick.
 * Ties keep the component list order. This does not draw a new random number.
 */
export function chooseGap(comp: Comp, bag: readonly string[], completed: readonly string[]): string {
  const ids = [...comp.carryItems, ...storedTankItems(comp).filter((id) => !comp.carryItems.includes(id))];
  const have = bag.slice();
  const need = new Map<string, number>();
  for (const id of ids) {
    if (completed.includes(id)) continue;
    const recipe = itemById.get(id)?.recipe;
    if (!recipe) continue;
    for (const part of recipe) {
      const index = have.indexOf(part);
      if (index >= 0) have.splice(index, 1);
      else if (COMPONENTS.includes(part)) need.set(part, (need.get(part) ?? 0) + 1);
    }
  }
  let best = "";
  let bestDeficit = 0;
  for (const id of COMPONENTS) {
    const deficit = need.get(id) ?? 0;
    if (deficit > bestDeficit) {
      best = id;
      bestDeficit = deficit;
    }
  }
  return best || chooseCoreFirst(comp, bag, completed);
}

const JHIN_DECK = "s19-classical-jhin";
const JHIN_GLOVE = "DA_Component_SparringGloves";
const JHIN_BOW = "DA_Component_RecurveBow";

/** Glove, then bow, when an unfinished Jhin BIS item still needs that component inside the window. */
function jhinPartOrder(comp: Comp, bag: readonly string[], completed: readonly string[], roundId: string): readonly string[] {
  if (!SHOP_RULES.jhinGloveBow || comp.id !== JHIN_DECK || !JHIN_PART_ROUNDS.has(roundId)) return [];
  const ids = [...comp.carryItems, ...storedTankItems(comp).filter((id) => !comp.carryItems.includes(id))];
  const missing = missingParts(ids, completed, bag);
  const order: string[] = [];
  if (missing.includes(JHIN_GLOVE)) order.push(JHIN_GLOVE);
  if (missing.includes(JHIN_BOW)) order.push(JHIN_BOW);
  return order;
}

/**
 * Carousel 82/15 pick. The Jhin glove-bow window comes first and does not draw a new number.
 * The 3% row does not use this.
 */
export function chooseCarouselComponent(comp: Comp, bag: readonly string[], completed: readonly string[], roundId: string): string {
  const preferred = jhinPartOrder(comp, bag, completed, roundId)[0];
  if (preferred) return preferred;
  if (SHOP_RULES.gapCarousel) return chooseGap(comp, bag, completed);
  if (SHOP_RULES.coreCarousel) return chooseCoreFirst(comp, bag, completed);
  return chooseFor([comp], bag, completed);
}

function chooseFor(comps: readonly Comp[], bag: readonly string[], completed: readonly string[]): string {
  let best = "";
  let bestKey: number[] | null = null;
  for (const id of COMPONENTS) {
    const key = bestProgress(comps, [...bag, id], completed);
    if (!bestKey || betterKey(key, bestKey)) {
      best = id;
      bestKey = key;
    }
  }
  return best;
}

/** Component anvil pick. The Jhin window takes a glove, then a bow, only when that part was offered. */
export function pickComponentAnvil(
  comp: Comp,
  offers: readonly string[],
  bag: readonly string[],
  completed: readonly string[],
  roundId: string,
  pool?: readonly Comp[],
): string | null {
  const preferred = jhinPartOrder(comp, bag, completed, roundId).find((id) => offers.includes(id));
  if (preferred) return preferred;
  if (pool) return pool.length > 0 ? pickOffer(pool, "component", offers, bag, completed) : null;
  return helpfulAnvilPick("component", offers, bag, completed, comp);
}

function openComponentAnvilNow(state: SimState, comp: Comp, rng: () => number, pool?: readonly Comp[]) {
  const offers = drawOffers(rng, COMPONENTS, ANVIL_OFFERS);
  const pick = pickComponentAnvil(comp, offers, state.components, state.completed, state.roundId, pool);
  if (pick) {
    state.components.push(pick);
    traceItem(state, "received", pick);
  }
}

function openCompletedAnvilNow(state: SimState, comp: Comp, rng: () => number, pool?: readonly Comp[]) {
  const offers = drawOffers(rng, COMPLETED, ANVIL_OFFERS);
  const pick = pool
    ? pool.length > 0
      ? pickOffer(pool, "completed", offers, state.components, state.completed)
      : null
    : helpfulAnvilPick("completed", offers, state.components, state.completed, comp);
  if (pick) {
    state.completed.push(pick);
    traceItem(state, "granted", pick);
  }
}

function openHeld(state: SimState, comp: Comp, rng: () => number, anvil: HeldAnvil) {
  if (anvil.kind === "component") openComponentAnvilNow(state, comp, rng, anvil.pool);
  else openCompletedAnvilNow(state, comp, rng, anvil.pool);
}

/** A full bench opens the oldest anvil now. The published cap is 20. */
function freeAnvilSlot(state: SimState, comp: Comp, rng: () => number) {
  const oldest = state.held[0];
  if (!oldest) return;
  state.held.shift();
  openHeld(state, comp, rng, oldest);
}

function queueAnvil(state: SimState, comp: Comp, rng: () => number, kind: HeldAnvil["kind"], pool?: readonly Comp[]) {
  if (itemSlots(state) >= ITEM_BENCH) freeAnvilSlot(state, comp, rng);
  if (itemSlots(state) >= ITEM_BENCH) {
    if (kind === "component") openComponentAnvilNow(state, comp, rng, pool);
    else openCompletedAnvilNow(state, comp, rng, pool);
    return;
  }
  state.held.push({ kind, epoch: state.lootEpoch, pool });
}

function takeComponentAnvil(state: SimState, comp: Comp, rng: () => number, pool?: readonly Comp[]) {
  if (!SHOP_RULES.holdAnvil) {
    openComponentAnvilNow(state, comp, rng, pool);
    return;
  }
  queueAnvil(state, comp, rng, "component", pool);
}

function takeCompletedAnvil(state: SimState, comp: Comp, rng: () => number, pool?: readonly Comp[]) {
  if (!SHOP_RULES.holdAnvil) {
    openCompletedAnvilNow(state, comp, rng, pool);
    return;
  }
  queueAnvil(state, comp, rng, "completed", pool);
}

function beginLoot(state: SimState) {
  if (!SHOP_RULES.holdAnvil) return;
  state.lootEpoch += 1;
}

function releaseReadyAnvils(state: SimState, comp: Comp, rng: () => number) {
  if (!SHOP_RULES.holdAnvil) return;
  const ready = state.held.filter((anvil) => heldOpensThisLoot(anvil.epoch, state.lootEpoch));
  if (ready.length === 0) return;
  state.held = state.held.filter((anvil) => !heldOpensThisLoot(anvil.epoch, state.lootEpoch));
  for (const anvil of ready) openHeld(state, comp, rng, anvil);
}

function useReforgers(state: SimState, comp: Comp, rng: () => number) {
  if (!SHOP_RULES.itemReforge) return;
  const recipeOf = (id: string) => itemById.get(id)?.recipe;
  while (state.reforgers > 0) {
    const batch = reforgeBatch(comp, state.components, state.completed, recipeOf, COMPONENTS);
    if (batch.completed.length + batch.components.length === 0) return;
    state.reforgers -= 1;
    const nextBan: string[] = [];
    for (const id of batch.completed) {
      const rolled = rollSameKind(id, state.reforgeBan, COMPLETED, rng);
      if (!rolled || !replaceOne(state.completed, id, rolled)) continue;
      replaceOne(state.away, id, rolled);
      nextBan.push(id);
      traceItem(state, "granted", rolled);
    }
    for (const id of batch.components) {
      const rolled = rollSameKind(id, state.reforgeBan, COMPONENTS, rng);
      if (!rolled || !replaceOne(state.components, id, rolled)) continue;
      nextBan.push(id);
      traceItem(state, "received", rolled);
    }
    if (nextBan.length === 0) {
      state.reforgers += 1;
      return;
    }
    state.reforgeBan = nextBan;
  }
}

function finishLoot(state: SimState, comp: Comp, rng: () => number, pool?: readonly Comp[]) {
  releaseReadyAnvils(state, comp, rng);
  useReforgers(state, comp, rng);
  craftFocus(state, comp, pool);
}

/** Opens anything still held, then reforges once more, so the deadline can use them. */
function settleTools(state: SimState, comp: Comp, rng: () => number) {
  if (!SHOP_RULES.holdAnvil && !SHOP_RULES.itemReforge) return;
  let changed = false;
  if (SHOP_RULES.holdAnvil && state.held.length > 0) {
    const pending = state.held.splice(0, state.held.length);
    for (const anvil of pending) openHeld(state, comp, rng, anvil);
    changed = true;
  }
  const before = state.reforgers;
  useReforgers(state, comp, rng);
  if (changed || state.reforgers !== before) craft(state, comp);
}

/** No draw when the artifact set is unpublished. An empty offer must not move the trial's random sequence. */
function takeArtifactAnvil(state: SimState, comp: Comp, rng: () => number, pool?: readonly Comp[]) {
  if (ARTIFACT_IDS.length === 0) return;
  const offers = drawOffers(rng, ARTIFACT_IDS, ANVIL_OFFERS);
  const pick = pool
    ? pool.length > 0
      ? pickOffer(pool, "completed", offers, state.components, state.completed)
      : null
    : helpfulAnvilPick("completed", offers, state.components, state.completed, comp);
  if (pick) {
    state.completed.push(pick);
    traceItem(state, "granted", pick);
  }
}

function gainUniformCost(state: SimState, rng: () => number, cost: number) {
  const ids = (poolIdsByCost[cost] ?? []).filter((id) => (state.pool[id] ?? 0) > 0);
  if (!ids.length) return;
  const id = ids[Math.floor(rng() * ids.length)];
  if (id) gainUnit(state, id);
}

function openOrb(state: SimState, comp: Comp, stage: number, color: CreepOrb, rng: () => number, pool?: readonly Comp[]) {
  const table = orbTable(stage, color);
  const row = table[pickWeighted(rng, table.map((entry) => entry.weight))];
  if (!row) return;
  state.gold += row.gold;
  if (row.gloves && itemById.has(GLOVES)) {
    state.completed.push(GLOVES);
    traceItem(state, "granted", GLOVES);
  }
  for (const cost of row.champions) gainUniformCost(state, rng, cost);
  for (let copy = 0; copy < row.componentAnvils; copy += 1) takeComponentAnvil(state, comp, rng, pool);
  for (let copy = 0; copy < row.completedAnvils; copy += 1) takeCompletedAnvil(state, comp, rng, pool);
  for (let copy = 0; copy < row.artifactAnvils; copy += 1) takeArtifactAnvil(state, comp, rng, pool);
  for (let copy = 0; copy < row.spatulas; copy += 1) {
    state.components.push(SPATULA_ID);
    traceItem(state, "received", SPATULA_ID);
  }
  for (let copy = 0; copy < row.pans; copy += 1) {
    state.components.push(FRYING_PAN_ID);
    traceItem(state, "received", FRYING_PAN_ID);
  }
  if (SHOP_RULES.itemReforge) state.reforgers += row.reforgers;
  if (SHOP_RULES.itemRemover) state.removers += row.removers;
}

function craftFocus(state: SimState, comp: Comp, pool?: readonly Comp[]) {
  if (pool) {
    const target = bestDeck(pool, state.components, state.completed);
    if (target) craft(state, target);
    return;
  }
  craft(state, comp);
}

/**
 * Full clear of one creep stage. Stage 1's loot is granted once, on 1-4.
 * A magnetic remover is one per PvE round (Riot 14.23, read 2026-12-05).
 * Stage 1's three minion rounds are collapsed into that one clear, so it grants three.
 * Later stages have one creep round and grant one. No roll is used for that drop.
 */
function giveCreep(state: SimState, comp: Comp, stage: number, rng: () => number, pool?: readonly Comp[]) {
  if (stage >= 2 && stage <= 4) {
    for (const id of COMPONENTS) state.componentPool[id] = (state.componentPool[id] ?? 0) + 1;
  }
  if (SHOP_RULES.itemRemover) state.removers += stage === 1 ? 3 : 1;
  if (stage >= 5) {
    beginLoot(state);
    for (const color of STAGE5_CLEAR.orbs) openOrb(state, comp, stage, color, rng, pool);
    for (let copy = 0; copy < STAGE5_CLEAR.completedAnvils; copy += 1) takeCompletedAnvil(state, comp, rng, pool);
    finishLoot(state, comp, rng, pool);
    return;
  }
  const table = CREEP_PACKAGES[stage];
  if (!table) return;
  const row = table[pickWeighted(rng, table.map((entry) => entry.weight))];
  if (!row) return;
  beginLoot(state);
  for (let copy = 0; copy < row.components; copy += 1) drawComponent(state, rng, comp, pool);
  for (let copy = 0; copy < row.componentAnvils; copy += 1) takeComponentAnvil(state, comp, rng, pool);
  for (const color of row.orbs) openOrb(state, comp, stage, color, rng, pool);
  finishLoot(state, comp, rng, pool);
}

function giveCarousel(state: SimState, comp: Comp, rng: () => number, pool?: readonly Comp[]) {
  beginLoot(state);
  if (state.buffet) {
    takeComponentAnvil(state, comp, rng, pool);
    finishLoot(state, comp, rng, pool);
    return;
  }
  const index = pickWeighted(rng, CAROUSEL_STAGE_2_TO_4.map((row) => row.weight));
  const grant = CAROUSEL_STAGE_2_TO_4[index]?.grant;
  if (grant === "choose") {
    const preferred = jhinPartOrder(comp, state.components, state.completed, state.roundId)[0];
    const pick = preferred
      ? preferred
      : SHOP_RULES.gapCarousel
        ? chooseGap(comp, state.components, state.completed)
        : SHOP_RULES.coreCarousel
          ? chooseCoreFirst(comp, state.components, state.completed)
          : pool
            ? pool.length > 0
              ? chooseFor(pool, state.components, state.completed)
              : ""
            : chooseFor([comp], state.components, state.completed);
    if (pick) {
      state.components.push(pick);
      traceItem(state, "received", pick);
    }
  } else if (grant === "random" && COMPONENTS.length) {
    const pick = COMPONENTS[Math.floor(rng() * COMPONENTS.length)] ?? COMPONENTS[0];
    if (pick) {
      state.components.push(pick);
      traceItem(state, "received", pick);
    }
  }
  finishLoot(state, comp, rng, pool);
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
  if (completed.length === 0 || units.length === 0) return [];
  let hasCarry = false;
  let hasTank = false;
  for (let i = 0; i < units.length; i += 1) {
    const id = units[i]!.championId;
    if (id === comp.carryId) hasCarry = true;
    if (id === comp.tankId) hasTank = true;
  }
  const placed: string[] = [];
  const carryHolder = hasCarry ? comp.carryId : bestHolder(units, "damage");
  let carryLoad = 0;
  if (carryHolder) {
    for (let i = 0; i < comp.carryItems.length && carryLoad < 3; i += 1) {
      const itemId = comp.carryItems[i]!;
      if (completed.includes(itemId)) {
        carryLoad += 1;
        placed.push(itemId);
      }
    }
  }
  const tankHolder = hasTank ? comp.tankId : bestHolder(units, "tank");
  if (tankHolder) {
    let tankLoad = tankHolder === carryHolder ? carryLoad : 0;
    for (let i = 0; i < comp.tankItems.length && tankLoad < 3; i += 1) {
      const itemId = comp.tankItems[i]!;
      if (completed.includes(itemId)) {
        tankLoad += 1;
        placed.push(itemId);
      }
    }
  }
  return placed;
}

/**
 * Equip core carry & tank items first, then auto-assign any remaining completed items
 * onto open slots of role-matched fielded units (tank items -> frontliners, damage items -> carries/sub-carries).
 */
function itemHolders(comp: Comp, units: readonly FieldUnit[], completed: readonly string[]): Map<string, string[]> {
  const fielded = new Set(units.map((unit) => unit.championId));
  const load = new Map<string, number>();
  const held = new Map<string, string[]>();
  const remaining = [...completed];

  const takeCopy = (itemId: string): boolean => {
    const idx = remaining.indexOf(itemId);
    if (idx < 0) return false;
    remaining.splice(idx, 1);
    return true;
  };

  const canTake = (holder: string | null): holder is string =>
    holder != null && fielded.has(holder) && (load.get(holder) ?? 0) < 3;

  const give = (itemId: string, holder: string) => {
    load.set(holder, (load.get(holder) ?? 0) + 1);
    const list = held.get(holder);
    if (list) list.push(itemId);
    else held.set(holder, [itemId]);
  };

  const carryHolder = fielded.has(comp.carryId) ? comp.carryId : bestHolder(units, "damage");
  for (const itemId of comp.carryItems) {
    if (canTake(carryHolder) && takeCopy(itemId)) give(itemId, carryHolder);
  }

  const preferredTank = finishTankId(comp) ?? comp.tankId;
  const tankHolder = fielded.has(preferredTank)
    ? preferredTank
    : fielded.has(comp.tankId)
      ? comp.tankId
      : bestHolder(units, "tank");
  for (const itemId of comp.tankItems) {
    if (canTake(tankHolder) && takeCopy(itemId)) give(itemId, tankHolder);
  }

  if (remaining.length > 0 && units.length > 0) {
    const sideMap = activeRoster?.itemSide ?? itemSide();
    const subCarries = lateCapFor(comp.id)?.subCarries ?? [];
    const unitPriority = (u: FieldUnit, wantSide: "tank" | "damage", itemId: string): number => {
      const sides = unitSides(u.championId);
      const roleMatch = wantSide === "tank" ? sides.tank : sides.damage || !sides.tank;
      const isPrimary =
        wantSide === "tank"
          ? u.championId === preferredTank || u.championId === comp.tankId || u.championId === tankHolder
          : u.championId === comp.carryId || u.championId === carryHolder;
      const avoidMismatch =
        wantSide === "tank"
          ? u.championId !== comp.carryId && u.championId !== carryHolder
          : u.championId !== preferredTank && u.championId !== comp.tankId;
      const subRow = roleMatch ? subCarries.find((row) => row.unitId === u.championId && row.items.includes(itemId)) : undefined;
      const subBonus = subRow ? 900 : 0;
      const finisherBonus = roleMatch && priceOf(u.championId) >= 7 ? 350 : 0;
      return (
        (roleMatch ? 10_000 : 0) +
        (avoidMismatch ? 2_000 : 0) +
        (isPrimary ? 1_000 : 0) +
        subBonus +
        finisherBonus +
        (comp.units.includes(u.championId) ? 200 : 0) +
        Math.round(costOf(u.championId) * starFactor(u.copies) * 10)
      );
    };

    for (const itemId of remaining) {
      const catItem = itemById.get(itemId);
      if (catItem && catItem.kind === "component") continue;
      const wantSide = sideMap[itemId] === "tank" || comp.tankItems.includes(itemId) ? "tank" : "damage";
      const openUnits = units.filter((u) => u.copies > 0 && canTake(u.championId));
      if (openUnits.length === 0) break;
      openUnits.sort((a, b) => {
        const aDup = (held.get(a.championId) ?? []).includes(itemId) ? 1 : 0;
        const bDup = (held.get(b.championId) ?? []).includes(itemId) ? 1 : 0;
        const aScore = unitPriority(a, wantSide, itemId) - aDup * 500;
        const bScore = unitPriority(b, wantSide, itemId) - bDup * 500;
        return bScore - aScore || a.championId.localeCompare(b.championId);
      });
      const chosen = openUnits[0];
      if (chosen) give(itemId, chosen.championId);
    }
  }

  return held;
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
  const carryIds: string[] = [];
  if (fielded.has(comp.carryId)) {
    for (const id of comp.carryItems) {
      const filled = slotFilled(comp, completed, id, "carry", carryIds);
      if (filled) carryIds.push(filled);
    }
    if (carryIds.length < 3) {
      for (const id of carryFallbackIds(comp)) {
        if (carryIds.length >= 3) break;
        if (haveCopy(completed, id, carryIds)) carryIds.push(id);
      }
    }
  }
  const wanted = storedTankItems(comp);
  const tankUnit = finishTankId(comp);
  const tankIds: string[] = [];
  if (wanted.length > 0 && tankUnit && fielded.has(tankUnit) && tankUnit !== comp.carryId) {
    for (const id of wanted) {
      if (comp.carryItems.includes(id)) continue;
      const filled = slotFilled(comp, completed, id, "tank", [...carryIds, ...tankIds]);
      if (filled) tankIds.push(filled);
    }
  }
  const carryOk = carryIds.length === 3;
  const tankOk = wanted.length === 0 || tankIds.length === wanted.length;
  return { ok: carryOk && tankOk, carryIds, tankIds, itemIds: [...carryIds, ...tankIds] };
}

/** Exact stored cores and stored tank items. Fallbacks and guide substitutes do not count. */
export function exactGear(
  comp: Comp,
  units: readonly { championId: string }[],
  completed: readonly string[],
): boolean {
  if (!units.some((unit) => unit.championId === comp.carryId)) return false;
  const used: string[] = [];
  for (const id of comp.carryItems) {
    if (!haveCopy(completed, id, used)) return false;
    used.push(id);
  }
  const wanted = storedTankItems(comp).filter((id) => !comp.carryItems.includes(id));
  if (wanted.length > 0) {
    const tank = finishTankId(comp);
    if (!tank || tank === comp.carryId || !units.some((unit) => unit.championId === tank)) return false;
    for (const id of wanted) {
      if (!haveCopy(completed, id, used)) return false;
      used.push(id);
    }
  }
  return true;
}

function betterKey(left: readonly number[], right: readonly number[]): boolean {
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return (left[index] ?? 0) > (right[index] ?? 0);
  }
  return false;
}

type ShopBoardSummary = {
  full: boolean;
  strong: boolean;
  needDamage: boolean;
  needTank: boolean;
  fieldedIds: ReadonlySet<string>;
  carryHolder: string | null;
  tankHolder: string | null;
};

type CachedField = {
  roster: SimRoster | null;
  unlockPath: boolean;
  hyperpopUnlock: boolean;
  inLobby: boolean;
  compId: string;
  guideLevel: number;
  level: number;
  ownedKeys: string[];
  ownedVals: number[];
  completed: string[];
  kept: string[];
  unlockedKeys: string[];
  unlockedVals: string[];
  result: { units: FieldUnit[]; items: string[] };
  shopSummary: ShopBoardSummary | null;
};

const fieldBoardCache = new WeakMap<SimState, CachedField>();

function matchesCachedField(cached: CachedField, state: SimState, comp: Comp, guide?: GuideFinish): boolean {
  if (
    cached.roster !== activeRoster ||
    cached.unlockPath !== SHOP_RULES.unlockPath ||
    cached.hyperpopUnlock !== SHOP_RULES.hyperpopUnlock ||
    cached.inLobby !== state.inLobby ||
    cached.compId !== comp.id ||
    cached.guideLevel !== (guide ? guide.level : -1) ||
    cached.level !== state.level ||
    cached.completed.length !== state.completed.length ||
    cached.kept.length !== state.kept.length
  ) {
    return false;
  }
  for (let i = 0; i < cached.completed.length; i += 1) {
    if (cached.completed[i] !== state.completed[i]) return false;
  }
  for (let i = 0; i < cached.kept.length; i += 1) {
    if (cached.kept[i] !== state.kept[i]) return false;
  }
  for (let i = 0; i < cached.ownedKeys.length; i += 1) {
    if ((state.owned[cached.ownedKeys[i]!] ?? 0) !== cached.ownedVals[i]) return false;
  }
  let positiveOwned = 0;
  for (const key in state.owned) {
    if ((state.owned[key] ?? 0) > 0) positiveOwned += 1;
  }
  if (positiveOwned !== cached.ownedKeys.length) return false;
  for (let i = 0; i < cached.unlockedKeys.length; i += 1) {
    if (state.unlockedStage[cached.unlockedKeys[i]!] !== cached.unlockedVals[i]) return false;
  }
  let unlockedCount = 0;
  for (const _key in state.unlockedStage) unlockedCount += 1;
  return unlockedCount === cached.unlockedKeys.length;
}

function computeFieldBoard(state: SimState, comp: Comp, guide?: GuideFinish): { units: FieldUnit[]; items: string[] } {
  const slots = state.level;
  const compTraitSet = traitsOf(comp);
  const capAdd = state.inLobby && state.level >= (guide?.level ?? 8) ? lateCapAddSet(comp) : null;
  const capDrop = state.inLobby && state.level > comp.units.length ? lateCapDropSet(comp) : null;
  const candidates: string[] = [];
  for (const id in state.owned) {
    if ((state.owned[id] ?? 0) > 0 && (shares(comp, id) || (capAdd != null && capAdd.has(id)))) candidates.push(id);
  }
  const chosen: string[] = [];
  if ((state.owned[comp.carryId] ?? 0) > 0 && candidates.includes(comp.carryId)) chosen.push(comp.carryId);
  pinClassical(state, comp, chosen, slots);
  pinHyperpop(state, comp, chosen, slots);
  const tank = guide && state.level >= guide.level ? finishTankId(comp) : null;
  if (tank && tank !== comp.carryId && chosen.length < slots && (state.owned[tank] ?? 0) > 0 && candidates.includes(tank) && !chosen.includes(tank)) {
    chosen.push(tank);
  }
  const chosenUnits: FieldUnit[] = chosen.map((id) => ({ championId: id, copies: state.owned[id] ?? 0 }));
  if (chosenUnits.length < slots && candidates.length > 0) {
    const pivotReady = Boolean(guide && state.level >= guide.level && (state.owned[comp.carryId] ?? 0) > 0);
    const overCapLevel = state.inLobby && state.level > comp.units.length;
    const candList: {
      id: string;
      unit: FieldUnit;
      pivotBonus: number;
      inComp: number;
      threePlus: number;
      inKept: number;
      negCost: number;
    }[] = [];
    for (let i = 0; i < candidates.length; i += 1) {
      const id = candidates[i]!;
      if (chosen.includes(id)) continue;
      const copies = state.owned[id] ?? 0;
      const cost = costOf(id);
      const price = priceOf(id);
      const inCompBool = comp.units.includes(id);
      const isCapAdd = overCapLevel && capAdd != null && capAdd.has(id);
      const isDrop = overCapLevel && capDrop != null && capDrop.has(id);
      let pivotBonus = pivotReady && inCompBool && (cost >= 3 || copies >= 3) ? 1 : 0;
      if (overCapLevel && pivotReady) {
        if (inCompBool && !isDrop) pivotBonus = 2;
        else if (isCapAdd && (copies >= 3 || price >= 7)) pivotBonus = 2;
        else if (inCompBool || isCapAdd) pivotBonus = 1;
      }
      candList.push({
        id,
        unit: { championId: id, copies },
        pivotBonus,
        inComp: inCompBool || isCapAdd ? 1 : 0,
        threePlus: copies >= 3 ? 1 : 0,
        inKept: state.kept.includes(id) ? 1 : 0,
        negCost: -price,
      });
    }
    const used = new Uint8Array(candList.length);
    while (chosenUnits.length < slots) {
      let bestIdx = -1;
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;
      let b7 = 0;
      let b8 = 0;
      let bestId = "";
      for (let c = 0; c < candList.length; c += 1) {
        if (used[c]) continue;
        const cand = candList[c]!;
        chosenUnits.push(cand.unit);
        const items = equipItems(comp, chosenUnits, state.completed);
        const score = fieldScore(chosenUnits, items);
        chosenUnits.pop();

        const k0 = score.damage > 0 && score.tank > 0 ? 1 : 0;
        let k1 = overCapLevel && capAdd != null && capAdd.has(cand.id) ? 1 : 0;
        if (k1 === 0) {
          for (let t = 0; t < score.activeTraits.length; t += 1) {
            if (compTraitSet.has(score.activeTraits[t]!)) {
              k1 = 1;
              break;
            }
          }
        }
        const k2 = cand.pivotBonus;
        const k3 = score.breakpoints;
        const k4 = Math.round(score.strength * 10);
        const k5 = cand.inComp;
        const k6 = cand.threePlus;
        const k7 = cand.inKept;
        const k8 = cand.negCost;

        let take = false;
        if (bestIdx < 0) take = true;
        else if (k0 !== b0) take = k0 > b0;
        else if (k1 !== b1) take = k1 > b1;
        else if (k2 !== b2) take = k2 > b2;
        else if (k3 !== b3) take = k3 > b3;
        else if (k4 !== b4) take = k4 > b4;
        else if (k5 !== b5) take = k5 > b5;
        else if (k6 !== b6) take = k6 > b6;
        else if (k7 !== b7) take = k7 > b7;
        else if (k8 !== b8) take = k8 > b8;
        else take = cand.id < bestId;

        if (take) {
          bestIdx = c;
          bestId = cand.id;
          b0 = k0;
          b1 = k1;
          b2 = k2;
          b3 = k3;
          b4 = k4;
          b5 = k5;
          b6 = k6;
          b7 = k7;
          b8 = k8;
        }
      }
      if (bestIdx < 0) break;
      used[bestIdx] = 1;
      chosenUnits.push(candList[bestIdx]!.unit);
    }
  }
  return { units: chosenUnits, items: equipItems(comp, chosenUnits, state.completed) };
}

function getCachedFieldEntry(state: SimState, comp: Comp, guide?: GuideFinish): CachedField {
  const cached = fieldBoardCache.get(state);
  if (cached && matchesCachedField(cached, state, comp, guide)) return cached;

  const result = computeFieldBoard(state, comp, guide);
  const ownedKeys: string[] = [];
  const ownedVals: number[] = [];
  for (const key in state.owned) {
    const val = state.owned[key] ?? 0;
    if (val > 0) {
      ownedKeys.push(key);
      ownedVals.push(val);
    }
  }
  const unlockedKeys: string[] = [];
  const unlockedVals: string[] = [];
  for (const key in state.unlockedStage) {
    const val = state.unlockedStage[key];
    if (val !== undefined) {
      unlockedKeys.push(key);
      unlockedVals.push(val);
    }
  }
  const entry: CachedField = {
    roster: activeRoster,
    unlockPath: SHOP_RULES.unlockPath,
    hyperpopUnlock: SHOP_RULES.hyperpopUnlock,
    inLobby: state.inLobby,
    compId: comp.id,
    guideLevel: guide ? guide.level : -1,
    level: state.level,
    ownedKeys,
    ownedVals,
    completed: state.completed.slice(),
    kept: state.kept.slice(),
    unlockedKeys,
    unlockedVals,
    result,
    shopSummary: null,
  };
  fieldBoardCache.set(state, entry);
  return entry;
}

function fieldBoard(state: SimState, comp: Comp, guide?: GuideFinish): { units: FieldUnit[]; items: string[] } {
  return getCachedFieldEntry(state, comp, guide).result;
}

function shopBoardInfo(state: SimState, comp: Comp, guide: GuideFinish): ShopBoardSummary {
  const entry = getCachedFieldEntry(state, comp, guide);
  if (entry.shopSummary) return entry.shopSummary;
  const field = entry.result;
  const fieldedIds = new Set(field.units.map((u) => u.championId));
  const carryHolder = fieldedIds.has(comp.carryId) ? comp.carryId : bestHolder(field.units, "damage");
  const tankHolder = fieldedIds.has(comp.tankId) ? comp.tankId : bestHolder(field.units, "tank");
  const score = fieldScore(field.units, field.items);
  const summary: ShopBoardSummary = {
    full: field.units.length >= state.level,
    strong: milestoneBoardOkWithScore(comp, field.units, score, state.level),
    needDamage: score.damage <= 0,
    needTank: score.tank <= 0,
    fieldedIds,
    carryHolder,
    tankHolder,
  };
  entry.shopSummary = summary;
  return summary;
}

function hasTrait(id: string, trait: string): boolean {
  return champById.get(id)?.traits.includes(trait) ?? false;
}

/** An opener is bought and fielded until Thresh unlocks. After that the normal board takes over. */
function pendingOpener(state: SimState, comp: Comp, id: string): boolean {
  if (!SHOP_RULES.unlockPath || !wantsUnlock(comp, "DA_Thresh19") || state.unlockedStage.DA_Thresh19) return false;
  return openersFor(comp.id).includes(id) && (state.owned[id] ?? 0) < 1;
}

/**
 * Keep two Classical units on the board until Thresh unlocks.
 * The trait's first breakpoint is 2, so one unit is not "on".
 */
function pinClassical(state: SimState, comp: Comp, chosen: string[], slots: number) {
  if (!SHOP_RULES.unlockPath || !wantsUnlock(comp, "DA_Thresh19") || state.unlockedStage.DA_Thresh19) return;
  const allowed = new Set([...openersFor(comp.id), ...comp.units, comp.carryId]);
  const ids = Object.keys(state.owned)
    .filter((id) => (state.owned[id] ?? 0) > 0 && hasTrait(id, CLASSICAL) && allowed.has(id))
    .sort((left, right) => costOf(left) - costOf(right) || left.localeCompare(right));
  for (const id of ids) {
    if (chosen.filter((unit) => hasTrait(unit, CLASSICAL)).length >= 2) break;
    if (chosen.length >= slots || chosen.includes(id)) continue;
    chosen.push(id);
  }
}

const HYPERPOP_QUESTS = ["DA_Lulu19", "DA_Tristana19", "DA_Teemo19"] as const;

/** Ziggs and Kobuko stay up until the three Hyperpop quests unlock. */
function pinHyperpop(state: SimState, comp: Comp, chosen: string[], slots: number) {
  if (!SHOP_RULES.hyperpopUnlock || !SHOP_RULES.unlockPath || !hyperpopPins(comp.id)) return;
  const waiting = HYPERPOP_QUESTS.some((id) => wantsUnlock(comp, id) && !state.unlockedStage[id]);
  if (!waiting) return;
  for (const id of [comp.carryId, "DA_Kobuko19"]) {
    if (chosen.length >= slots || chosen.includes(id)) continue;
    if ((state.owned[id] ?? 0) <= 0 || !hasTrait(id, HYPERPOP)) continue;
    chosen.push(id);
  }
}

function playedAction(compId: string, stage: string, action: ShopAction): ShopAction {
  if (!SHOP_RULES.hyperpopUnlock || !SHOP_RULES.unlockPath) return action;
  return hyperpopAction(compId, stage, action);
}

const BENCH_SLOTS = 9;

function roundMajor(roundId: string): number {
  return Number(roundId.split("-")[0]) || 2;
}

function interestFloor(gold: number): number {
  if (gold <= 0) return 0;
  return Math.min(50, Math.floor(gold / 10) * 10);
}

function unitSlotsForCopies(copies: number): number {
  if (copies <= 0) return 0;
  const threes = Math.floor(copies / 9);
  const remAfterThree = copies % 9;
  const twos = Math.floor(remAfterThree / 3);
  const ones = remAfterThree % 3;
  return threes + twos + ones;
}

function benchSlotsUsed(owned: Readonly<Record<string, number>>, fieldedIds: ReadonlySet<string>): number {
  let used = 0;
  for (const [id, copies] of Object.entries(owned)) {
    if (copies <= 0) continue;
    const totalSlots = unitSlotsForCopies(copies);
    used += fieldedIds.has(id) ? Math.max(0, totalSlots - 1) : totalSlots;
  }
  return used;
}

function targetCarryCopies(comp: Comp, guide: GuideFinish): number {
  if (comp.threeStar.includes(comp.carryId)) return 9;
  return Math.max(guide.carryCopies, 3);
}

function targetTankCopies(comp: Comp, tankId: string | null): number {
  if (!tankId) return 0;
  if (comp.threeStar.includes(tankId)) return 9;
  return 3;
}

function isReachableLateCap(state: SimState, comp: Comp, guide: GuideFinish, id: string): boolean {
  if (!state.inLobby || state.level < guide.level) return false;
  if (!lateCapAddSet(comp).has(id)) return false;
  if (SET19_UNLOCK_SET.has(id) && !state.unlockedStage[id]) return false;
  return true;
}

function canHoldFourCostThreeStar(state: SimState | undefined, comp: Comp, guide: GuideFinish, id: string): boolean {
  if (!state || !state.inLobby || state.level < 8) return false;
  if (comp.threeStar.includes(id)) return true;
  const tankId = finishTankId(comp) ?? comp.tankId;
  if (id !== comp.carryId && id !== tankId) return false;
  if (costOf(id) !== 4) return false;
  const have = state.owned[id] ?? 0;
  if (have < 3) return false;
  const pool = state.pool[poolKey(id)] ?? 0;
  // Uncontested in the 8-player lobby: at most 1 copy held across all 7 opponents (out of 10 in pool)
  if (have + pool < 9) return false;
  if (!boardReady(state, comp, guide)) return false;
  if (have >= 5) return true;
  return state.gold >= 46;
}

function activelyChasingFourCostThreeStar(state: SimState, comp: Comp, guide: GuideFinish): boolean {
  if (!state.inLobby || state.level < 8 || !boardReady(state, comp, guide)) return false;
  const tankId = finishTankId(comp) ?? comp.tankId;
  for (const id of [comp.carryId, tankId]) {
    if (!id || costOf(id) !== 4 || comp.threeStar.includes(id)) continue;
    const have = state.owned[id] ?? 0;
    const pool = state.pool[poolKey(id)] ?? 0;
    if (have >= 5 && have < 9 && have + pool >= 9) return true;
  }
  return false;
}

function copyCap(comp: Comp, guide: GuideFinish, id: string, state?: SimState): number {
  if (comp.threeStar.includes(id)) return 9;
  if (canHoldFourCostThreeStar(state, comp, guide, id)) return 9;
  if (id === comp.carryId) return targetCarryCopies(comp, guide);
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
  board: { full: boolean; strong: boolean; needDamage: boolean; needTank: boolean; fieldedIds: ReadonlySet<string>; carryHolder: string | null; tankHolder: string | null },
  tankId: string | null,
): number {
  const cap = copyCap(comp, guide, id, state);
  const have = state.owned[id] ?? 0;
  const lateCapUnit = isReachableLateCap(state, comp, guide, id);
  if ((!shares(comp, id) && !lateCapUnit) || have >= cap) return 0;

  const stageNum = roundMajor(state.roundId || state.shopStage);
  const isEarlyBuildup = stageNum === 2 || stageNum === 3;
  const atPivotOrLater = state.level >= guide.level || stageNum >= 4;
  const carryGoal = atPivotOrLater ? targetCarryCopies(comp, guide) : guide.carryCopies;
  const tankGoal = atPivotOrLater ? targetTankCopies(comp, tankId) : 1;

  const needCarry = id === comp.carryId && have < carryGoal;
  const needTankUnit = tankId === id && have < tankGoal;
  const opener = pendingOpener(state, comp, id);
  const isFinal = comp.units.includes(id) || opener;
  const needFinal = isFinal && have < 1;
  const sides = unitSides(id);
  const cost = costOf(id);
  const price = priceOf(id);

  // Stage 2-1 ~ 3-7: keep pairs & complete 2-stars on fielded 1–3 cost buildup units (prioritizing tanks & item holders)
  if (isEarlyBuildup && cost <= 3 && have >= 1 && have < 3) {
    if (board.fieldedIds.has(id)) {
      const isKeyTemp = id === board.carryHolder || id === board.tankHolder || sides.tank;
      return (have === 2 ? 280 : isKeyTemp ? 210 : 150) + cost * 10;
    }
    if (have === 2) {
      return 185 + cost * 10;
    }
  }

  // Stage 4-2+ / at guide level: upgrade core carry & tank to 2★, acquire missing final units, 2★ final/late-cap units, or uncontested 4-cost 3★
  if (atPivotOrLater) {
    if (needCarry) return 700 + have * 25;
    if (needTankUnit) return 560 + have * 25;
    if (needFinal) return 420 + cost * 15;
    if (cap === 9 && !comp.threeStar.includes(id) && have >= 3) {
      // Hold copies 4..5 only when preserving 50G interest; commit hard once >=5 copies are owned
      if (have < 5 && state.gold - price < 50) return 0;
      if (benchSlotsUsed(state.owned, board.fieldedIds) >= BENCH_SLOTS && have !== 5 && have !== 8) return 0;
      return (have >= 5 ? 640 : 230) + have * 25;
    }
    if (lateCapUnit && have < 3 && (state.level > comp.units.length || (boardReady(state, comp, guide) && state.gold - price >= 30))) {
      if (state.level <= comp.units.length && benchSlotsUsed(state.owned, board.fieldedIds) >= BENCH_SLOTS && have !== 2) return 0;
      return (price >= 7 ? 390 : 320) + price * 15 + have * 25;
    }
    if (comp.units.includes(id) && have < cap) {
      return 240 + cost * 25 + have * 20;
    }
    if (state.level > comp.units.length && cost >= 3 && (!board.full || board.fieldedIds.has(id))) {
      return (completesTrait(comp, [...board.fieldedIds], id) ? 260 : 180) + price * 15 + have * 15;
    }
  }

  if (!shares(comp, id)) return 0;

  if (
    !stillWanted({
      shares: true,
      have,
      cap,
      carry: id === comp.carryId,
      carryCopies: carryGoal,
      tank: tankId === id,
      finalUnit: isFinal,
      action,
      boardFull: board.full,
      boardStrong: board.strong,
    })
  ) {
    return 0;
  }
  let value = 1;
  if (needCarry) value += 500;
  if (needTankUnit) value += 400;
  if (needFinal) value += 200;
  if (!board.full && have < 1) value += 80;
  if (completesTrait(comp, Object.keys(state.owned), id)) value += 70;
  if (board.needDamage && sides.damage) value += 50;
  if (board.needTank && sides.tank) value += 50;
  if (have > 0) value += 30;
  return value;
}

function rollShop(state: SimState, rng: () => number): string[] {
  state.lastPromise = null;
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
  // The guaranteed copy is the next rollShop after the unlock. Combat unlocks are judged after this
  // round's shops, so that roll is the next round's free shop, or a later reroll if one is still queued.
  // A reroll unlock (Seraphine) is queued after that reroll's shop, so the following rollShop gets the slot.
  if (!SHOP_RULES.unlockShop || state.guarantee.length === 0 || slots.length === 0) return slots;
  const promised = state.guarantee[0];
  if (!promised) return slots;
  const placed = withRightmost(slots, state.pool, promised);
  state.lastPromise = { id: promised, placed: placed.placed };
  if (!placed.placed) return slots;
  state.guarantee.shift();
  state.pool = placed.pool;
  return placed.slots;
}

function buyShop(state: SimState, slots: readonly string[], comp: Comp, guide: GuideFinish, action: ShopAction, floor = 0): boolean {
  const promise = state.lastPromise;
  const goldBefore = state.gold;
  const board = shopBoardInfo(state, comp, guide);
  const fieldedIds = board.fieldedIds;
  const stageNum = roundMajor(state.roundId || state.shopStage);
  const isEarlyBuildup = stageNum === 2 || stageNum === 3;
  const atPivotOrLater = state.level >= guide.level || stageNum >= 4;
  const tankId = finishTankId(comp);
  const nextLevelGold = state.level < guide.level ? goldForOneLevel(state.level, state.xp, state.cheaper) : 0;
  const bought = slots.map(() => false);
  let boughtAny = false;
  const order = slots
    .map((id, index) => ({ id, index, price: priceOf(id), value: offerValue(state, comp, guide, id, action, board, tankId) }))
    .sort((left, right) => right.value - left.value || left.price - right.price || left.index - right.index);
  for (const row of order) {
    if (bought[row.index]) continue;
    const have = state.owned[row.id] ?? 0;
    if (have >= copyCap(comp, guide, row.id, state)) continue;
    const value = boughtAny ? offerValue(state, comp, guide, row.id, action, board, tankId) : row.value;
    if (value <= 0) continue;
    const price = row.price;
    const guaranteeBuy =
      SHOP_RULES.unlockPath &&
      promise?.placed === true &&
      promise.id === row.id &&
      slots.at(-1) === row.id &&
      row.index === slots.length - 1;
    if (state.gold < price) continue;
    if (!guaranteeBuy && state.gold - price < floor) continue;
    if (!guaranteeBuy && action === "save" && state.gold >= 50 && state.gold - price < 50) continue;

    const carryGoal = atPivotOrLater ? targetCarryCopies(comp, guide) : guide.carryCopies;
    const tankGoal = atPivotOrLater ? targetTankCopies(comp, tankId) : 1;
    const needCarry = row.id === comp.carryId && have < carryGoal;
    const needTankUnit = tankId === row.id && have < tankGoal;
    const needFinal = (comp.units.includes(row.id) || pendingOpener(state, comp, row.id)) && have < 1;

    const isEarlyPairBuy =
      isEarlyBuildup &&
      row.price <= 3 &&
      have >= 1 &&
      have < 3 &&
      (fieldedIds.has(row.id) || have === 2);

    if (!guaranteeBuy && isEarlyPairBuy) {
      if (have === 1 && benchSlotsUsed(state.owned, fieldedIds) >= BENCH_SLOTS) continue;
      if (action === "save" && state.gold - price < interestFloor(state.gold)) continue;
    } else if (
      !guaranteeBuy &&
      blocksNextLevel(action, levelEssential(needCarry, needTankUnit, needFinal, board.full, have), state.gold, price, nextLevelGold)
    ) {
      continue;
    }

    state.gold -= price;
    state.spent += price;
    state.owned[row.id] = have + 1;
    bought[row.index] = true;
    boughtAny = true;
  }
  slots.forEach((id, index) => {
    if (!bought[index]) state.pool[id] = (state.pool[id] ?? 0) + 1;
  });
  if (promise) {
    const index = slots.lastIndexOf(promise.id);
    const didBuy = index >= 0 && bought[index] === true;
    const have = state.owned[promise.id] ?? 0;
    const price = priceOf(promise.id);
    const value = offerValue(state, comp, guide, promise.id, action, board, tankId);
    let reason = "buyable";
    if (!promise.placed) reason = "not-placed";
    else if (slots.at(-1) !== promise.id) reason = slots.includes(promise.id) ? "not-rightmost" : "missing-from-shop";
    else if (have >= copyCap(comp, guide, promise.id, state) && !didBuy) reason = "cap";
    else if (value <= 0 && !didBuy) reason = "not-wanted";
    else if (goldBefore < price) reason = "no-gold";
    else if (goldBefore - price < floor) reason = "level-floor";
    else if (action === "save" && goldBefore >= 50 && goldBefore - price < 50) reason = "interest-50";
    else if (
      blocksNextLevel(
        action,
        levelEssential(promise.id === comp.carryId, tankId === promise.id, comp.units.includes(promise.id), board.full, 0),
        goldBefore,
        price,
        state.level < guide.level ? goldForOneLevel(state.level, state.xp, state.cheaper) : 0,
      )
    ) {
      reason = "next-level";
    }
    if (didBuy) reason = "bought";
    else if (reason === "buyable") reason = "skipped";
    state.promiseShops.push({
      stage: state.shopStage,
      id: promise.id,
      placed: promise.placed,
      rightmost: slots.at(-1) === promise.id,
      gold: goldBefore,
      level: state.level,
      action,
      floor,
      bought: didBuy,
      reason,
    });
    state.lastPromise = null;
  }
  return boughtAny;
}

/** Gold to buy exactly one level from this XP, at 4 gold for 4 XP. */
export function goldForOneLevel(level: number, xp: number, cheaper: boolean): number {
  if (level >= 10) return 0;
  const base = XP_TO_REACH[level + 1];
  if (!base) return 0;
  const need = cheaper ? Math.max(0, base - 2) : base;
  if (need <= 0) return 0;
  const missing = Math.max(0, need - xp);
  if (missing <= 0) return 0;
  return Math.ceil(missing / XP_BUY_AMOUNT) * XP_BUY_GOLD;
}

function buyOneLevel(state: SimState, protect = 0) {
  const target = Math.min(10, state.level + 1);
  let guard = 0;
  while (state.level < target && state.gold >= XP_BUY_GOLD && guard < 30) {
    if (state.gold - XP_BUY_GOLD < protect) break;
    guard += 1;
    state.gold -= XP_BUY_GOLD;
    state.spent += XP_BUY_GOLD;
    state.xp += XP_BUY_AMOUNT;
    levelUp(state);
  }
}

function tankShopReachable(state: SimState, comp: Comp, tankId: string | null): boolean {
  if (!tankId) return false;
  if (wantsUnlock(comp, tankId) && !state.unlockedStage[tankId]) return false;
  const odds = SHOP_ODDS_18[state.level]?.[costOf(tankId) - 1] ?? 0;
  return odds > 0 && (state.pool[poolKey(tankId)] ?? 0) + (state.owned[tankId] ?? 0) > 0;
}

function carryReady(state: SimState, comp: Comp, guide: GuideFinish): boolean {
  const have = state.owned[comp.carryId] ?? 0;
  const odds = SHOP_ODDS_18[state.level]?.[costOf(comp.carryId) - 1] ?? 0;
  const goal = state.level >= guide.level ? targetCarryCopies(comp, guide) : guide.carryCopies;
  return have >= goal || odds <= 0;
}

function tankReady(state: SimState, comp: Comp, guide: GuideFinish): boolean {
  if (state.level < guide.level) return true;
  const tankId = finishTankId(comp) ?? comp.tankId;
  if (!tankShopReachable(state, comp, tankId)) return true;
  return (state.owned[tankId!] ?? 0) >= targetTankCopies(comp, tankId);
}

function boardReady(state: SimState, comp: Comp, guide: GuideFinish): boolean {
  const field = fieldBoard(state, comp, guide);
  return milestoneBoardOk(comp, field.units, field.items, state.level) && carryReady(state, comp, guide) && tankReady(state, comp, guide);
}

function fullCapReady(state: SimState, comp: Comp, guide: GuideFinish): boolean {
  if (!boardReady(state, comp, guide)) return false;
  const odds = SHOP_ODDS_18[state.level] ?? [];
  for (const id of comp.units) {
    if (wantsUnlock(comp, id) && !state.unlockedStage[id]) continue;
    if ((odds[costOf(id) - 1] ?? 0) <= 0) continue;
    if ((state.pool[poolKey(id)] ?? 0) <= 0) continue;
    if ((state.owned[id] ?? 0) < copyCap(comp, guide, id, state)) return false;
  }
  if (state.inLobby && state.level > comp.units.length) {
    const field = fieldBoard(state, comp, guide);
    if (field.units.length < state.level) return false;
    for (const u of field.units) {
      if (comp.units.includes(u.championId)) continue;
      if ((odds[costOf(u.championId) - 1] ?? 0) <= 0) continue;
      if ((state.pool[poolKey(u.championId)] ?? 0) <= 0) continue;
      if ((state.owned[u.championId] ?? 0) < 3) return false;
    }
  }
  return true;
}

function rerollRound(
  state: SimState,
  rng: () => number,
  comp: Comp,
  guide: GuideFinish,
  floor = 0,
  stage = "",
  got?: Set<string>,
  untilFullCap = false,
) {
  const checkReady = () => (untilFullCap ? fullCapReady(state, comp, guide) : boardReady(state, comp, guide));
  let slots = rollShop(state, rng);
  let bought = buyShop(state, slots, comp, guide, "reroll", floor);
  let ready = checkReady();
  let guard = 0;
  while (guard < 36 && !ready) {
    if (state.gold - REROLL_GOLD < floor) break;
    guard += 1;
    state.gold -= REROLL_GOLD;
    state.spent += REROLL_GOLD;
    state.rerolls += 1;
    slots = rollShop(state, rng);
    if (got) tickSeraphine(state, comp, stage, got);
    bought = buyShop(state, slots, comp, guide, "reroll", floor);
    if (!bought) continue;
    ready = checkReady();
  }
}

/** Keep the published cost of one level, reroll with the gold above it, then buy that level (or level to 8 first for 4-cost+ carries). */
function splitRound(state: SimState, rng: () => number, comp: Comp, guide: GuideFinish, leveledNaturally: boolean, stage = "", got?: Set<string>) {
  const hold = protectedGold(state.level, guide.level, guide.minGold);
  if (!leveledNaturally && state.level < guide.level && costOf(comp.carryId) >= 4) {
    const lvGold = goldForOneLevel(state.level, state.xp, state.cheaper);
    if (state.gold - lvGold >= hold) {
      buyOneLevel(state, hold);
      const postHold = Math.max(protectedGold(state.level, guide.level, guide.minGold), 10);
      rerollRound(state, rng, comp, guide, postHold, stage, got);
      return;
    }
  }
  const capLevel = Math.max(guide.level, comp.units.length);
  const wantsNextLevel = !leveledNaturally && (state.level < capLevel || boardReady(state, comp, guide));
  const levelFloor = wantsNextLevel ? goldForOneLevel(state.level, state.xp, state.cheaper) : Math.max(hold, 10);
  rerollRound(state, rng, comp, guide, Math.max(levelFloor, hold), stage, got);
  if (wantsNextLevel) buyOneLevel(state, protectedGold(state.level, guide.level, guide.minGold));
}

function applyLateStageShop(
  state: SimState,
  leveledNaturally: boolean,
  stepKind: string,
  stageNum: number,
  lobbyHp: number | undefined,
  rng: () => number,
  comp: Comp,
  guide: GuideFinish,
  stage = "",
  got?: Set<string>,
): ShopAction {
  state.shopStage = stage;
  const minHold = () => protectedGold(state.level, guide.level, guide.minGold);

  // Preserve full interest before PvE creep rounds
  if (stepKind === "creep") {
    buyShop(state, rollShop(state, rng), comp, guide, "save", Math.max(minHold(), interestFloor(state.gold)));
    return "save";
  }

  const inDanger = lobbyHp !== undefined && lobbyHp <= 35;
  const critical = lobbyHp !== undefined && lobbyHp <= 20;

  if (lobbyHp !== undefined && state.level < guide.level) {
    const lvGold = goldForOneLevel(state.level, state.xp, state.cheaper);
    if (!leveledNaturally && lvGold > 0 && state.gold >= lvGold + minHold()) {
      buyOneLevel(state, minHold());
      if (inDanger || stageNum >= 5 || state.gold >= minHold() + 14) {
        rerollRound(state, rng, comp, guide, Math.max(minHold(), critical ? 0 : 10), stage, got);
        return "split";
      }
      buyShop(state, rollShop(state, rng), comp, guide, "level", minHold());
      return "level";
    }
  }

  const coresDone = boardReady(state, comp, guide);

  if (!coresDone) {
    if (critical) {
      rerollRound(state, rng, comp, guide, minHold(), stage, got);
      return "reroll";
    }
    if (inDanger) {
      rerollRound(state, rng, comp, guide, Math.max(minHold(), 10), stage, got);
      return "reroll";
    }
    if ((stageNum >= 5 && state.gold >= 36) || (lobbyHp !== undefined && stageNum >= 4 && state.gold >= Math.max(minHold(), 20) + 12)) {
      const floor = Math.max(minHold(), stageNum >= 6 ? 10 : 20);
      rerollRound(state, rng, comp, guide, floor, stage, got);
      return "reroll";
    }
    buyShop(state, rollShop(state, rng), comp, guide, "save", Math.max(minHold(), Math.min(30, interestFloor(state.gold))));
    return "save";
  }

  // Route B: Uncontested 4-cost 3★ win-out when >=5 copies of an uncontested 4-cost carry/tank are already held
  if (activelyChasingFourCostThreeStar(state, comp, guide)) {
    const chaseFloor = Math.max(minHold(), critical ? 0 : inDanger ? 10 : stageNum >= 6 ? 10 : 20);
    if (state.gold > chaseFloor + 2) {
      rerollRound(state, rng, comp, guide, chaseFloor, stage, got, true);
      return "reroll";
    }
    buyShop(state, rollShop(state, rng), comp, guide, "save", chaseFloor);
    return "save";
  }

  // Route A1: Core carry & main tank stabilized at 2★+: push Level 9 when affordable, then roll for Lv9 5-cost/7G cap
  if (state.level < 9) {
    const lvGold = goldForOneLevel(state.level, state.xp, state.cheaper);
    if (!leveledNaturally && lvGold > 0 && state.gold >= lvGold + Math.max(minHold(), inDanger ? 4 : 12)) {
      buyOneLevel(state, minHold());
      const postFloor = Math.max(minHold(), critical ? 0 : inDanger ? 10 : 20);
      rerollRound(state, rng, comp, guide, postFloor, stage, got, true);
      return "level";
    }
    if (!inDanger && state.gold > 50) {
      let guard = 0;
      while (state.level < 9 && state.gold - XP_BUY_GOLD >= Math.max(50, minHold()) && guard < 20) {
        guard += 1;
        state.gold -= XP_BUY_GOLD;
        state.spent += XP_BUY_GOLD;
        state.xp += XP_BUY_AMOUNT;
        levelUp(state);
      }
      buyShop(state, rollShop(state, rng), comp, guide, "level", Math.max(50, minHold()));
      return "level";
    }
    if (inDanger) {
      rerollRound(state, rng, comp, guide, Math.max(minHold(), critical ? 0 : 10), stage, got, true);
      return "reroll";
    }
    buyShop(state, rollShop(state, rng), comp, guide, "save", Math.max(minHold(), interestFloor(state.gold)));
    return "save";
  }

  // Route A2: At Level 9, ensure 9th slot cap unit is fielded & stabilized, then push Level 10 when healthy & rich
  if (state.inLobby && state.level === 9 && !inDanger) {
    const field = fieldBoard(state, comp, guide);
    const hasNineUnits = field.units.length >= 9;
    const lv9CapReady = hasNineUnits && (fullCapReady(state, comp, guide) || state.gold >= 64);
    if (lv9CapReady) {
      const lv10Gold = goldForOneLevel(state.level, state.xp, state.cheaper);
      if (!leveledNaturally && lv10Gold > 0 && state.gold >= lv10Gold + Math.max(minHold(), 12)) {
        buyOneLevel(state, minHold());
        rerollRound(state, rng, comp, guide, Math.max(minHold(), 10), stage, got, true);
        return "level";
      }
      if (state.gold > 50) {
        let guard = 0;
        while (state.level < 10 && state.gold - XP_BUY_GOLD >= Math.max(50, minHold()) && guard < 22) {
          guard += 1;
          state.gold -= XP_BUY_GOLD;
          state.spent += XP_BUY_GOLD;
          state.xp += XP_BUY_AMOUNT;
          levelUp(state);
        }
        buyShop(state, rollShop(state, rng), comp, guide, "level", Math.max(50, minHold()));
        return "level";
      }
    }
  }

  const capFloor = Math.max(minHold(), critical ? 0 : inDanger ? 10 : stageNum >= 6 ? 10 : 30);
  if (state.gold > capFloor + 4) {
    rerollRound(state, rng, comp, guide, capFloor, stage, got, true);
    return "reroll";
  }
  buyShop(state, rollShop(state, rng), comp, guide, "save", capFloor);
  return "save";
}

function applyShopAction(
  state: SimState,
  leveledNaturally: boolean,
  action: ShopAction,
  rng: () => number,
  comp: Comp,
  guide: GuideFinish,
  stage = "",
  got?: Set<string>,
) {
  state.shopStage = stage;
  const hold = () => protectedGold(state.level, guide.level, guide.minGold);
  if (action === "level") {
    const capLevel = Math.max(guide.level, comp.units.length);
    if (state.level >= capLevel && !boardReady(state, comp, guide)) {
      buyShop(state, rollShop(state, rng), comp, guide, "save", Math.max(hold(), interestFloor(state.gold)));
    } else {
      if (!leveledNaturally) buyOneLevel(state, hold());
      buyShop(state, rollShop(state, rng), comp, guide, "level", hold());
    }
  } else if (action === "split") splitRound(state, rng, comp, guide, leveledNaturally, stage, got);
  else if (action === "reroll") rerollRound(state, rng, comp, guide, hold(), stage, got);
  else buyShop(state, rollShop(state, rng), comp, guide, "save", hold());
}

function refundCopies(state: SimState, id: string, nextCopies: number) {
  const have = state.owned[id] ?? 0;
  if (nextCopies >= have) return;
  const price = priceOf(id);
  state.gold += sellValue(price, have) - sellValue(price, nextCopies);
  const key = poolKey(id);
  state.pool[key] = (state.pool[key] ?? 0) + (have - nextCopies);
  if (nextCopies <= 0) delete state.owned[id];
  else state.owned[id] = nextCopies;
}

/** Sell a temp that is not on a full strong board, and copies above the star the comp keeps. */
function sellSpare(state: SimState, comp: Comp, guide: GuideFinish) {
  const field = fieldBoard(state, comp, guide);
  const strong = field.units.length >= state.level && milestoneBoardOk(comp, field.units, field.items, state.level);
  const fielded = new Set(field.units.map((unit) => unit.championId));
  const tank = finishTankId(comp);
  const stageNum = roundMajor(state.roundId);
  const keepBuildupPairs = stageNum === 2 || stageNum === 3;
  const pivoting = stageNum >= 4 && state.level >= guide.level && comp.pattern === "item-holder";
  const capAdd = state.inLobby && state.level >= guide.level ? lateCapAddSet(comp) : null;

  for (const id of Object.keys(state.owned)) {
    const cap = copyCap(comp, guide, id, state);
    const isCapTarget = capAdd != null && capAdd.has(id);
    const final = comp.units.includes(id) || id === comp.carryId || id === tank || isCapTarget;
    const have = state.owned[id] ?? 0;
    if (final || fielded.has(id) || !strong) {
      if (pivoting && !final && fielded.has(id) && have === 2 && state.gold < 30) {
        refundCopies(state, id, 1);
      } else {
        refundCopies(state, id, cap);
      }
      continue;
    }
    if (keepBuildupPairs && costOf(id) <= 3 && have >= 2) {
      refundCopies(state, id, 3);
      continue;
    }
    refundCopies(state, id, 0);
  }

  // Enforce 9-slot bench limit by trimming lowest-priority non-final bench copies
  if (benchSlotsUsed(state.owned, fielded) > BENCH_SLOTS) {
    const trimOrder = Object.keys(state.owned)
      .filter((id) => {
        const final = comp.units.includes(id) || id === comp.carryId || id === tank || (capAdd != null && capAdd.has(id));
        return !final && (state.owned[id] ?? 0) > (fielded.has(id) ? 1 : 0);
      })
      .sort((a, b) => {
        const aField = fielded.has(a) ? 1 : 0;
        const bField = fielded.has(b) ? 1 : 0;
        return aField - bField || (state.owned[a] ?? 0) - (state.owned[b] ?? 0) || costOf(a) - costOf(b);
      });
    for (const id of trimOrder) {
      if (benchSlotsUsed(state.owned, fielded) <= BENCH_SLOTS) break;
      refundCopies(state, id, fielded.has(id) ? 1 : 0);
    }
  }
}

function remember(state: SimState, comp: Comp, guide: GuideFinish) {
  state.kept = fieldBoard(state, comp, guide).units.map((unit) => unit.championId);
}

const POLICY =
  "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 아직 못 만든 핵심과 저장된 탱커 아이템이 가장 부족한 재료를 고른다. 그 규칙이 꺼지면 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 차선 아이템은 아직 못 만든 핵심이나 저장된 탱커 아이템이 그 재료를 쓰면 합치지 않는다. 아리 공략이 칸을 바꿔 적은 대체만 그 칸을 채운다. 아이템 재조합기는 잘못 만든 완성 아이템과 필요한 조합에 안 쓰는 재료를 한 기물에 모아, 같은 종류 안에서 균등하게 다른 아이템으로 바꾼다. 방금 바꾼 것은 다음 사용에서 빠진다. 아이템 제거기는 크립 전멸마다 나와 임시 기물의 아이템을 최종 캐리와 탱커에게 옮긴다. 완성 모루와 재료 모루는 받는 즉시 열지 않고, 다음 돌림판이나 크립을 본 뒤에 고른다. 아이템 대기석은 20칸이고, 칸이 차면 가장 오래된 모루부터 연다. 팬과 스패튤라는 넣지 않는다.";

const SET19_POLICY =
  " 세트 19에서 해금된 기물은 그 비용의 상점 풀에 들어가고, 다음 상점의 가장 오른쪽 칸에 1장이 뜬다. 그 칸이 필요한 기물이면 레벨 골드와 50골드 이자보다 먼저 산다. 아직 한 장도 없으면 등장 가중치는 남은 복사 수의 20%다. 해금 전에는 상점 밖에 두지 않는다. 클래식 쓰레쉬는 특성을 켠 플레이어 전투 8회에 해금한다. 룰루와 트리스타나는 하이퍼팝을 켠 플레이어 전투 2회에 해금한다. 티모는 8회다. 세라핀은 2-4 전 유료 새로고침 4회다. 공개된 해금 문장은 빌드업의 단계다.";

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
  /** Trials that reach the guide stage with the level, key unit, gold, and stars. */
  unitHits: number;
  /** Trials that meet the unit gate and the stored carry and tank item gate. */
  itemHits: number;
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

export type TrialMetrics = {
  /** Unit gate at the deck's own guide stage. The stored path uses this for unitHits. */
  unitOk: boolean;
  /** Headline item gate. With the new flags this is 5-1 and does not require the unit gate. */
  itemOk: boolean;
  /** Headline strict gate. Exact cores and tank items, without fallbacks. */
  strictOk: boolean;
  /** PR #8 gate at the deck's guide stage: unit, fielded tank, and the stored items. */
  legacyItemOk: boolean;
  legacyStrictOk: boolean;
  /** Item snapshot at the end of these rounds. 4-2 and 4-5 are before a deadline settle. */
  itemAt42: boolean;
  itemAt45: boolean;
  itemAt51: boolean;
  /** First round, counting from 2-1, where that gate held. Null when the deadline gate failed. */
  unitRound: number | null;
  itemRound: number | null;
  unitStage: string | null;
  itemStage: string | null;
  unitSpent: number;
  itemSpent: number;
  unitRerolls: number;
  itemRerolls: number;
  /** Deadline facts. They do not add a finish the gate itself rejected. */
  levelShort: boolean;
  carryOff: boolean;
  copiesShort: boolean;
  goldShort: boolean;
  gearShort: boolean;
  /** Completed items already satisfy the stored lists, whether or not they are worn. */
  itemsCrafted: boolean;
  tankOwned: boolean;
  tankFielded: boolean;
  /** Stage when each unlock unit entered the shop. Empty when unlockShop is off. */
  unlocks: { championId: string; stage: string }[];
  /** Guaranteed shops seen before the deadline. Empty unless the trial rolled one. */
  promiseShops: PromiseShop[];
};

function blankMetrics(): TrialMetrics {
  return {
    unitOk: false,
    itemOk: false,
    strictOk: false,
    legacyItemOk: false,
    legacyStrictOk: false,
    itemAt42: false,
    itemAt45: false,
    itemAt51: false,
    unitRound: null,
    itemRound: null,
    unitStage: null,
    itemStage: null,
    unitSpent: 0,
    itemSpent: 0,
    unitRerolls: 0,
    itemRerolls: 0,
    levelShort: false,
    carryOff: false,
    copiesShort: false,
    goldShort: false,
    gearShort: false,
    itemsCrafted: false,
    tankOwned: false,
    tankFielded: false,
    unlocks: [],
    promiseShops: [],
  };
}

type Play = {
  chain: boolean;
  levelOk: boolean[];
  finalOk: boolean;
  /** Guide stage: level, key unit on the board, gold, and stars. */
  unitOk: boolean;
  /** Those same trials that also meet the stored carry and tank item gate. */
  itemOk: boolean;
  snaps: Map<number, Snap>;
  deadline: Snap | null;
  granted: string[];
  metrics: TrialMetrics;
  /** Null when the item gate passed, or when the trial was not asked to diagnose. */
  itemMiss: ItemMiss | null;
};

type TrialOptions = { trace?: boolean; diagnose?: boolean };

type Seat = {
  focus: boolean;
  comp: Comp;
  guide: GuideFinish;
  rng: () => number;
  state: SimState;
  record: boolean;
  trace: boolean;
  diagnose: boolean;
  actionAt: Map<string, ShopAction>;
  granted: Set<string>;
  metrics: TrialMetrics;
  seen: Set<number>;
  lastOk: Map<number, boolean>;
  snaps: Map<number, Snap>;
  deadline: Snap | null;
  handed: Omit<Play, "metrics" | "itemMiss"> | null;
  itemMiss: ItemMiss | null;
  start: number;
  end: number;
  unitAt: number;
  playStage: string;
  levels: number[];
  closed: boolean;
};

function unlocksFor(comp: Comp): UnlockDef[] {
  const cached = unlocksByComp.get(comp.id);
  if (cached) return cached;
  const defs = activeRoster?.unlocks ?? [];
  const found = comp.units.flatMap((id) => {
    const def = defs.find((row) => row.championId === id);
    return def ? [def] : [];
  });
  unlocksByComp.set(comp.id, found);
  return found;
}

function placeableItems(state: SimState): number {
  return state.components.length + state.completed.length;
}

function activeNonUniqueTraitCount(state: SimState, comp?: Comp, guide?: GuideFinish): number {
  const units: FieldUnit[] =
    comp != null
      ? fieldBoard(state, comp, guide).units
      : Object.entries(state.owned)
          .filter(([, c]) => c > 0)
          .map(([championId, copies]) => ({ championId, copies }));
  const counts = new Map<string, number>();
  for (const u of units) {
    if (u.copies <= 0) continue;
    for (const tid of champById.get(u.championId)?.traits ?? []) {
      counts.set(tid, (counts.get(tid) ?? 0) + 1);
    }
  }
  for (const itemId of state.completed) {
    if (!itemId.endsWith("_Emblem")) continue;
    const targetLower = itemId.slice(0, -"_Emblem".length).toLowerCase();
    for (const tid of traitById.keys()) {
      if (tid.toLowerCase() === targetLower) {
        counts.set(tid, (counts.get(tid) ?? 0) + 1);
        break;
      }
    }
  }
  let active = 0;
  for (const [tid, cnt] of counts) {
    if (tid.endsWith("_UniqueTrait") || tid.endsWith("_IndieTrait") || tid.endsWith("_SuperstarTrait")) continue;
    const bp = traitById.get(tid)?.breakpoints[0];
    if (bp != null && cnt >= bp) active += 1;
  }
  return active;
}

function meetsUnlock(state: SimState, check: UnlockCheck, combatGold: number | null, comp?: Comp, guide?: GuideFinish): boolean {
  if (check.kind === "front") return true;
  if (check.kind === "gold") return combatGold != null && combatGold >= check.gold;
  if (check.kind === "streak") {
    return combatGold != null && (state.winStreak >= check.winStreak || state.lossStreak >= check.lossStreak);
  }
  if (check.kind === "non-unique-traits") {
    return activeNonUniqueTraitCount(state, comp, guide) >= check.count;
  }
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

const HYPERPOP = "DA_GlitterBomb19";
const CLASSICAL = "DA_Virtuosos19";

/**
 * Add the published copy count and queue the rightmost slot. Does not put a copy on the bench.
 * The next rollShop, not this one, spends the queue.
 */
/** Copies of an unlocked champion enter the shared pool once, not once per player. */
const poolUnlocks = new WeakMap<Record<string, number>, Set<string>>();

function openShopUnlock(state: SimState, id: string, stage: string) {
  if (state.unlockedStage[id]) return;
  state.unlockedStage[id] = stage;
  const copies = POOL_COPIES_18[costOf(id)] ?? 0;
  const key = poolKey(id);
  let seen = poolUnlocks.get(state.pool);
  if (!seen) {
    seen = new Set();
    poolUnlocks.set(state.pool, seen);
  }
  if (!seen.has(key)) {
    seen.add(key);
    state.pool[key] = (state.pool[key] ?? 0) + copies;
  }
  if (!state.shopExtra.includes(id)) state.shopExtra.push(id);
  state.guarantee.push(id);
}

function wantsUnlock(comp: Comp, id: string): boolean {
  return unlocksFor(comp).some((def) => def.championId === id);
}

/** Flag off grants one copy outside the shop and only for a published check. A null check stays ungranted. */
function applyUnlocks(state: SimState, comp: Comp, combatGold: number | null, got: Set<string>, stage: string, guide?: GuideFinish) {
  for (const def of unlocksFor(comp)) {
    if (!def.check || got.has(def.championId) || state.unlockedStage[def.championId]) continue;
    if (!SHOP_RULES.unlockShop && (state.owned[def.championId] ?? 0) > 0) continue;
    if (def.level != null && state.level < def.level) continue;
    if (!meetsUnlock(state, def.check, combatGold, comp, guide)) continue;
    if (SHOP_RULES.unlockShop) openShopUnlock(state, def.championId, stage);
    else state.owned[def.championId] = 1;
    got.add(def.championId);
  }
}

function applyLateCapUnlocks(
  state: SimState,
  comp: Comp,
  guide: GuideFinish,
  combatGold: number | null,
  got: Set<string>,
  stage: string,
) {
  if (!state.inLobby || !SHOP_RULES.unlockShop) return;
  const capAdd = lateCapAddSet(comp);
  for (const def of activeRoster?.unlocks ?? []) {
    if (!def.check || comp.units.includes(def.championId) || !capAdd.has(def.championId)) continue;
    if (got.has(def.championId) || state.unlockedStage[def.championId]) continue;
    if (def.level != null && state.level < def.level) continue;
    if (!meetsUnlock(state, def.check, combatGold, comp, guide)) continue;
    openShopUnlock(state, def.championId, stage);
    got.add(def.championId);
  }
}

function tryQuest(state: SimState, comp: Comp, id: string, ready: boolean, stage: string, got: Set<string>) {
  if (!ready || !wantsUnlock(comp, id) || got.has(id) || state.unlockedStage[id]) return;
  openShopUnlock(state, id, stage);
  got.add(id);
}

/**
 * Player-combat progress for the five quests that have no per-combat table.
 * Augment, carousel, and creep rounds are not player combats.
 */
function tickCombatUnlocks(state: SimState, comp: Comp, guide: GuideFinish, win: boolean, stage: string, got: Set<string>) {
  if (!SHOP_RULES.unlockShop) return;
  const field = fieldBoard(state, comp, guide);
  const hyper = field.units.filter((unit) => champById.get(unit.championId)?.traits.includes(HYPERPOP));
  const classical = field.units.filter((unit) => champById.get(unit.championId)?.traits.includes(CLASSICAL));
  if (SHOP_RULES.unlockPath) {
    if (classical.length >= 2) state.classicalRounds += 1;
    tryQuest(state, comp, "DA_Thresh19", state.classicalRounds >= THRESH_TRAIT_COMBATS, stage, got);
    if (SHOP_RULES.hyperpopUnlock) {
      if (hyper.length >= 2) state.hyperpopRounds += 1;
      tryQuest(state, comp, "DA_Lulu19", state.hyperpopRounds >= LULU_TRAIT_COMBATS, stage, got);
      tryQuest(state, comp, "DA_Tristana19", state.hyperpopRounds >= TRISTANA_TRAIT_COMBATS, stage, got);
      tryQuest(state, comp, "DA_Teemo19", state.hyperpopRounds >= TEEMO_TRAIT_COMBATS, stage, got);
    }
    return;
  }
  state.captivate += captivateSeconds(classical.map((unit) => ({ id: unit.championId, copies: state.owned[unit.championId] ?? unit.copies })));
  state.casts += hyperpopCasts(hyper.length);
  state.kills += hyperpopKills(hyper.length, win);
  state.hype += hyperpopHype(hyper.map((unit) => ({ copies: state.owned[unit.championId] ?? unit.copies })));
  tryQuest(state, comp, "DA_Lulu19", state.casts >= LULU_CASTS, stage, got);
  tryQuest(state, comp, "DA_Tristana19", state.kills >= TRISTANA_KILLS, stage, got);
  tryQuest(state, comp, "DA_Teemo19", state.hype >= TEEMO_HYPE, stage, got);
  tryQuest(state, comp, "DA_Thresh19", state.captivate >= THRESH_CAPTIVATE_SECONDS, stage, got);
}

function tickSeraphine(state: SimState, comp: Comp, stage: string, got: Set<string>) {
  if (!SHOP_RULES.unlockShop || !stageBefore(stage, SERAPHINE_DEADLINE)) return;
  state.seraphineRerolls += 1;
  tryQuest(state, comp, "DA_Seraphine19_Indie", state.seraphineRerolls >= SERAPHINE_REROLLS, stage, got);
}

/** Exact stored cores and stored tank items in the crafted list. No board and no fallbacks. */
function exactList(comp: Comp, completed: readonly string[]): boolean {
  const used: string[] = [];
  for (const id of comp.carryItems) {
    if (!haveCopy(completed, id, used)) return false;
    used.push(id);
  }
  for (const id of storedTankItems(comp)) {
    if (comp.carryItems.includes(id)) continue;
    if (!haveCopy(completed, id, used)) return false;
    used.push(id);
  }
  return true;
}

/** Item half of the finish. Loose tank reads the crafted list, including items parked off the tank. */
function itemSnapshot(state: SimState, comp: Comp, units: readonly { championId: string }[]): boolean {
  if (SHOP_RULES.looseTank) return storedItemsReady(comp, state.completed);
  return itemGate(state, comp, units, visibleCompleted(state));
}

function strictSnapshot(state: SimState, comp: Comp, units: readonly { championId: string }[]): boolean {
  if (SHOP_RULES.looseTank) return exactList(comp, state.completed);
  return exactGear(comp, units, visibleCompleted(state)) && (!SHOP_RULES.unlockShop || strictUnlock(state, comp, units));
}

function strictUnlock(state: SimState, comp: Comp, units: readonly { championId: string }[]): boolean {
  const tank = finishTankId(comp);
  if (!tank || !wantsUnlock(comp, tank)) return true;
  return Boolean(state.unlockedStage[tank]) && (state.owned[tank] ?? 0) > 0 && units.some((unit) => unit.championId === tank);
}

/** Stored tank items on an unlock unit count only after that unit is unlocked, bought, and fielded. */
function itemGate(state: SimState, comp: Comp, units: readonly { championId: string }[], completed: readonly string[]): boolean {
  const gear = finishGear(comp, units, completed);
  if (!gear.ok) return false;
  if (!SHOP_RULES.unlockShop) return true;
  const tank = finishTankId(comp);
  if (!tank || !wantsUnlock(comp, tank)) return true;
  return Boolean(state.unlockedStage[tank]) && (state.owned[tank] ?? 0) > 0 && units.some((unit) => unit.championId === tank);
}

function boardLevels(guide: GuideFinish): number[] {
  const levels: number[] = [];
  for (let level = 4; level < guide.level; level += 1) levels.push(level);
  return levels;
}

/**
 * Item augments and the delayed grants they print.
 * Read 2026-12-04 KST from https://tactics.tools/info/augments.
 * That page does not print a per-augment offer rate, so a round draws 3 distinct augments
 * with equal weight from the tier's full list and keeps the one with the most item value.
 * A coin is assumed fair (rng() < 0.5 is heads). Heads is a radiant chest, which has no published contents, so it grants nothing.
 * A random component is uniform over the eight components and does not touch the creep pool.
 * A random completed item is uniform over the 36. A tank item is uniform over the ones ITEM_SIDE marks tank.
 * Staffsmith and Swordsmith stay inside the completed items whose recipe contains that component.
 * Gold, XP, champions, reforgers, emblems, and radiant items printed beside an item are not granted.
 * Copies that depend on attacks, damage, or mana are not granted. This sim does not count those.
 * Component Buffet turns a later component from the eight into a component anvil. Its own random component is given first.
 * Named spatula and frying pan are not in those eight, so the buffet does not replace them.
 */
type GrantCtx = { state: SimState; comp: Comp; rng: () => number; pool?: readonly Comp[] };

function betterRank(next: readonly number[], prev: readonly number[]): boolean {
  for (let index = 0; index < next.length; index += 1) {
    const a = next[index] ?? 0;
    const b = prev[index] ?? 0;
    if (a !== b) return a > b;
  }
  return false;
}

function neededBisParts(comp: Comp, state: SimState): Set<string> {
  const ids = [...comp.carryItems, ...storedTankItems(comp)];
  if (SHOP_RULES.altItems) {
    for (const row of carrySwaps(comp.id)) {
      if (!state.completed.includes(row.insteadOf)) ids.push(...row.accept);
    }
    for (const row of tankSwaps(comp.id)) {
      if (!state.completed.includes(row.insteadOf)) ids.push(...row.accept);
    }
  }
  return new Set(missingParts(ids, state.completed, state.components));
}

function grantRank(grant: ItemGrant | null, comp: Comp, state: SimState): number[] {
  const rank = [0, 0, 0, 0, 0];
  const behind = SHOP_RULES.focusComponents && !storedItemsReady(comp, state.completed);
  const coreParts = behind ? neededBisParts(comp, state) : new Set(missingParts(comp.carryItems, state.completed, state.components));
  const namedRank = behind ? 0 : 3;
  const componentAnvilRank = 1;
  const anvilRank = behind ? 2 : 0;
  const completedRank = behind ? 3 : 2;
  const otherRank = 4;
  const add = (row: ItemGrant | null) => {
    if (!row) return;
    if (row.kind === "all") {
      for (const child of row.grants) add(child);
      return;
    }
    if (row.kind === "at-level" || row.kind === "after-combats" || row.kind === "next-rounds") {
      add(row.grant);
      return;
    }
    if (row.kind === "named-components") {
      for (const id of row.ids) rank[coreParts.has(id) ? namedRank : otherRank] += 1;
      return;
    }
    if (row.kind === "random-components") {
      rank[otherRank] += row.count * (row.copies ?? 1);
      return;
    }
    if (row.kind === "random-completed" || row.kind === "gloves") {
      rank[completedRank] += row.count;
      return;
    }
    if (row.kind === "component-anvil") {
      rank[componentAnvilRank] += row.count;
      return;
    }
    if (row.kind === "level-anvils") {
      rank[componentAnvilRank] += row.levels.length;
      return;
    }
    if (row.kind === "completed-anvil" || row.kind === "coin-completed-anvils") {
      rank[anvilRank] += row.count;
      return;
    }
    if (row.kind === "buffet") {
      rank[componentAnvilRank] += 1;
      rank[otherRank] += 1;
      return;
    }
    if (row.kind === "choose-component") {
      rank[coreParts.size > 0 ? namedRank : otherRank] += row.rounds;
      return;
    }
    if (row.kind === "win-components") rank[4] += row.wins;
  };
  add(grant);
  return rank;
}

function completedChoices(builtFrom?: string, tankSide?: boolean): string[] {
  return COMPLETED.filter((id) => {
    const item = itemById.get(id);
    if (!item?.recipe) return false;
    if (builtFrom && !item.recipe.includes(builtFrom)) return false;
    if (tankSide && itemSide()[id] !== "tank") return false;
    return true;
  });
}

function giveComponentId(ctx: GrantCtx, id: string) {
  if (!id) return;
  if (ctx.state.buffet && COMPONENTS.includes(id)) {
    takeComponentAnvil(ctx.state, ctx.comp, ctx.rng, ctx.pool);
    return;
  }
  ctx.state.components.push(id);
  traceItem(ctx.state, "received", id);
}

function applyGrant(ctx: GrantCtx, grant: ItemGrant) {
  const { state, rng } = ctx;
  if (grant.kind === "all") {
    for (const child of grant.grants) applyGrant(ctx, child);
    return;
  }
  if (grant.kind === "named-components") {
    for (const id of grant.ids) giveComponentId(ctx, id);
    return;
  }
  if (grant.kind === "random-components") {
    const copies = grant.copies ?? 1;
    for (let index = 0; index < grant.count; index += 1) {
      const id = COMPONENTS[Math.floor(rng() * COMPONENTS.length)] ?? "";
      for (let copy = 0; copy < copies; copy += 1) giveComponentId(ctx, id);
    }
    return;
  }
  if (grant.kind === "random-completed") {
    const ids = completedChoices(grant.builtFrom, grant.tankSide);
    for (let index = 0; index < grant.count; index += 1) {
      if (!ids.length) return;
      const id = ids[Math.floor(rng() * ids.length)] ?? "";
      if (id && itemById.has(id)) {
        state.completed.push(id);
        traceItem(state, "granted", id);
      }
    }
    return;
  }
  if (grant.kind === "component-anvil") {
    for (let index = 0; index < grant.count; index += 1) takeComponentAnvil(state, ctx.comp, rng, ctx.pool);
    return;
  }
  if (grant.kind === "completed-anvil") {
    for (let index = 0; index < grant.count; index += 1) takeCompletedAnvil(state, ctx.comp, rng, ctx.pool);
    return;
  }
  if (grant.kind === "gloves") {
    for (let index = 0; index < grant.count; index += 1) {
      if (itemById.has(GLOVES)) {
        state.completed.push(GLOVES);
        traceItem(state, "granted", GLOVES);
      }
    }
    return;
  }
  if (grant.kind === "buffet") {
    state.buffet = true;
    return;
  }
  if (grant.kind === "coin-completed-anvils") {
    if (rng() < 0.5) return;
    for (let index = 0; index < grant.count; index += 1) takeCompletedAnvil(state, ctx.comp, rng, ctx.pool);
    return;
  }
  if (grant.kind === "choose-component") {
    const left = COMPONENTS.slice();
    const offers: string[] = [];
    for (let index = 0; index < grant.offers && left.length > 0; index += 1) {
      const at = Math.floor(rng() * left.length);
      const id = left.splice(at, 1)[0];
      if (id) offers.push(id);
    }
    const wanted = [
      ...missingParts(compCarry(ctx.comp), state.completed, state.components),
      ...missingParts(fallbackWithin(ctx.comp, state.completed), state.completed, state.components),
      ...missingParts(storedTankItems(ctx.comp), state.completed, state.components),
    ];
    const pick = wanted.find((id) => offers.includes(id)) ?? offers[0] ?? "";
    if (pick) state.pending.push({ kind: "next-rounds", left: grant.rounds, grant: { kind: "named-components", ids: [pick] } });
    return;
  }
  if (grant.kind === "level-anvils") {
    state.pending.push({ kind: "level-anvil", levels: [...grant.levels], since: state.level });
    return;
  }
  if (grant.kind === "at-level") {
    if (state.level >= grant.level) applyGrant(ctx, grant.grant);
    else state.pending.push({ kind: "at-level", level: grant.level, grant: grant.grant });
    return;
  }
  if (grant.kind === "after-combats") {
    state.pending.push({ kind: "after-combats", left: grant.combats, grant: grant.grant });
    return;
  }
  if (grant.kind === "next-rounds") {
    state.pending.push({ kind: "next-rounds", left: grant.rounds, grant: grant.grant });
    return;
  }
  if (grant.kind === "win-components") state.pending.push({ kind: "win-components", left: grant.wins });
}

function compCarry(comp: Comp): readonly string[] {
  return comp.carryItems;
}

function fallbackWithin(comp: Comp, completed: readonly string[]): string[] {
  const open = Math.max(0, 3 - comp.carryItems.filter((id) => completed.includes(id)).length);
  const ids: string[] = [];
  for (const id of carryFallbackIds(comp)) {
    if (comp.carryItems.includes(id) || completed.includes(id)) continue;
    if (ids.length >= open) break;
    ids.push(id);
  }
  return ids;
}

function rollAugmentTiers(state: SimState, rng: () => number, encounterId: string) {
  const row = AUGMENT_PATTERNS[pickWeighted(rng, AUGMENT_PATTERNS.map((pattern) => pattern.weight))];
  const tiers: ["Silver" | "Gold" | "Prismatic", "Silver" | "Gold" | "Prismatic", "Silver" | "Gold" | "Prismatic"] = [
    ...(row?.tiers ?? ["Silver", "Silver", "Silver"]),
  ];
  // Codex, read 2026-12-04 KST: six encounters set a pick's tier outright.
  // First is 2-1 and last is 4-2, the same order as the pattern table on that page.
  if (encounterId === "golden-gala") tiers[0] = tiers[1] = tiers[2] = "Gold";
  if (encounterId === "prismatic-party") tiers[0] = tiers[1] = tiers[2] = "Prismatic";
  if (encounterId === "golden-prelude") tiers[0] = "Gold";
  if (encounterId === "prismatic-opener") tiers[0] = "Prismatic";
  if (encounterId === "golden-finale") tiers[2] = "Gold";
  if (encounterId === "prismatic-finisher") tiers[2] = "Prismatic";
  state.augmentTiers = tiers;
}

function offerAugment(ctx: GrantCtx) {
  if (!SHOP_RULES.itemGrants) return;
  const tier = ctx.state.augmentTiers?.[ctx.state.augmentIndex] ?? "Silver";
  ctx.state.augmentIndex += 1;
  const catalog = AUGMENT_OFFERS[tier];
  const indexes = catalog.map((_, index) => index);
  let best: ItemGrant | null = null;
  let bestRank: number[] | null = null;
  for (let offer = 0; offer < 3 && indexes.length > 0; offer += 1) {
    const at = Math.floor(ctx.rng() * indexes.length);
    const index = indexes.splice(at, 1)[0];
    const grant = index == null ? null : (catalog[index]?.grant ?? null);
    if (!grant) continue;
    const rank = grantRank(grant, ctx.comp, ctx.state);
    if (rank.every((value) => value === 0)) continue;
    if (!bestRank || betterRank(rank, bestRank)) {
      best = grant;
      bestRank = rank;
    }
  }
  if (!best) return;
  applyGrant(ctx, best);
  craftFocus(ctx.state, ctx.comp, ctx.pool);
}

function flushRoundGrants(ctx: GrantCtx) {
  if (!SHOP_RULES.itemGrants) return;
  const due = ctx.state.pending;
  ctx.state.pending = [];
  let granted = false;
  for (const row of due) {
    if (row.kind !== "next-rounds") {
      ctx.state.pending.push(row);
      continue;
    }
    applyGrant(ctx, row.grant);
    granted = true;
    if (row.left > 1) ctx.state.pending.push({ kind: "next-rounds", left: row.left - 1, grant: row.grant });
  }
  if (granted) craftFocus(ctx.state, ctx.comp, ctx.pool);
}

function flushLevelGrants(ctx: GrantCtx) {
  if (!SHOP_RULES.itemGrants) return;
  const due = ctx.state.pending;
  ctx.state.pending = [];
  let granted = false;
  for (const row of due) {
    if (row.kind === "level-anvil") {
      let waiting = false;
      for (const level of row.levels) {
        if (level <= row.since || ctx.state.levelAnvils.includes(level)) continue;
        if (ctx.state.level < level) {
          waiting = true;
          continue;
        }
        ctx.state.levelAnvils.push(level);
        takeComponentAnvil(ctx.state, ctx.comp, ctx.rng, ctx.pool);
        granted = true;
      }
      if (waiting) ctx.state.pending.push(row);
      continue;
    }
    if (row.kind === "at-level") {
      if (ctx.state.level >= row.level) {
        applyGrant(ctx, row.grant);
        granted = true;
      } else ctx.state.pending.push(row);
      continue;
    }
    ctx.state.pending.push(row);
  }
  if (granted) craftFocus(ctx.state, ctx.comp, ctx.pool);
}

function flushCombatGrants(ctx: GrantCtx, win: boolean) {
  if (!SHOP_RULES.itemGrants) return;
  const due = ctx.state.pending;
  ctx.state.pending = [];
  let granted = false;
  for (const row of due) {
    if (row.kind === "after-combats") {
      const left = row.left - 1;
      if (left <= 0) {
        applyGrant(ctx, row.grant);
        granted = true;
      } else ctx.state.pending.push({ kind: "after-combats", left, grant: row.grant });
      continue;
    }
    if (row.kind === "win-components") {
      if (!win) {
        ctx.state.pending.push(row);
        continue;
      }
      const choices = COMPONENTS.filter((id) => !ctx.state.questSeen.includes(id));
      const id = choices[Math.floor(ctx.rng() * choices.length)] ?? "";
      if (id) {
        ctx.state.questSeen.push(id);
        giveComponentId(ctx, id);
        granted = true;
      }
      if (row.left > 1) ctx.state.pending.push({ kind: "win-components", left: row.left - 1 });
      continue;
    }
    ctx.state.pending.push(row);
  }
  if (granted) craftFocus(ctx.state, ctx.comp, ctx.pool);
}

function makeSeat(
  comp: Comp,
  guide: GuideFinish,
  actions: readonly RoundAction[],
  state: SimState,
  rng: () => number,
  record: boolean,
  trace: boolean,
  diagnose: boolean,
  focus: boolean,
): Seat {
  const playStage = SHOP_RULES.itemAtFiveOne ? "5-1" : guide.stage;
  return {
    focus,
    comp,
    guide,
    rng,
    state,
    record,
    trace,
    diagnose,
    actionAt: new Map(actions.map((row) => [row.stage, row.action])),
    granted: new Set(),
    metrics: blankMetrics(),
    seen: new Set(),
    lastOk: new Map(),
    snaps: new Map(),
    deadline: null,
    handed: null,
    itemMiss: null,
    start: ROUNDS.findIndex((step) => step.id === "2-1"),
    end: ROUNDS.findIndex((step) => step.id === playStage),
    unitAt: ROUNDS.findIndex((step) => step.id === guide.stage),
    playStage,
    levels: boardLevels(guide),
    closed: false,
  };
}

function openSeat(seat: Seat) {
  const { state, comp, guide, rng } = seat;
  const encounter = ENCOUNTERS[pickWeighted(rng, ENCOUNTERS.map((row) => row.weight))] ?? ENCOUNTERS[0];
  if (!encounter) throw new Error("encounter table is empty");
  openEncounter(state, encounter.id, rng, comp);
  if (SHOP_RULES.itemGrants) rollAugmentTiers(state, rng, encounter.id);
  sellJunk(state, comp);
  sellSpare(state, comp, guide);
}

const FOUR_FIVE_INDEX = ROUNDS.findIndex((step) => step.id === "4-5");

function stepSeat(
  seat: Seat,
  step: ReturnType<typeof roundList>[number],
  index: number,
  phase: "all" | "shop" | "after" = "all",
  forcedWin?: boolean,
  lobbyHp?: number,
) {
  const { state, comp, guide, rng } = seat;
  const { start, end, unitAt, levels, playStage } = seat;
  const metrics = seat.metrics;
  const grantCtx = { state, comp, rng };
  if (phase !== "after") {
  state.roundId = step.id;
  state.gold += baseGold(step.stage, step.round);
  const levelAtStart = state.level;
  state.xp += XP_PER_ROUND;
  levelUp(state);
  const leveledNaturally = state.level > levelAtStart;
  flushRoundGrants(grantCtx);
  flushLevelGrants(grantCtx);
  sellJunk(state, comp);
  sellSpare(state, comp, guide);
  if (step.kind === "augment") offerAugment(grantCtx);
  if (step.kind === "carousel" && step.stage >= 2 && step.stage <= 4) giveCarousel(state, comp, rng);
  else if (step.kind !== "carousel") {
    const useLatePolicy = index > unitAt && (lobbyHp !== undefined || index >= FOUR_FIVE_INDEX) && !seat.actionAt.has(step.id);
    if (useLatePolicy) {
      applyLateStageShop(state, leveledNaturally, step.kind, step.stage, lobbyHp, rng, comp, guide, step.id, seat.granted);
    } else {
      let action = playedAction(comp.id, step.id, seat.actionAt.get(step.id) ?? "save");
      if (lobbyHp !== undefined && action === "save" && step.kind !== "creep" && comp.pattern === "item-holder") {
        const targetLevel = step.id === "2-5" ? 5 : step.id === "3-2" ? 6 : step.id === "3-5" ? 7 : 0;
        if (targetLevel > 0 && state.level === targetLevel - 1 && !leveledNaturally) {
          const lvGold = goldForOneLevel(state.level, state.xp, state.cheaper);
          const winPush = state.winStreak >= 2 && state.gold - lvGold >= (step.id === "2-5" ? 10 : 20);
          const hpSave =
            (step.id === "3-2" && lobbyHp <= 74 && state.gold - lvGold >= 20) ||
            (step.id === "3-5" && lobbyHp <= 60 && state.gold - lvGold >= 20);
          if (winPush || hpSave) action = "level";
        }
      }
      applyShopAction(state, leveledNaturally, action, rng, comp, guide, step.id, seat.granted);
    }
    remember(state, comp, guide);
    flushLevelGrants(grantCtx);
  }
  }
  if (phase === "shop") return;
  if (step.kind === "combat" || step.kind === "augment") {
    const win = forcedWin !== undefined ? forcedWin : rng() < 0.5;
    if (win) {
      state.winStreak += 1;
      state.lossStreak = 0;
    } else {
      state.lossStreak += 1;
      state.winStreak = 0;
    }
    state.gold += (win ? WIN_GOLD : 0) + streakGold(win ? state.winStreak : state.lossStreak);
    if (step.kind === "combat") {
      flushCombatGrants(grantCtx, win);
      tickCombatUnlocks(state, comp, guide, win, step.id, seat.granted);
    }
  }
  if (step.kind === "creep" || step.id === "1-4") giveCreep(state, comp, step.stage, rng);
  const combatGold = step.kind === "combat" ? state.gold : null;
  state.gold += interestGold(state.gold);
  if (index >= start && (index <= end || lobbyHp !== undefined)) {
    applyUnlocks(state, comp, combatGold, seat.granted, step.id, guide);
    if (lobbyHp !== undefined && index >= unitAt) {
      applyLateCapUnlocks(state, comp, guide, combatGold, seat.granted, step.id);
    }
  }
  if (index >= start && index <= end) {
    if ((step.id === "4-2" || step.id === "4-5") && step.id !== playStage) {
      const early = fieldBoard(state, comp, guide);
      const marked = itemSnapshot(state, comp, early.units);
      if (step.id === "4-2") metrics.itemAt42 = marked;
      if (step.id === "4-5") metrics.itemAt45 = marked;
    }
    const atUnit = index === unitAt;
    const atEnd = index === end;
    if (atUnit || atEnd) settleTools(state, comp, rng);
    const bag = finishBag(state, comp);
    const field = fieldBoard(state, comp, guide);
    const ok = milestoneBoardOk(comp, field.units, field.items, state.level);
    const carry = state.owned[comp.carryId] ?? 0;
    const onBoard = field.units.some((unit) => unit.championId === comp.carryId);
    const unitNow = state.level >= guide.level && onBoard && state.gold >= guide.minGold && carry >= guide.carryCopies;
    const marked = itemSnapshot(state, comp, field.units);
    if (step.id === "4-2" && atEnd) metrics.itemAt42 = marked;
    if (step.id === "5-1") metrics.itemAt51 = marked;
    if (seat.trace && index <= unitAt) {
      const roundNo = index - start + 1;
      if (unitNow && metrics.unitRound == null) {
        metrics.unitRound = roundNo;
        metrics.unitStage = step.id;
        metrics.unitSpent = state.spent;
        metrics.unitRerolls = state.rerolls;
      }
      if (atUnit && !unitNow) {
        metrics.unitRound = null;
        metrics.unitStage = null;
      }
    }
    if (seat.trace) {
      const roundNo = index - start + 1;
      const itemNow = SHOP_RULES.itemAtFiveOne ? marked : unitNow && marked;
      if (itemNow && metrics.itemRound == null) {
        metrics.itemRound = roundNo;
        metrics.itemStage = step.id;
        metrics.itemSpent = state.spent;
        metrics.itemRerolls = state.rerolls;
      }
    }
    if (index <= unitAt && state.level >= 4 && state.level < guide.level) {
      seat.seen.add(state.level);
      seat.lastOk.set(state.level, ok);
      if (seat.record) seat.snaps.set(state.level, { stage: step.id, level: state.level, units: field.units, itemIds: field.items });
    }
    if (atUnit) {
      const gated = itemGate(state, comp, field.units, bag);
      const legacyItem = unitNow && gated;
      const legacyStrict = unitNow && exactGear(comp, field.units, bag) && (!SHOP_RULES.unlockShop || strictUnlock(state, comp, field.units));
      const gear = finishGear(comp, field.units, bag);
      const finalOk = state.level >= guide.level && state.gold >= guide.minGold && carry >= guide.carryCopies && onBoard && ok && gated;
      if (seat.record) seat.deadline = { stage: step.id, level: state.level, units: field.units, itemIds: gear.ok ? gear.itemIds : field.items };
      const levelOk = levels.map((level) => seat.seen.has(level) && seat.lastOk.get(level) === true);
      const tank = finishTankId(comp);
      metrics.unitOk = unitNow;
      metrics.legacyItemOk = legacyItem;
      metrics.legacyStrictOk = legacyStrict;
      metrics.levelShort = state.level < guide.level;
      metrics.carryOff = !onBoard;
      metrics.copiesShort = carry < guide.carryCopies;
      metrics.goldShort = state.gold < guide.minGold;
      metrics.unlocks = Object.entries(state.unlockedStage).map(([championId, stage]) => ({ championId, stage }));
      metrics.promiseShops = state.promiseShops;
      metrics.tankOwned = tank != null && (state.owned[tank] ?? 0) > 0;
      metrics.tankFielded = tank != null && field.units.some((unit) => unit.championId === tank);
      seat.handed = {
        chain: levelOk.every(Boolean) && finalOk,
        levelOk,
        finalOk,
        unitOk: unitNow,
        itemOk: legacyItem,
        snaps: seat.snaps,
        deadline: seat.deadline,
        granted: [...seat.granted],
      };
    }
    if (atEnd) {
      const handed = seat.handed;
      if (!handed) throw new Error(`${comp.id} missed ${guide.stage}`);
      const looseReady = storedItemsReady(comp, state.completed);
      const looseStrict = exactList(comp, state.completed);
      const headline = SHOP_RULES.itemAtFiveOne
        ? SHOP_RULES.looseTank
          ? looseReady
          : marked
        : SHOP_RULES.looseTank
          ? handed.unitOk && looseReady
          : handed.itemOk;
      const strict = SHOP_RULES.itemAtFiveOne
        ? SHOP_RULES.looseTank
          ? looseStrict
          : strictSnapshot(state, comp, field.units)
        : SHOP_RULES.looseTank
          ? handed.unitOk && looseStrict
          : metrics.legacyStrictOk;
      metrics.itemOk = headline;
      metrics.strictOk = strict;
      metrics.gearShort = !marked;
      metrics.itemsCrafted = SHOP_RULES.looseTank ? storedItemsReady(comp, state.completed) : storedItemsReady(comp, bag);
      if (!headline) {
        metrics.itemRound = null;
        metrics.itemStage = null;
      }
      seat.itemMiss = seat.diagnose && !headline ? explainItemMiss(state, comp, field.units, handed.unitOk) : null;
      seat.closed = true;
    }
  }
}

function runSeats(seats: readonly Seat[]): Play {
  const focus = seats[0];
  if (!focus) throw new Error("lobby has no player");
  for (const seat of seats) openSeat(seat);
  for (let index = 0; index < ROUNDS.length; index += 1) {
    const step = ROUNDS[index];
    if (!step) break;
    for (const seat of seats) stepSeat(seat, step, index);
    if (focus.closed) {
      if (!focus.handed) throw new Error(`${focus.comp.id} missed ${focus.guide.stage}`);
      return { ...focus.handed, metrics: focus.metrics, itemMiss: focus.itemMiss };
    }
  }
  throw new Error(`${focus.comp.id} missed ${focus.playStage}`);
}

function playTrial(
  comp: Comp,
  guide: GuideFinish,
  actions: readonly RoundAction[],
  rng: () => number,
  record: boolean,
  options?: TrialOptions,
): Play {
  const state = freshState();
  if (options?.diagnose) state.itemTrace = { received: [], crafted: [], granted: [] };
  return runSeats([
    makeSeat(comp, guide, actions, state, rng, record, options?.trace === true, options?.diagnose === true, true),
  ]);
}

function playLobby(
  comp: Comp,
  guide: GuideFinish,
  actions: readonly RoundAction[],
  trialSeed: number,
  mode: LobbyMode,
  same: number,
): Play {
  const pool = { ...initialPool };
  const weights = storedDecks().map((row) => ({ id: row.id, games: row.games }));
  const rivalIds = assignRivals(mode, comp.id, same, weights, mulberry32(hashSeed(`lobby-deck\0${trialSeed}`)));
  const seats = [
    makeSeat(comp, guide, actions, freshState(pool), mulberry32(trialSeed), false, true, false, true),
  ];
  rivalIds.forEach((id, slot) => {
    const rival = storedDecks().find((row) => row.id === id);
    if (!rival) throw new Error(`missing lobby deck ${id}`);
    seats.push(
      makeSeat(
        rival,
        guideFor(id),
        storedActions(id),
        freshState(pool),
        mulberry32(hashSeed(`lobby-rival\0${trialSeed}\0${slot}`)),
        false,
        false,
        false,
        false,
      ),
    );
  });
  return runSeats(seats);
}

export type LobbyStageSnap = {
  id: string;
  score: number | null;
  hp: number;
  twoStarCount: number;
  carryTwoStar: boolean;
};

export type LobbyHealthTrial = {
  place: number;
  scoredFights: number;
  unscoredFights: number;
  stages: LobbyStageSnap[];
};

export type LobbyScoreMode = "stat" | ScoreMode | "ensemble";

function dealsPlayerDamage(step: { id: string; kind: string }): boolean {
  return step.kind === "combat" || step.id === "3-2" || step.id === "4-2";
}

function liveBoard(seat: Seat): LiveBoard {
  const field = fieldBoard(seat.state, seat.comp, seat.guide);
  const held = itemHolders(seat.comp, field.units, seat.state.completed);
  const units: { id: string; star: 1 | 2 | 3; itemIds: string[] }[] = [];
  for (const unit of field.units) {
    if (unit.copies <= 0) continue;
    const star: 1 | 2 | 3 = unit.copies >= 9 ? 3 : unit.copies >= 3 ? 2 : 1;
    units.push({ id: unit.championId, star, itemIds: [...(held.get(unit.championId) ?? [])] });
  }
  return {
    units,
    activeTraits: fieldScore(field.units, field.items).activeTraits.length,
    traits: traitCounts(field.units),
    level: seat.state.level,
  };
}

function boardSet(compId: string): ScoreSet {
  return compId.startsWith("s19-") ? "19" : "18";
}

function boardPower(
  board: LiveBoard,
  stage: number,
  roundId: string,
  compId: string,
  units: readonly string[],
  mode: LobbyScoreMode,
): number | null {
  if (mode === "stat") return liveScore(board);
  if (board.level == null || board.traits == null) return null;
  const scoreBoard = { set: boardSet(compId), level: board.level, stage, roundId, units: board.units, traits: board.traits };
  const excludeKey = lobbyExcludeKey(compId, units);
  if (mode === "ensemble") return ensemblePlace(liveScore(board), scoreBoard, excludeKey).score;
  return pseudoPlace(scoreBoard, mode, excludeKey).score;
}

/**
 * Health lobby. The default stepSeat coin flip is not used on player-damage rounds.
 * 2-1 keeps that coin and does not move health. 3-2 and 4-2 do: the round list marks
 * them as augment, and treating them as player combat is an assumption.
 * A fight with a missing board score draws a coin from the match stream. That coin is
 * not a win probability and does not depend on the scale.
 * Every unit still on the winner's board is counted as surviving. Unit deaths are not simulated.
 */
function playHealthLobby(
  comp: Comp,
  guide: GuideFinish,
  actions: readonly RoundAction[],
  trialSeed: number,
  mode: "meta" | "fixed",
  same: number,
  scale: number,
  scoreMode: LobbyScoreMode,
  rivalActions?: Readonly<Record<string, readonly RoundAction[]>>,
): LobbyHealthTrial {
  const pool = { ...initialPool };
  const weights = storedDecks().map((row) => ({ id: row.id, games: row.games }));
  const rivalIds = assignRivals(mode, comp.id, same, weights, mulberry32(hashSeed(`lobby-deck\0${trialSeed}`)));
  const seats = [makeSeat(comp, guide, actions, freshState(pool), mulberry32(trialSeed), false, true, false, true)];
  rivalIds.forEach((id, slot) => {
    const rival = storedDecks().find((row) => row.id === id);
    if (!rival) throw new Error(`missing lobby deck ${id}`);
    seats.push(
      makeSeat(
        rival,
        guideFor(id),
        rivalActions?.[id] ?? storedActions(id),
        freshState(pool),
        mulberry32(hashSeed(`lobby-rival\0${trialSeed}\0${slot}`)),
        false,
        false,
        false,
        false,
      ),
    );
  });
  if (scoreMode === "stat" || scoreMode === "ensemble") lockedPlaceFit();
  const pairRng = mulberry32(hashSeed(`lobby-pair\0${trialSeed}`));
  const matchRng = mulberry32(hashSeed(`lobby-match\0${trialSeed}`));
  const placeRng = mulberry32(hashSeed(`lobby-place\0${trialSeed}`));
  const health = seats.map(() => ({ hp: LOBBY_START_HP, prevHp: LOBBY_START_HP, place: null as number | null }));
  let scoredFights = 0;
  let unscoredFights = 0;
  const stages: LobbyStageSnap[] = [];
  const marked = new Set<string>(STAGE_MARKS);
  const note = (stepId: string, aliveAtStart: readonly number[], precomputed: LiveBoard | null) => {
    if (!marked.has(stepId)) return;
    const row = health[0];
    const seat = seats[0];
    if (!row || !seat) return;
    const played = aliveAtStart.includes(0);
    const board = played ? precomputed ?? liveBoard(seat) : null;
    const step = ROUNDS.find((round) => round.id === stepId);
    const score = board && step ? boardPower(board, step.stage, step.id, seat.comp.id, seat.comp.units, scoreMode) : null;
    const twoStarCount = board ? board.units.filter((u) => u.star >= 2).length : 0;
    const carryTwoStar = board ? board.units.some((u) => u.id === seat.comp.carryId && u.star >= 2) : false;
    stages.push({ id: stepId, score, hp: row.hp, twoStarCount, carryTwoStar });
  };
  for (const seat of seats) {
    seat.state.inLobby = true;
    openSeat(seat);
  }
  for (let index = 0; index < ROUNDS.length && health[0]?.place == null; index += 1) {
    const step = ROUNDS[index];
    if (!step) break;
    const alive = health.flatMap((row, seatIndex) => (row.place == null && row.hp > 0 ? [seatIndex] : []));
    if (alive.length <= 1) {
      const last = health[alive[0] ?? -1];
      if (last && last.place == null) last.place = 1;
      break;
    }
    if (!dealsPlayerDamage(step)) {
      for (const seatIndex of alive) {
        const seat = seats[seatIndex];
        const hp = health[seatIndex]?.hp;
        if (seat) stepSeat(seat, step, index, "all", undefined, hp);
      }
      note(step.id, alive, null);
      continue;
    }
    for (const seatIndex of alive) {
      const seat = seats[seatIndex];
      const hp = health[seatIndex]?.hp;
      if (seat) stepSeat(seat, step, index, "shop", undefined, hp);
    }
    const boards = seats.map((seat) => liveBoard(seat));
    for (const seatIndex of alive) {
      const row = health[seatIndex];
      if (row) row.prevHp = row.hp;
    }
    const wins = new Map<number, boolean>();
    for (const pair of pairAlive(alive, health.map((row) => row.hp), pairRng)) {
      const rightIndex = pair.right ?? pair.ghostSource;
      const leftBoard = boards[pair.left];
      const rightBoard = rightIndex == null ? undefined : boards[rightIndex];
      if (!leftBoard || !rightBoard || rightIndex == null) throw new Error("pair is missing a board");
      const leftSeat = seats[pair.left];
      const rightSeat = seats[rightIndex];
      if (!leftSeat || !rightSeat) throw new Error("pair is missing a board");
      const chance = winProbability(
        boardPower(leftBoard, step.stage, step.id, leftSeat.comp.id, leftSeat.comp.units, scoreMode),
        boardPower(rightBoard, step.stage, step.id, rightSeat.comp.id, rightSeat.comp.units, scoreMode),
        scale,
      );
      const roll = matchRng();
      const leftWins = chance == null ? roll < 0.5 : roll < chance;
      if (pair.left === 0 || pair.right === 0) {
        if (chance == null) unscoredFights += 1;
        else scoredFights += 1;
      }
      wins.set(pair.left, leftWins);
      if (pair.right != null) wins.set(pair.right, !leftWins);
      const loser = leftWins ? pair.right : pair.left;
      if (loser == null) continue;
      const damage = playerDamage(step.stage, (leftWins ? leftBoard : rightBoard).units.length);
      if (damage == null) throw new Error(`no published player damage for stage ${step.stage}`);
      const row = health[loser];
      if (!row) throw new Error("missing health");
      row.hp -= damage;
    }
    for (const seatIndex of alive) {
      const win = wins.get(seatIndex);
      const seat = seats[seatIndex];
      const hp = health[seatIndex]?.hp;
      if (win == null || !seat) throw new Error(`seat ${seatIndex} was not paired`);
      stepSeat(seat, step, index, "after", win, hp);
    }
    const dead = alive.flatMap((seatIndex) => {
      const row = health[seatIndex];
      if (!row || row.hp > 0) return [];
      return [{ index: seatIndex, hp: row.hp, prevHp: row.prevHp }];
    });
    const firstPlace = alive.length - dead.length + 1;
    eliminationOrder(dead, placeRng).forEach((seatIndex, offset) => {
      const row = health[seatIndex];
      if (row) row.place = firstPlace + offset;
    });
    const still = health.filter((row) => row.place == null && row.hp > 0);
    if (still.length === 1 && still[0]) still[0].place = 1;
    note(step.id, alive, boards[0] ?? null);
  }
  const unplaced = health.flatMap((row, seatIndex) => (row.place == null ? [{ index: seatIndex, hp: row.hp, prevHp: row.prevHp }] : []));
  eliminationOrder(unplaced, placeRng).forEach((seatIndex, offset) => {
    const row = health[seatIndex];
    if (row) row.place = offset + 1;
  });
  const place = health[0]?.place;
  if (place == null) throw new Error(`${comp.id} finished without a place`);
  return { place, scoredFights, unscoredFights, stages };
}

/** Seed for the health lobby. It is not a shop holdout seed. */
export function lobbyHealthSeed(compId: string, index: number): number {
  if (!Number.isInteger(index) || index < 0) throw new Error(`bad lobby index ${index}`);
  return (hashSeed(`lobby-health\0${compId}`) + index * 997) >>> 0;
}

/** Fixed-seed health lobbies. `meta` draws rivals by published games. `fixed` locks `same` rivals to this deck. */
export function measureLobbyHealth(
  comp: Comp,
  actions: readonly RoundAction[],
  indexes: readonly number[],
  mode: "meta" | "fixed",
  same: number,
  scale: number,
  scoreMode: LobbyScoreMode = "stat",
  rivalActions?: Readonly<Record<string, readonly RoundAction[]>>,
): LobbyHealthTrial[] {
  const guide = guideFor(comp.id);
  if (!actionsCover(comp.id, actions)) throw new Error(`${comp.id} actions do not cover ${guide.stage}`);
  if (!(scale > 0) || !Number.isFinite(scale)) throw new Error("lobby scale must be positive");
  return indexes.map((index) => playHealthLobby(comp, guide, actions, lobbyHealthSeed(comp.id, index), mode, same, scale, scoreMode, rivalActions));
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
  let unitHits = 0;
  let itemHits = 0;
  let example: Play | null = null;
  const fallback = new Map<number, Snap>();
  const unlockDefs = unlocksFor(comp);
  const unlockHits = new Map<string, number>();
  for (const def of unlockDefs) {
    if (def.check || SHOP_RULES.unlockShop) unlockHits.set(def.championId, 0);
  }
  const seed = hashSeed(comp.id);
  for (let trial = 0; trial < trials; trial += 1) {
    const rng = mulberry32(seed + trial * 997);
    const played = playTrial(comp, guide, actions, rng, example === null);
    if (played.chain) chainHits += 1;
    if (played.unitOk) unitHits += 1;
    if (played.itemOk) itemHits += 1;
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
    unitHits,
    itemHits,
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
            hits: def.check || SHOP_RULES.unlockShop ? (unlockHits.get(def.championId) ?? 0) : null,
          })),
        }
      : {}),
  };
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

/** Streams used to measure the shop. Tuning never reads eval or holdout. */
export const MEASURE_STREAMS = ["eval", "tune", "holdout"] as const;

export type MeasureStream = (typeof MEASURE_STREAMS)[number];

/**
 * One reproducible trial seed.
 * The stored-path replay seed (`hashSeed(compId) + trial * 997`) is a different stream and is not used here.
 */
export function measureSeed(stream: MeasureStream, compId: string, index: number): number {
  if (!MEASURE_STREAMS.includes(stream)) throw new Error(`bad measure stream ${stream}`);
  if (!Number.isInteger(index) || index < 0) throw new Error(`bad measure index ${index}`);
  return (hashSeed(`${stream}\0${compId}`) + index * 997) >>> 0;
}

export type LobbyMeasure = {
  /** solo leaves the pool to this player. meta draws all 7 rivals. fixed locks `same` of them to this deck. */
  mode: LobbyMode;
  /** Same-deck rivals when mode is fixed. 0 still fills the other seven from the remaining weights. */
  same?: number;
};

export type MeasureOptions = { lobby?: LobbyMeasure };

function playMeasured(comp: Comp, guide: GuideFinish, actions: readonly RoundAction[], trialSeed: number, lobby: LobbyMeasure | undefined, diagnose: boolean): Play {
  if (!lobby || lobby.mode === "solo") {
    return playTrial(comp, guide, actions, mulberry32(trialSeed), false, { trace: true, diagnose });
  }
  if (diagnose) throw new Error("lobby diagnosis is not part of this measurement");
  return playLobby(comp, guide, actions, trialSeed, lobby.mode, lobby.same ?? 0);
}

/** How often switching stored decks finishes one of them. Uses the measure stream, not the stored replay seed. */
export function measureMatched(indexes: readonly number[], stream: MeasureStream): number {
  const decks = storedDecks();
  let hits = 0;
  for (const index of indexes) {
    if (playMatched(decks, mulberry32(measureSeed(stream, "matched", index))).hit) hits += 1;
  }
  return hits;
}

function slotsLeft(comp: Comp, granted: readonly string[]): number {
  const left = granted.slice();
  const take = (id: string) => {
    const index = left.indexOf(id);
    if (index < 0) return false;
    left.splice(index, 1);
    return true;
  };
  let carry = 0;
  for (const id of comp.carryItems) if (take(id)) carry += 1;
  if (carry < 3) {
    for (const id of carryFallbackIds(comp)) {
      if (carry >= 3) break;
      if (comp.carryItems.includes(id)) continue;
      if (take(id)) carry += 1;
    }
  }
  let tanks = 0;
  for (const id of storedTankItems(comp)) {
    if (comp.carryItems.includes(id)) continue;
    if (!take(id)) tanks += 1;
  }
  return Math.max(0, 3 - carry) + tanks;
}

/** BIS components still short after completed cores and tank items. Received components only. */
function unmetComponents(comp: Comp, completed: readonly string[], received: readonly string[]): { id: string; have: number; need: number }[] {
  const done = completed.slice();
  const need = new Map<string, number>();
  const take = (id: string) => {
    const index = done.indexOf(id);
    if (index < 0) return false;
    done.splice(index, 1);
    return true;
  };
  const want = (id: string) => {
    if (take(id)) return;
    const recipe = itemById.get(id)?.recipe;
    if (!recipe) return;
    for (const part of recipe) need.set(part, (need.get(part) ?? 0) + 1);
  };
  for (const id of comp.carryItems) want(id);
  for (const id of storedTankItems(comp)) {
    if (comp.carryItems.includes(id)) continue;
    want(id);
  }
  const have = new Map<string, number>();
  for (const id of received) have.set(id, (have.get(id) ?? 0) + 1);
  return [...need.entries()]
    .filter(([id, count]) => (have.get(id) ?? 0) < count)
    .map(([id, count]) => ({ id, have: have.get(id) ?? 0, need: count }))
    .sort((left, right) => right.need - right.have - (left.need - left.have) || left.id.localeCompare(right.id));
}

function explainItemMiss(state: SimState, comp: Comp, units: readonly { championId: string }[], unitOk: boolean): ItemMiss {
  const trace = state.itemTrace;
  if (!trace) throw new Error("item diagnosis recorded nothing");
  const eight = new Set(COMPONENTS);
  const received = trace.received.filter((id) => eight.has(id));
  const tank = finishTankId(comp);
  const unlockBlocked = Boolean(
    tank &&
      wantsUnlock(comp, tank) &&
      !(state.unlockedStage[tank] && (state.owned[tank] ?? 0) > 0 && units.some((unit) => unit.championId === tank)),
  );
  const allowed = new Set([...comp.carryItems, ...storedTankItems(comp)]);
  return classifyItemMiss({
    itemsReady: storedItemsReady(comp, state.completed),
    bagCanFinish: slamWhenReady(state.components, state.completed, comp) != null,
    receiptCanFinish: slamWhenReady(received, trace.granted, comp) != null,
    receivedCount: received.length,
    slotsLeft: slotsLeft(comp, trace.granted),
    unitOk,
    unlockBlocked,
    shortComponents: unmetComponents(comp, state.completed, received),
    extraCrafts: trace.crafted.filter((id) => !allowed.has(id)),
  });
}

export type DiagnosedTrial = { metrics: TrialMetrics; miss: ItemMiss | null };

/** Same replay as measureTrials, plus one cause for each item miss. The cause is not read by the shop. */
export function diagnoseTrials(
  comp: Comp,
  actions: readonly RoundAction[],
  indexes: readonly number[],
  stream: MeasureStream,
  options?: MeasureOptions,
): DiagnosedTrial[] {
  const guide = guideFor(comp.id);
  if (!actionsCover(comp.id, actions)) throw new Error(`${comp.id} actions do not cover ${guide.stage}`);
  const rows: DiagnosedTrial[] = [];
  for (const index of indexes) {
    const played = playMeasured(comp, guide, actions, measureSeed(stream, comp.id, index), options?.lobby, true);
    if (played.unitOk !== played.metrics.unitOk || played.itemOk !== played.metrics.legacyItemOk) {
      throw new Error(`${comp.id} trace disagreed with the deadline gate`);
    }
    if (played.metrics.itemOk) {
      if (played.itemMiss) throw new Error(`${comp.id} item finish was classified as a miss`);
    } else if (!played.itemMiss) throw new Error(`${comp.id} item miss had no cause`);
    else if (played.itemMiss.itemsReady !== played.metrics.itemsCrafted) throw new Error(`${comp.id} item diagnosis disagreed with the crafted flag`);
    rows.push({ metrics: played.metrics, miss: played.itemMiss });
  }
  return rows;
}

/** Replay one stored action list. No lobby is the single-player pool. A lobby shares that pool with seven other decks. */
export function measureTrials(
  comp: Comp,
  actions: readonly RoundAction[],
  indexes: readonly number[],
  stream: MeasureStream,
  options?: MeasureOptions,
): TrialMetrics[] {
  const guide = guideFor(comp.id);
  if (!actionsCover(comp.id, actions)) throw new Error(`${comp.id} actions do not cover ${guide.stage}`);
  const rows: TrialMetrics[] = [];
  for (const index of indexes) {
    const played = playMeasured(comp, guide, actions, measureSeed(stream, comp.id, index), options?.lobby, false);
    if (played.unitOk !== played.metrics.unitOk || played.itemOk !== played.metrics.legacyItemOk) {
      throw new Error(`${comp.id} trace disagreed with the deadline gate`);
    }
    if (played.unitOk && played.metrics.unitRound == null) throw new Error(`${comp.id} unit finish had no round`);
    if (played.metrics.itemOk && played.metrics.itemRound == null) throw new Error(`${comp.id} item finish had no round`);
    rows.push(played.metrics);
  }
  return rows;
}

const ROUND_INDEX = new Map(ROUNDS.map((step, index) => [step.id, index]));

function stageStillOpen(stage: string, deadline: string): boolean {
  const now = ROUND_INDEX.get(stage);
  const end = ROUND_INDEX.get(deadline);
  if (now == null || end == null) return false;
  return now <= end;
}

function rankDecks(comps: readonly Comp[]): Comp[] {
  return comps.slice().sort((a, b) => a.avgPlace - b.avgPlace || b.games - a.games || a.id.localeCompare(b.id));
}

/** Highest item-finish progress. An equal progress keeps the earlier deck in rank order. */
function bestDeck(comps: readonly Comp[], components: readonly string[], completed: readonly string[]): Comp | null {
  let best: Comp | null = null;
  let bestKey: number[] | null = null;
  for (const comp of rankDecks(comps)) {
    const key = progressKey(comp, components, completed);
    if (!best || !bestKey || betterOutcome(key, bestKey)) {
      best = comp;
      bestKey = key;
    }
  }
  return best;
}

/** The stored decks that already have a guide stage. Set 18 is the top three. */
export function storedDecks(): Comp[] {
  const comps = activeRoster?.comps ?? topSampledComps();
  const guides = activeRoster?.guides ?? GUIDE_FINISHES;
  const ids = new Set(guides.map((row) => row.compId));
  return rankDecks(comps.filter((comp) => ids.has(comp.id)));
}

function storedActions(compId: string): readonly RoundAction[] {
  const actions = (activeRoster?.actions ?? BEST_ACTIONS)[compId];
  if (!actions) throw new Error(`no stored actions for ${compId}`);
  return actions;
}

/**
 * The stored deck whose carry and tank items best match what is already held,
 * among decks that can still finish by their guide stage. `missed` drops a deck
 * that can no longer finish. No item is added that the deck does not already store.
 */
export function matchTarget(
  comps: readonly Comp[],
  completed: readonly string[],
  stage: string,
  missed: ReadonlySet<string> = new Set(),
  components: readonly string[] = [],
): Comp | null {
  const open = comps.filter((comp) => !missed.has(comp.id) && stageStillOpen(stage, guideFor(comp.id).stage));
  return bestDeck(open, components, completed);
}

function openAt(comps: readonly Comp[], stage: string): Comp[] {
  return comps.filter((comp) => stageStillOpen(stage, guideFor(comp.id).stage));
}

function latestGuideStage(comps: readonly Comp[]): string {
  let stage = "2-1";
  let at = ROUND_INDEX.get(stage) ?? -1;
  for (const comp of comps) {
    const next = guideFor(comp.id).stage;
    const nextAt = ROUND_INDEX.get(next) ?? -1;
    if (nextAt > at) {
      stage = next;
      at = nextAt;
    }
  }
  return stage;
}

const MATCHED_POLICY =
  `${POLICY} 최종 덱은 한 조합으로 고정하지 않는다. 가이드 단계가 남은 저장 조합 중에서, 가진 완성 아이템으로 캐리 핵심(없으면 그 기물 표의 다음 완성 아이템)과 저장된 탱커 아이템을 가장 많이 맞추는 조합을 고른다. 그 라운드의 리롤, 레벨, 50골드 이자, 또는 리롤 후 레벨은 고른 덱에 저장된 행동이다.`;

export type MatchedExample = {
  compId: string;
  compName: string;
  stage: string;
  level: number;
  url: string;
  text: string;
  units: { championId: string; copies: number; temporary: boolean }[];
  itemIds: string[];
  strength: number;
  damage: number;
  tank: number;
  ratio: number;
  breakpoints: number;
};

export type MatchedPath = {
  trials: number;
  seed: number;
  hits: number;
  label: string;
  policy: string;
  summary: string;
  actions: RoundAction[];
  example: MatchedExample | null;
  decks: { compId: string; compName: string; stage: string; hits: number }[];
};

type MatchedPlay = {
  hit: boolean;
  comp: Comp | null;
  actions: RoundAction[];
  deadline: Snap | null;
};

function chainAlive(guide: GuideFinish, seen: ReadonlySet<number>, lastOk: ReadonlyMap<number, boolean>): boolean {
  for (let level = 4; level < guide.level; level += 1) {
    if (!seen.has(level) || lastOk.get(level) !== true) return false;
  }
  return true;
}

function playMatched(decks: readonly Comp[], rng: () => number): MatchedPlay {
  const state = freshState();
  const anchor = decks[0];
  if (!anchor) throw new Error("no stored deck");
  const encounter = ENCOUNTERS[pickWeighted(rng, ENCOUNTERS.map((row) => row.weight))] ?? ENCOUNTERS[0];
  if (!encounter) throw new Error("encounter table is empty");
  openEncounter(state, encounter.id, rng, anchor, decks);
  if (SHOP_RULES.itemGrants) rollAugmentTiers(state, rng, encounter.id);
  const opening = bestDeck(decks, state.components, state.completed);
  if (opening) {
    sellJunk(state, opening);
    sellSpare(state, opening, guideFor(opening.id));
  }
  const start = ROUNDS.findIndex((step) => step.id === "2-1");
  const endStage = latestGuideStage(decks);
  const end = ROUNDS.findIndex((step) => step.id === endStage);
  if (start < 0 || end < start) throw new Error(`matched path missed ${endStage}`);
  const seen = new Set<number>();
  const lastOk = new Map<number, boolean>();
  const actions: RoundAction[] = [];
  const granted = new Set<string>();
  for (let index = 0; index < ROUNDS.length; index += 1) {
    const step = ROUNDS[index];
    if (!step) break;
    state.roundId = step.id;
    state.gold += baseGold(step.stage, step.round);
    const levelAtStart = state.level;
    state.xp += XP_PER_ROUND;
    levelUp(state);
    const leveledNaturally = state.level > levelAtStart;
    const open = openAt(decks, step.id);
    const target = bestDeck(open, state.components, state.completed);
    const grantCtx = { state, comp: target ?? anchor, rng, pool: open };
    flushRoundGrants(grantCtx);
    flushLevelGrants(grantCtx);
    if (target) {
      sellJunk(state, target);
      sellSpare(state, target, guideFor(target.id));
    }
    if (step.kind === "augment") offerAugment(grantCtx);
    if (step.kind === "carousel" && step.stage >= 2 && step.stage <= 4) giveCarousel(state, target ?? anchor, rng, open);
    else if (step.kind !== "carousel") {
      const stored = target ? (storedActions(target.id).find((row) => row.stage === step.id)?.action ?? "save") : "save";
      const action = target ? playedAction(target.id, step.id, stored) : stored;
      if (index >= start) actions.push({ stage: step.id, action });
      if (target) {
        const guide = guideFor(target.id);
        applyShopAction(state, leveledNaturally, action, rng, target, guide, step.id, granted);
        remember(state, target, guide);
        flushLevelGrants(grantCtx);
      }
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
      if (step.kind === "combat" && target) {
        flushCombatGrants(grantCtx, win);
        tickCombatUnlocks(state, target, guideFor(target.id), win, step.id, granted);
      } else if (step.kind === "combat") flushCombatGrants(grantCtx, win);
    }
    if (step.kind === "creep" || step.id === "1-4") giveCreep(state, target ?? anchor, step.stage, rng, open);
    const combatGold = step.kind === "combat" ? state.gold : null;
    state.gold += interestGold(state.gold);
    if (index >= start && index <= end) {
      const openNow = openAt(decks, step.id);
      const chosen = bestDeck(openNow, state.components, state.completed);
      if (chosen) {
        applyUnlocks(state, chosen, combatGold, granted, step.id);
        const guide = guideFor(chosen.id);
        const field = fieldBoard(state, chosen, guide);
        const ok = milestoneBoardOk(chosen, field.units, field.items, state.level);
        if (state.level >= 4 && state.level < guide.level) {
          seen.add(state.level);
          lastOk.set(state.level, ok);
        }
        if (step.id === guide.stage) {
          const carry = state.owned[chosen.carryId] ?? 0;
          const onBoard = field.units.some((unit) => unit.championId === chosen.carryId);
          const gear = finishGear(chosen, field.units, state.completed);
          const gated = itemGate(state, chosen, field.units, state.completed);
          const finalOk =
            state.level >= guide.level &&
            state.gold >= guide.minGold &&
            carry >= guide.carryCopies &&
            onBoard &&
            ok &&
            gated &&
            chainAlive(guide, seen, lastOk);
          if (finalOk) {
            return {
              hit: true,
              comp: chosen,
              actions,
              deadline: { stage: step.id, level: state.level, units: field.units, itemIds: gear.itemIds },
            };
          }
        }
      }
      if (index === end) return { hit: false, comp: null, actions, deadline: null };
    }
  }
  throw new Error(`matched path missed ${endStage}`);
}

export function matchedSignature(path: MatchedPath) {
  return {
    trials: path.trials,
    seed: path.seed,
    hits: path.hits,
    actions: path.actions.map((row) => `${row.stage}:${row.action}`).join(","),
    example: path.example
      ? {
          compId: path.example.compId,
          stage: path.example.stage,
          level: path.example.level,
          units: path.example.units.map((unit) => `${unit.championId}:${unit.copies}`).join(","),
          items: path.example.itemIds.join(","),
          strength: Math.round(path.example.strength * 1000),
        }
      : null,
    decks: path.decks.map((row) => `${row.compId}:${row.hits}`).join(","),
  };
}

/** One seeded run. The target deck follows the completed items, and a hit is any stored deck finishing with its own items. */
export function simulateMatched(trials = TRIALS): MatchedPath {
  const decks = storedDecks();
  if (decks.length === 0) throw new Error("no stored deck");
  for (const comp of decks) {
    if (!actionsCover(comp.id, storedActions(comp.id))) throw new Error(`${comp.id} actions do not cover ${guideFor(comp.id).stage}`);
  }
  const seed = hashSeed(`matched:${decks.map((comp) => comp.id).join("|")}`);
  const byDeck = new Map(decks.map((comp) => [comp.id, 0]));
  let hits = 0;
  let examplePlay: MatchedPlay | null = null;
  let fallbackActions: RoundAction[] = [];
  for (let trial = 0; trial < trials; trial += 1) {
    const rng = mulberry32(seed + trial * 997);
    const played = playMatched(decks, rng);
    if (trial === 0) fallbackActions = played.actions;
    if (!played.hit || !played.comp) continue;
    hits += 1;
    byDeck.set(played.comp.id, (byDeck.get(played.comp.id) ?? 0) + 1);
    if (!examplePlay) examplePlay = played;
  }
  const shown = examplePlay?.actions ?? fallbackActions;
  const exampleComp = examplePlay?.comp ?? null;
  const snap = examplePlay?.deadline ?? null;
  const units = snap?.units ?? [];
  const itemIds = snap?.itemIds ?? [];
  const score = exampleComp ? scored(units, itemIds) : null;
  const guide = exampleComp ? guideFor(exampleComp.id) : null;
  return {
    trials,
    seed,
    hits,
    label: "나온 아이템",
    policy: MATCHED_POLICY + (activeRoster?.unlocks?.length ? SET19_POLICY : ""),
    summary: summarizeActions(shown),
    actions: shown.map((row) => ({ ...row })),
    example:
      exampleComp && guide && score
        ? {
            compId: exampleComp.id,
            compName: exampleComp.name,
            stage: guide.stage,
            level: snap?.level ?? guide.level,
            url: guide.url,
            text: guide.text,
            units: units.map((unit) => ({ ...unit, temporary: !exampleComp.units.includes(unit.championId) })),
            itemIds: [...itemIds],
            strength: score.strength,
            damage: score.damage,
            tank: score.tank,
            ratio: score.ratio,
            breakpoints: score.breakpoints,
          }
        : null,
    decks: decks.map((comp) => ({
      compId: comp.id,
      compName: comp.name,
      stage: guideFor(comp.id).stage,
      hits: byDeck.get(comp.id) ?? 0,
    })),
  };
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
    unitHits: path.unitHits,
    itemHits: path.itemHits,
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
