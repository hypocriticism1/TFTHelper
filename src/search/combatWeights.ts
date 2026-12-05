import { COMBAT_ROWS, type CombatPublicRow } from "../data/combatRows.ts";
import { SET19_STATS, type UnitRole } from "../data/set19Stats.ts";
import { SET19 } from "../data/seasons/set19.ts";
import { spearman } from "./combatScore.ts";

/**
 * Weights for a board score, fit on public level-8 boards.
 * This module does not roll a shop and does not assign a lobby, health, or a placement.
 * The eight stored decks are excluded from the fit and scored afterwards.
 * Top 4 is not on the public rows, so the fit uses average place only.
 * A score gap is not turned into a win rate: average place does not identify
 * how often one board finishes ahead of another.
 */

export const COMBAT_WEIGHT_SEED = 20261205;

const HP_FACTOR = { 1: 1, 2: 1.8, 3: 3.24 } as const;
const AD_FACTOR = { 1: 1, 2: 1.5, 3: 2.25 } as const;

export const WEIGHT_NAMES = ["hp", "ad", "activeTraits", "tankDealerRatio", "itemFit"] as const;
export type WeightName = (typeof WEIGHT_NAMES)[number];

export type CombatFeatures = Record<WeightName, number | null>;

export type PlaceFit = {
  usable: number;
  excluded: number;
  dropped: number;
  calibration: readonly string[];
  validation: readonly string[];
  intercept: number | null;
  placePerUnit: Record<WeightName, number | null>;
  scorePerUnit: Record<WeightName, number | null>;
  validationSpearman: number | null;
  validationMae: number | null;
  top4: null;
  winRateCoefficient: null;
  reason: string;
};

const EMPTY_WEIGHTS = Object.fromEntries(WEIGHT_NAMES.map((name) => [name, null])) as Record<WeightName, number | null>;

function itemSideOf(itemId: string): "damage" | "tank" | null {
  const table = SET19.itemSide as Readonly<Record<string, string>>;
  const side = table[itemId];
  if (side === "damage" || side === "tank") return side;
  return null;
}

function aligned(side: "damage" | "tank", role: UnitRole): boolean | null {
  if (role === "open") return null;
  return (side === "tank" && role === "tank") || (side === "damage" && role === "dealer");
}

/** Health and attack damage use the published star factors, then Math.round. */
export function scaledBody(base: number | null, star: 1 | 2 | 3, kind: "hp" | "ad"): number | null {
  if (base == null) return null;
  const factor = kind === "hp" ? HP_FACTOR[star] : AD_FACTOR[star];
  return Math.round(base * factor);
}

/** Tank/dealer ratio and item fit from the published role and item side. A unit with no set-19 role leaves the ratio empty. */
export function roleFeatures(
  unitIds: readonly string[],
  items: readonly { unitId: string; itemIds: readonly string[] }[],
): { tankDealerRatio: number | null; itemFit: number | null } {
  let tanks = 0;
  let dealers = 0;
  let rolesKnown = true;
  for (const id of unitIds) {
    const role = SET19_STATS[id]?.role;
    if (!role) {
      rolesKnown = false;
      break;
    }
    if (role === "tank") tanks += 1;
    else if (role === "dealer") dealers += 1;
  }
  let match = 0;
  let mismatch = 0;
  for (const build of items) {
    const role = SET19_STATS[build.unitId]?.role;
    if (!role) continue;
    for (const itemId of build.itemIds) {
      const side = itemSideOf(itemId);
      if (!side) continue;
      const fit = aligned(side, role);
      if (fit == null) continue;
      if (fit) match += 1;
      else mismatch += 1;
    }
  }
  return {
    tankDealerRatio: !rolesKnown || dealers === 0 ? null : tanks / dealers,
    itemFit: match + mismatch === 0 ? null : (match - mismatch) / (match + mismatch),
  };
}

export function rowFeatures(row: CombatPublicRow): CombatFeatures {
  let hp = 0;
  let ad = 0;
  let bodyKnown = true;
  for (const unit of row.units) {
    const body = SET19_STATS[unit.id];
    const hpPoint = scaledBody(body?.hp ?? null, unit.star, "hp");
    const adPoint = scaledBody(body?.damage ?? null, unit.star, "ad");
    if (hpPoint == null || adPoint == null) {
      bodyKnown = false;
      break;
    }
    hp += hpPoint;
    ad += adPoint;
  }
  const roles = roleFeatures(row.units.map((unit) => unit.id), row.items);
  return {
    hp: bodyKnown ? hp : null,
    ad: bodyKnown ? ad : null,
    activeTraits: row.traits.length,
    tankDealerRatio: bodyKnown ? roles.tankDealerRatio : null,
    itemFit: roles.itemFit,
  };
}

