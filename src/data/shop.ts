import { CHAMPIONS, champion } from "./catalog.ts";
import type { Comp, Star } from "./types.ts";

/**
 * Set 18 shop odds, percent per slot, indexed by level.
 * Pool copies per champion are 30/25/18/10/9 (patch 14.15).
 * Level 6 is 30/40/25/5/0 (14.24). Level 7 is 19/30/40/10/1 (17.1).
 * Level 8 is 15/20/32/30/3 and level 9 is 10/17/25/33/15 (16.1).
 * Level 10 is 5/10/20/40/25 (13.23). Levels 1–5 are the rows still in the Set 18 files.
 * The shared pool has 14/13/14/14/10 champions. Extra Lux forms are not extra 5-costs.
 * Player level for these odds is the number of units on the board, capped at 10.
 */
export const SHOP_ODDS: Readonly<Record<number, readonly [number, number, number, number, number]>> = {
  1: [100, 0, 0, 0, 0],
  2: [100, 0, 0, 0, 0],
  3: [75, 25, 0, 0, 0],
  4: [55, 30, 15, 0, 0],
  5: [45, 33, 20, 2, 0],
  6: [30, 40, 25, 5, 0],
  7: [19, 30, 40, 10, 1],
  8: [15, 20, 32, 30, 3],
  9: [10, 17, 25, 33, 15],
  10: [5, 10, 20, 40, 25],
};

export const POOL_COPIES: Readonly<Record<number, number>> = { 1: 30, 2: 25, 3: 18, 4: 10, 5: 9 };
export const POOL_CHAMPIONS: Readonly<Record<number, number>> = { 1: 14, 2: 13, 3: 14, 4: 14, 5: 10 };

/** A shown star rank is this many copies. Pairs between ranks are not stored. */
export const COPIES_AT_STAR: Readonly<Record<Star, number>> = { 1: 1, 2: 3, 3: 9 };

export const REROLLS = 10;
export const SHOP_SLOTS = 5;
export const TWO_STAR = 3;
export const THREE_STAR = 9;

/** More likely than not to finish inside 10 rerolls. */
export const SHOW_AT = 0.5;

export const ROLL_HOVER = "리롤 10회 안에 완성될 확률";

export function levelFromBoard(boardCount: number): number {
  if (boardCount <= 0) return 0;
  return Math.min(10, boardCount);
}

export function copiesAtStar(stars: Star | undefined): number {
  if (!stars) return 0;
  return COPIES_AT_STAR[stars];
}

/** Chance to buy `target` copies in 10 rerolls. Other players' boards are not subtracted. */
export function finishTarget(cost: number, copiesHeld: number, otherCopiesOfCost: number, level: number, target: number): number {
  if (copiesHeld >= target) return 1;
  const each = POOL_COPIES[cost] ?? 0;
  const champs = POOL_CHAMPIONS[cost] ?? 0;
  const odds = SHOP_ODDS[level]?.[cost - 1] ?? 0;
  if (each <= 0 || champs <= 0 || odds <= 0) return 0;
  const needed = target - copiesHeld;
  const bag = each * champs - copiesHeld - Math.max(0, otherCopiesOfCost);
  const left = each - copiesHeld;
  if (left < needed || bag < needed) return 0;

  const dp = new Float64Array(needed + 1);
  dp[0] = 1;
  const trials = REROLLS * SHOP_SLOTS;
  for (let slot = 0; slot < trials; slot += 1) {
    const next = new Float64Array(needed + 1);
    for (let got = 0; got <= needed; got += 1) {
      const mass = dp[got] ?? 0;
      if (mass === 0) continue;
      if (got === needed) {
        next[got] = (next[got] ?? 0) + mass;
        continue;
      }
      const copiesLeft = left - got;
      const bagLeft = bag - got;
      const p = copiesLeft > 0 && bagLeft > 0 ? (odds / 100) * (copiesLeft / bagLeft) : 0;
      next[got] = (next[got] ?? 0) + mass * (1 - p);
      next[got + 1] = (next[got + 1] ?? 0) + mass * p;
    }
    dp.set(next);
  }
  return dp[needed] ?? 0;
}

export function formatPercent(p: number): string {
  if (p >= 0.995) return "100%";
  if (p <= 0) return "0%";
  const pct = p * 100;
  if (pct >= 10) return `${Math.round(pct)}%`;
  if (pct >= 1) return `${pct.toFixed(1)}%`;
  if (pct >= 0.01) return `${pct.toFixed(2)}%`;
  return "<0.01%";
}

export function catalogAgreesWithPool(): boolean {
  for (const cost of [1, 2, 3, 4] as const) {
    if (CHAMPIONS.filter((unit) => unit.cost === cost).length !== POOL_CHAMPIONS[cost]) return false;
  }
  return true;
}

type OwnedStar = { championId: string; stars: Star };

/** Percent under a final-deck unit, or null when this unit has no roll line. */
export function deckHitPercent(comp: Comp, championId: string, boardCount: number, owned: readonly OwnedStar[]): string | null {
  const cost = champion(championId).cost;
  const twoStarLine = cost === 4 || cost === 5;
  const threeStarCore = cost === 3 && comp.pattern === "reroll" && comp.threeStar.includes(championId);
  if (!twoStarLine && !threeStarCore) return null;
  const mine = owned.find((unit) => unit.championId === championId);
  const copies = copiesAtStar(mine?.stars);
  let others = 0;
  for (const unit of owned) {
    if (unit.championId === championId) continue;
    if (champion(unit.championId).cost !== cost) continue;
    others += copiesAtStar(unit.stars);
  }
  const target = twoStarLine ? TWO_STAR : THREE_STAR;
  return formatPercent(finishTarget(cost, copies, others, levelFromBoard(boardCount), target));
}
