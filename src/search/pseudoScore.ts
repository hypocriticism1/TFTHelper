import { CHAMPIONS, ITEMS, TRAITS } from "../data/catalog.ts";
import { COMPS } from "../data/comps.ts";
import { COMBAT_ROWS, type CombatPublicRow } from "../data/combatRows.ts";
import { PSEUDO_PUBLIC, type PseudoSet, type Rate } from "../data/pseudoPublic.ts";
import { SET19 } from "../data/seasons/set19.ts";
import { SET19_STATS } from "../data/set19Stats.ts";
import { ITEM_SIDE, TRAIT_SIDE } from "../data/snapshot.ts";
import { UNIT_BODIES } from "../data/unitBodies.ts";
import { COMBAT_DECK_IDS, combatSplit, spearman } from "./combatScore.ts";
import { predictPlace, publicPlaceFit, rowFeatures, scaledBody, unitKey } from "./combatWeights.ts";

/**
 * Board score from published average place, for the health lobby only.
 * Late boards blend continuously toward a matching published comp via alpha(overlap, stage),
 * while earlier or unmatched boards use table-aligned unit star lift, carry item lift,
 * trait deltas, and pair residuals fit with non-positive Ridge weights on calibration LOOCV.
 * Pair bonuses and comp lookups exclude validation rows' and validation decks' own unit sets.
 * Augments are not in the score: the feeds have no augment place.
 * The shop's default coin flip does not call this module.
 */

export const MATCH_MIN_UNITS = 7;
export const LATE_STAGE = 4;
export const SHRINK_GRID = [100, 300, 1000, 3000] as const;
export const MIN_PAIR_GAMES = [300, 1000, 3000] as const;
export const RIDGE_GRID = [0.25, 0.5, 1, 1.5] as const;
export const OVERLAP_FLOOR_GRID = [4, 5, 6] as const;
export const ENSEMBLE_WEIGHT_GRID = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] as const;
export const STAGE_RAMP_START = 3.5;
export const STAGE_RAMP_END = 4.5;
export const STAGE_MARKS = ["2-1", "3-2", "4-2", "5-1"] as const;

export type ScoreMode = "main" | "pairs" | "full";
export type ScoreSet = "18" | "19";
export type ScoreUnit = { id: string; star: 1 | 2 | 3; itemIds: readonly string[] };
export type ScoreTrait = { id: string; count: number };
export type ScoreBoard = {
  set: ScoreSet;
  level: number;
  stage: number;
  roundId?: string;
  units: readonly ScoreUnit[];
  traits: readonly ScoreTrait[];
};

