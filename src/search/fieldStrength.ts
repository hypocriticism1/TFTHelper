import { CHAMPIONS, TRAITS } from "../data/catalog.ts";
import { ITEM_SIDE, TRAIT_SIDE } from "../data/snapshot.ts";
import type { Comp } from "../data/types.ts";

/**
 * Strength of a fielded board.
 * Cost is split across the trait sides recorded for that unit, the same split as scoreBoard.
 * Copies scale that cost: 1–2 copies stay ×1, 3–8 copies (2-star) are ×2, 9 copies (3-star) are ×3.
 * The ×3 is the 3-star weight scoreBoard already uses. The ×2 sits between ×1 and ×3 so a 2-star
 * moves the same damage/tank ratio. It is not a shop-odds figure.
 * A completed item adds 1 to its recorded side only when the caller has placed it on a fielded unit.
 * Components are not in that table. The number is damage + tank. Active traits are counted from
 * TraitDef breakpoints and are a gate, not a second scale.
 */
export type FieldScore = {
  damage: number;
  tank: number;
  ratio: number;
  strength: number;
  breakpoints: number;
  activeTraits: readonly string[];
};

type CompiledTrait = { id: string; minBp: number };
type CompiledChamp = {
  id: string;
  cost: number;
  traits: readonly string[];
  traitIndices: readonly number[];
  hasDamage: boolean;
  hasTank: boolean;
  sideCount: number;
};

let byId = new Map<string, CompiledChamp>();
let compiledTraits: CompiledTrait[] = [];
let itemSides: Readonly<Record<string, "damage" | "tank">> = ITEM_SIDE;
let scratchCounts = new Int32Array(64);
let scratchOrder = new Int32Array(64);
let compTraitCache = new Map<string, Set<string>>();

/** Point the board check at one set. The default is the Set 18 catalog. */
export function bindField(next: {
  champions: readonly { id: string; cost: number; traits: readonly string[] }[];
  traits: readonly { id: string; breakpoints: readonly number[] }[];
  traitSide: Readonly<Record<string, "damage" | "tank">>;
  itemSide: Readonly<Record<string, "damage" | "tank">>;
}) {
  const traitIndexById = new Map<string, number>();
  const nextTraits: CompiledTrait[] = [];
  for (const trait of next.traits) {
    let minBp = Infinity;
    for (const point of trait.breakpoints) {
      if (point < minBp) minBp = point;
    }
    traitIndexById.set(trait.id, nextTraits.length);
    nextTraits.push({ id: trait.id, minBp });
  }
  const nextChamps = new Map<string, CompiledChamp>();
  for (const unit of next.champions) {
    let hasDamage = false;
    let hasTank = false;
    const traitIndices: number[] = [];
    for (const trait of unit.traits) {
      let idx = traitIndexById.get(trait);
      if (idx === undefined) {
        idx = nextTraits.length;
        traitIndexById.set(trait, idx);
        nextTraits.push({ id: trait, minBp: Infinity });
      }
      traitIndices.push(idx);
      const side = next.traitSide[trait];
      if (side === "damage") hasDamage = true;
      else if (side === "tank") hasTank = true;
    }
    const sideCount = (hasDamage ? 1 : 0) + (hasTank ? 1 : 0);
    nextChamps.set(unit.id, {
      id: unit.id,
      cost: unit.cost,
      traits: unit.traits,
      traitIndices,
      hasDamage,
      hasTank,
      sideCount,
    });
  }
  byId = nextChamps;
  compiledTraits = nextTraits;
  itemSides = next.itemSide;
  compTraitCache = new Map();
  if (nextTraits.length > scratchCounts.length) {
    scratchCounts = new Int32Array(nextTraits.length + 16);
    scratchOrder = new Int32Array(nextTraits.length + 16);
  }
}

export function resetField() {
  bindField({ champions: CHAMPIONS, traits: TRAITS, traitSide: TRAIT_SIDE, itemSide: ITEM_SIDE });
}

resetField();

export function starFactor(copies: number): number {
  if (copies >= 9) return 3;
  if (copies >= 3) return 2;
  return 1;
}

