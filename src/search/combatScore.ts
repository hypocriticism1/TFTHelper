import { altsFor } from "./altItems.ts";
import type { Comp } from "../data/types.ts";
import { UNIT_BODIES, starPoints } from "../data/unitBodies.ts";

/**
 * Completed-board combat score. This module does not roll a shop and does not
 * change unit or item finish rates. It does not assign player health, a lobby
 * match, or a placement.
 *
 * The stored finish is two-star, except ids in comp.threeStar, which are three-star.
 * Level is the unit count. Core items are the stored carry and tank lists on those units.
 * A guide-named substitute is secondary. Any other completed item is wrong.
 * Tank and dealer use the set's published trait sides. A unit with both sides is neither
 * side of the ratio. A unit with neither side is unclassified.
 * An active synergy is a trait whose unit count meets one of its breakpoints.
 */

export const COMBAT_DECK_IDS = [
  "da-brambleback18-12222be6",
  "da-18-ahri-21947260",
  "da-18-alune",
  "s19-hyperpop-ziggs",
  "s19-da-mel19-254",
  "s19-classical-jhin",
  "s19-da-jinx19-1115",
  "s19-choreographer-ahri",
] as const;

export type CombatRoster = {
  champions: readonly { id: string; traits: readonly string[] }[];
  traits: readonly { id: string; breakpoints: readonly number[] }[];
  traitSide: Readonly<Record<string, "damage" | "tank">>;
};

export type ItemFit = "core" | "secondary" | "wrong";

export type BoardFeatures = {
  level: number;
  hp: number | null;
  ad: number | null;
  missingHp: readonly string[];
  missingAd: readonly string[];
  tanks: number;
  dealers: number;
  both: number;
  unclassified: number;
  tankDealerRatio: number | null;
  activeTraits: readonly string[];
  coreItems: number;
  secondaryItems: number;
  wrongItems: number;
};

export type HpWeightSearch = {
  usable: readonly string[];
  bestW: number | null;
  bestRho: number | null;
  stored: number | null;
  reason: string;
};

/** Even indexes of the alphabetically sorted ids are calibration. Odd indexes are validation. */
export function combatSplit(ids: readonly string[]): { calibration: string[]; validation: string[] } {
  const sorted = [...ids].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  return {
    calibration: sorted.filter((_, index) => index % 2 === 0),
    validation: sorted.filter((_, index) => index % 2 === 1),
  };
}

export function itemFit(comp: Comp, holderId: string, itemId: string): ItemFit {
  if (holderId === comp.carryId && comp.carryItems.includes(itemId)) return "core";
  if (holderId === comp.tankId && comp.tankItems.includes(itemId)) return "core";
  const kind = holderId === comp.carryId ? "carry" : holderId === comp.tankId ? "tank" : null;
  if (kind) {
    const swaps = kind === "carry" ? comp.carryItems : comp.tankItems;
    for (const instead of swaps) {
      if (altsFor(comp.id, instead, kind).includes(itemId)) return "secondary";
    }
  }
  return "wrong";
}

function roleOf(traits: readonly string[], sides: CombatRoster["traitSide"]): "tank" | "dealer" | "both" | "open" {
  let tank = false;
  let dealer = false;
  for (const trait of traits) {
    const side = sides[trait];
    if (side === "tank") tank = true;
    else if (side === "damage") dealer = true;
  }
  if (tank && dealer) return "both";
  if (tank) return "tank";
  if (dealer) return "dealer";
  return "open";
}

export function completedBoard(comp: Comp, roster: CombatRoster): BoardFeatures {
  const champs = new Map(roster.champions.map((unit) => [unit.id, unit]));
  const traitDefs = new Map(roster.traits.map((trait) => [trait.id, trait]));
  const counts = new Map<string, number>();
  let hp = 0;
  let ad = 0;
  let hpKnown = true;
  let adKnown = true;
  const missingHp: string[] = [];
  const missingAd: string[] = [];
  let tanks = 0;
  let dealers = 0;
  let both = 0;
  let unclassified = 0;

  for (const id of comp.units) {
    const champ = champs.get(id);
    if (!champ) throw new Error(`missing champion ${id}`);
    for (const trait of champ.traits) counts.set(trait, (counts.get(trait) ?? 0) + 1);
    const role = roleOf(champ.traits, roster.traitSide);
    if (role === "tank") tanks += 1;
    else if (role === "dealer") dealers += 1;
    else if (role === "both") both += 1;
    else unclassified += 1;
    const body = UNIT_BODIES[id];
    const star = comp.threeStar.includes(id) ? 3 : 2;
    const hpPoint = starPoints(body?.hp ?? null, star, "hp");
    const adPoint = starPoints(body?.damage ?? null, star, "ad");
    if (hpPoint == null) {
      hpKnown = false;
      missingHp.push(id);
    } else hp += hpPoint;
    if (adPoint == null) {
      adKnown = false;
      missingAd.push(id);
    } else ad += adPoint;
  }

  const activeTraits: string[] = [];
  for (const [trait, count] of counts) {
    const def = traitDefs.get(trait);
    if (def?.breakpoints.some((point) => count >= point)) activeTraits.push(trait);
  }
  activeTraits.sort();

  let coreItems = 0;
  let secondaryItems = 0;
  let wrongItems = 0;
  const placed: { holderId: string; itemId: string }[] = [
    ...comp.carryItems.map((itemId) => ({ holderId: comp.carryId, itemId })),
    ...comp.tankItems.map((itemId) => ({ holderId: comp.tankId, itemId })),
  ];
  for (const item of placed) {
    const fit = itemFit(comp, item.holderId, item.itemId);
    if (fit === "core") coreItems += 1;
    else if (fit === "secondary") secondaryItems += 1;
    else wrongItems += 1;
  }

  return {
    level: comp.units.length,
    hp: hpKnown ? hp : null,
    ad: adKnown ? ad : null,
    missingHp,
    missingAd,
    tanks,
    dealers,
    both,
    unclassified,
    tankDealerRatio: dealers === 0 ? null : tanks / dealers,
    activeTraits,
    coreItems,
    secondaryItems,
    wrongItems,
  };
}

