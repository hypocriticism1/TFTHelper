import { CHAMPIONS, ITEMS } from "../data/catalog.ts";
import { COMPS } from "../data/comps.ts";
import {
  AUGMENT_PATTERNS,
  CAROUSEL_STAGE_2_TO_4,
  ENCOUNTERS,
  POOL_CHAMPIONS_18,
  POOL_COPIES_18,
  REROLL_GOLD,
  SELL_GOLD,
  SHOP_ODDS_18,
  SHOP_SLOTS_18,
  START_LEVEL,
  WIN_GOLD,
  XP_BUY_AMOUNT,
  XP_BUY_GOLD,
  XP_PER_ROUND,
  XP_TO_REACH,
  baseGold,
  interestGold,
  roundList,
  streakGold,
  type AugmentTier,
  type EncounterDef,
} from "../data/published.ts";
import { ITEM_SIDE } from "../data/snapshot.ts";
import type { Comp } from "../data/types.ts";
import { boardIsStrong, fieldScore } from "./fieldStrength.ts";

export const TRIALS = 400;

const ROUNDS = roundList();
const FINAL_STAGE = "7-7";

type Milestone = {
  stage: string;
  title: string;
  itemRule: "none" | "any" | "comp";
  units: { championId: string; copies: number; temporary: boolean }[];
  goalItemId: string | null;
};

type PathDef = {
  id: string;
  label: string;
  summary: string;
  augments: readonly { stage: string; tier: AugmentTier; name: string; effect: string }[];
};

const PATHS: readonly PathDef[] = [
  {
    id: "econ",
    label: "경제",
    summary: "2-1에 골드 21, 3-2에 경험치와 무료 리롤, 4-2에 8레벨 리롤 20.",
    augments: [
      { stage: "2-1", tier: "Gold", name: "Gain 21 Gold", effect: "골드 21" },
      { stage: "3-2", tier: "Gold", name: "Epoch", effect: "지금과 이후 스테이지 시작마다 경험치 4, 무료 리롤 2" },
      { stage: "4-2", tier: "Gold", name: "Epic Rolldown", effect: "8레벨에 무료 리롤 20" },
    ],
  },
  {
    id: "item",
    label: "아이템",
    summary: "2-1에 대천사의 지팡이, 3-2에 경험치와 무료 리롤, 4-2에 8레벨 리롤 20.",
    augments: [
      { stage: "2-1", tier: "Gold", name: "Seraphim's Staff", effect: "대천사의 지팡이" },
      { stage: "3-2", tier: "Gold", name: "Epoch", effect: "지금과 이후 스테이지 시작마다 경험치 4, 무료 리롤 2" },
      { stage: "4-2", tier: "Gold", name: "Epic Rolldown", effect: "8레벨에 무료 리롤 20" },
    ],
  },
];

const champById = new Map(CHAMPIONS.map((unit) => [unit.id, unit]));
const itemById = new Map(ITEMS.map((item) => [item.id, item]));
const COMPONENTS = ITEMS.filter((item) => item.kind === "component").map((item) => item.id).sort();

function poolKey(id: string): string {
  return id.includes("Lux") ? "DA_Lux18_Base" : id;
}

function costOf(id: string): number {
  const unit = champById.get(id);
  if (!unit) throw new Error(`unknown champion ${id}`);
  return unit.cost;
}

const poolIdsByCost: Record<number, string[]> = { 1: [], 2: [], 3: [], 4: [], 5: [] };
const initialPool: Record<string, number> = {};
{
  const seen = new Set<string>();
  for (const unit of CHAMPIONS) {
    const key = poolKey(unit.id);
    if (seen.has(key)) continue;
    seen.add(key);
    initialPool[key] = POOL_COPIES_18[unit.cost] ?? 0;
    poolIdsByCost[unit.cost]?.push(key);
  }
  for (const cost of [1, 2, 3, 4, 5]) poolIdsByCost[cost]?.sort();
}

