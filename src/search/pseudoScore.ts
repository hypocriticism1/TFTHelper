import { CHAMPIONS, TRAITS } from "../data/catalog.ts";
import { COMPS } from "../data/comps.ts";
import { COMBAT_ROWS, type CombatPublicRow } from "../data/combatRows.ts";
import { PSEUDO_PUBLIC, type PseudoSet, type Rate } from "../data/pseudoPublic.ts";
import { SET19 } from "../data/seasons/set19.ts";
import { COMBAT_DECK_IDS, combatSplit, spearman } from "./combatScore.ts";
import { leastSquares, publicPlaceFit, unitKey } from "./combatWeights.ts";

/**
 * Board score from published average place, for the health lobby only.
 * A finished or late board (stage 4 or later) that shares at least 7 units
 * with one published comp uses that comp's place, shrunk by sample size.
 * Every earlier board, and any board that misses that bar, uses main effects
 * plus pair bonuses. Pair bonuses are not fit on the validation rows' own comps.
 * Augments are not in the score: the feeds have no augment place.
 * The shop's default coin flip does not call this module.
 */

export const MATCH_MIN_UNITS = 7;
export const LATE_STAGE = 4;
export const SHRINK_GRID = [100, 300, 1000, 3000] as const;
export const MIN_PAIR_GAMES = [300, 1000, 3000] as const;
export const STAGE_MARKS = ["2-1", "3-2", "4-2", "5-1"] as const;

export type ScoreMode = "main" | "pairs" | "full";
export type ScoreSet = "18" | "19";
export type ScoreUnit = { id: string; star: 1 | 2 | 3; itemIds: readonly string[] };
export type ScoreTrait = { id: string; count: number };
export type ScoreBoard = {
  set: ScoreSet;
  level: number;
  stage: number;
  units: readonly ScoreUnit[];
  traits: readonly ScoreTrait[];
};

export type PlaceCall = {
  place: number;
  score: number;
  matched: boolean;
  table: "early" | "final";
};

type Bag = Map<string, { n: number; sum: number }>;
type Weights = readonly number[];

const BREAKS: Record<ScoreSet, Map<string, readonly number[]>> = {
  "19": new Map(SET19.traits.map((trait) => [trait.id, trait.breakpoints])),
  "18": new Map(TRAITS.map((trait) => [trait.id, trait.breakpoints])),
};

const CHAMPS: Record<ScoreSet, Map<string, readonly string[]>> = {
  "19": new Map(SET19.champions.map((unit) => [unit.id, unit.traits])),
  "18": new Map(CHAMPIONS.map((unit) => [unit.id, unit.traits])),
};

const SETS: Record<ScoreSet, PseudoSet> = { "19": PSEUDO_PUBLIC.s19, "18": PSEUDO_PUBLIC.s18 };

/** Positive means better than the set's published overall place. */
export function shrunkDelta(avg: number, n: number, n0: number, baseline: number): number {
  return (n / (n + n0)) * (baseline - avg);
}

function deltaOf(rate: Rate | undefined, n0: number, baseline: number): number | null {
  if (!rate || !(rate[0] > 0)) return null;
  return shrunkDelta(rate[1] / rate[0], rate[0], n0, baseline);
}

function bagAdd(bag: Bag, key: string, n: number, sum: number) {
  const current = bag.get(key);
  if (current) {
    current.n += n;
    current.sum += sum;
    return;
  }
  bag.set(key, { n, sum });
}

function activeTraits(units: readonly string[], set: ScoreSet): { id: string; index: number }[] {
  const counts = new Map<string, number>();
  for (const id of units) {
    for (const trait of CHAMPS[set].get(id) ?? []) counts.set(trait, (counts.get(trait) ?? 0) + 1);
  }
  const found: { id: string; index: number }[] = [];
  for (const [id, count] of counts) {
    const index = breakpointIndex(set, id, count);
    if (index != null) found.push({ id, index });
  }
  return found;
}

function breakpointIndex(set: ScoreSet, id: string, count: number): number | null {
  const points = BREAKS[set].get(id);
  if (!points) return null;
  let index = 0;
  for (let cursor = 0; cursor < points.length; cursor += 1) {
    if (count >= (points[cursor] ?? 0)) index = cursor + 1;
  }
  return index === 0 ? null : index;
}

