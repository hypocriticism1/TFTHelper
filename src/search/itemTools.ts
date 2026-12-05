/**
 * Reforger, magnetic remover, and delayed anvil picks.
 * The three shop flags call these. Off leaves the bags and the random sequence alone.
 *
 * Reforger, read 2026-12-05 KST:
 * https://wiki.leagueoflegends.com/en-us/TFT:Reforger
 * A completed item stays a completed item and a component stays a component.
 * https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-18-7/
 * The written 18.7 note (2026-11-17) says the next use cannot hand back the item just replaced.
 * The note's example is one step (bow becomes sword, the next reforge cannot be a bow).
 * A longer memory is not in that note, so this roll bans only the previous use's inputs.
 * No official weight was found. Each roll is uniform over the other items of that kind.
 *
 * One reforger rerolls every item on one champion, up to 3. The bot puts only the
 * mismatched items on that champion, so a stored item is not rerolled with them.
 */
import type { Comp } from "../data/types.ts";
import { altsFor, carrySwaps, tankSwaps } from "./altItems.ts";
import { carryFallbackIds, storedTankItems } from "./gear.ts";
import { SHOP_RULES } from "./shopRules.ts";

export const REFORGE_ON_UNIT = 3;

/**
 * Surplus components are reforged together with a junk completed item.
 * Tune seeds pick this. The holdout does not.
 */
export let reforgeSurplus = true;

export function setReforgeSurplus(next: boolean): void {
  reforgeSurplus = next;
}

export function sameKindPool(from: string, banned: readonly string[], catalog: readonly string[]): string[] {
  const block = new Set([from, ...banned]);
  return catalog.filter((id) => !block.has(id));
}

/** Uniform over the same kind, excluding the item itself and the previous use. */
export function rollSameKind(
  from: string,
  banned: readonly string[],
  catalog: readonly string[],
  rng: () => number,
): string | null {
  const pool = sameKindPool(from, banned, catalog);
  if (pool.length === 0) return null;
  return pool[Math.floor(rng() * pool.length)] ?? null;
}

function takeIndex(completed: readonly string[], id: string, used: number[]): boolean {
  const index = completed.findIndex((item, slot) => item === id && !used.includes(slot));
  if (index < 0) return false;
  used.push(index);
  return true;
}

function takeSlot(
  comp: Comp,
  completed: readonly string[],
  itemId: string,
  kind: "carry" | "tank",
  used: number[],
): boolean {
  if (takeIndex(completed, itemId, used)) return true;
  if (!SHOP_RULES.altItems) return false;
  for (const alt of altsFor(comp.id, itemId, kind)) {
    if (takeIndex(completed, alt, used)) return true;
  }
  return false;
}

/** Completed copies that do not fill a stored carry slot, fallback, or tank slot. */
export function junkCompleted(comp: Comp, completed: readonly string[]): string[] {
  const used: number[] = [];
  let carrySlots = 0;
  for (const id of comp.carryItems) {
    if (takeSlot(comp, completed, id, "carry", used)) carrySlots += 1;
  }
  if (carrySlots < 3) {
    for (const id of carryFallbackIds(comp)) {
      if (carrySlots >= 3) break;
      if (takeIndex(completed, id, used)) carrySlots += 1;
    }
  }
  for (const id of storedTankItems(comp)) {
    if (comp.carryItems.includes(id)) continue;
    takeSlot(comp, completed, id, "tank", used);
  }
  return completed.filter((_, index) => !used.includes(index));
}

/**
 * Components that no unfinished core, fallback, or stored tank recipe still needs.
 * Spatula and frying pan are not in the eight, so they are not reforged.
 */
export function surplusComponents(
  comp: Comp,
  components: readonly string[],
  completed: readonly string[],
  recipeOf: (id: string) => readonly string[] | undefined,
  eight: readonly string[],
): string[] {
  const eightSet = new Set(eight);
  const have = new Map<string, number>();
  for (const id of completed) have.set(id, (have.get(id) ?? 0) + 1);
  const need = new Map<string, number>();
  const reserve = (id: string) => {
    const owned = have.get(id) ?? 0;
    if (owned > 0) {
      have.set(id, owned - 1);
      return;
    }
    const recipe = recipeOf(id);
    if (!recipe) return;
    for (const part of recipe) {
      if (!eightSet.has(part)) continue;
      need.set(part, (need.get(part) ?? 0) + 1);
    }
  };
  let planned = 0;
  for (const id of comp.carryItems) {
    const before = have.get(id) ?? 0;
    reserve(id);
    if (before > 0 || recipeOf(id)) planned += 1;
    else if (SHOP_RULES.altItems) {
      const alt = altsFor(comp.id, id, "carry").find((candidate) => recipeOf(candidate));
      if (alt) {
        reserve(alt);
        planned += 1;
      }
    }
  }
  if (planned < 3) {
    for (const id of carryFallbackIds(comp)) {
      if (planned >= 3) break;
      if (comp.carryItems.includes(id)) continue;
      reserve(id);
      planned += 1;
    }
  }
  for (const id of storedTankItems(comp)) {
    if (comp.carryItems.includes(id)) continue;
    reserve(id);
  }
  const left = new Map(need);
  const extra: string[] = [];
  for (const id of components) {
    if (!eightSet.has(id)) continue;
    const count = left.get(id) ?? 0;
    if (count > 0) left.set(id, count - 1);
    else extra.push(id);
  }
  return extra;
}

export type ReforgeBatch = { completed: string[]; components: string[] };

export function reforgeBatch(
  comp: Comp,
  components: readonly string[],
  completed: readonly string[],
  recipeOf: (id: string) => readonly string[] | undefined,
  eight: readonly string[],
): ReforgeBatch {
  const completedJunk = junkCompleted(comp, completed).slice(0, REFORGE_ON_UNIT);
  const room = REFORGE_ON_UNIT - completedJunk.length;
  const componentJunk =
    reforgeSurplus && room > 0 ? surplusComponents(comp, components, completed, recipeOf, eight).slice(0, room) : [];
  return { completed: completedJunk, components: componentJunk };
}

export function wearRole(comp: Comp, itemId: string): "carry" | "tank" | "other" {
  if (comp.carryItems.includes(itemId) || carryFallbackIds(comp).includes(itemId)) return "carry";
  if (SHOP_RULES.altItems && carrySwaps(comp.id).some((row) => row.accept.includes(itemId))) return "carry";
  if (storedTankItems(comp).includes(itemId)) return "tank";
  if (SHOP_RULES.altItems && tankSwaps(comp.id).some((row) => row.accept.includes(itemId))) return "tank";
  return "other";
}

/** An anvil queued at `queuedEpoch` opens once a later carousel or creep has been seen. */
export function heldOpensThisLoot(queuedEpoch: number, lootEpoch: number): boolean {
  return queuedEpoch < lootEpoch;
}