export function poolCountsMatch(): boolean {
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
  let gold = 0;
  const threes = Math.floor(left / 9);
  left -= threes * 9;
  const twos = Math.floor(left / 3);
  left -= twos * 3;
  gold += threes * (table[3] ?? 0) + twos * (table[2] ?? 0) + left * (table[1] ?? 0);
  return gold;
}

function compItemIds(comp: Comp): string[] {
  return [...comp.carryItems, ...comp.tankItems];
}

function goalItem(comp: Comp): string | null {
  return compItemIds(comp).find((id) => ITEM_SIDE[id]) ?? null;
}

function recipesFor(comp: Comp): [string, string][] {
  const recipes: [string, string][] = [];
  for (const id of compItemIds(comp)) {
    const recipe = itemById.get(id)?.recipe;
    if (recipe) recipes.push([recipe[0], recipe[1]]);
  }
  return recipes;
}

type ScoreKey = [number, number, number, number, string];

function better(a: ScoreKey, b: ScoreKey): boolean {
  for (let index = 0; index < 4; index += 1) {
    if (a[index] !== b[index]) return a[index] > b[index];
  }
  return a[4] < b[4];
}

function sharedPool(comp: Comp, maxCost: number): string[] {
  const traits = new Set(comp.units.flatMap((id) => champById.get(id)?.traits ?? []));
  return CHAMPIONS.filter((unit) => unit.cost <= maxCost && unit.traits.some((trait) => traits.has(trait))).map((unit) => unit.id);
}

function replaceTemp(comp: Comp, ids: string[], incoming: string): string[] {
  const temps = ids.filter((id) => !comp.units.includes(id));
  if (!temps.length || ids.includes(incoming)) return ids;
  let best = ids;
  let bestScore = -1;
  for (const temp of temps) {
    const next = ids.map((id) => (id === temp ? incoming : id));
    const score = fieldScore(next.map((id) => ({ championId: id, copies: 1 })), [], comp);
    if (!boardIsStrong(score)) continue;
    if (score.strength > bestScore) {
      best = next;
      bestScore = score.strength;
    }
  }
  return best;
}

function grow(comp: Comp, chosen: string[], slots: number, maxCost: number): string[] {
  const next = [...chosen];
  while (next.length < slots) {
    const score = fieldScore(next.map((id) => ({ championId: id, copies: 1 })), [], comp);
    if (next.length >= 2 && boardIsStrong(score) && next.length >= chosen.length) break;
    const pool = sharedPool(comp, maxCost).filter((id) => !next.includes(id));
    let best: string | null = null;
    let bestKey: ScoreKey | null = null;
    for (const id of pool) {
      const added = fieldScore([...next, id].map((unit) => ({ championId: unit, copies: 1 })), [], comp);
      const sides = (added.damage > 0 ? 1 : 0) + (added.tank > 0 ? 1 : 0);
      const key: ScoreKey = [sides, added.breakpoints, comp.units.includes(id) ? 1 : 0, -costOf(id), id];
      if (!bestKey || better(key, bestKey)) {
        best = id;
        bestKey = key;
      }
    }
    if (!best) break;
    next.push(best);
    const now = fieldScore(next.map((id) => ({ championId: id, copies: 1 })), [], comp);
    if (boardIsStrong(now)) break;
  }
  return next;
}

function copiesFor(comp: Comp, id: string, stage: string): number {
  if (!comp.units.includes(id) || costOf(id) > 1) return 1;
  if (stage === "2-1") return 1;
  return 3;
}

