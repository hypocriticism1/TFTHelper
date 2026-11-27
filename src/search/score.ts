import { champion } from "../data/champions.ts";
import type { Comp } from "../data/types.ts";
import { itemOf } from "../data/items.ts";
import { traitOf } from "../data/traits.ts";
import {
  BENCH_CARRY_FRAC,
  BENCH_COMP_FRAC,
  CARRY_BOARD_BONUS,
  CARRY_STAR_MULT,
  FOCUS_TRAIT_MULT,
  GOLD_SMOOTHING,
  ITEM_FIT,
  OFF_COMP_STAR_MULT,
  OFF_TRAIT_MULT,
  STAR_VALUE,
  WEIGHTS,
  boardSize,
} from "../data/rules.ts";
import type { Star, TraitId, UnitInstance } from "../data/types.ts";

export type Breakdown = {
  trait: number;
  item: number;
  star: number;
  gold: number;
  total: number;
  traitNorm: number;
  itemNorm: number;
  starNorm: number;
  goldNorm: number;
};

export type ItemStatus = "owned" | "craftable" | "partial" | "missing";

export type ItemPlanRow = {
  itemId: string;
  status: ItemStatus;
  held: string[];
  missing: string[];
  fit: number;
};

type PoolUnit = { championId: string; stars: Star };

const refCache = new Map<string, { trait: number; star: number; buyCost: number }>();

function clamp01(value: number): number {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

function permutations<T>(items: readonly T[]): T[][] {
  if (items.length <= 1) return [items.slice()];
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += 1) {
    const rest = items.slice(0, i).concat(items.slice(i + 1));
    for (const next of permutations(rest)) out.push([items[i] as T, ...next]);
  }
  return out;
}

export function traitCounts(board: readonly PoolUnit[]): Map<TraitId, number> {
  const counts = new Map<TraitId, number>();
  const seen = new Set<string>();
  for (const unit of board) {
    if (seen.has(unit.championId)) continue;
    seen.add(unit.championId);
    for (const traitId of champion(unit.championId).traits) {
      counts.set(traitId, (counts.get(traitId) ?? 0) + 1);
    }
  }
  return counts;
}

export function activeTier(traitId: TraitId, count: number): number {
  const points = traitOf(traitId).breakpoints;
  let tier = 0;
  for (let i = 0; i < points.length; i += 1) {
    if (count >= points[i]) tier = i + 1;
  }
  return tier;
}

export function traitRaw(board: readonly PoolUnit[], comp: Comp): number {
  const counts = traitCounts(board);
  let total = 0;
  for (const [traitId, count] of counts) {
    const breakpoints = traitOf(traitId).breakpoints;
    const tier = activeTier(traitId, count);
    const focus = comp.focusTraits.includes(traitId) ? FOCUS_TRAIT_MULT : OFF_TRAIT_MULT;
    const tierScore = tier === 0 ? (count / breakpoints[0]) * 2 : tier * tier * 10;
    total += tierScore * focus;
  }
  if (board.some((unit) => unit.championId === comp.carryId)) total += CARRY_BOARD_BONUS;
  return total;
}

function priorityBias(championId: string, comp: Comp): number {
  const index = comp.priority.indexOf(championId);
  if (index === -1) return 0.85;
  return 1.2 - index * 0.03;
}

function starWeight(unit: PoolUnit, comp: Comp, frac: number): number {
  const unitChampion = champion(unit.championId);
  const inComp = comp.priority.includes(unit.championId) ? 1 : OFF_COMP_STAR_MULT;
  const carry = unit.championId === comp.carryId ? CARRY_STAR_MULT : 1;
  return unitChampion.cost * STAR_VALUE[unit.stars] * inComp * carry * priorityBias(unit.championId, comp) * frac;
}

export function starRaw(board: readonly PoolUnit[], bench: readonly PoolUnit[], comp: Comp): number {
  let total = 0;
  const onBoard = new Set<string>();
  for (const unit of board) {
    onBoard.add(unit.championId);
    total += starWeight(unit, comp, 1);
  }
  for (const unit of bench) {
    const frac =
      unit.championId === comp.carryId ? BENCH_CARRY_FRAC : comp.priority.includes(unit.championId) ? BENCH_COMP_FRAC : 0;
    if (frac === 0) continue;
    // A benched copy of someone already fielded is upgrade material, not a second body.
    const material = onBoard.has(unit.championId) ? 0.45 : 1;
    total += starWeight(unit, comp, frac * material);
  }
  return total;
}

function consume(pool: Map<string, number>, id: string, count: number): void {
  pool.set(id, (pool.get(id) ?? 0) - count);
}

