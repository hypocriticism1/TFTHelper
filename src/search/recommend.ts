import { COMPS } from "../data/comps.ts";
import { itemOf } from "../data/catalog.ts";
import type { Comp, Star } from "../data/types.ts";

export type HeldUnit = {
  championId: string;
  stars: Star;
};

export type Roster = {
  units: readonly HeldUnit[];
  items: Readonly<Record<string, number>>;
};

export type Breakdown = {
  unit: number;
  item: number;
  total: number;
};

export type RankedComp = {
  comp: Comp;
  breakdown: Breakdown;
};

const UNIT_WEIGHT = 60;
const ITEM_WEIGHT = 40;

/** Overlap of the units and carry items you entered. No gold, XP, or shop term. */
export function rankComps(roster: Roster): RankedComp[] {
  return COMPS.map((comp) => ({ comp, breakdown: scoreComp(comp, roster) })).sort(
    (a, b) => b.breakdown.total - a.breakdown.total || a.comp.avgPlace - b.comp.avgPlace || a.comp.id.localeCompare(b.comp.id),
  );
}

export function scoreComp(comp: Comp, roster: Roster): Breakdown {
  const owned = new Set(roster.units.map((unit) => unit.championId));
  let hits = 0;
  for (const id of comp.units) {
    if (owned.has(id)) hits += 1;
  }
  if (owned.has(comp.carryId)) hits += 1;
  const unit = (hits / (comp.units.length + 1)) * UNIT_WEIGHT;
  const item = itemFit(comp.carryItems, roster.items) * ITEM_WEIGHT;
  return { unit, item, total: unit + item };
}

function itemFit(wanted: readonly string[], bag: Readonly<Record<string, number>>): number {
  if (wanted.length === 0) return 0;
  const pool: Record<string, number> = { ...bag };
  let made = 0;
  for (const id of wanted) {
    if ((pool[id] ?? 0) > 0) {
      pool[id] = (pool[id] ?? 0) - 1;
      made += 1;
      continue;
    }
    const recipe = itemOf(id).recipe;
    if (!recipe) continue;
    const [left, right] = recipe;
    if ((pool[left] ?? 0) <= 0 || (pool[right] ?? 0) <= 0) continue;
    pool[left] = (pool[left] ?? 0) - 1;
    pool[right] = (pool[right] ?? 0) - 1;
    made += 1;
  }
  return made / wanted.length;
}