export function milestonesFor(comp: Comp): Milestone[] {
  const ones = comp.units.filter((id) => costOf(id) === 1);
  const opening = grow(comp, ones, 4, 1);
  let mid = [...opening];
  for (const id of comp.units.filter((unit) => costOf(unit) === 2)) {
    if (mid.length >= 5 || mid.includes(id)) continue;
    mid.push(id);
  }
  if (mid.length < 2) mid = grow(comp, mid, 4, 2);
  let late = [...mid];
  for (const id of comp.units.filter((unit) => costOf(unit) === 3)) {
    if (late.includes(id)) continue;
    if (late.length < 6) late.push(id);
    else late = replaceTemp(comp, late, id);
  }
  const goal = goalItem(comp);
  const boards = [
    { stage: "2-1", title: "2-1 임시 보드", itemRule: "none" as const, ids: opening },
    { stage: "3-2", title: "3-2 1코스트 2성", itemRule: "any" as const, ids: mid },
    { stage: "4-2", title: "4-2 3코스트와 완성 아이템", itemRule: "comp" as const, ids: late },
    { stage: FINAL_STAGE, title: "7-7 최종 덱", itemRule: "comp" as const, ids: [...comp.units] },
  ];
  return boards.map((board) => {
    const units = board.ids.map((id) => ({
      championId: id,
      copies: copiesFor(comp, id, board.stage),
      temporary: !comp.units.includes(id),
    }));
    const items = board.itemRule === "comp" && goal ? [goal] : [];
    const score = fieldScore(units, items, comp);
    if (!boardIsStrong(score)) throw new Error(`${comp.id} ${board.stage} is not a strong board`);
    return { stage: board.stage, title: board.title, itemRule: board.itemRule, units, goalItemId: items[0] ?? null };
  });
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
  freeRerolls: number;
  epoch: { xp: number; rerolls: number } | null;
  epochStage: number;
  rolldown: boolean;
  rolldownGiven: boolean;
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
    freeRerolls: 0,
    epoch: null,
    epochStage: 0,
    rolldown: false,
    rolldownGiven: false,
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
  if (state.level >= 8 && state.rolldown && !state.rolldownGiven) {
    state.freeRerolls += 20;
    state.rolldownGiven = true;
  }
}

function applyPattern(encounter: string, tiers: AugmentTier[]): AugmentTier[] {
  const next = [...tiers] as AugmentTier[];
  if (encounter === "golden-gala") return ["Gold", "Gold", "Gold"];
  if (encounter === "prismatic-party") return ["Prismatic", "Prismatic", "Prismatic"];
  if (encounter === "golden-prelude") next[0] = "Gold";
  if (encounter === "golden-finale") next[2] = "Gold";
  if (encounter === "prismatic-opener") next[0] = "Prismatic";
  if (encounter === "prismatic-finisher") next[2] = "Prismatic";
  return next;
}

function randomOfCost(state: SimState, rng: () => number, cost: number): string | null {
  const ids = (poolIdsByCost[cost] ?? []).filter((id) => (state.pool[id] ?? 0) > 0);
  if (!ids.length) return null;
  const index = pickWeighted(rng, ids.map((id) => state.pool[id] ?? 0));
  return ids[index] ?? null;
}

function openEncounter(state: SimState, encounter: EncounterDef, rng: () => number) {
  if (encounter.id === "cheaper") state.cheaper = true;
  if (encounter.id === "two-cost") {
    const id = randomOfCost(state, rng, 2);
    if (id) gainUnit(state, id);
  }
  if (encounter.id === "three-cost") {
    const id = randomOfCost(state, rng, 3);
    if (id) gainUnit(state, id);
  }
  if (encounter.id === "howling") {
    for (let copy = 0; copy < 5; copy += 1) {
      const id = randomOfCost(state, rng, 1);
      if (id) gainUnit(state, id);
    }
  }
}

function liquidateUnwanted(state: SimState, milestones: readonly Milestone[]) {
  for (const id of Object.keys(state.owned)) {
    const wanted = milestones.some((milestone) => milestone.units.some((unit) => unit.championId === id));
    if (wanted) continue;
    const copies = state.owned[id] ?? 0;
    state.gold += sellValue(costOf(id), copies);
    const key = poolKey(id);
    state.pool[key] = (state.pool[key] ?? 0) + copies;
    delete state.owned[id];
  }
}