export function unitKey(ids: readonly string[]): string {
  return [...ids].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)).join("&");
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** First half after the seeded shuffle is calibration. An odd count stays on that side. */
export function splitBySeed<T>(items: readonly T[], seed: number): { calibration: T[]; validation: T[] } {
  const rows = [...items];
  const random = mulberry32(seed);
  for (let index = rows.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    const current = rows[index];
    rows[index] = rows[swap] as T;
    rows[swap] = current as T;
  }
  const calibrationCount = Math.ceil(rows.length / 2);
  return {
    calibration: rows.slice(0, calibrationCount),
    validation: rows.slice(calibrationCount),
  };
}

function solve(matrix: number[][], vector: number[]): number[] | null {
  const size = vector.length;
  const rows = matrix.map((row, index) => [...row, vector[index] ?? 0]);
  for (let col = 0; col < size; col += 1) {
    let pivot = col;
    for (let row = col + 1; row < size; row += 1) {
      if (Math.abs(rows[row]?.[col] ?? 0) > Math.abs(rows[pivot]?.[col] ?? 0)) pivot = row;
    }
    const pivotRow = rows[pivot];
    const current = rows[col];
    if (!pivotRow || !current || Math.abs(pivotRow[col] ?? 0) < 1e-10) return null;
    rows[pivot] = current;
    rows[col] = pivotRow;
    const scale = pivotRow[col] ?? 1;
    for (let column = col; column <= size; column += 1) pivotRow[column] = (pivotRow[column] ?? 0) / scale;
    for (let row = 0; row < size; row += 1) {
      if (row === col) continue;
      const target = rows[row];
      if (!target) continue;
      const factor = target[col] ?? 0;
      for (let column = col; column <= size; column += 1) target[column] = (target[column] ?? 0) - factor * (pivotRow[column] ?? 0);
    }
  }
  return rows.map((row) => row[size] ?? 0);
}

/** Ordinary least squares of y on the columns, with an intercept. Returns null when a column does not vary or the system is singular. */
export function leastSquares(y: readonly number[], columns: readonly (readonly number[])[]): number[] | null {
  const count = y.length;
  if (count === 0 || columns.some((column) => column.length !== count)) return null;
  const means: number[] = [];
  const scales: number[] = [];
  const scaled: number[][] = [];
  for (const column of columns) {
    const mean = column.reduce((sum, value) => sum + value, 0) / count;
    const variance = column.reduce((sum, value) => sum + (value - mean) ** 2, 0) / count;
    const sd = Math.sqrt(variance);
    if (sd === 0) return null;
    means.push(mean);
    scales.push(sd);
    scaled.push(column.map((value) => (value - mean) / sd));
  }
  const width = scaled.length + 1;
  const matrix = Array.from({ length: width }, () => Array.from({ length: width }, () => 0));
  const vector = Array.from({ length: width }, () => 0);
  for (let index = 0; index < count; index += 1) {
    const point = [1, ...scaled.map((column) => column[index] ?? 0)];
    for (let row = 0; row < width; row += 1) {
      vector[row] = (vector[row] ?? 0) + (point[row] ?? 0) * (y[index] ?? 0);
      for (let col = 0; col < width; col += 1) {
        const line = matrix[row];
        if (!line) continue;
        line[col] = (line[col] ?? 0) + (point[row] ?? 0) * (point[col] ?? 0);
      }
    }
  }
  const solved = solve(matrix, vector);
  if (!solved) return null;
  let intercept = solved[0] ?? 0;
  const slopes: number[] = [];
  for (let index = 0; index < columns.length; index += 1) {
    const raw = (solved[index + 1] ?? 0) / (scales[index] ?? 1);
    slopes.push(raw);
    intercept -= raw * (means[index] ?? 0);
  }
  return [intercept, ...slopes];
}

type Ready = { id: string; place: number; features: Record<WeightName, number>; key: string };

