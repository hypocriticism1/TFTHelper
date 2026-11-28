import { champion } from "../data/catalog.ts";
import { COMPS } from "../data/comps.ts";
import { SHOW_AT, THREE_STAR, copiesAtStar, finishTarget, levelFromBoard } from "../data/shop.ts";
import type { Comp, StageId, Star } from "../data/types.ts";

export type HeldUnit = {
  championId: string;
  stars: Star;
};

export type Roster = {
  units: readonly HeldUnit[];
  items: Readonly<Record<string, number>>;
  stage: StageId;
  /** Units on the board. This is the shop-odds level, capped at 10. */
  boardCount: number;
};

export type Breakdown = {
  unit: number;
  item: number;
  emblem: number;
  total: number;
};

export type RankedComp = {
  comp: Comp;
  breakdown: Breakdown;
};

/** One completed carry item on a value comp. Units can be sold, so they score less. */
const COMPLETED_ITEM = 28;
/** One owned reroll core at 3 stars. Scaled by the star level you actually entered. */
const REROLL_CORE = 24;
/** A board unit on a value comp. Small, because it can be sold. */
const SOLD_UNIT = 4;
/** A completed carry item on a reroll comp. Secondary to the cores you already own. */
const REROLL_ITEM = 8;
/** An emblem from a spat row. Larger than three completed items, so that line comes up. */
const EMBLEM = 120;

const EARLY_FOR_FOUR: readonly StageId[] = ["2-1", "3-2"];
const EARLY_FOR_FIVE: readonly StageId[] = ["2-1", "3-2", "4-1"];

/** A 4-cost before level 7, or a 5-cost before level 8, is unlikely to show up again. */
export function earlyHighCost(stage: StageId, cost: number): boolean {
  if (cost >= 5) return EARLY_FOR_FIVE.includes(stage);
  if (cost >= 4) return EARLY_FOR_FOUR.includes(stage);
  return false;
}

function owns(items: Readonly<Record<string, number>>, id: string): boolean {
  return (items[id] ?? 0) > 0;
}

function emblemGated(comp: Comp, roster: Roster): boolean {
  if (!comp.emblems?.length || comp.games >= 200) return false;
  return !comp.emblems.some((line) => owns(roster.items, line.itemId));
}

function copiesOf(championId: string, roster: Roster): number {
  const held = roster.units.find((unit) => unit.championId === championId);
  return copiesAtStar(held?.stars);
}

function otherCopies(championId: string, cost: number, roster: Roster): number {
  let total = 0;
  for (const unit of roster.units) {
    if (unit.championId === championId) continue;
    if (champion(unit.championId).cost !== cost) continue;
    total += copiesAtStar(unit.stars);
  }
  return total;
}

/**
 * A reroll stays closed unless the player already holds its carry and, at the
 * level equal to the board size, 10 rerolls are more likely than not to finish that 3-star.
 * Zero copies never open it, so an emblem cannot select the core by itself.
 * From 4-1 on, a 1-cost reroll with zero copies is the same closed case.
 */
export function rerollClosed(comp: Comp, roster: Roster): boolean {
  if (comp.pattern !== "reroll") return false;
  const copies = copiesOf(comp.carryId, roster);
  if (copies === 0) return true;
  const cost = champion(comp.carryId).cost;
  const chance = finishTarget(cost, copies, otherCopies(comp.carryId, cost, roster), levelFromBoard(roster.boardCount), THREE_STAR);
  return chance < SHOW_AT;
}

/** Reroll comps follow units you own. Value comps follow completed items. */
export function rankComps(roster: Roster): RankedComp[] {
  return COMPS.map((comp) => ({ comp, breakdown: scoreComp(comp, roster) })).sort((a, b) => {
    const byClosed = Number(rerollClosed(a.comp, roster)) - Number(rerollClosed(b.comp, roster));
    if (byClosed !== 0) return byClosed;
    const byScore = b.breakdown.total - a.breakdown.total;
    if (byScore !== 0) return byScore;
    const byGate = Number(emblemGated(a.comp, roster)) - Number(emblemGated(b.comp, roster));
    if (byGate !== 0) return byGate;
    return a.comp.avgPlace - b.comp.avgPlace || a.comp.id.localeCompare(b.comp.id);
  });
}

export function scoreComp(comp: Comp, roster: Roster): Breakdown {
  const held = new Map(roster.units.map((unit) => [unit.championId, unit]));
  const emblem = !rerollClosed(comp, roster) && comp.emblems?.some((line) => owns(roster.items, line.itemId)) ? EMBLEM : 0;
  const early = earlyBonus(comp, held, roster.stage);
  if (comp.pattern === "reroll") {
    const cores = comp.threeStar.length > 0 ? comp.threeStar : [comp.carryId];
    let unit = early;
    for (const id of cores) {
      const owned = held.get(id);
      if (!owned) continue;
      unit += REROLL_CORE * (owned.stars / 3);
    }
    let item = 0;
    for (const id of comp.carryItems) {
      if (owns(roster.items, id)) item += REROLL_ITEM;
    }
    return { unit, item, emblem, total: unit + item + emblem };
  }
  let item = 0;
  for (const id of comp.carryItems) {
    if (owns(roster.items, id)) item += COMPLETED_ITEM;
  }
  let unit = early;
  for (const id of comp.units) {
    if (held.has(id)) unit += SOLD_UNIT;
  }
  return { unit, item, emblem, total: unit + item + emblem };
}

function earlyBonus(comp: Comp, held: ReadonlyMap<string, HeldUnit>, stage: StageId): number {
  let bonus = 0;
  for (const id of comp.units) {
    if (!held.has(id)) continue;
    if (earlyHighCost(stage, champion(id).cost)) bonus += COMPLETED_ITEM;
  }
  return bonus;
}
