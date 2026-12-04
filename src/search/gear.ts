import { artifacts, champion, emblemHolder, emblemHolderOnBoard, emblems, itemOf, itemSide, traitSide, unitItems } from "../data/guide.ts";
import type { ItemStat } from "../data/snapshot.ts";
import type { Comp } from "../data/types.ts";

export type GearRole = "carry-fallback" | "tank" | "holder";

export type Placement = {
  itemId: string;
  unitId: string;
  role: GearRole;
  count: number;
  place: number;
  anvil: boolean;
};

function tankTrait(id: string): boolean {
  return champion(id).traits.some((trait) => traitSide()[trait] === "tank");
}

/**
 * Unit for items the Set 18 text marks as tank, the same split the damage/tank ratio uses.
 * Highest cost on the final board. A reroll only looks at a 3-star core.
 * Carry items already fill the carry, so a tied carry is skipped when another unit
 * shares that cost. A tank-trait unit wins a remaining tie, then the earlier board unit.
 */
export function tankItemUnit(comp: Comp): string | null {
  const pool = comp.pattern === "reroll" ? comp.units.filter((id) => comp.threeStar.includes(id)) : comp.units;
  if (pool.length === 0) return null;
  const maxCost = Math.max(...pool.map((id) => champion(id).cost));
  let tied = pool.filter((id) => champion(id).cost === maxCost);
  if (tied.includes(comp.carryId) && tied.length > 1 && comp.carryItems.length >= 3) {
    tied = tied.filter((id) => id !== comp.carryId);
  }
  const tanks = tied.filter((id) => tankTrait(id));
  return (tanks.length > 0 ? tanks : tied)[0] ?? null;
}

/**
 * Carry items on the carry, tank items on `tankItemUnit`.
 * A specialized board's emblem goes on the most-played item-table holder who is on that board.
 * Another held emblem uses only the table's top holder, and only when that unit is on the board.
 */
export function finalBoardGear(comp: Comp, held: Readonly<Record<string, number>>): Map<string, string[]> {
  const gear = new Map<string, string[]>();
  const add = (unitId: string, itemId: string) => {
    if (!comp.units.includes(unitId)) return;
    const list = gear.get(unitId) ?? [];
    if (list.includes(itemId)) return;
    list.push(itemId);
    gear.set(unitId, list);
  };

  for (const id of comp.carryItems) add(comp.carryId, id);
  const tankUnit = tankItemUnit(comp);
  if (tankUnit) {
    for (const id of comp.tankItems) {
      if (itemSide()[id] === "tank") add(tankUnit, id);
    }
  }
  const own = new Set((comp.emblems ?? []).map((line) => line.itemId));
  for (const itemId of own) {
    const holder = emblemHolderOnBoard(itemId, comp.units);
    if (holder) add(holder.unitId, itemId);
  }
  for (const emblem of emblems()) {
    if (own.has(emblem.id) || (held[emblem.id] ?? 0) <= 0) continue;
    const holder = emblemHolder(emblem.id);
    if (!holder) continue;
    add(holder.unitId, emblem.id);
  }
  return gear;
}

export function fallbackItems(unitId: string, exclude: readonly string[], limit = 3): ItemStat[] {
  const skip = new Set(exclude);
  return (unitItems()[unitId] ?? []).filter((row) => !skip.has(row.itemId)).slice(0, limit);
}

/**
 * Tank items already stored on this comp, and only the ones the side table marks as tank.
 * Empty when that stored list has no tank item. Callers must not fill the gap.
 */
export function storedTankItems(comp: Comp): string[] {
  return comp.tankItems.filter((id) => itemSide()[id] === "tank");
}

/** Next items on the carry's stored table, after the published core three. */
export function carryFallbackIds(comp: Comp): string[] {
  return fallbackItems(comp.carryId, comp.carryItems, 12).map((row) => row.itemId);
}

export function placeExtraItem(comp: Comp, itemId: string, holderId: string | null): Placement | null {
  const candidates: Placement[] = [];
  const anvil = itemId.includes("Artifact") || itemId.includes("Radiant");

  const pushTable = (unitId: string, role: GearRole, rows: readonly ItemStat[]) => {
    const row = rows.find((entry) => entry.itemId === itemId);
    if (!row) return;
    candidates.push({ itemId, unitId, role, count: row.count, place: row.place, anvil });
  };

  pushTable(comp.carryId, "carry-fallback", fallbackItems(comp.carryId, comp.carryItems, 8));
  pushTable(
    comp.tankId,
    "tank",
    (unitItems()[comp.tankId] ?? []).filter((row) => !comp.carryItems.includes(row.itemId) || comp.tankItems.includes(row.itemId)),
  );
  if (comp.tankItems.includes(itemId) && !candidates.some((row) => row.unitId === comp.tankId && row.itemId === itemId)) {
    const listed = (unitItems()[comp.tankId] ?? []).find((row) => row.itemId === itemId);
    candidates.push({
      itemId,
      unitId: comp.tankId,
      role: "tank",
      count: listed?.count ?? 0,
      place: listed?.place ?? 0,
      anvil,
    });
  }
  if (holderId) {
    pushTable(holderId, "holder", fallbackItems(holderId, comp.carryItems, 8));
  }

  for (const row of artifacts()[comp.id] ?? []) {
    if (row.itemId !== itemId) continue;
    const role: GearRole = row.unitId === comp.tankId ? "tank" : row.unitId === holderId ? "holder" : "carry-fallback";
    if (row.unitId !== comp.carryId && row.unitId !== comp.tankId && row.unitId !== holderId) continue;
    candidates.push({ itemId, unitId: row.unitId, role, count: row.count, place: row.place, anvil: true });
  }

  candidates.sort((a, b) => b.count - a.count || a.place - b.place);
  return candidates[0] ?? null;
}