function readyRows(rows: readonly CombatPublicRow[], excluded: ReadonlySet<string>): { ready: Ready[]; excluded: number; dropped: number } {
  const ready: Ready[] = [];
  let excludedCount = 0;
  let dropped = 0;
  for (const row of rows) {
    const key = unitKey(row.units.map((unit) => unit.id));
    if (excluded.has(key)) {
      excludedCount += 1;
      continue;
    }
    const features = rowFeatures(row);
    if (WEIGHT_NAMES.some((name) => features[name] == null)) {
      dropped += 1;
      continue;
    }
    ready.push({
      id: row.id,
      place: row.place,
      key,
      features: features as Record<WeightName, number>,
    });
  }
  ready.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return { ready, excluded: excludedCount, dropped };
}

export function predictPlace(fit: PlaceFit, features: CombatFeatures): number | null {
  if (fit.intercept == null) return null;
  let place = fit.intercept;
  for (const name of WEIGHT_NAMES) {
    const weight = fit.placePerUnit[name];
    const value = features[name];
    if (weight == null) continue;
    if (value == null) return null;
    place += weight * value;
  }
  return place;
}

/**
 * Fit average place on the public rows. Unit sets in `excludedUnitKeys` are not used.
 * The split is the fixed seed, taken after rows with a missing feature are removed.
 */
export function fitPlaceWeights(rows: readonly CombatPublicRow[], excludedUnitKeys: readonly string[]): PlaceFit {
  const { ready, excluded, dropped } = readyRows(rows, new Set(excludedUnitKeys));
  const split = splitBySeed(ready, COMBAT_WEIGHT_SEED);
  const fail = (reason: string): PlaceFit => ({
    usable: ready.length,
    excluded,
    dropped,
    calibration: split.calibration.map((row) => row.id),
    validation: split.validation.map((row) => row.id),
    intercept: null,
    placePerUnit: { ...EMPTY_WEIGHTS },
    scorePerUnit: { ...EMPTY_WEIGHTS },
    validationSpearman: null,
    validationMae: null,
    top4: null,
    winRateCoefficient: null,
    reason,
  });
  if (ready.length < 40) {
    return fail(`Fewer than 40 public boards have health, attack damage, traits, a tank ratio, and an item fit. Excluded ${excluded} stored decks and dropped ${dropped} incomplete rows.`);
  }
  const varying = WEIGHT_NAMES.filter((name) => {
    const values = split.calibration.map((row) => row.features[name]);
    const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
    return variance > 0;
  });
  const solved = leastSquares(
    split.calibration.map((row) => row.place),
    varying.map((name) => split.calibration.map((row) => row.features[name])),
  );
  if (!solved) return fail("The place regression is singular, so no weight is stored.");
  const placePerUnit = { ...EMPTY_WEIGHTS };
  const scorePerUnit = { ...EMPTY_WEIGHTS };
  varying.forEach((name, index) => {
    const weight = solved[index + 1] ?? null;
    placePerUnit[name] = weight;
    scorePerUnit[name] = weight == null ? null : -weight;
  });
  const fit: PlaceFit = {
    usable: ready.length,
    excluded,
    dropped,
    calibration: split.calibration.map((row) => row.id),
    validation: split.validation.map((row) => row.id),
    intercept: solved[0] ?? null,
    placePerUnit,
    scorePerUnit,
    validationSpearman: null,
    validationMae: null,
    top4: null,
    winRateCoefficient: null,
    reason: "Average place was fit by least squares. Top 4 is not on these rows. A score gap is not a head-to-head win rate, because the other six boards in the lobby are not in the row.",
  };
  const predicted = split.validation.map((row) => predictPlace(fit, row.features));
  if (predicted.some((place) => place == null)) return fail("A validation board is missing a feature the fit uses.");
  const actual = split.validation.map((row) => row.place);
  const guesses = predicted as number[];
  const mae = guesses.reduce((sum, place, index) => sum + Math.abs(place - (actual[index] ?? 0)), 0) / guesses.length;
  return {
    ...fit,
    validationSpearman: spearman(guesses, actual),
    validationMae: mae,
  };
}

export function publicPlaceFit(excludedUnitKeys: readonly string[]): PlaceFit {
  return fitPlaceWeights(COMBAT_ROWS, excludedUnitKeys);
}