/** Fielded units per trait. Copies do not matter. Emblems are not added. */
export function traitCounts(units: readonly { championId: string; copies: number }[]): { id: string; count: number }[] {
  let seenLen = 0;
  for (let u = 0; u < units.length; u += 1) {
    const unit = units[u]!;
    if (unit.copies <= 0) continue;
    const champ = byId.get(unit.championId);
    if (!champ) continue;
    const tIdx = champ.traitIndices;
    for (let i = 0; i < tIdx.length; i += 1) {
      const idx = tIdx[i]!;
      const prev = scratchCounts[idx]!;
      if (prev === 0) {
        scratchOrder[seenLen] = idx;
        seenLen += 1;
      }
      scratchCounts[idx] = prev + 1;
    }
  }
  const out = new Array<{ id: string; count: number }>(seenLen);
  for (let i = 0; i < seenLen; i += 1) {
    const idx = scratchOrder[i]!;
    const count = scratchCounts[idx]!;
    scratchCounts[idx] = 0;
    out[i] = { id: compiledTraits[idx]!.id, count };
  }
  return out;
}

export function fieldScore(units: readonly { championId: string; copies: number }[], itemIds: readonly string[]): FieldScore {
  let damage = 0;
  let tank = 0;
  let seenLen = 0;
  for (let u = 0; u < units.length; u += 1) {
    const unit = units[u]!;
    if (unit.copies <= 0) continue;
    const champ = byId.get(unit.championId);
    if (!champ) continue;
    const tIdx = champ.traitIndices;
    for (let i = 0; i < tIdx.length; i += 1) {
      const idx = tIdx[i]!;
      const prev = scratchCounts[idx]!;
      if (prev === 0) {
        scratchOrder[seenLen] = idx;
        seenLen += 1;
      }
      scratchCounts[idx] = prev + 1;
    }
    if (champ.sideCount === 0) continue;
    const weight = champ.cost * starFactor(unit.copies);
    const share = weight / champ.sideCount;
    if (champ.hasDamage) damage += share;
    if (champ.hasTank) tank += share;
  }
  for (let i = 0; i < itemIds.length; i += 1) {
    const side = itemSides[itemIds[i]!];
    if (side === "damage") damage += 1;
    else if (side === "tank") tank += 1;
  }
  const activeTraits: string[] = [];
  for (let i = 0; i < seenLen; i += 1) {
    const idx = scratchOrder[i]!;
    const count = scratchCounts[idx]!;
    scratchCounts[idx] = 0;
    const def = compiledTraits[idx]!;
    if (count >= def.minBp) activeTraits.push(def.id);
  }
  return {
    damage,
    tank,
    ratio: tank === 0 ? damage : damage / tank,
    strength: damage + tank,
    breakpoints: activeTraits.length,
    activeTraits,
  };
}

export function boardIsStrong(score: FieldScore): boolean {
  return score.damage > 0 && score.tank > 0 && score.breakpoints >= 1 && score.strength > 0;
}

function compTraits(comp: Comp): Set<string> {
  const cached = compTraitCache.get(comp.id);
  if (cached) return cached;
  const traits = new Set<string>();
  for (const id of comp.units) {
    const champ = byId.get(id);
    if (!champ) continue;
    for (const trait of champ.traits) traits.add(trait);
  }
  compTraitCache.set(comp.id, traits);
  return traits;
}

export function milestoneBoardOkWithScore(
  comp: Comp,
  units: readonly { championId: string; copies: number }[],
  score: FieldScore,
  slots: number,
): boolean {
  if (units.length < slots || slots <= 0) return false;
  if (!boardIsStrong(score)) return false;
  const traits = compTraits(comp);
  let sharers = 0;
  for (let u = 0; u < units.length; u += 1) {
    const champ = byId.get(units[u]!.championId);
    if (champ) {
      for (let i = 0; i < champ.traits.length; i += 1) {
        if (traits.has(champ.traits[i]!)) {
          sharers += 1;
          break;
        }
      }
    }
  }
  if (sharers < 2) return false;
  for (let i = 0; i < score.activeTraits.length; i += 1) {
    if (traits.has(score.activeTraits[i]!)) return true;
  }
  return false;
}

/**
 * A level is passed by any full board that is strong: a comp trait is active, damage and tank
 * are both present, and the units are a trait-good mix (at least two share a comp trait).
 * Star level and items on units change the ratio. They do not pick a single preset lineup.
 */
export function milestoneBoardOk(
  comp: Comp,
  units: readonly { championId: string; copies: number }[],
  itemIds: readonly string[],
  slots: number,
): boolean {
  if (units.length < slots || slots <= 0) return false;
  return milestoneBoardOkWithScore(comp, units, fieldScore(units, itemIds), slots);
}
