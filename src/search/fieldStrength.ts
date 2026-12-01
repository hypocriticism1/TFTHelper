import { CHAMPIONS, TRAITS } from "../data/catalog.ts";
import { ITEM_SIDE, TRAIT_SIDE } from "../data/snapshot.ts";
import type { Comp } from "../data/types.ts";

/**
 * Strength of a fielded board.
 * The weights are the ones in scoreBoard (search/balance.ts):
 * cost, times 3 only when this comp's 3-star list contains the unit and the board
 * actually has 9 copies, split across the trait sides recorded for that unit.
 * A completed item adds 1 to its recorded side. Components are not in that table.
 * The number is damage + tank. Active traits are counted from TraitDef breakpoints
 * and are a gate, not a second scale.
 */
export type FieldScore = {
  damage: number;
  tank: number;
  ratio: number;
  strength: number;
  breakpoints: number;
};

const byId = new Map(CHAMPIONS.map((unit) => [unit.id, unit]));

export function fieldScore(
  units: readonly { championId: string; copies: number }[],
  itemIds: readonly string[],
  comp: Comp,
): FieldScore {
  let damage = 0;
  let tank = 0;
  const counts = new Map<string, number>();
  for (const unit of units) {
    const champ = byId.get(unit.championId);
    if (!champ || unit.copies <= 0) continue;
    for (const trait of champ.traits) counts.set(trait, (counts.get(trait) ?? 0) + 1);
    const sides = new Set(
      champ.traits.map((trait) => TRAIT_SIDE[trait]).filter((side): side is "damage" | "tank" => side === "damage" || side === "tank"),
    );
    if (sides.size === 0) continue;
    const starred = unit.copies >= 9 && comp.threeStar.includes(unit.championId);
    const weight = champ.cost * (starred ? 3 : 1);
    const share = weight / sides.size;
    if (sides.has("damage")) damage += share;
    if (sides.has("tank")) tank += share;
  }
  for (const id of itemIds) {
    const side = ITEM_SIDE[id];
    if (side === "damage") damage += 1;
    else if (side === "tank") tank += 1;
  }
  let breakpoints = 0;
  for (const [trait, count] of counts) {
    const def = TRAITS.find((row) => row.id === trait);
    if (def?.breakpoints.some((point) => count >= point)) breakpoints += 1;
  }
  return {
    damage,
    tank,
    ratio: tank === 0 ? damage : damage / tank,
    strength: damage + tank,
    breakpoints,
  };
}

export function boardIsStrong(score: FieldScore): boolean {
  return score.damage > 0 && score.tank > 0 && score.breakpoints >= 1 && score.strength > 0;
}