function assignOrder(counts: Readonly<Record<string, number>>, order: readonly string[]): ItemPlanRow[] {
  const pool = new Map<string, number>();
  for (const [id, count] of Object.entries(counts)) pool.set(id, count);
  const rows: ItemPlanRow[] = [];
  for (const itemId of order) {
    const item = itemOf(itemId);
    if ((pool.get(itemId) ?? 0) > 0) {
      consume(pool, itemId, 1);
      rows.push({ itemId, status: "owned", held: [], missing: [], fit: ITEM_FIT.done });
      continue;
    }
    const recipe = item.recipe;
    if (!recipe) {
      rows.push({ itemId, status: "missing", held: [], missing: [], fit: 0 });
      continue;
    }
    const [a, b] = recipe;
    const haveA = pool.get(a) ?? 0;
    const haveB = pool.get(b) ?? 0;
    if (a === b) {
      if (haveA >= 2) {
        consume(pool, a, 2);
        rows.push({ itemId, status: "craftable", held: [a, a], missing: [], fit: ITEM_FIT.craft });
      } else if (haveA === 1) {
        consume(pool, a, 1);
        rows.push({ itemId, status: "partial", held: [a], missing: [a], fit: ITEM_FIT.half });
      } else {
        rows.push({ itemId, status: "missing", held: [], missing: [a, a], fit: 0 });
      }
      continue;
    }
    if (haveA > 0 && haveB > 0) {
      consume(pool, a, 1);
      consume(pool, b, 1);
      rows.push({ itemId, status: "craftable", held: [a, b], missing: [], fit: ITEM_FIT.craft });
    } else if (haveA > 0 || haveB > 0) {
      const held = haveA > 0 ? a : b;
      const missing = haveA > 0 ? b : a;
      consume(pool, held, 1);
      rows.push({ itemId, status: "partial", held: [held], missing: [missing], fit: ITEM_FIT.half });
    } else {
      rows.push({ itemId, status: "missing", held: [], missing: [a, b], fit: 0 });
    }
  }
  return rows;
}

export function planItems(counts: Readonly<Record<string, number>>, bis: readonly string[]): {
  fit: number;
  rows: ItemPlanRow[];
} {
  let bestRows: ItemPlanRow[] = [];
  let bestFit = -1;
  for (const order of permutations(bis)) {
    const rows = assignOrder(counts, order);
    const fit = rows.reduce((sum, row) => sum + row.fit, 0) / Math.max(1, bis.length);
    if (fit > bestFit) {
      bestFit = fit;
      bestRows = rows;
    }
  }
  const byId = new Map(bestRows.map((row) => [row.itemId, row]));
  return {
    fit: Math.max(0, bestFit),
    rows: bis.map((id) => byId.get(id) ?? { itemId: id, status: "missing", held: [], missing: [], fit: 0 }),
  };
}

export function referenceOf(comp: Comp): { trait: number; star: number; buyCost: number } {
  const cached = refCache.get(comp.id);
  if (cached) return cached;
  const slots = boardSize(comp.targetLevel);
  const ids = comp.priority.slice(0, slots);
  if (!ids.includes(comp.carryId)) {
    ids[ids.length - 1] = comp.carryId;
  }
  const board: PoolUnit[] = ids.map((id) => ({
    championId: id,
    stars: id === comp.carryId ? comp.carryStars : 1,
  }));
  let buyCost = 0;
  for (const id of ids) {
    const copies = id === comp.carryId ? (comp.carryStars === 3 ? 9 : 3) : 1;
    buyCost += champion(id).cost * copies;
  }
  const value = { trait: traitRaw(board, comp), star: starRaw(board, [], comp), buyCost };
  refCache.set(comp.id, value);
  return value;
}

export function scorePosition(
  board: readonly PoolUnit[],
  bench: readonly PoolUnit[],
  items: Readonly<Record<string, number>>,
  comp: Comp,
  spentOnUnits: number,
): Breakdown {
  const ref = referenceOf(comp);
  const traitNorm = ref.trait <= 0 ? 0 : clamp01(traitRaw(board, comp) / ref.trait);
  const itemNorm = clamp01(planItems(items, comp.bis).fit);
  const starNorm = ref.star <= 0 ? 0 : clamp01(starRaw(board, bench, comp) / ref.star);
  const value = traitRaw(board, comp) + starRaw(board, bench, comp);
  const efficiency = value / (Math.max(0, spentOnUnits) + GOLD_SMOOTHING);
  const refEfficiency = (ref.trait + ref.star) / (ref.buyCost + GOLD_SMOOTHING);
  const goldNorm = refEfficiency <= 0 ? 0 : clamp01(efficiency / refEfficiency);
  const trait = WEIGHTS.trait * traitNorm;
  const item = WEIGHTS.item * itemNorm;
  const star = WEIGHTS.star * starNorm;
  const gold = WEIGHTS.gold * goldNorm;
  return {
    trait,
    item,
    star,
    gold,
    total: trait + item + star + gold,
    traitNorm,
    itemNorm,
    starNorm,
    goldNorm,
  };
}

export function boardObjective(board: readonly PoolUnit[], comp: Comp): number {
  return traitRaw(board, comp) + starRaw(board, [], comp);
}

export type { UnitInstance };
