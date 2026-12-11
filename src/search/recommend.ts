import { champion, comps } from "../data/guide.ts";
import { THREE_STAR, TWO_STAR, copiesAtStar, levelFromBoard, rollStats, withinRollLimit } from "../data/shop.ts";
import type { Comp, StageId, Star } from "../data/types.ts";
import { buildRoute } from "./plan.ts";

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

/** One completed carry item on a value comp. Heavier than one early high-cost unit. */
const COMPLETED_ITEM = 36;
/** An early 4-cost or 5-cost already on the board. */
const EARLY_UNIT = 28;
/** One owned reroll core at 3 stars. Scaled by the star level you actually entered. */
const REROLL_CORE = 24;
/** A board unit on a value comp. Small, because it can be sold. */
const SOLD_UNIT = 4;
/** An owned unit that the 2-1 or 3-2 path already fields. Skipped when that unit is already an early high-cost bonus. */
const EARLY_PATH = 14;
/** A completed carry item on a reroll comp. Secondary to the cores you already own. */
const REROLL_ITEM = 8;
/**
 * A held emblem on its specialized deck.
 * Heavier than the unit score of a roster that already owns every stored champion
 * (284 on the largest stored set, measured 2026-11-29), so that deck comes ahead
 * of a comp that only matches units. A closed reroll does not receive it.
 */
const EMBLEM = 320;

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
  let total = 0;
  for (const unit of roster.units) {
    if (unit.championId !== championId) continue;
    total += copiesAtStar(unit.stars);
  }
  return total;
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

function halfRerolls(comp: Comp, roster: Roster, target: number): number | null {
  const cost = champion(comp.carryId).cost;
  return rollStats(
    cost,
    copiesOf(comp.carryId, roster),
    0,
    otherCopies(comp.carryId, cost, roster),
    levelFromBoard(roster.boardCount),
    target,
  ).half;
}

/**
 * Level where that cost is usually rolled to 3-star.
 * 1-cost is level 5 (stage 3), 2-cost is level 6, 3-cost is level 7.
 */
const REROLL_FINISH_LEVEL: Readonly<Record<number, number>> = { 1: 5, 2: 6, 3: 7 };

/**
 * A reroll stays closed when the carry is not owned.
 * Before its finish level, and on stage 2-1, one copy is enough. A 1-star counts.
 * From the finish level on, one 2-star (3 copies) is enough. Two 2-stars are not required.
 * The number under the unit is still the 50% reroll count at the current board size.
 */
export function rerollClosed(comp: Comp, roster: Roster): boolean {
  if (comp.pattern !== "reroll") return false;
  const copies = copiesOf(comp.carryId, roster);
  if (copies <= 0) return true;
  if (copies >= THREE_STAR) return false;
  const cost = champion(comp.carryId).cost;
  const finish = REROLL_FINISH_LEVEL[cost] ?? 7;
  const beforeFinish = roster.stage === "2-1" || levelFromBoard(roster.boardCount) < finish;
  if (beforeFinish) return false;
  return copies < TWO_STAR;
}

/**
 * A 4-cost or 5-cost carry stays closed unless 2-star is a 50% chance within ROLL_LIMIT rerolls
 * while other players hold 0 copies. Lower-cost item holders are not on this line.
 */
export function chaseClosed(comp: Comp, roster: Roster): boolean {
  if (comp.pattern === "reroll") return rerollClosed(comp, roster);
  if (champion(comp.carryId).cost < 4) return false;
  return !withinRollLimit(halfRerolls(comp, roster, TWO_STAR));
}

/**
 * A comp that lists a held emblem.
 * A closed reroll stays out of this group, including a core the player does not own.
 * A value line stays in the group even when the 4-cost or 5-cost is outside the 20-roll window.
 */
function emblemFirst(comp: Comp, roster: Roster): boolean {
  if (!comp.emblems?.some((line) => owns(roster.items, line.itemId))) return false;
  if (comp.pattern === "reroll" && chaseClosed(comp, roster)) return false;
  return true;
}

function lineClosed(comp: Comp, roster: Roster): boolean {
  if (comp.pattern === "reroll") return rerollClosed(comp, roster);
  if (roster.stage === "2-1" || roster.stage === "3-2") return false;
  return chaseClosed(comp, roster);
}

/** Reroll comps follow units you own. Value comps follow completed items. Held emblems come first. */
export function rankComps(roster: Roster): RankedComp[] {
  return comps().map((comp) => ({ comp, breakdown: scoreComp(comp, roster) })).sort((a, b) => {
    const byEmblem = Number(emblemFirst(b.comp, roster)) - Number(emblemFirst(a.comp, roster));
    if (byEmblem !== 0) return byEmblem;
    const byClosed = Number(lineClosed(a.comp, roster)) - Number(lineClosed(b.comp, roster));
    if (byClosed !== 0) return byClosed;
    const failedReroll = Number(a.comp.pattern === "reroll" && chaseClosed(a.comp, roster)) - Number(b.comp.pattern === "reroll" && chaseClosed(b.comp, roster));
    if (failedReroll !== 0) return failedReroll;
    const byScore = b.breakdown.total - a.breakdown.total;
    if (byScore !== 0) return byScore;
    const byGate = Number(emblemGated(a.comp, roster)) - Number(emblemGated(b.comp, roster));
    if (byGate !== 0) return byGate;
    return a.comp.avgPlace - b.comp.avgPlace || a.comp.id.localeCompare(b.comp.id);
  });
}

export function scoreComp(comp: Comp, roster: Roster): Breakdown {
  const held = new Map(roster.units.map((unit) => [unit.championId, unit]));
  const heldEmblem = comp.emblems?.some((line) => owns(roster.items, line.itemId)) ?? false;
  const emblem = heldEmblem && !(comp.pattern === "reroll" && chaseClosed(comp, roster)) ? EMBLEM : 0;
  const early = earlyBonus(comp, held, roster.stage);
  if (comp.pattern === "reroll") {
    const cores = comp.threeStar.length > 0 ? comp.threeStar : [comp.carryId];
    let unit = early + pathBonus(comp, held, roster.stage);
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
  let unit = early + pathBonus(comp, held, roster.stage);
  for (const id of comp.units) {
    if (held.has(id)) unit += SOLD_UNIT;
  }
  return { unit, item, emblem, total: unit + item + emblem };
}

/** Units the 2-1 and 3-2 path fields from the board the user already has. */
function pathBonus(comp: Comp, held: ReadonlyMap<string, HeldUnit>, stage: StageId): number {
  if (held.size === 0) return 0;
  const early = new Set<string>();
  for (const step of buildRoute(comp, [...held.keys()])) {
    if (step.stage !== "2-1" && step.stage !== "3-2") continue;
    for (const unit of step.units) early.add(unit.championId);
  }
  let bonus = 0;
  for (const id of early) {
    if (!held.has(id) || earlyHighCost(stage, champion(id).cost)) continue;
    bonus += EARLY_PATH;
  }
  return bonus;
}

function earlyBonus(comp: Comp, held: ReadonlyMap<string, HeldUnit>, stage: StageId): number {
  let bonus = 0;
  for (const id of comp.units) {
    if (!held.has(id)) continue;
    if (earlyHighCost(stage, champion(id).cost)) bonus += EARLY_UNIT;
  }
  return bonus;
}