export function spearman(left: readonly number[], right: readonly number[]): number | null {
  if (left.length !== right.length || left.length < 2) return null;
  const a = ranks(left);
  const b = ranks(right);
  const meanA = a.reduce((sum, value) => sum + value, 0) / a.length;
  const meanB = b.reduce((sum, value) => sum + value, 0) / b.length;
  let num = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < a.length; i += 1) {
    const xa = (a[i] ?? 0) - meanA;
    const xb = (b[i] ?? 0) - meanB;
    num += xa * xb;
    da += xa * xa;
    db += xb * xb;
  }
  if (da === 0 || db === 0) return null;
  return num / Math.sqrt(da * db);
}

function ranks(values: readonly number[]): number[] {
  const order = values.map((value, index) => ({ value, index })).sort((a, b) => a.value - b.value);
  const out = new Array<number>(values.length);
  let start = 0;
  while (start < order.length) {
    let end = start;
    while (end + 1 < order.length && order[end + 1]?.value === order[start]?.value) end += 1;
    const rank = (start + 1 + (end + 1)) / 2;
    for (let i = start; i <= end; i += 1) out[order[i]?.index ?? 0] = rank;
    start = end + 1;
  }
  return out;
}

/**
 * Search a health weight on rows that have health, attack damage, and a public place.
 * Score is attack damage plus w times health, w from 0 to 10 in steps of 0.05.
 * The stored weight is the smallest w whose Spearman with lower place is best,
 * and only when at least three rows are usable and that Spearman is positive.
 * Synergy, tank ratio, level, and item weights are not in this search.
 */
export function searchHpWeight(rows: readonly { id: string; hp: number; ad: number; place: number }[]): HpWeightSearch {
  const usable = rows.map((row) => row.id);
  if (usable.length < 2) {
    return {
      usable,
      bestW: null,
      bestRho: null,
      stored: null,
      reason: "Fewer than two boards have health, attack damage, and a plain public place.",
    };
  }
  let bestW = 0;
  let bestRho = -2;
  for (let step = 0; step <= 200; step += 1) {
    const w = step / 20;
    const score = rows.map((row) => row.ad + w * row.hp);
    const rho = spearman(score, rows.map((row) => -row.place));
    if (rho == null) continue;
    if (rho > bestRho + 1e-12 || (Math.abs(rho - bestRho) <= 1e-12 && w < bestW)) {
      bestRho = rho;
      bestW = w;
    }
  }
  const rho = bestRho === -2 ? null : bestRho;
  const stored = usable.length >= 3 && rho != null && rho > 0 ? bestW : null;
  let reason: string;
  if (usable.length < 3 && (rho == null || rho <= 0)) {
    reason = "Fewer than three calibration boards have a full body and a plain public place, and no non-negative health weight ranks with that place. The weight is not stored.";
  } else if (usable.length < 3) {
    reason = "A positive rank match exists, but fewer than three calibration boards have a full body and a plain public place. The weight is not stored.";
  } else if (stored == null) {
    reason = "The best non-negative health weight does not rank with the public place. The weight is not stored.";
  } else {
    reason = "Stored the smallest non-negative health weight with the best Spearman against lower place.";
  }
  return { usable, bestW: rho == null ? null : bestW, bestRho: rho, stored, reason };
}

export type PairCall = {
  hpGap: number | null;
  adGap: number | null;
  winRate: null;
  remainingUnits: null;
};

/** No head-to-head counts were published, and no score weight was stored, so the win rate stays empty. */
export function pairCall(left: BoardFeatures, right: BoardFeatures): PairCall {
  return {
    hpGap: left.hp != null && right.hp != null ? left.hp - right.hp : null,
    adGap: left.ad != null && right.ad != null ? left.ad - right.ad : null,
    winRate: null,
    remainingUnits: null,
  };
}
