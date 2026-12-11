import { CHAMPIONS } from "./catalog.ts";
import { champion, champions, guideId } from "./guide.ts";
import { SET19_UNLOCKS } from "./set19Guides.ts";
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

export const SHOP_SLOTS = 5;
export const TWO_STAR = 3;
export const THREE_STAR = 9;

/** A line stays eligible when the 50% point is this many rerolls or fewer. */
export const ROLL_LIMIT = 20;

export const ENEMY_HOLDS = [0, 3, 6] as const;

export const HALF_THREE = "가진 장수에서 3성이 50%가 되는 리롤 수. 레벨은 보드에 올린 기물 수.";
export const HALF_TWO = "가진 장수에서 2성이 50%가 되는 리롤 수. 다른 사람이 이 기물을 0장 가진 풀. 레벨은 보드에 올린 기물 수.";
export const CONTEST_HOVER = "다른 플레이어가 이 기물을 0장, 3장, 6장 들고 있을 때의 기대 리롤";

export function levelFromBoard(boardCount: number): number {
  if (boardCount <= 0) return 0;
  return Math.min(10, boardCount);
}

export function copiesAtStar(stars: Star | undefined): number {
  if (!stars) return 0;
  return COPIES_AT_STAR[stars];
}

export type RollStats = {
  /** Smallest reroll count whose chance of being done is at least 50%. */
  half: number | null;
  /** Expected rerolls until the copies are bought. */
  expected: number | null;
};

/**
 * Rerolls to finish `target` copies.
 * `enemyCopies` are copies of this champion held by other players.
 * `otherSameCost` are copies of different champions of this cost already on the user's board or bench.
 * Slots you miss do not take other champions out of the pool.
 */
const UNLOCK_EXCLUDED_19: ReadonlySet<string> = new Set(SET19_UNLOCKS);

export function poolChampionCount(cost: number): number {
  const id = guideId();
  if (id === "18") return POOL_CHAMPIONS[cost] ?? 0;
  if (id === "19") return champions().filter((unit) => unit.cost === cost && !UNLOCK_EXCLUDED_19.has(unit.id)).length;
  return champions().filter((unit) => unit.cost === cost).length;
}

export function rollStats(
  cost: number,
  copiesHeld: number,
  enemyCopies: number,
  otherSameCost: number,
  level: number,
  target: number,
): RollStats {
  if (copiesHeld >= target) return { half: 0, expected: 0 };
  const each = POOL_COPIES[cost] ?? 0;
  const champs = poolChampionCount(cost);
  const odds = SHOP_ODDS[level]?.[cost - 1] ?? 0;
  const needed = target - copiesHeld;
  const heldOut = Math.max(0, enemyCopies);
  const left = each - copiesHeld - heldOut;
  const bag = each * champs - copiesHeld - heldOut - Math.max(0, otherSameCost);
  if (each <= 0 || champs <= 0 || odds <= 0 || left < needed || bag < needed) return { half: null, expected: null };

  const dp = new Float64Array(needed + 1);
  dp[0] = 1;
  let half: number | null = null;
  let expected = 1;
  for (let roll = 1; roll <= 8000; roll += 1) {
    for (let slot = 0; slot < SHOP_SLOTS; slot += 1) {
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
    const done = dp[needed] ?? 0;
    const survival = 1 - done;
    expected += survival;
    if (half === null && done >= 0.5) half = roll;
    if (survival < 1e-6) break;
  }
  if (half === null) return { half: null, expected: null };
  return { half, expected };
}

export function withinRollLimit(half: number | null): boolean {
  return half !== null && half <= ROLL_LIMIT;
}

export function formatRollCount(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "—";
  if (value === 0) return "0";
  if (value < 10) {
    const text = value.toFixed(1);
    return text.endsWith(".0") ? text.slice(0, -2) : text;
  }
  return String(Math.round(value));
}

export function catalogAgreesWithPool(): boolean {
  for (const cost of [1, 2, 3, 4] as const) {
    if (CHAMPIONS.filter((unit) => unit.cost === cost).length !== POOL_CHAMPIONS[cost]) return false;
  }
  return true;
}

type OwnedStar = { championId: string; stars: Star };

export type ContestMark = { held: (typeof ENEMY_HOLDS)[number]; expected: number | null };

export type DeckRoll = {
  half: number | null;
  halfTitle: string;
  contest: readonly ContestMark[] | null;
  contestTitle: string | null;
};

function sameCostCopies(championId: string, cost: number, owned: readonly OwnedStar[]): number {
  let others = 0;
  for (const unit of owned) {
    if (unit.championId === championId) continue;
    if (champion(unit.championId).cost !== cost) continue;
    others += copiesAtStar(unit.stars);
  }
  return others;
}

/** Reroll count under a final-deck unit, or null when this unit has no roll line. */
export function deckRoll(comp: Comp, championId: string, boardCount: number, owned: readonly OwnedStar[]): DeckRoll | null {
  const cost = champion(championId).cost;
  const core = comp.pattern === "reroll" && comp.threeStar.includes(championId);
  const high = cost === 4 || cost === 5;
  if (!core && !high) return null;
  let copies = 0;
  for (const unit of owned) {
    if (unit.championId === championId) copies += copiesAtStar(unit.stars);
  }
  const others = sameCostCopies(championId, cost, owned);
  const level = levelFromBoard(boardCount);
  if (core && !high) {
    return {
      half: rollStats(cost, copies, 0, others, level, THREE_STAR).half,
      halfTitle: HALF_THREE,
      contest: null,
      contestTitle: null,
    };
  }
  const contest = ENEMY_HOLDS.map((held) => ({
    held,
    expected: rollStats(cost, copies, held, others, level, TWO_STAR).expected,
  }));
  return {
    half: rollStats(cost, copies, 0, others, level, TWO_STAR).half,
    halfTitle: HALF_TWO,
    contest,
    contestTitle: CONTEST_HOVER,
  };
}