function countAt(set: ScoreSet, id: string, index: number): number | null {
  const point = BREAKS[set].get(id)?.[index - 1];
  return point == null ? null : point;
}

type PairTables = { units: Bag; traits: Bag; byKey: Map<string, { units: Bag; traits: Bag }> };

function pairTables(set: ScoreSet): PairTables {
  const units: Bag = new Map();
  const traits: Bag = new Map();
  const byKey = new Map<string, { units: Bag; traits: Bag }>();
  for (const comp of SETS[set].comps) {
    const key = unitKey(comp.u);
    const own = { units: new Map() as Bag, traits: new Map() as Bag };
    byKey.set(key, own);
    for (let left = 0; left < comp.u.length; left += 1) {
      for (let right = left + 1; right < comp.u.length; right += 1) {
        const a = comp.u[left];
        const b = comp.u[right];
        if (!a || !b || a === b) continue;
        const pair = a < b ? `${a}|${b}` : `${b}|${a}`;
        bagAdd(units, pair, comp.n, comp.sum);
        bagAdd(own.units, pair, comp.n, comp.sum);
      }
    }
    for (const trait of activeTraits(comp.u, set)) {
      for (const unit of comp.u) {
        const pair = `${unit}|${trait.id}@${trait.index}`;
        bagAdd(traits, pair, comp.n, comp.sum);
        bagAdd(own.traits, pair, comp.n, comp.sum);
      }
    }
  }
  return { units, traits, byKey };
}

const PAIRS: Record<ScoreSet, PairTables> = { "19": pairTables("19"), "18": pairTables("18") };

function rateFrom(bag: Bag, key: string, cut: Bag | undefined): Rate | undefined {
  const base = bag.get(key);
  if (!base) return undefined;
  const gone = cut?.get(key);
  if (!gone) return [base.n, base.sum];
  const n = base.n - gone.n;
  if (n <= 0) return undefined;
  return [n, base.sum - gone.sum];
}

function earlyBag(table: Readonly<Record<string, Rate>> | undefined): Bag {
  const bag: Bag = new Map();
  if (!table) return bag;
  for (const [key, rate] of Object.entries(table)) bag.set(key, { n: rate[0], sum: rate[1] });
  return bag;
}

const EARLY_UNIT_PAIRS: Bag[] = [4, 5, 6, 7].map((level) => earlyBag(PSEUDO_PUBLIC.s19.earlyPairs?.[String(level)]));
const EARLY_TRAIT_PAIRS: Bag[] = [4, 5, 6, 7].map((level) => earlyBag(PSEUDO_PUBLIC.s19.earlyTraitPairs?.[String(level)]));

type Effects = { unit: number; item: number; trait: number; pair: number; table: "early" | "final" };

