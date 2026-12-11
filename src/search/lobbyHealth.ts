import { COMPS } from "../data/comps.ts";
import { SET19 } from "../data/seasons/set19.ts";
import { SET19_STATS } from "../data/set19Stats.ts";
import { UNIT_BODIES } from "../data/unitBodies.ts";
import { COMBAT_DECK_IDS } from "./combatScore.ts";
import { predictPlace, publicPlaceFit, roleFeatures, scaledBody, unitKey, type PlaceFit } from "./combatWeights.ts";

/**
 * Eight-player health, pairing, and a win chance from the locked board score.
 * The shop is not rolled here. A missing feature leaves the score and the
 * win chance empty. Nothing in this file fills that gap with a made-up rate.
 *
 * Player damage, stages 1–7, read 2026-12-05 KST from the set-19 page
 * https://op.gg/tft/game-guide/damage-formula
 * Damage = stage base + 1 per surviving enemy unit.
 * Bases: 1→0, 2→2, 3→6, 4→7, 5→10, 6→12, 7→17.
 * The same page does not print stage 8. A stage outside 1–7 returns null.
 * The League wiki says a loss is at least 1 damage:
 * https://wiki.leagueoflegends.com/en-us/Teamfight_Tactics_(game)
 * That floor is applied only after a published base is found.
 *
 * Pairing and life, same wiki page, fetched the same day:
 * players start at 100 life; 0 life is an elimination; the last player
 * standing is first; an odd count leaves one player against a ghost copy
 * of another alive board; a ghost that loses deals no damage; at exactly
 * three players the highest life faces the ghost and the other two fight.
 * Same-round deaths rank by the least-negative life, then life before the
 * round, then a seeded draw.
 * The wiki is not a set-19 patch note. Repeat-avoidance is not on that page
 * and is not implemented.
 */

export const LOBBY_START_HP = 100;

/** Predeclared scale grid expanded past 8 so calibration selection is not clipped at the boundary. */
export const LOBBY_SCALE_GRID = [0.25, 0.5, 1, 2, 4, 8, 12, 16, 24, 32] as const;

const STAGE_DAMAGE: Readonly<Record<number, number>> = { 1: 0, 2: 2, 3: 6, 4: 7, 5: 10, 6: 12, 7: 17 };

export type LiveUnit = { id: string; star: 1 | 2 | 3; itemIds: readonly string[] };

export type LiveBoard = {
  units: readonly LiveUnit[];
  activeTraits: number;
  traits?: readonly { id: string; count: number }[];
  level?: number;
};

export type Pairing = { left: number; right: number | null; ghostSource: number | null };

let cachedFit: PlaceFit | null = null;

/** The place fit already locked on main, with the eight stored decks excluded. */
export function lockedPlaceFit(): PlaceFit {
  if (cachedFit) return cachedFit;
  const keys = COMBAT_DECK_IDS.map((id) => {
    const comp = COMPS.find((row) => row.id === id) ?? SET19.comps.find((row) => row.id === id);
    if (!comp) throw new Error(id);
    return unitKey(comp.units);
  });
  cachedFit = publicPlaceFit(keys);
  return cachedFit;
}

function bodyOf(id: string): { hp: number | null; damage: number | null } | null {
  const published = SET19_STATS[id];
  if (published) return published;
  return UNIT_BODIES[id] ?? null;
}

/**
 * Higher is a stronger board. This is the negation of the locked predicted place.
 * A unit with no published body, a missing role, or no classified item leaves it null.
 */
export function liveScore(board: LiveBoard, fit: PlaceFit = lockedPlaceFit()): number | null {
  if (board.units.length === 0) return null;
  let hp = 0;
  let ad = 0;
  for (const unit of board.units) {
    const body = bodyOf(unit.id);
    const hpPoint = body ? scaledBody(body.hp, unit.star, "hp") : null;
    const adPoint = body ? scaledBody(body.damage, unit.star, "ad") : null;
    if (hpPoint == null || adPoint == null) return null;
    hp += hpPoint;
    ad += adPoint;
  }
  const roles = roleFeatures(
    board.units.map((unit) => unit.id),
    board.units.map((unit) => ({ unitId: unit.id, itemIds: unit.itemIds })),
  );
  const place = predictPlace(fit, {
    hp,
    ad,
    activeTraits: board.activeTraits,
    tankDealerRatio: roles.tankDealerRatio,
    itemFit: roles.itemFit,
  });
  return place == null ? null : -place;
}

/** Win chance for the first board. Null when either score is missing or the scale is not positive. */
export function winProbability(scoreA: number | null, scoreB: number | null, scale: number): number | null {
  if (scoreA == null || scoreB == null || !(scale > 0) || !Number.isFinite(scale)) return null;
  return 1 / (1 + Math.exp(-(scoreA - scoreB) / scale));
}