export function roleLabel(role: GearRole): string {
  if (role === "carry-fallback") return "캐리 차선";
  if (role === "tank") return "탱커";
  return "홀더";
}

export type AdviceList = "carry" | "tank" | "carry-table" | "tank-table" | "holder-table";

export type CraftStep = {
  itemId: string;
  components: readonly [string, string];
  list: AdviceList;
  rank: number | null;
  count: number | null;
  place: number | null;
};

export type ItemAdvice = {
  crafts: CraftStep[];
  spareComponents: string[];
  spareCompleted: string[];
};

/**
 * Next crafts use only completed items already listed for this comp, in the
 * order those lists are already stored. A craft is shown when the user holds
 * both components and does not already hold the completed item.
 * Spare items are held components and completed items that those same lists do not use.
 */
export function itemAdvice(comp: Comp, held: Readonly<Record<string, number>>, holderId: string | null): ItemAdvice {
  const wanted = new Set<string>();
  const ordered: CraftStep[] = [];

  const push = (itemId: string, list: AdviceList, unitId: string) => {
    wanted.add(itemId);
    if (ordered.some((row) => row.itemId === itemId)) return;
    let recipe: readonly [string, string] | undefined;
    try {
      recipe = itemOf(itemId).recipe;
    } catch {
      recipe = undefined;
    }
    if (!recipe) return;
    const stat = (unitItems()[unitId] ?? []).find((row) => row.itemId === itemId);
    ordered.push({
      itemId,
      components: recipe,
      list,
      rank: stat?.rank ?? null,
      count: stat?.count ?? null,
      place: stat?.place ?? null,
    });
  };

  for (const id of comp.carryItems) push(id, "carry", comp.carryId);
  for (const id of comp.tankItems) push(id, "tank", comp.tankId);
  for (const row of unitItems()[comp.carryId] ?? []) push(row.itemId, "carry-table", comp.carryId);
  for (const row of unitItems()[comp.tankId] ?? []) push(row.itemId, "tank-table", comp.tankId);
  if (holderId) {
    for (const row of unitItems()[holderId] ?? []) push(row.itemId, "holder-table", holderId);
  }
  for (const row of artifacts()[comp.id] ?? []) wanted.add(row.itemId);

  const bag = new Map<string, number>();
  for (const [id, count] of Object.entries(held)) {
    if (count <= 0) continue;
    try {
      if (itemOf(id).kind === "component") bag.set(id, count);
    } catch {
      // Emblems and anvil items are not component counts.
    }
  }

  const crafts: CraftStep[] = [];
  for (const step of ordered) {
    if ((held[step.itemId] ?? 0) > 0) continue;
    const [left, right] = step.components;
    if (left === right) {
      if ((bag.get(left) ?? 0) < 2) continue;
      bag.set(left, (bag.get(left) ?? 0) - 2);
    } else {
      if ((bag.get(left) ?? 0) < 1 || (bag.get(right) ?? 0) < 1) continue;
      bag.set(left, (bag.get(left) ?? 0) - 1);
      bag.set(right, (bag.get(right) ?? 0) - 1);
    }
    crafts.push(step);
  }

  const ingredients = new Set<string>();
  for (const step of ordered) {
    ingredients.add(step.components[0]);
    ingredients.add(step.components[1]);
  }

  const spareComponents: string[] = [];
  const spareCompleted: string[] = [];
  for (const [id, count] of Object.entries(held)) {
    if (count <= 0) continue;
    let kind: "component" | "completed" | "skip" = "skip";
    try {
      kind = itemOf(id).kind;
    } catch {
      if (id.includes("Artifact") || id.includes("Radiant")) kind = "completed";
    }
    if (kind === "component" && !ingredients.has(id)) spareComponents.push(id);
    if (kind === "completed" && !wanted.has(id)) spareCompleted.push(id);
  }

  return { crafts, spareComponents, spareCompleted };
}

export function adviceLabel(step: CraftStep): string {
  const games = step.count !== null ? ` · ${step.count.toLocaleString("ko-KR")}게임` : "";
  if (step.list === "carry" || step.list === "tank") {
    const where = step.list === "carry" ? "캐리 아이템" : "탱커 아이템";
    return step.rank !== null ? `${where} · 유닛 표 순위 ${step.rank}${games}` : where;
  }
  const where = step.list === "carry-table" ? "캐리 차선" : step.list === "tank-table" ? "탱커 차선" : "홀더 차선";
  return `${where} · 순위 ${step.rank ?? ""}${games}`;
}

export function knownItemName(id: string): string {
  try {
    return itemOf(id).name;
  } catch {
    const row = Object.values(artifacts()).flat().find((artifact) => artifact.itemId === id);
    return row?.name ?? id;
  }
}