function boardEffects(board: ScoreBoard, n0: number, minGames: number, excludeKey: string | null): Effects {
  const table = SETS[board.set];
  const baseline = table.baseline;
  const early = board.set === "19" && board.level >= 4 && board.level <= 7;
  const levelKey = String(board.level);
  const earlyUnits = early ? table.earlyUnits?.[levelKey] : undefined;
  const earlyIndex = board.level - 4;
  const unitPairs = early ? EARLY_UNIT_PAIRS[earlyIndex] ?? PAIRS[board.set].units : PAIRS[board.set].units;
  const traitPairs = early ? EARLY_TRAIT_PAIRS[earlyIndex] ?? PAIRS[board.set].traits : PAIRS[board.set].traits;
  const cut = !early && excludeKey ? PAIRS[board.set].byKey.get(excludeKey) : undefined;
  const seen = [...new Map(board.units.map((unit) => [unit.id, unit])).values()];
  const unitDelta = new Map<string, number | null>();
  let unit = 0;
  let item = 0;
  let pair = 0;
  for (const held of seen) {
    const published = early
      ? earlyUnits?.[held.id]
      : table.stars[`${held.id}@${held.star}`] ?? table.units[held.id];
    const effect = deltaOf(published, n0, baseline);
    unitDelta.set(held.id, effect);
    if (effect != null) unit += effect;
    const itemDelta = new Map<string, number | null>();
    for (const itemId of held.itemIds) {
      const effectItem = deltaOf(table.items[`${held.id}|${itemId}`], n0, baseline);
      itemDelta.set(itemId, effectItem);
      if (effectItem != null) item += effectItem;
    }
    const uniqueItems = [...new Set(held.itemIds)].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    for (let left = 0; left < uniqueItems.length; left += 1) {
      for (let right = left + 1; right < uniqueItems.length; right += 1) {
        const a = uniqueItems[left];
        const b = uniqueItems[right];
        if (!a || !b) continue;
        const bonus = pairBonus(
          table.ipairs[`${held.id}|${a}|${b}`],
          [effect, itemDelta.get(a) ?? null, itemDelta.get(b) ?? null],
          n0,
          minGames,
          baseline,
        );
        if (bonus != null) pair += bonus;
      }
    }
  }
  const traitDelta = new Map<string, number | null>();
  let trait = 0;
  for (const row of board.traits) {
    const index = breakpointIndex(board.set, row.id, row.count);
    if (index == null) continue;
    const effect = deltaOf(table.traits[`${row.id}@${index}`], n0, baseline);
    traitDelta.set(`${row.id}@${index}`, effect);
    if (effect != null) trait += effect;
    for (const held of seen) {
      const bonus = pairBonus(
        rateFrom(traitPairs, `${held.id}|${row.id}@${index}`, cut?.traits),
        [unitDelta.get(held.id) ?? null, effect],
        n0,
        minGames,
        baseline,
      );
      if (bonus != null) pair += bonus;
    }
  }
  for (let left = 0; left < seen.length; left += 1) {
    for (let right = left + 1; right < seen.length; right += 1) {
      const a = seen[left];
      const b = seen[right];
      if (!a || !b) continue;
      const key = a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`;
      const bonus = pairBonus(
        rateFrom(unitPairs, key, cut?.units),
        [unitDelta.get(a.id) ?? null, unitDelta.get(b.id) ?? null],
        n0,
        minGames,
        baseline,
      );
      if (bonus != null) pair += bonus;
    }
  }
  return { unit, item, trait, pair, table: early ? "early" : "final" };
}

function pairBonus(
  rate: Rate | undefined,
  parts: readonly (number | null)[],
  n0: number,
  minGames: number,
  baseline: number,
): number | null {
  if (!rate || parts.some((part) => part == null)) return null;
  const n = rate[0];
  if (n < minGames) return null;
  let expected = baseline;
  for (const part of parts) expected -= part ?? 0;
  return (n / (n + n0)) * (rate[1] / n - expected);
}

function traitsFromUnits(ids: readonly string[], set: ScoreSet): ScoreTrait[] {
  const counts = new Map<string, number>();
  for (const id of ids) {
    for (const trait of CHAMPS[set].get(id) ?? []) counts.set(trait, (counts.get(trait) ?? 0) + 1);
  }
  return [...counts].map(([id, count]) => ({ id, count }));
}

function rowBoard(row: CombatPublicRow): ScoreBoard {
  const items = new Map<string, string[]>();
  for (const held of row.items) items.set(held.unitId, [...held.itemIds]);
  const ids = row.units.map((unit) => unit.id);
  const listed = PSEUDO_PUBLIC.rowTraits[unitKey(ids)];
  const traits: ScoreTrait[] = [];
  if (listed && listed.length > 0) {
    for (const token of listed) {
      const at = token.lastIndexOf("@");
      const id = token.slice(0, at);
      const index = Number(token.slice(at + 1));
      const count = countAt("19", id, index);
      if (count == null || !Number.isInteger(index)) continue;
      traits.push({ id, count });
    }
  }
  return {
    set: "19",
    level: 8,
    stage: 5,
    units: row.units.map((unit) => ({ id: unit.id, star: unit.star, itemIds: items.get(unit.id) ?? [] })),
    traits: traits.length > 0 ? traits : traitsFromUnits(ids, "19"),
  };
}

function apply(weights: Weights, effects: Effects, withPairs: boolean): number {
  const place =
    (weights[0] ?? 0) +
    (weights[1] ?? 0) * effects.unit +
    (weights[2] ?? 0) * effects.item +
    (weights[3] ?? 0) * effects.trait +
    (withPairs ? (weights[4] ?? 0) * effects.pair : 0);
  return place;
}

function columns(rows: readonly CombatPublicRow[], n0: number, minGames: number, withPairs: boolean) {
  const y: number[] = [];
  const unit: number[] = [];
  const item: number[] = [];
  const trait: number[] = [];
  const pair: number[] = [];
  for (const row of rows) {
    const effects = boardEffects(rowBoard(row), n0, minGames, unitKey(row.units.map((unit) => unit.id)));
    y.push(row.place);
    unit.push(effects.unit);
    item.push(effects.item);
    trait.push(effects.trait);
    pair.push(effects.pair);
  }
  const used = withPairs ? [unit, item, trait, pair] : [unit, item, trait];
  return { y, used };
}

function mae(weights: Weights, rows: readonly CombatPublicRow[], n0: number, minGames: number, withPairs: boolean, match: boolean): number | null {
  if (rows.length === 0) return null;
  let error = 0;
  for (const row of rows) {
    const place = predictRow(row, weights, n0, minGames, withPairs, match);
    if (place == null) return null;
    error += Math.abs(place - row.place);
  }
  return error / rows.length;
}

function rankOf(weights: Weights, rows: readonly CombatPublicRow[], n0: number, minGames: number, withPairs: boolean, match: boolean): number | null {
  const guessed: number[] = [];
  const actual: number[] = [];
  for (const row of rows) {
    const place = predictRow(row, weights, n0, minGames, withPairs, match);
    if (place == null) return null;
    guessed.push(place);
    actual.push(row.place);
  }
  return spearman(guessed, actual);
}

const compBySet: Record<ScoreSet, { key: string; n: number; sum: number; units: ReadonlySet<string> }[]> = {
  "19": [],
  "18": [],
};

for (const set of ["19", "18"] as const) {
  SETS[set].comps.forEach((comp) => {
    compBySet[set].push({ key: unitKey(comp.u), n: comp.n, sum: comp.sum, units: new Set(comp.u) });
  });
}

function matchedPlace(board: ScoreBoard, n0: number, excludeKey: string | null): number | null {
  if (board.stage < LATE_STAGE) return null;
  const present = new Set(board.units.map((unit) => unit.id));
  let best: { n: number; sum: number; overlap: number } | null = null;
  for (const comp of compBySet[board.set]) {
    if (excludeKey != null && comp.key === excludeKey) continue;
    let overlap = 0;
    for (const id of comp.units) if (present.has(id)) overlap += 1;
    if (overlap < MATCH_MIN_UNITS) continue;
    if (!best || overlap > best.overlap || (overlap === best.overlap && comp.n > best.n)) {
      best = { n: comp.n, sum: comp.sum, overlap };
    }
  }
  if (!best) return null;
  const baseline = SETS[board.set].baseline;
  const weight = best.n / (best.n + n0);
  return baseline * (1 - weight) + weight * (best.sum / best.n);
}

function predictRow(
  row: CombatPublicRow,
  weights: Weights,
  n0: number,
  minGames: number,
  withPairs: boolean,
  match: boolean,
): number | null {
  const board = rowBoard(row);
  const key = unitKey(row.units.map((unit) => unit.id));
  if (match) {
    const direct = matchedPlace(board, n0, key);
    if (direct != null) return direct;
  }
  return apply(weights, boardEffects(board, n0, minGames, key), withPairs);
}

function deckKeys(): { calibration: string[]; validation: string[] } {
  const split = combatSplit([...COMBAT_DECK_IDS]);
  return split;
}

function fitRows() {
  const keys = COMBAT_DECK_IDS.map((id) => {
    const comp = COMPS.find((row) => row.id === id) ?? SET19.comps.find((row) => row.id === id);
    if (!comp) throw new Error(id);
    return unitKey(comp.units);
  });
  const fit = publicPlaceFit(keys);
  const byId = new Map(COMBAT_ROWS.map((row) => [row.id, row]));
  const take = (ids: readonly string[]) =>
    ids.map((id) => {
      const row = byId.get(id);
      if (!row) throw new Error(`missing combat row ${id}`);
      return row;
    });
  return {
    calibration: take(fit.calibration),
    validation: take(fit.validation),
    statValidationSpearman: fit.validationSpearman,
    statValidationMae: fit.validationMae,
  };
}

const SPLIT = fitRows();
const DECK_SPLIT = deckKeys();

type SearchRow = { n0: number; minPairGames: number; calibrationMae: number; weights: number[] };

function chooseShrink(): { chosen: SearchRow; search: SearchRow[] } {
  const search: SearchRow[] = [];
  for (const n0 of SHRINK_GRID) {
    for (const minPairGames of MIN_PAIR_GAMES) {
      const built = columns(SPLIT.calibration, n0, minPairGames, true);
      const solved = leastSquares(built.y, built.used);
      if (!solved) continue;
      let error = 0;
      for (let index = 0; index < built.y.length; index += 1) {
        const predicted =
          (solved[0] ?? 0) +
          (solved[1] ?? 0) * (built.used[0]?.[index] ?? 0) +
          (solved[2] ?? 0) * (built.used[1]?.[index] ?? 0) +
          (solved[3] ?? 0) * (built.used[2]?.[index] ?? 0) +
          (solved[4] ?? 0) * (built.used[3]?.[index] ?? 0);
        error += Math.abs(predicted - (built.y[index] ?? 0));
      }
      search.push({ n0, minPairGames, calibrationMae: error / built.y.length, weights: solved });
    }
  }
  if (search.length === 0) throw new Error("pair regression was singular on every predeclared grid point");
  const chosen = search.reduce((best, row) => {
    if (row.calibrationMae < best.calibrationMae - 1e-12) return row;
    if (best.calibrationMae < row.calibrationMae - 1e-12) return best;
    if (row.n0 !== best.n0) return row.n0 > best.n0 ? row : best;
    return row.minPairGames > best.minPairGames ? row : best;
  });
  return { chosen, search };
}

const CHOSEN = chooseShrink();

function mainWeights(): number[] {
  const built = columns(SPLIT.calibration, CHOSEN.chosen.n0, CHOSEN.chosen.minPairGames, false);
  const solved = leastSquares(built.y, built.used);
  if (!solved) throw new Error("main-effect regression was singular");
  return solved;
}

const MAIN_WEIGHTS = mainWeights();
const PAIR_WEIGHTS = CHOSEN.chosen.weights;

function sideMetrics(rows: readonly CombatPublicRow[], weights: Weights, withPairs: boolean, match: boolean) {
  const n0 = CHOSEN.chosen.n0;
  const minGames = CHOSEN.chosen.minPairGames;
  return {
    mae: mae(weights, rows, n0, minGames, withPairs, match),
    spearman: rankOf(weights, rows, n0, minGames, withPairs, match),
  };
}

export const PSEUDO_FIT = {
  n0: CHOSEN.chosen.n0,
  minPairGames: CHOSEN.chosen.minPairGames,
  matchMinUnits: MATCH_MIN_UNITS,
  lateStage: LATE_STAGE,
  baselines: { "19": PSEUDO_PUBLIC.s19.baseline, "18": PSEUDO_PUBLIC.s18.baseline },
  search: CHOSEN.search.map((row) => ({ n0: row.n0, minPairGames: row.minPairGames, calibrationMae: row.calibrationMae })),
  split: {
    calibration: SPLIT.calibration.length,
    validation: SPLIT.validation.length,
  },
  stat: {
    validationSpearman: SPLIT.statValidationSpearman,
    validationMae: SPLIT.statValidationMae,
  },
  main: {
    intercept: MAIN_WEIGHTS[0] ?? null,
    unit: MAIN_WEIGHTS[1] ?? null,
    item: MAIN_WEIGHTS[2] ?? null,
    trait: MAIN_WEIGHTS[3] ?? null,
    calibration: sideMetrics(SPLIT.calibration, MAIN_WEIGHTS, false, false),
    validation: sideMetrics(SPLIT.validation, MAIN_WEIGHTS, false, false),
  },
  pairs: {
    intercept: PAIR_WEIGHTS[0] ?? null,
    unit: PAIR_WEIGHTS[1] ?? null,
    item: PAIR_WEIGHTS[2] ?? null,
    trait: PAIR_WEIGHTS[3] ?? null,
    pair: PAIR_WEIGHTS[4] ?? null,
    calibration: sideMetrics(SPLIT.calibration, PAIR_WEIGHTS, true, false),
    validation: sideMetrics(SPLIT.validation, PAIR_WEIGHTS, true, false),
  },
  full: {
    calibration: sideMetrics(SPLIT.calibration, PAIR_WEIGHTS, true, true),
    validation: sideMetrics(SPLIT.validation, PAIR_WEIGHTS, true, true),
  },
};

/** Validation decks do not look up their own published unit set. Calibration decks may. */
export function lobbyExcludeKey(compId: string, units: readonly string[]): string | null {
  if (!DECK_SPLIT.validation.includes(compId)) return null;
  return unitKey(units);
}

export function pseudoPlace(board: ScoreBoard, mode: ScoreMode, excludeKey: string | null = null): PlaceCall {
  const n0 = PSEUDO_FIT.n0;
  const minGames = PSEUDO_FIT.minPairGames;
  const withPairs = mode !== "main";
  const effects = boardEffects(board, n0, minGames, excludeKey);
  if (mode === "full") {
    const direct = matchedPlace(board, n0, excludeKey);
    if (direct != null) return { place: direct, score: -direct, matched: true, table: effects.table };
  }
  const place = apply(mode === "main" ? MAIN_WEIGHTS : PAIR_WEIGHTS, effects, withPairs);
  return { place, score: -place, matched: false, table: effects.table };
}

export const PSEUDO_NOTES = [
  "Comp match requires stage 4 or later and at least 7 shared units with one published comp of the same set. The largest overlap wins, then the larger sample. Rows are not blended. Stages 2 and 3 never match, even when the units overlap.",
  "Shrinkage and the pair minimum were chosen on the calibration half of the 55 set-19 rows only. The objective is that half's mean absolute place error under main effects plus pairs, with each row removed from its own pair pool. A tie keeps the larger shrinkage, then the larger minimum.",
  "A validation row, and a validation deck in the lobby, is removed from the comp-match lookup. Pair totals for that board also drop a comp with the same unit set.",
  "Level 4, 5, 6, and 7 on set 19 use MetaTFT early_options unit and pair averages. Those averages are the final place of games that fielded the board, not a round win rate. The win field is unlabeled and unused. Levels 1–3 have no early table, so they use final-board star and pair rates. That is an assumption. Level 8 and above use final star rates.",
  "Set 18 has no early_options table, so every set-18 stage uses final-board rates. That is an assumption.",
  "Star rates exist for set 19 and set 18 in the tactics.tools feeds. They are used when the board is not on a level 4–7 early table. The early tables are not split by star, so a two-star and a one-star share that level's unit average. No star multiplier was invented. Unit cost has no extra term: it is already inside the published unit place.",
  "A completed item adds the published unit+item place when that pair exists, and nothing when it does not. There is no separate bonus for the count of items. Two items on one unit add a residual only when that exact pair is published and the sample meets the minimum. The expected place for that residual also subtracts the unit's own delta, so the pair does not copy the unit.",
  "Unit–unit and unit–trait residuals use the same formula: pair place minus the place implied by the two shrunk main effects, then shrunk toward 0. No triple is built.",
  "Trait count is the number of fielded units with that trait. The tactics and MetaTFT suffix is the breakpoint index, not the unit count. An emblem is not added.",
  "Augments are excluded. Cluster augment ids were empty, the augment endpoint returned HTTP 500, and letter tiers are not places. The shop does not choose a combat augment.",
  "Set 19 regression weights are applied to set 18 deltas. The two sets are never in the same lobby: each measurement binds one roster. The eight-deck list contains both because those are the stored measurement decks.",
  "The logistic score is the negation of the predicted place. An unknown unit adds nothing. An empty board predicts the fitted intercept, not a coin flip.",
] as const;