/** Published stage base plus one per surviving unit, then the wiki's minimum of 1. Null outside stages 1–7. */
export function playerDamage(stage: number, survivingUnits: number): number | null {
  const base = STAGE_DAMAGE[stage];
  if (base == null || !Number.isInteger(survivingUnits) || survivingUnits < 0) return null;
  return Math.max(1, base + survivingUnits);
}

function shuffle(items: readonly number[], rng: () => number): number[] {
  const rows = [...items];
  for (let index = rows.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(rng() * (index + 1));
    const current = rows[index];
    rows[index] = rows[swap] as number;
    rows[swap] = current as number;
  }
  return rows;
}

function highestLife(alive: readonly number[], hp: readonly number[], rng: () => number): number {
  let best = alive[0] ?? 0;
  let tied = [best];
  for (const index of alive.slice(1)) {
    const diff = (hp[index] ?? 0) - (hp[best] ?? 0);
    if (diff > 0) {
      best = index;
      tied = [index];
    } else if (diff === 0) tied.push(index);
  }
  return tied[Math.floor(rng() * tied.length)] ?? best;
}

/**
 * Random pairing. Three alive players use the wiki rule: highest life versus a ghost.
 * A ghost source is another alive board. The caller deals no damage when the ghost loses.
 */
export function pairAlive(alive: readonly number[], hp: readonly number[], rng: () => number): Pairing[] {
  if (alive.length < 2) return [];
  if (alive.length === 3) {
    const leader = highestLife(alive, hp, rng);
    const others = alive.filter((index) => index !== leader);
    const ghostSource = others[Math.floor(rng() * others.length)] ?? others[0] ?? leader;
    const first = others[0];
    const second = others[1];
    if (first == null || second == null) return [];
    return [
      { left: leader, right: null, ghostSource },
      { left: first, right: second, ghostSource: null },
    ];
  }
  const order = shuffle(alive, rng);
  const pairs: Pairing[] = [];
  for (let index = 0; index + 1 < order.length; index += 2) {
    const left = order[index];
    const right = order[index + 1];
    if (left == null || right == null) continue;
    pairs.push({ left, right, ghostSource: null });
  }
  if (order.length % 2 === 1) {
    const loner = order[order.length - 1];
    const others = order.slice(0, -1);
    if (loner == null || others.length === 0) return pairs;
    const ghostSource = others[Math.floor(rng() * others.length)] ?? others[0] ?? loner;
    pairs.push({ left: loner, right: null, ghostSource });
  }
  return pairs;
}

export type Dying = { index: number; hp: number; prevHp: number };

/** Best place first. Least-negative life, then life before the round, then the seeded draw. */
export function eliminationOrder(dead: readonly Dying[], rng: () => number): number[] {
  const rows = dead.map((row) => ({ ...row, roll: rng() }));
  rows.sort((a, b) => b.hp - a.hp || b.prevHp - a.prevHp || a.roll - b.roll);
  return rows.map((row) => row.index);
}

export type ScaleCalibrationRow = {
  compId: string;
  set?: string;
  meanPlace: number;
  publicPlace: number;
};

/**
 * Within-lobby mean-centered MSE on calibration decks (falling back to global mean-centering
 * when no single set has >= 2 calibration rows). Because an 8-player closed lobby always averages
 * 4.50 while the measured subset's published places can average above or below 4.50, centering
 * matches relative deck spread instead of collapsing every win probability toward 0.5 at max scale.
 */
export function centeredPlaceMse(rows: readonly ScaleCalibrationRow[]): number {
  if (rows.length === 0) return Infinity;
  const bySet = new Map<string, ScaleCalibrationRow[]>();
  for (const row of rows) {
    const key = row.set ?? (row.compId.startsWith("s19-") ? "19" : "18");
    const list = bySet.get(key);
    if (list) list.push(row);
    else bySet.set(key, [row]);
  }
  const multi = [...bySet.values()].filter((group) => group.length >= 2);
  const groups = multi.length > 0 ? multi : [[...rows]];
  let sumSq = 0;
  let count = 0;
  for (const group of groups) {
    const simMean = group.reduce((sum, r) => sum + r.meanPlace, 0) / group.length;
    const pubMean = group.reduce((sum, r) => sum + r.publicPlace, 0) / group.length;
    for (const r of group) {
      sumSq += (r.meanPlace - simMean - (r.publicPlace - pubMean)) ** 2;
      count += 1;
    }
  }
  return count > 0 ? sumSq / count : Infinity;
}

export function selectLobbyScale<T extends { scale: number; centeredMse: number }>(candidates: readonly T[]): T {
  if (candidates.length === 0) throw new Error("empty scale search");
  return candidates.reduce((pick, row) => {
    if (row.centeredMse < pick.centeredMse - 1e-12) return row;
    if (pick.centeredMse < row.centeredMse - 1e-12) return pick;
    return row.scale < pick.scale ? row : pick;
  });
}