export type PlaceCall = {
  place: number;
  score: number;
  matched: boolean;
  alpha: number;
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

const CHAMPS_COST: Record<ScoreSet, Map<string, number>> = {
  "19": new Map(SET19.champions.map((unit) => [unit.id, unit.cost])),
  "18": new Map(CHAMPIONS.map((unit) => [unit.id, unit.cost])),
};

const COMPLETED_ITEMS: Record<ScoreSet, ReadonlySet<string>> = {
  "19": new Set(SET19.items.filter((item) => item.kind !== "component").map((item) => item.id)),
  "18": new Set(ITEMS.filter((item) => item.kind !== "component").map((item) => item.id)),
};

const ITEM_SIDES: Record<ScoreSet, Readonly<Record<string, string>>> = {
  "19": SET19.itemSide,
  "18": ITEM_SIDE,
};

const TRAIT_SIDES: Record<ScoreSet, Readonly<Record<string, string>>> = {
  "19": SET19.traitSide,
  "18": TRAIT_SIDE,
};

const SETS: Record<ScoreSet, PseudoSet> = { "19": PSEUDO_PUBLIC.s19, "18": PSEUDO_PUBLIC.s18 };

function clip01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function stageProgress(stage: number, roundId?: string): number {
  if (roundId) {
    const match = /^(\d+)-(\d+)$/.exec(roundId);
    if (match) {
      const major = Number(match[1]);
      const minor = Number(match[2]);
      if (Number.isFinite(major) && Number.isFinite(minor)) {
        return major + Math.max(0, minor - 1) / 7;
      }
    }
  }
  return stage;
}

function tableMean(table: Readonly<Record<string, Rate>> | undefined, fallback: number): number {
  if (!table) return fallback;
  let n = 0;
  let sum = 0;
  for (const rate of Object.values(table)) {
    if (rate[0] <= 0) continue;
    n += rate[0];
    sum += rate[1];
  }
  return n > 0 ? sum / n : fallback;
}

type TableMeans = {
  units: number;
  stars: number;
  items: number;
  traits: number;
  earlyUnits: Readonly<Record<string, number>>;
};

function buildTableMeans(set: ScoreSet): TableMeans {
  const src = SETS[set];
  const base = src.baseline;
  const earlyUnits: Record<string, number> = {};
  for (const level of ["4", "5", "6", "7"]) {
    earlyUnits[level] = tableMean(src.earlyUnits?.[level], base);
  }
  return {
    units: tableMean(src.units, base),
    stars: tableMean(src.stars, base),
    items: tableMean(src.items, base),
    traits: tableMean(src.traits, base),
    earlyUnits,
  };
}

const TABLE_MEANS: Record<ScoreSet, TableMeans> = {
  "19": buildTableMeans("19"),
  "18": buildTableMeans("18"),
};

/** Positive means better than the reference baseline place. */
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

/** Positive when the pair finishes ahead of the place implied by its parts. */
function pairLift(
  rate: Rate | undefined,
  parts: readonly (number | null)[],
  n0: number,
  minGames: number,
  referencePlace: number,
): number | null {
  if (!rate || parts.some((part) => part == null)) return null;
  const n = rate[0];
  if (n < minGames) return null;
  let expected = referencePlace;
  for (const part of parts) expected -= part ?? 0;
  return shrunkDelta(rate[1] / n, n, n0, expected);
}

/**
 * Smooth early-to-final weight for Set 19 levels 4–7:
 * 1.0 throughout stage 2, ramping linearly down across stage 3 to 0.0 at stage 4.0+.
 * Stage 4+ reroll boards at level 6–7 therefore receive full 3-star credit from `stars`.
 */
function earlyBlendWeight(board: ScoreBoard): number {
  if (board.set !== "19" || board.level < 4 || board.level > 7) return 0;
  const progress = stageProgress(board.stage, board.roundId);
  if (progress <= 3) return 1;
  if (progress >= 4) return 0;
  return 4 - progress;
}

function boardEffects(board: ScoreBoard, n0: number, minGames: number, excludeKey: string | null): Effects {
  const table = SETS[board.set];
  const means = TABLE_MEANS[board.set];
  const baseline = table.baseline;
  const earlyMix = earlyBlendWeight(board);
  const levelKey = String(board.level);
  const earlyBase = means.earlyUnits[levelKey] ?? baseline;
  const earlyUnits = earlyMix > 0 ? table.earlyUnits?.[levelKey] : undefined;
  const earlyIndex = board.level - 4;
  const cut = PAIRS[board.set].byKey.get(excludeKey ?? "");
  const seen = [...new Map(board.units.map((unit) => [unit.id, unit])).values()];

  const finalUnitDelta = new Map<string, number | null>();
  const earlyUnitDelta = new Map<string, number | null>();
  let unit = 0;
  const itemEffects: number[] = [];
  let pairSum = 0;
  let pairCount = 0;

  const itemSlotBonus = Math.max(0, baseline - means.items);
  const completedSet = COMPLETED_ITEMS[board.set];
  const sideTable = ITEM_SIDES[board.set];
  const traitSideTable = TRAIT_SIDES[board.set];

  for (const held of seen) {
    const baseRate = table.units[held.id];
    const uShrunk =
      baseRate && baseRate[0] > 0
        ? means.units - shrunkDelta(baseRate[1] / baseRate[0], baseRate[0], n0, means.units)
        : means.units;
    const uStarBase = uShrunk + (means.stars - means.units);
    const uItemBase = uShrunk + (means.items - means.units);

    const starLift = deltaOf(table.stars[`${held.id}@${held.star}`], n0, uStarBase);
    const earlyLift = earlyUnits ? deltaOf(earlyUnits[held.id], n0, earlyBase) : null;
    const blendedUnit =
      earlyMix > 0 && earlyLift != null
        ? earlyMix * (earlyLift + (starLift ?? 0) * 0.5) + (1 - earlyMix) * (starLift ?? 0)
        : (starLift ?? 0);
    unit += blendedUnit;

    finalUnitDelta.set(held.id, (baseline - uStarBase) + (starLift ?? 0));
    earlyUnitDelta.set(held.id, earlyLift);

    const unitTraits = CHAMPS[board.set].get(held.id) ?? [];
    const unitHasTank = unitTraits.some((t) => traitSideTable[t] === "tank");
    const unitHasDamage = unitTraits.some((t) => traitSideTable[t] === "damage");

    const itemDelta = new Map<string, number | null>();
    for (const itemId of held.itemIds) {
      const effectItem = deltaOf(table.items[`${held.id}|${itemId}`], n0, uItemBase);
      itemDelta.set(itemId, effectItem);
      if (effectItem != null) {
        itemEffects.push(effectItem);
      } else if (
        itemId !== "DA_ThiefsGloves" &&
        (completedSet.has(itemId) || itemId.includes("Artifact") || itemId.includes("Radiant"))
      ) {
        const iSide = sideTable[itemId];
        const roleMismatch =
          (iSide === "tank" && !unitHasTank && unitHasDamage) ||
          (iSide === "damage" && !unitHasDamage && unitHasTank);
        itemEffects.push(roleMismatch ? -0.02 : 0.004);
      }
    }
    const uniqueItems = [...new Set(held.itemIds)].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    for (let left = 0; left < uniqueItems.length; left += 1) {
      for (let right = left + 1; right < uniqueItems.length; right += 1) {
        const a = uniqueItems[left];
        const b = uniqueItems[right];
        if (!a || !b) continue;
        const lift = pairLift(
          table.ipairs[`${held.id}|${a}|${b}`],
          [itemDelta.get(a) ?? null, itemDelta.get(b) ?? null],
          n0,
          minGames,
          uItemBase,
        );
        if (lift != null) {
          pairSum += lift;
          pairCount += 1;
        }
      }
    }
  }

  let trait = 0;
  for (const row of board.traits) {
    const index = breakpointIndex(board.set, row.id, row.count);
    if (index == null) continue;
    const token = `${row.id}@${index}`;
    const effect = deltaOf(table.traits[token], n0, means.traits);
    if (effect != null) trait += effect;
    for (const held of seen) {
      const finalLift = pairLift(
        rateFrom(PAIRS[board.set].traits, `${held.id}|${token}`, cut?.traits),
        [finalUnitDelta.get(held.id) ?? null, effect],
        n0,
        minGames,
        baseline,
      );
      const earlyTraitBag = earlyMix > 0 ? EARLY_TRAIT_PAIRS[earlyIndex] : undefined;
      const earlyLift = earlyTraitBag
        ? pairLift(
            rateFrom(earlyTraitBag, `${held.id}|${token}`, undefined),
            [earlyUnitDelta.get(held.id) ?? null, effect],
            n0,
            minGames,
            earlyBase,
          )
        : null;
      const combined =
        earlyMix > 0 && earlyLift != null
          ? earlyMix * earlyLift + (1 - earlyMix) * (finalLift ?? earlyLift)
          : finalLift;
      if (combined != null) {
        pairSum += combined;
        pairCount += 1;
      }
    }
  }

  for (let left = 0; left < seen.length; left += 1) {
    for (let right = left + 1; right < seen.length; right += 1) {
      const a = seen[left];
      const b = seen[right];
      if (!a || !b) continue;
      const key = a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`;
      const finalLift = pairLift(
        rateFrom(PAIRS[board.set].units, key, cut?.units),
        [finalUnitDelta.get(a.id) ?? null, finalUnitDelta.get(b.id) ?? null],
        n0,
        minGames,
        baseline,
      );
      const earlyUnitBag = earlyMix > 0 ? EARLY_UNIT_PAIRS[earlyIndex] : undefined;
      const earlyLift = earlyUnitBag
        ? pairLift(
            rateFrom(earlyUnitBag, key, undefined),
            [earlyUnitDelta.get(a.id) ?? null, earlyUnitDelta.get(b.id) ?? null],
            n0,
            minGames,
            earlyBase,
          )
        : null;
      const combined =
        earlyMix > 0 && earlyLift != null
          ? earlyMix * earlyLift + (1 - earlyMix) * (finalLift ?? earlyLift)
          : finalLift;
      if (combined != null) {
        pairSum += combined;
        pairCount += 1;
      }
    }
  }

  const itemCount = itemEffects.length;
  const itemSum = itemEffects.reduce((sum, v) => sum + v, 0);
  const coreSlots = Math.min(itemCount, 5);
  const extraSlots = Math.min(Math.max(0, itemCount - 5), 4);
  // Keep extra-slot bonus conservative (item slope ~ -10, so +0.012 ~= -0.12 places per spare completed item)
  const item =
    itemCount > 0
      ? (itemSum / itemCount) * Math.sqrt(coreSlots / 5) +
        (coreSlots / 5) * itemSlotBonus +
        extraSlots * 0.012
      : 0;
  const pair = pairCount > 0 ? pairSum / Math.sqrt(pairCount) : 0;
  return { unit, item, trait, pair, table: earlyMix >= 0.5 ? "early" : "final" };
}

/**
 * Published star-tier placement differential for 3–4 cost core units still at 1★ (vs 2★ standard)
 * and 3★ upgrades (vs 2★), using shrunk `PSEUDO_PUBLIC` star tables.
 * In `COMBAT_ROWS`, finished Level-8 boards already have 2★ 3–4 cost cores (so their differential is 0),
 * whereas unupgraded 1★ 4-cost pivot boards in live games must not receive full 2★ comp placement.
 */
function buildHighCostThreeStarPrior(set: ScoreSet): Readonly<Record<number, Rate>> {
  const table = SETS[set];
  const costs = CHAMPS_COST[set];
  const acc: Record<number, [number, number]> = {};
  for (const [key, rate] of Object.entries(table.stars)) {
    if (!key.endsWith("@3") || rate[0] <= 0) continue;
    const id = key.slice(0, -2);
    const cost = costs.get(id) ?? 1;
    if (cost < 4) continue;
    const cur = acc[cost] ?? [0, 0];
    cur[0] += rate[0];
    cur[1] += rate[1];
    acc[cost] = cur;
  }
  return acc;
}

const HIGH_COST_THREE_STAR_PRIOR: Record<ScoreSet, Readonly<Record<number, Rate>>> = {
  "19": buildHighCostThreeStarPrior("19"),
  "18": buildHighCostThreeStarPrior("18"),
};

/**
 * Published star-tier placement differential for 3–4 cost core units still at 1★ (vs 2★ standard),
 * 5-cost 2★ upgrades (vs 1★ standard on live/lobby boards), and 3★ upgrades (vs 2★),
 * using shrunk `PSEUDO_PUBLIC` star tables (with hierarchical tier pooling for rare 4/5-cost 3★ rows).
 * In `COMBAT_ROWS`, finished Level-8 boards have no 4/5-cost 3★ rows and no `roundId`, preserving 100% of predictions.
 */
function coreStarDifferential(board: ScoreBoard): number {
  const progress = stageProgress(board.stage, board.roundId);
  if (progress < 3.0) return 0;
  const stageScale = progress >= 4.0 ? 1.0 : 0.4 + 0.6 * (progress - 3.0);
  const table = SETS[board.set];
  const means = TABLE_MEANS[board.set];
  const costs = CHAMPS_COST[board.set];
  const seen = [...new Map(board.units.map((unit) => [unit.id, unit])).values()];
  const starShrink = 1000;
  let liftPlaces = 0;
  for (const held of seen) {
    const cost = costs.get(held.id) ?? 1;
    const itemized = held.itemIds.length > 0;
    if (held.star === 2) {
      // On live/lobby boards, 5-cost & 7-gold cap units baseline at 1★ in 8-unit comp tables; credit 1★ -> 2★ upgrade
      if (board.roundId != null && cost >= 5) {
        const baseRate = table.units[held.id];
        const uShrunk =
          baseRate && baseRate[0] > 0
            ? means.units - shrunkDelta(baseRate[1] / baseRate[0], baseRate[0], starShrink, means.units)
            : means.units;
        const uStarBase = uShrunk + (means.stars - means.units);
        const dOne = deltaOf(table.stars[`${held.id}@1`], starShrink, uStarBase) ?? 0;
        const dTwo = deltaOf(table.stars[`${held.id}@2`], starShrink, uStarBase);
        if (dTwo != null && dTwo > dOne) {
          liftPlaces += (dTwo - dOne) * (itemized ? 0.28 : 0.16) * stageScale;
        }
      }
      continue;
    }
    // Unitemized 1–2 cost and 5-cost splash units are routinely 1★ on finished boards
    if (held.star === 1 && !itemized && (cost < 3 || cost >= 5)) continue;
    const baseRate = table.units[held.id];
    const uShrunk =
      baseRate && baseRate[0] > 0
        ? means.units - shrunkDelta(baseRate[1] / baseRate[0], baseRate[0], starShrink, means.units)
        : means.units;
    const uStarBase = uShrunk + (means.stars - means.units);
    const dTwo = deltaOf(table.stars[`${held.id}@2`], starShrink, uStarBase) ?? 0;
    let dCur: number | null = null;
    if (held.star >= 3 && cost >= 4) {
      const tierPool = HIGH_COST_THREE_STAR_PRIOR[board.set][cost] ?? HIGH_COST_THREE_STAR_PRIOR[board.set][4];
      const tierDelta = deltaOf(tierPool, 100, uStarBase);
      const ownRate = table.stars[`${held.id}@3`];
      if (ownRate && ownRate[0] > 0 && tierDelta != null) {
        const tierPlace = uStarBase - tierDelta;
        const unitPlace = (ownRate[0] * (ownRate[1] / ownRate[0]) + 30 * tierPlace) / (ownRate[0] + 30);
        dCur = uStarBase - unitPlace;
      } else {
        dCur = tierDelta;
      }
    } else {
      dCur = deltaOf(table.stars[`${held.id}@${held.star}`], starShrink, uStarBase);
    }
    if (dCur == null) continue;
    const diff = dCur - dTwo;
    const weight =
      held.star >= 3
        ? cost >= 4
          ? itemized
            ? 0.75
            : 0.55
          : itemized
            ? 0.38
            : 0.18
        : itemized
          ? cost >= 4 ? 0.36 : cost === 3 ? 0.26 : 0.16
          : cost === 4 ? 0.12 : 0.07;
    liftPlaces += diff * weight * stageScale;
  }
  return liftPlaces;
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

/**
 * Non-positive Ridge regression (`slope <= 0` for every positive-delta feature)
 * solved by coordinate descent on standardized predictors.
 */
function fitNonPositiveRidge(y: readonly number[], columns: readonly (readonly number[])[], lambda: number): number[] {
  const count = y.length;
  const p = columns.length;
  const yMean = y.reduce((sum, value) => sum + value, 0) / count;
  const means = columns.map((col) => col.reduce((sum, value) => sum + value, 0) / count);
  const sds = columns.map((col, j) => {
    const mean = means[j] ?? 0;
    const variance = col.reduce((sum, value) => sum + (value - mean) ** 2, 0) / count;
    return variance > 1e-18 ? Math.sqrt(variance) : 0;
  });
  const zCols = columns.map((col, j) => {
    const mean = means[j] ?? 0;
    const sd = sds[j] ?? 0;
    return sd > 0 ? col.map((value) => (value - mean) / sd) : col.map(() => 0);
  });
  const yc = y.map((value) => value - yMean);
  const beta = new Array<number>(p).fill(0);
  for (let iter = 0; iter < 400; iter += 1) {
    let maxDiff = 0;
    for (let j = 0; j < p; j += 1) {
      if ((sds[j] ?? 0) === 0) continue;
      const zCol = zCols[j]!;
      let num = 0;
      for (let i = 0; i < count; i += 1) {
        let residual = yc[i] ?? 0;
        for (let k = 0; k < p; k += 1) {
          if (k !== j) residual -= (zCols[k]?.[i] ?? 0) * (beta[k] ?? 0);
        }
        num += (zCol[i] ?? 0) * residual;
      }
      const next = Math.min(0, num / count / (1 + lambda));
      maxDiff = Math.max(maxDiff, Math.abs(next - (beta[j] ?? 0)));
      beta[j] = next;
    }
    if (maxDiff < 1e-12) break;
  }
  const slopes = beta.map((b, j) => ((sds[j] ?? 0) > 0 ? b / (sds[j] ?? 1) : 0));
  let intercept = yMean;
  for (let j = 0; j < p; j += 1) {
    intercept -= (slopes[j] ?? 0) * (means[j] ?? 0);
  }
  return [intercept, ...slopes];
}

function apply(weights: Weights, effects: Effects, withPairs: boolean): number {
  return (
    (weights[0] ?? 0) +
    (weights[1] ?? 0) * effects.unit +
    (weights[2] ?? 0) * effects.item +
    (weights[3] ?? 0) * effects.trait +
    (withPairs ? (weights[4] ?? 0) * effects.pair : 0)
  );
}

function columns(rows: readonly CombatPublicRow[], n0: number, minGames: number, withPairs: boolean) {
  const y: number[] = [];
  const unit: number[] = [];
  const item: number[] = [];
  const trait: number[] = [];
  const pair: number[] = [];
  for (const row of rows) {
    const rb = rowBoard(row);
    const effects = boardEffects(rb, n0, minGames, unitKey(row.units.map((u) => u.id)));
    y.push(row.place + coreStarDifferential(rb));
    unit.push(effects.unit);
    item.push(effects.item);
    trait.push(effects.trait);
    pair.push(effects.pair);
  }
  const used = withPairs ? [unit, item, trait, pair] : [unit, item, trait];
  return { y, used };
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

/**
 * Continuous comp-match weight alpha = overlapRamp * stageRamp.
 * Returns null when alpha <= 0 or no published comp exceeds `overlapFloor`.
 */
export function matchedBlend(
  board: ScoreBoard,
  n0: number,
  overlapFloor: number,
  excludeKey: string | null,
): { place: number; alpha: number; overlap: number; units: ReadonlySet<string> } | null {
  const progress = stageProgress(board.stage, board.roundId);
  const stageRamp = clip01((progress - STAGE_RAMP_START) / (STAGE_RAMP_END - STAGE_RAMP_START));
  if (stageRamp <= 0) return null;
  const byId = new Map(board.units.map((unit) => [unit.id, unit]));
  let best: { n: number; sum: number; overlap: number; units: ReadonlySet<string> } | null = null;
  for (const comp of compBySet[board.set]) {
    if (excludeKey != null && comp.key === excludeKey) continue;
    let overlap = 0;
    for (const id of comp.units) if (byId.has(id)) overlap += 1;
    if (overlap <= overlapFloor) continue;
    if (!best || overlap > best.overlap || (overlap === best.overlap && comp.n > best.n)) {
      best = { n: comp.n, sum: comp.sum, overlap, units: comp.units };
    }
  }
  if (!best) return null;
  const costs = CHAMPS_COST[board.set];
  let starWeightSum = 0;
  let starReadySum = 0;
  for (const id of best.units) {
    const held = byId.get(id);
    if (!held) continue;
    const cost = costs.get(id) ?? 1;
    const w = cost >= 4 ? 2.5 : cost === 3 ? 1.5 : 1.0;
    const ready = held.star >= 2 ? 1.0 : cost >= 4 ? 0.45 : cost === 3 ? 0.65 : 0.75;
    starWeightSum += w;
    starReadySum += w * ready;
  }
  const starReadiness = starWeightSum > 0 ? starReadySum / starWeightSum : 1;
  const overlapRamp = clip01((best.overlap - overlapFloor) / (8 - overlapFloor));
  const alpha = overlapRamp * stageRamp * starReadiness;
  if (alpha <= 0) return null;
  const baseline = SETS[board.set].baseline;
  const weight = best.n / (best.n + n0);
  const place = baseline * (1 - weight) + weight * (best.sum / best.n);
  return { place, alpha, overlap: best.overlap, units: best.units };
}

function traitDeltaSum(set: ScoreSet, traits: readonly ScoreTrait[], n0: number): number {
  const table = SETS[set];
  const mean = TABLE_MEANS[set].traits;
  let total = 0;
  for (const row of traits) {
    const index = breakpointIndex(set, row.id, row.count);
    if (index == null) continue;
    const effect = deltaOf(table.traits[`${row.id}@${index}`], n0, mean);
    if (effect != null) total += effect;
  }
  return total;
}

/**
 * Marginal unit-quality and trait-breakpoint lift of 9th/10th units above a matched 8-unit comp,
 * using locked calibration Ridge slopes (`PAIR_WEIGHTS[1]`, `PAIR_WEIGHTS[3]`).
 * Evaluates to 0 on all <=8-unit boards (preserving 100% of `COMBAT_ROWS` predictions).
 */
function extraCapDifferential(board: ScoreBoard, matchedUnits: ReadonlySet<string>, n0: number): number {
  const seen = [...new Map(board.units.map((unit) => [unit.id, unit])).values()];
  if (seen.length <= 8) return 0;
  const extra = seen.filter((unit) => !matchedUnits.has(unit.id));
  if (extra.length === 0) return 0;
  const table = SETS[board.set];
  const means = TABLE_MEANS[board.set];
  let extraUnitSum = 0;
  for (const held of extra) {
    const d =
      deltaOf(table.stars[`${held.id}@${held.star}`], 1000, means.stars) ??
      deltaOf(table.units[held.id], 1000, means.units) ??
      0;
    if (d > 0) extraUnitSum += d;
  }
  const fullTraits = board.traits.length > 0 ? board.traits : traitsFromUnits(seen.map((u) => u.id), board.set);
  const baseTraits = traitsFromUnits([...matchedUnits], board.set);
  const extraTrait = Math.max(0, traitDeltaSum(board.set, fullTraits, n0) - traitDeltaSum(board.set, baseTraits, n0));
  const unitSlope = Math.abs(PAIR_WEIGHTS[1] ?? 0);
  const traitSlope = Math.abs(PAIR_WEIGHTS[3] ?? 0);
  return (extraUnitSum / seen.length) * unitSlope + extraTrait * traitSlope;
}

function predictRow(
  row: CombatPublicRow,
  weights: Weights,
  n0: number,
  minGames: number,
  overlapFloor: number,
  withPairs: boolean,
  match: boolean,
): number {
  const board = rowBoard(row);
  const key = unitKey(row.units.map((unit) => unit.id));
  const starLift = coreStarDifferential(board);
  const reg = apply(weights, boardEffects(board, n0, minGames, key), withPairs) - starLift;
  if (match) {
    const blended = matchedBlend(board, n0, overlapFloor, key);
    if (blended != null) {
      const compTarget = blended.place - starLift;
      return (1 - blended.alpha) * reg + blended.alpha * compTarget;
    }
  }
  return reg;
}

function mae(
  weights: Weights,
  rows: readonly CombatPublicRow[],
  n0: number,
  minGames: number,
  overlapFloor: number,
  withPairs: boolean,
  match: boolean,
): number | null {
  if (rows.length === 0) return null;
  let error = 0;
  for (const row of rows) {
    error += Math.abs(predictRow(row, weights, n0, minGames, overlapFloor, withPairs, match) - row.place);
  }
  return error / rows.length;
}

function rankOf(
  weights: Weights,
  rows: readonly CombatPublicRow[],
  n0: number,
  minGames: number,
  overlapFloor: number,
  withPairs: boolean,
  match: boolean,
): number | null {
  const guessed = rows.map((row) => predictRow(row, weights, n0, minGames, overlapFloor, withPairs, match));
  const actual = rows.map((row) => row.place);
  return spearman(guessed, actual);
}

function deckKeys(): { calibration: string[]; validation: string[] } {
  return combatSplit([...COMBAT_DECK_IDS]);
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
    statFit: fit,
    calibration: take(fit.calibration),
    validation: take(fit.validation),
    statValidationSpearman: fit.validationSpearman,
    statValidationMae: fit.validationMae,
  };
}

const SPLIT = fitRows();
const DECK_SPLIT = deckKeys();

type SearchRow = { n0: number; minPairGames: number; ridgeLambda: number; calibrationMae: number; weights: number[] };

function loocvMae(y: readonly number[], cols: readonly (readonly number[])[], lambda: number): number {
  let error = 0;
  for (let hold = 0; hold < y.length; hold += 1) {
    const yTrain = y.filter((_, index) => index !== hold);
    const colTrain = cols.map((col) => col.filter((_, index) => index !== hold));
    const w = fitNonPositiveRidge(yTrain, colTrain, lambda);
    let pred = w[0] ?? 0;
    for (let j = 0; j < cols.length; j += 1) {
      pred += (w[j + 1] ?? 0) * (cols[j]?.[hold] ?? 0);
    }
    error += Math.abs(pred - (y[hold] ?? 0));
  }
  return error / y.length;
}

function chooseShrink(): { chosen: SearchRow; search: SearchRow[] } {
  const search: SearchRow[] = [];
  for (const n0 of SHRINK_GRID) {
    for (const minPairGames of MIN_PAIR_GAMES) {
      const built = columns(SPLIT.calibration, n0, minPairGames, true);
      let bestLambda: number = RIDGE_GRID[0];
      let bestError = Infinity;
      for (const lambda of RIDGE_GRID) {
        const cvError = loocvMae(built.y, built.used, lambda);
        if (cvError < bestError - 1e-12 || (Math.abs(cvError - bestError) <= 1e-12 && lambda > bestLambda)) {
          bestError = cvError;
          bestLambda = lambda;
        }
      }
      const solved = fitNonPositiveRidge(built.y, built.used, bestLambda);
      search.push({ n0, minPairGames, ridgeLambda: bestLambda, calibrationMae: bestError, weights: solved });
    }
  }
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
  return fitNonPositiveRidge(built.y, built.used, CHOSEN.chosen.ridgeLambda);
}

const MAIN_WEIGHTS = mainWeights();
const PAIR_WEIGHTS = CHOSEN.chosen.weights;

function chooseOverlapFloor(): { floor: number; search: { overlapFloor: number; calibrationMae: number }[] } {
  const n0 = CHOSEN.chosen.n0;
  const minGames = CHOSEN.chosen.minPairGames;
  const search: { overlapFloor: number; calibrationMae: number }[] = [];
  for (const floor of OVERLAP_FLOOR_GRID) {
    const calibrationMae = mae(PAIR_WEIGHTS, SPLIT.calibration, n0, minGames, floor, true, true) ?? Infinity;
    search.push({ overlapFloor: floor, calibrationMae });
  }
  const picked = search.reduce((best, row) => {
    if (row.calibrationMae < best.calibrationMae - 1e-12) return row;
    if (best.calibrationMae < row.calibrationMae - 1e-12) return best;
    return row.overlapFloor > best.overlapFloor ? row : best;
  });
  return { floor: picked.overlapFloor, search };
}

const CHOSEN_ALPHA = chooseOverlapFloor();

function meanAndSd(values: readonly number[]): { mean: number; sd: number } {
  const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
  const variance = values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
  return { mean, sd: variance > 1e-18 ? Math.sqrt(variance) : 1 };
}

function chooseEnsemble() {
  const n0 = CHOSEN.chosen.n0;
  const minGames = CHOSEN.chosen.minPairGames;
  const floor = CHOSEN_ALPHA.floor;

  const calStatScores = SPLIT.calibration.map((row) => {
    const place = predictPlace(SPLIT.statFit, rowFeatures(row));
    if (place == null) throw new Error(`missing stat score on calibration row ${row.id}`);
    return -place;
  });
  const calPseudoScores = SPLIT.calibration.map(
    (row) => -predictRow(row, PAIR_WEIGHTS, n0, minGames, floor, true, true),
  );
  const statNorm = meanAndSd(calStatScores);
  const pseudoNorm = meanAndSd(calPseudoScores);

  const blendPlace = (statScore: number | null, pseudoScore: number, w: number): number => {
    const zPseudo = (pseudoScore - pseudoNorm.mean) / pseudoNorm.sd;
    const z =
      statScore == null
        ? zPseudo
        : w * ((statScore - statNorm.mean) / statNorm.sd) + (1 - w) * zPseudo;
    return -(pseudoNorm.mean + pseudoNorm.sd * z);
  };

  const grid: { w: number; calibrationMae: number; calibrationSpearman: number | null }[] = [];
  for (const w of ENSEMBLE_WEIGHT_GRID) {
    const preds = SPLIT.calibration.map((_, i) => blendPlace(calStatScores[i] ?? null, calPseudoScores[i] ?? 0, w));
    const calMae =
      preds.reduce((sum, pred, i) => sum + Math.abs(pred - (SPLIT.calibration[i]?.place ?? 0)), 0) /
      SPLIT.calibration.length;
    const calRho = spearman(
      preds,
      SPLIT.calibration.map((r) => r.place),
    );
    grid.push({ w, calibrationMae: calMae, calibrationSpearman: calRho });
  }
  const picked = grid.reduce((best, row) => {
    if (row.calibrationMae < best.calibrationMae - 1e-12) return row;
    return best;
  });

  const evalRows = (rows: readonly CombatPublicRow[]) => {
    const preds = rows.map((row) => {
      const statPlace = predictPlace(SPLIT.statFit, rowFeatures(row));
      const statScore = statPlace == null ? null : -statPlace;
      const pseudoScore = -predictRow(row, PAIR_WEIGHTS, n0, minGames, floor, true, true);
      return blendPlace(statScore, pseudoScore, picked.w);
    });
    const rowMae = preds.reduce((sum, pred, i) => sum + Math.abs(pred - (rows[i]?.place ?? 0)), 0) / rows.length;
    const rowRho = spearman(
      preds,
      rows.map((r) => r.place),
    );
    return { mae: rowMae, spearman: rowRho };
  };

  return {
    w: picked.w,
    statNorm,
    pseudoNorm,
    grid,
    blendPlace,
    calibration: evalRows(SPLIT.calibration),
    validation: evalRows(SPLIT.validation),
  };
}

const ENSEMBLE = chooseEnsemble();

function sideMetrics(rows: readonly CombatPublicRow[], weights: Weights, withPairs: boolean, match: boolean) {
  const n0 = CHOSEN.chosen.n0;
  const minGames = CHOSEN.chosen.minPairGames;
  const floor = CHOSEN_ALPHA.floor;
  return {
    mae: mae(weights, rows, n0, minGames, floor, withPairs, match),
    spearman: rankOf(weights, rows, n0, minGames, floor, withPairs, match),
  };
}

export const PSEUDO_FIT = {
  n0: CHOSEN.chosen.n0,
  minPairGames: CHOSEN.chosen.minPairGames,
  ridgeLambda: CHOSEN.chosen.ridgeLambda,
  matchMinUnits: CHOSEN_ALPHA.floor + 1,
  overlapFloor: CHOSEN_ALPHA.floor,
  stageRamp: { start: STAGE_RAMP_START, end: STAGE_RAMP_END },
  lateStage: LATE_STAGE,
  baselines: { "19": PSEUDO_PUBLIC.s19.baseline, "18": PSEUDO_PUBLIC.s18.baseline },
  search: CHOSEN.search.map((row) => ({
    n0: row.n0,
    minPairGames: row.minPairGames,
    ridgeLambda: row.ridgeLambda,
    calibrationMae: row.calibrationMae,
  })),
  alphaSearch: CHOSEN_ALPHA.search,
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
  ensemble: {
    w: ENSEMBLE.w,
    statNorm: ENSEMBLE.statNorm,
    pseudoNorm: ENSEMBLE.pseudoNorm,
    grid: ENSEMBLE.grid,
    calibration: ENSEMBLE.calibration,
    validation: ENSEMBLE.validation,
  },
};

const EARLY_HP_FACTOR: Readonly<Record<1 | 2 | 3, number>> = { 1: 1, 2: 1.8, 3: 3.24 };

function computeSlotScale(): {
  oneStarSlot: number;
  finishedSlot: number;
  hpSlope: number;
  calExtraFactor: number;
} {
  const hpSlope = SPLIT.statFit.scorePerUnit.hp ?? 0;
  let baseHpSum = 0;
  let scaledHpSum = 0;
  let count = 0;
  for (const row of SPLIT.calibration) {
    for (const unit of row.units) {
      const baseHp = SET19_STATS[unit.id]?.hp ?? null;
      const actualHp = scaledBody(baseHp, unit.star, "hp");
      if (baseHp != null && actualHp != null) {
        baseHpSum += baseHp;
        scaledHpSum += actualHp;
        count += 1;
      }
    }
  }
  if (count === 0 || hpSlope <= 0) {
    return { oneStarSlot: 0, finishedSlot: 0, hpSlope: 0, calExtraFactor: 0 };
  }
  const oneStarSlot = (baseHpSum / count) * hpSlope;
  const finishedSlot = (scaledHpSum / count) * hpSlope;
  const calExtraFactor = oneStarSlot > 0 ? Math.max(0, finishedSlot / oneStarSlot - 1) : 0;
  return { oneStarSlot, finishedSlot, hpSlope, calExtraFactor };
}

const SLOT_SCALE = computeSlotScale();

function expectedFieldUnits(stage: number, roundId?: string): number {
  if (!roundId && stage >= LATE_STAGE) return 8;
  const progress = stageProgress(stage, roundId);
  return 4 + 4 * clip01((progress - 2) / (15 / 7));
}

/**
 * Calibration-derived fielded unit-count differential and Stages 2–3 body/early-unit lift.
 * Evaluates to 0 on all 8-unit Stage-4+ boards (preserving 100% of `COMBAT_ROWS` predictions).
 */
function boardSizeAndEarlyLift(board: ScoreBoard, effects: Effects): number {
  const seen = [...new Map(board.units.map((unit) => [unit.id, unit])).values()];
  if (seen.length === 0 || SLOT_SCALE.oneStarSlot <= 0) return 0;
  const progress = stageProgress(board.stage, board.roundId);
  const slotRamp = !board.roundId && board.stage >= LATE_STAGE ? 1 : clip01((progress - 2) / 2);
  const perSlot = SLOT_SCALE.oneStarSlot + (SLOT_SCALE.finishedSlot - SLOT_SCALE.oneStarSlot) * slotRamp;
  const expectedUnits = expectedFieldUnits(board.stage, board.roundId);
  const slotLift = (seen.length - expectedUnits) * perSlot;

  const earlyWeight = !board.roundId && board.stage >= LATE_STAGE ? 0 : clip01(LATE_STAGE - progress);
  if (earlyWeight <= 0) return slotLift;

  const expectedExtraFactor = SLOT_SCALE.calExtraFactor * slotRamp;
  let starBodyLift = -expectedUnits * expectedExtraFactor * SLOT_SCALE.oneStarSlot;
  for (const held of seen) {
    const baseHp = SET19_STATS[held.id]?.hp ?? UNIT_BODIES[held.id]?.hp ?? null;
    const unitOneStarPlace = baseHp != null && baseHp > 0 ? baseHp * SLOT_SCALE.hpSlope : SLOT_SCALE.oneStarSlot;
    starBodyLift += (EARLY_HP_FACTOR[held.star] - 1) * unitOneStarPlace;
  }
  const pairSlopeMag = Math.abs(PAIR_WEIGHTS[4] ?? 0);
  const earlyUnitLift = pairSlopeMag * effects.unit;
  return slotLift + earlyWeight * (starBodyLift + earlyUnitLift);
}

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
  const starLift = coreStarDifferential(board) + boardSizeAndEarlyLift(board, effects);
  const reg = apply(mode === "main" ? MAIN_WEIGHTS : PAIR_WEIGHTS, effects, withPairs) - starLift;
  if (mode === "full") {
    const blended = matchedBlend(board, n0, PSEUDO_FIT.overlapFloor, excludeKey);
    if (blended != null) {
      const compTarget = blended.place - starLift - extraCapDifferential(board, blended.units, n0);
      const place = (1 - blended.alpha) * reg + blended.alpha * compTarget;
      return { place, score: -place, matched: true, alpha: blended.alpha, table: effects.table };
    }
  }
  return { place: reg, score: -reg, matched: false, alpha: 0, table: effects.table };
}

/**
 * Standardized ensemble of locked stat score and full pseudo-score using calibration-selected `w`.
 * Because `statFit` was fit on 8-unit Stage-5 boards, its blend weight ramps in only on >=8-unit Stage-4+ boards
 * (reaching full `ENSEMBLE.w` at Stage 5+, preserving all 55 `COMBAT_ROWS` predictions while preventing early-board OLS extrapolation).
 */
export function ensemblePlace(statScore: number | null, board: ScoreBoard, excludeKey: string | null = null): PlaceCall {
  const pseudo = pseudoPlace(board, "full", excludeKey);
  const uniqueUnits = new Set(board.units.map((u) => u.id)).size;
  const progress = stageProgress(board.stage, board.roundId);
  const stageCoverage = !board.roundId && board.stage >= LATE_STAGE ? 1 : clip01(progress - LATE_STAGE);
  const unitCoverage = uniqueUnits >= 8 ? 1 : 0;
  const place = ENSEMBLE.blendPlace(statScore, pseudo.score, ENSEMBLE.w * stageCoverage * unitCoverage);
  return {
    place,
    score: -place,
    matched: pseudo.matched,
    alpha: pseudo.alpha,
    table: pseudo.table,
  };
}

export const PSEUDO_NOTES = [
  "Comp match blends continuously via alpha = clip((overlap - overlapFloor)/(8 - overlapFloor), 0, 1) * clip((stageProgress - 3.5)/(4.5 - 3.5), 0, 1). overlapFloor is chosen on the calibration half only. Stages up to 3.5 have alpha = 0.",
  "Shrinkage, the pair minimum, and the non-positive Ridge penalty were chosen by leave-one-out cross-validation on the calibration half of the 55 set-19 rows only, with each row removed from its own pair pool.",
  "Every regression predictor is sign-aligned so positive means a stronger board (lower place), and slopes are constrained non-positive (<= 0) to prevent collinear sign inversion.",
  "A validation row, and a validation deck in the lobby, is removed from the comp-match lookup. Pair totals for that board also drop a comp with the same unit set.",
  "Set 19 levels 4–7 center MetaTFT early_options unit and pair averages around each level's own published weighted mean, and ramp smoothly from early (1.0 in stage 2) to final star-tier tables (0.0 at stage 4.0+) so reroll decks at level 6–7 in stage 4+ receive full 3-star credit without a 4-2 table cliff.",
  "Fielded unit-slot differentials and Stages 2–3 star-HP lifts are derived from calibration mean unit HP times the locked calibration HP slope (vanishing on all 8-unit Stage-4+ boards).",
  "Unit star lift and unit+item lift are centered on each unit's shrunk baseline adjusted by the published table-mean offset, preventing multi-item triple-counting of base unit placement.",
  "Ensemble score blends w * z(stat) + (1 - w) * z(pseudo) on >=8-unit Stage-4+ boards (full w at Stage 5+), falling back to z(pseudo) when stat score is null or <8 units.",
  "Augments are excluded. Set 18 and Set 19 are never in the same lobby.",
] as const;
