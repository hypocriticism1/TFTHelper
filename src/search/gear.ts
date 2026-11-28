import { itemOf } from "../data/catalog.ts";
import { COMP_ARTIFACTS, UNIT_ITEMS, type ItemStat } from "../data/snapshot.ts";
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

export function fallbackItems(unitId: string, exclude: readonly string[], limit = 3): ItemStat[] {
  const skip = new Set(exclude);
  return (UNIT_ITEMS[unitId] ?? []).filter((row) => !skip.has(row.itemId)).slice(0, limit);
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
    (UNIT_ITEMS[comp.tankId] ?? []).filter((row) => !comp.carryItems.includes(row.itemId) || comp.tankItems.includes(row.itemId)),
  );
  if (comp.tankItems.includes(itemId) && !candidates.some((row) => row.unitId === comp.tankId && row.itemId === itemId)) {
    const listed = (UNIT_ITEMS[comp.tankId] ?? []).find((row) => row.itemId === itemId);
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

  for (const row of COMP_ARTIFACTS[comp.id] ?? []) {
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

export function knownItemName(id: string): string {
  try {
    return itemOf(id).name;
  } catch {
    const row = Object.values(COMP_ARTIFACTS).flat().find((artifact) => artifact.itemId === id);
    return row?.name ?? id;
  }
}
