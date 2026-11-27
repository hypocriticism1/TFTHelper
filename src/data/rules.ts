/**
 * Numbers written for this local experiment. No external scrape date.
 * XP gold equals XP because 4 gold buys 4 XP.
 * Passive XP (2 per round), interest, and streak gold are not added to the path.
 */

export const BENCH_MAX = 9;
export const MAX_ITEM_COUNT = 12;

/** XP still required to reach the next level, from an empty bar. Index is current level. */
export const XP_TO_NEXT: Readonly<Record<number, number>> = {
  1: 2,
  2: 2,
  3: 6,
  4: 10,
  5: 20,
  6: 36,
  7: 56,
  8: 68,
  9: 68,
};

/** Percent chance a shop slot is that cost. Index 0 is 1-cost. */
export const SHOP_ODDS: Readonly<Record<number, readonly [number, number, number, number, number]>> = {
  1: [100, 0, 0, 0, 0],
  2: [100, 0, 0, 0, 0],
  3: [75, 25, 0, 0, 0],
  4: [55, 30, 15, 0, 0],
  5: [45, 33, 20, 2, 0],
  6: [30, 40, 25, 5, 0],
  7: [19, 30, 35, 15, 1],
  8: [18, 25, 32, 22, 3],
  9: [10, 20, 25, 30, 15],
  10: [5, 10, 20, 40, 25],
};

export const WEIGHTS = {
  trait: 40,
  item: 25,
  star: 20,
  gold: 15,
} as const;

export const ITEM_FIT = { done: 1, craft: 0.7, half: 0.3 } as const;

/** Star value used in the score. Sell gold uses 1/3/9 instead. */
export const STAR_VALUE = { 1: 1, 2: 3, 3: 6 } as const;

export const FOCUS_TRAIT_MULT = 1.6;
export const OFF_TRAIT_MULT = 0.45;
export const CARRY_BOARD_BONUS = 22;
export const CARRY_STAR_MULT = 2.2;
export const OFF_COMP_STAR_MULT = 0.15;
export const BENCH_CARRY_FRAC = 0.55;
export const BENCH_COMP_FRAC = 0.25;
export const GOLD_SMOOTHING = 20;

/** Below this shop percent, non-carries are not offered. Carries use CARRY_ODDS_MIN. */
export const BUY_ODDS_MIN = 10;
export const CARRY_ODDS_MIN = 5;

export const BEAM_WIDTH = 3;

export function boardSize(level: number): number {
  const clamped = Math.min(10, Math.max(1, Math.floor(level)));
  return clamped;
}

export function shopOdds(level: number, cost: number): number {
  const row = SHOP_ODDS[level];
  if (!row || cost < 1 || cost > 5) return 0;
  return row[cost - 1] ?? 0;
}

export function xpCost(fromLevel: number): number {
  return XP_TO_NEXT[fromLevel] ?? 0;
}

export function sellValue(cost: number, stars: 1 | 2 | 3): number {
  const copies = stars === 1 ? 1 : stars === 2 ? 3 : 9;
  return cost * copies;
}

export function interestOf(gold: number): number {
  return Math.min(5, Math.floor(Math.max(0, gold) / 10));
}

export type Stage = { major: number; minor: number };

export function parseStage(input: string): Stage | null {
  const matched = input.trim().match(/^([1-7])\s*[-~.]\s*([1-7])$/);
  if (!matched) return null;
  return { major: Number(matched[1]), minor: Number(matched[2]) };
}

/** Loose reminder of a common level for a stage. Not used in the score. */
export function typicalLevel(stage: Stage): number {
  if (stage.major <= 1) return 2;
  if (stage.major === 2 && stage.minor <= 1) return 4;
  if (stage.major === 2) return 5;
  if (stage.major === 3 && stage.minor < 2) return 5;
  if (stage.major === 3) return 6;
  if (stage.major === 4 && stage.minor === 1) return 7;
  if (stage.major === 4) return 8;
  if (stage.major === 5) return 8;
  return 9;
}