function craft(state: SimState, comp: Comp) {
  let moved = true;
  while (moved) {
    moved = false;
    for (const id of compItemIds(comp)) {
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

function giveCarousel(state: SimState, comp: Comp, rng: () => number) {
  const index = pickWeighted(rng, CAROUSEL_STAGE_2_TO_4.map((row) => row.weight));
  const grant = CAROUSEL_STAGE_2_TO_4[index]?.grant;
  if (grant === "choose") {
    const pick = chooseComponent(state.components, recipesFor(comp));
    if (pick) state.components.push(pick);
  } else if (grant === "random" && COMPONENTS.length) {
    const pick = COMPONENTS[Math.floor(rng() * COMPONENTS.length)] ?? COMPONENTS[0];
    if (pick) state.components.push(pick);
  }
  craft(state, comp);
}

function targetCopies(milestones: readonly Milestone[], phase: number, id: string): number {
  const row = milestones[phase]?.units.find((unit) => unit.championId === id);
  let target = row?.copies ?? 0;
  if (costOf(id) >= 4) {
    const final = milestones[milestones.length - 1]?.units.find((unit) => unit.championId === id);
    if (final) target = Math.max(target, final.copies);
  }
  return target;
}

function missingIds(state: SimState, milestones: readonly Milestone[], phase: number): string[] {
  const wanted = new Set<string>();
  for (const unit of milestones[phase]?.units ?? []) {
    if ((state.owned[unit.championId] ?? 0) < targetCopies(milestones, phase, unit.championId)) wanted.add(unit.championId);
  }
  for (const unit of milestones[milestones.length - 1]?.units ?? []) {
    if (costOf(unit.championId) < 4) continue;
    if ((state.owned[unit.championId] ?? 0) < unit.copies) wanted.add(unit.championId);
  }
  return [...wanted];
}

function rollShop(state: SimState, rng: () => number): string[] {
  const slots: string[] = [];
  const odds = SHOP_ODDS_18[state.level] ?? SHOP_ODDS_18[10];
  if (!odds) return slots;
  for (let slot = 0; slot < SHOP_SLOTS_18; slot += 1) {
    const cost = pickWeighted(rng, odds) + 1;
    const id = randomOfCost(state, rng, cost);
    if (id) slots.push(id);
  }
  return slots;
}

function buyFrom(state: SimState, slots: readonly string[], milestones: readonly Milestone[], phase: number) {
  for (const id of slots) {
    const need = targetCopies(milestones, phase, id);
    if ((state.owned[id] ?? 0) >= need) continue;
    const price = costOf(id);
    if (state.gold < price) continue;
    state.gold -= price;
    gainUnit(state, id);
  }
}

function buyXp(state: SimState, wantLevel: number, floor: number) {
  while (state.level < wantLevel && state.gold - XP_BUY_GOLD >= floor) {
    state.gold -= XP_BUY_GOLD;
    state.xp += XP_BUY_AMOUNT;
    levelUp(state);
  }
}

function spendShop(state: SimState, rng: () => number, milestones: readonly Milestone[], phase: number, pressing: boolean, rush: boolean, roundsLeft: number) {
  let slots = rollShop(state, rng);
  buyFrom(state, slots, milestones, phase);
  const missingFive = (milestones[milestones.length - 1]?.units ?? []).some((unit) => costOf(unit.championId) === 5 && (state.owned[unit.championId] ?? 0) < unit.copies);
  if (rush && missingFive && state.level < 9 && roundsLeft > 4) buyXp(state, 9, 0);
  const hunt = rush && state.level >= 8 && (!missingFive || state.level >= 9 || roundsLeft <= 4);
  let guard = 0;
  while (guard < 60 && missingIds(state, milestones, phase).length > 0) {
    guard += 1;
    if (state.freeRerolls > 0) state.freeRerolls -= 1;
    else if ((pressing || hunt) && state.gold >= REROLL_GOLD) state.gold -= REROLL_GOLD;
    else break;
    slots = rollShop(state, rng);
    buyFrom(state, slots, milestones, phase);
  }
}

function applyAugment(state: SimState, name: string) {
  if (name === "Gain 21 Gold") state.gold += 21;
  if (name === "Epoch") {
    state.xp += 4;
    state.freeRerolls += 2;
    levelUp(state);
    state.epoch = { xp: 4, rerolls: 2 };
  }
  if (name === "Epic Rolldown") {
    state.rolldown = true;
    levelUp(state);
  }
  if (name === "Seraphim's Staff" && !state.completed.includes("DA_ArchangelsStaff")) {
    state.completed.push("DA_ArchangelsStaff");
  }
}

function reached(state: SimState, milestone: Milestone, comp: Comp): boolean {
  if (state.level < milestone.units.length) return false;
  for (const unit of milestone.units) {
    if ((state.owned[unit.championId] ?? 0) < unit.copies) return false;
  }
  if (milestone.itemRule === "any" && state.components.length + state.completed.length === 0) return false;
  if (milestone.itemRule === "comp" && !compItemIds(comp).some((id) => state.completed.includes(id))) return false;
  return true;
}

const POLICY =
  "전투·증강 라운드의 승패는 각각 반반이다. 조우자는 파일 가중치로 뽑고, 기물을 주는 조우만 보드에 넣는다. 증강은 그 판의 등급이 같을 때만 적용한다. 2·3·4단계 돌림판에서 조합 아이템에 맞는 재료를 고른다. 필요한 기물은 보이면 산다. 3-2 다음부터 5코스트가 비어 있으면 9레벨까지 경험치를 사고, 그 뒤에 리롤한다.";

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
  augments: { stage: string; tier: string; name: string; effect: string }[];
  chainHits: number;
  milestones: {
    stage: string;
    title: string;
    itemRule: string;
    goalItemId: string | null;
    units: { championId: string; copies: number; temporary: boolean }[];
    strength: number;
    damage: number;
    tank: number;
    ratio: number;
    breakpoints: number;
    hits: number;
    priorHits: number;
    hitsGivenPrior: number;
  }[];
};

function runPath(comp: Comp, path: PathDef, milestones: readonly Milestone[], trials: number): BuildPath {
  const seed = hashSeed(`${comp.id}:${path.id}`);
  const hits = milestones.map(() => 0);
  const priorHits = milestones.map(() => 0);
  const hitsGivenPrior = milestones.map(() => 0);
  let chainHits = 0;
  for (let trial = 0; trial < trials; trial += 1) {
    const rng = mulberry32(seed + trial * 997);
    const state = freshState();
    const encounter = ENCOUNTERS[pickWeighted(rng, ENCOUNTERS.map((row) => row.weight))] ?? ENCOUNTERS[0];
    if (!encounter) throw new Error("encounter table is empty");
    openEncounter(state, encounter, rng);
    liquidateUnwanted(state, milestones);
    const pattern = applyPattern(
      encounter.id,
      (AUGMENT_PATTERNS[pickWeighted(rng, AUGMENT_PATTERNS.map((row) => row.weight))] ?? AUGMENT_PATTERNS[0]).tiers.slice() as AugmentTier[],
    );
    let augmentSlot = 0;
    let phase = 0;
    const got = milestones.map(() => false);
    for (const step of ROUNDS) {
      if (state.epoch && step.round === 1 && step.stage > state.epochStage) {
        state.xp += state.epoch.xp;
        state.freeRerolls += state.epoch.rerolls;
        levelUp(state);
      }
      state.gold += baseGold(step.stage, step.round);
      state.xp += XP_PER_ROUND;
      levelUp(state);
      const deadlineIndex = ROUNDS.findIndex((round) => round.id === milestones[phase]?.stage);
      const roundIndex = ROUNDS.indexOf(step);
      const pressing = deadlineIndex >= 0 && roundIndex >= deadlineIndex - 1 && roundIndex <= deadlineIndex;
      const finalPush = phase === milestones.length - 1;
      const rush = finalPush || step.stage > 3 || (step.stage === 3 && step.round >= 3);
      if (step.kind === "augment") {
        const planned = path.augments.find((augment) => augment.stage === step.id);
        if (planned && pattern[augmentSlot] === planned.tier) applyAugment(state, planned.name);
        augmentSlot += 1;
        craft(state, comp);
      }
      if (step.kind === "carousel" && step.stage >= 2 && step.stage <= 4) giveCarousel(state, comp, rng);
      else if (step.kind !== "carousel") {
        const roundsLeft = deadlineIndex - roundIndex;
        spendShop(state, rng, milestones, phase, pressing, rush, roundsLeft);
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
      state.gold += interestGold(state.gold);
      if (step.id === milestones[phase]?.stage) {
        const milestone = milestones[phase];
        if (milestone) {
          got[phase] = reached(state, milestone, comp);
        }
        if (phase < milestones.length - 1) {
          phase += 1;
          liquidateUnwanted(state, milestones.slice(phase));
        }
      }
    }
    let prior = true;
    for (let index = 0; index < milestones.length; index += 1) {
      if (prior) priorHits[index] = (priorHits[index] ?? 0) + 1;
      if (got[index]) hits[index] = (hits[index] ?? 0) + 1;
      if (prior && got[index]) hitsGivenPrior[index] = (hitsGivenPrior[index] ?? 0) + 1;
      if (!got[index]) prior = false;
    }
    if (got.every(Boolean)) chainHits += 1;
  }
  return {
    compId: comp.id,
    compName: comp.name,
    avgPlace: comp.avgPlace,
    games: comp.games,
    pathId: path.id,
    label: path.label,
    summary: path.summary,
    policy: POLICY,
    trials,
    seed,
    augments: path.augments.map((augment) => ({ ...augment })),
    chainHits,
    milestones: milestones.map((milestone, index) => {
      const items = milestone.goalItemId ? [milestone.goalItemId] : [];
      const score = fieldScore(milestone.units, items, comp);
      return {
        stage: milestone.stage,
        title: milestone.title,
        itemRule: milestone.itemRule,
        goalItemId: milestone.goalItemId,
        units: milestone.units.map((unit) => ({ ...unit })),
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
  };
}

export function topSampledComps(): Comp[] {
  return COMPS.filter((comp) => comp.games >= 200)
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
    milestones: path.milestones.map((step) => ({
      stage: step.stage,
      hits: step.hits,
      priorHits: step.priorHits,
      hitsGivenPrior: step.hitsGivenPrior,
      strength: Math.round(step.strength * 1000),
      units: step.units.map((unit) => `${unit.championId}:${unit.copies}`).join(","),
    })),
  }));
}

export function simulateBuildups(trials = TRIALS): BuildPath[] {
  if (!poolCountsMatch()) throw new Error("pool champion counts do not match the published table");
  const results: BuildPath[] = [];
  for (const comp of topSampledComps()) {
    const milestones = milestonesFor(comp);
    let previous = 0;
    for (const milestone of milestones) {
      const items = milestone.goalItemId ? [milestone.goalItemId] : [];
      const score = fieldScore(milestone.units, items, comp);
      if (score.strength + 1e-9 < previous) throw new Error(`${comp.id} ${milestone.stage} strength fell`);
      previous = score.strength;
    }
    for (const path of PATHS) results.push(runPath(comp, path, milestones, trials));
  }
  return results;
}

export function publishedTablesHold(): boolean {
  const shopSums = Object.values(SHOP_ODDS_18).every((row) => row.reduce((sum, value) => sum + value, 0) === 100);
  const patternSum = AUGMENT_PATTERNS.reduce((sum, row) => sum + row.weight, 0);
  const encounterSum = ENCOUNTERS.reduce((sum, row) => sum + row.weight, 0);
  const carouselSum = CAROUSEL_STAGE_2_TO_4.reduce((sum, row) => sum + row.weight, 0);
  const xpToEight = [3, 4, 5, 6, 7, 8].reduce((sum, level) => sum + (XP_TO_REACH[level] ?? 0), 0);
  return shopSums && patternSum === 999 && encounterSum === 103 && carouselSum === 100 && xpToEight === 130 && COMPONENTS.length === 8;
}
