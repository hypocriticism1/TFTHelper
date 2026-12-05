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

let byId = new Map<string, { id: string; cost: number; traits: readonly string[] }>(CHAMPIONS.map((unit) => [unit.id, unit]));
let traitById = new Map<string, { id: string; breakpoints: readonly number[] }>(TRAITS.map((trait) => [trait.id, trait]));
let traitSides: Readonly<Record<string, "damage" | "tank">> = TRAIT_SIDE;
let itemSides: Readonly<Record<string, "damage" | "tank">> = ITEM_SIDE;

/** Point the board check at one set. The default is the Set 18 catalog. */
export function bindField(next: {
  champions: readonly { id: string; cost: number; traits: readonly string[] }[];
  traits: readonly { id: string; breakpoints: readonly number[] }[];
  traitSide: Readonly<Record<string, "damage" | "tank">>;
  itemSide: Readonly<Record<string, "damage" | "tank">>;
}) {
  byId = new Map(next.champions.map((unit) => [unit.id, unit]));
  traitById = new Map(next.traits.map((trait) => [trait.id, trait]));
  traitSides = next.traitSide;
  itemSides = next.itemSide;
}

export function resetField() {
  bindField({ champions: CHAMPIONS, traits: TRAITS, traitSide: TRAIT_SIDE, itemSide: ITEM_SIDE });
}

export function starFactor(copies: number): number {
  if (copies >= 9) return 3;
  if (copies >= 3) return 2;
  return 1;
}

/** Fielded units per trait. Copies do not matter. Emblems are not added. */
export function traitCounts(units: readonly { championId: string; copies: number }[]): { id: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const unit of units) {
    const champ = byId.get(unit.championId);
    if (!champ || unit.copies <= 0) continue;
    for (const trait of champ.traits) counts.set(trait, (counts.get(trait) ?? 0) + 1);
  }
  return [...counts].map(([id, count]) => ({ id, count }));
}

export function fieldScore(units: readonly { championId: string; copies: number }[], itemIds: readonly string[]): FieldScore {
  let damage = 0;
  let tank = 0;
  const counts = new Map<string, number>();
  for (const unit of units) {
    const champ = byId.get(unit.championId);
    if (!champ || unit.copies <= 0) continue;
    for (const trait of champ.traits) counts.set(trait, (counts.get(trait) ?? 0) + 1);
    const sides = new Set(
      champ.traits.map((trait) => traitSides[trait]).filter((side): side is "damage" | "tank" => side === "damage" || side === "tank"),
    );
    if (sides.size === 0) continue;
    const weight = champ.cost * starFactor(unit.copies);
    const share = weight / sides.size;
    if (sides.has("damage")) damage += share;
    if (sides.has("tank")) tank += share;
  }
  for (const id of itemIds) {
    const side = itemSides[id];
    if (side === "damage") damage += 1;
    else if (side === "tank") tank += 1;
  }
  const activeTraits: string[] = [];
  for (const [trait, count] of counts) {
    const def = traitById.get(trait);
    if (def?.breakpoints.some((point) => count >= point)) activeTraits.push(trait);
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
  const traits = new Set<string>();
  for (const id of comp.units) {
    const champ = byId.get(id);
    if (!champ) continue;
    for (const trait of champ.traits) traits.add(trait);
  }
  return traits;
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
  const score = fieldScore(units, itemIds);
  if (!boardIsStrong(score)) return false;
  const traits = compTraits(comp);
  let sharers = 0;
  for (const unit of units) {
    const champ = byId.get(unit.championId);
    if (champ?.traits.some((trait) => traits.has(trait))) sharers += 1;
  }
  if (sharers < 2) return false;
  return score.activeTraits.some((trait) => traits.has(trait));
}
