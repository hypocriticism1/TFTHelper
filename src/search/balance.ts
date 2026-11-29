import { champion, comps, itemOf, itemSide, traitOf, traitSide } from "../data/guide.ts";
import type { Comp } from "../data/types.ts";

export type SideScore = {
  damage: number;
  tank: number;
  ratio: number;
  starred: readonly string[];
  costOnly: readonly string[];
  omittedUnits: readonly string[];
  omittedItems: readonly string[];
  augmentsIncluded: false;
};

export type BalanceReport = {
  board: SideScore;
  reference: {
    damage: number;
    tank: number;
    ratio: number;
    medianPlace: number;
    compIds: readonly string[];
  };
};

/** Damage and tank points for one final board. Star ×3 only when this comp's 3-star list says so. */
export function scoreBoard(comp: Comp): SideScore {
  let damage = 0;
  let tank = 0;
  const starred: string[] = [];
  const costOnly: string[] = [];
  const omittedUnits: string[] = [];
  const omittedItems: string[] = [];

  for (const id of comp.units) {
    const sides = new Set(
      champion(id).traits.map((trait) => traitSide()[trait]).filter((side): side is "damage" | "tank" => side === "damage" || side === "tank"),
    );
    if (sides.size === 0) {
      omittedUnits.push(id);
      continue;
    }
    const confirmedThree = comp.threeStar.includes(id);
    const weight = champion(id).cost * (confirmedThree ? 3 : 1);
    if (confirmedThree) starred.push(id);
    else costOnly.push(id);
    const share = weight / sides.size;
    if (sides.has("damage")) damage += share;
    if (sides.has("tank")) tank += share;
  }

  for (const id of [...comp.carryItems, ...comp.tankItems]) {
    const side = itemSide()[id];
    if (side === "damage") damage += 1;
    else if (side === "tank") tank += 1;
    else omittedItems.push(id);
  }

  return {
    damage,
    tank,
    ratio: tank === 0 ? damage : damage / tank,
    starred,
    costOnly,
    omittedUnits,
    omittedItems,
    augmentsIncluded: false,
  };
}

export function balanceReport(comp: Comp): BalanceReport {
  const places = comps().map((entry) => entry.avgPlace).slice().sort((a, b) => a - b);
  const medianPlace = places[Math.floor(places.length / 2)] ?? 0;
  const better = comps().filter((entry) => entry.avgPlace <= medianPlace);
  let damage = 0;
  let tank = 0;
  let games = 0;
  for (const entry of better) {
    const score = scoreBoard(entry);
    damage += score.damage * entry.games;
    tank += score.tank * entry.games;
    games += entry.games;
  }
  const refDamage = games === 0 ? 0 : damage / games;
  const refTank = games === 0 ? 0 : tank / games;
  return {
    board: scoreBoard(comp),
    reference: {
      damage: refDamage,
      tank: refTank,
      ratio: refTank === 0 ? refDamage : refDamage / refTank,
      medianPlace,
      compIds: better.map((entry) => entry.id),
    },
  };
}

export function traitLabel(id: string): string {
  const side = traitSide()[id];
  const name = traitOf(id).name;
  if (side === "damage") return `${name} · 피해`;
  if (side === "tank") return `${name} · 수비`;
  return `${name} · 비율에서 제외`;
}

export function itemLabel(id: string): string {
  const side = itemSide()[id];
  const name = itemOf(id).name;
  if (side === "damage") return `${name} · 피해`;
  if (side === "tank") return `${name} · 수비`;
  return `${name} · 비율에서 제외`;
}
