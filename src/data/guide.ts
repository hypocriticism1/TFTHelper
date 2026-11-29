import { CHAMPIONS, ITEMS, TRAITS } from "./catalog.ts";
import { COMPS, META_SOURCE } from "./comps.ts";
import { EMBLEMS } from "./emblems.ts";
import { EMBLEM_HOLDERS, type EmblemHolder, type EmblemHolderRow } from "./emblemHolders.ts";
import { COMP_ARTIFACTS, HOLDERS, ITEM_SIDE, TRAIT_SIDE, UNIT_ITEMS, type ArtifactStat, type HolderCandidate, type ItemStat } from "./snapshot.ts";
import type { Champion, Comp, EmblemDef, ItemDef, TraitDef } from "./types.ts";

export type SeasonSource = {
  name: string;
  url: string;
  compFeed?: string;
  names?: string;
  roster?: string;
  itemFeed?: string;
  readOn: string;
  zone: string;
  patch: string;
  setLabel: string;
  setNumber: number;
};

export type SeasonGuide = {
  id: string;
  source: SeasonSource;
  champions: readonly Champion[];
  traits: readonly TraitDef[];
  items: readonly ItemDef[];
  comps: readonly Comp[];
  emblems: readonly EmblemDef[];
  /** Most-played holder, or the full item-table rows with the most-played first. */
  emblemHolders: Readonly<Record<string, EmblemHolder | readonly EmblemHolderRow[]>>;
  holders: Readonly<Record<string, readonly HolderCandidate[]>>;
  traitSide: Readonly<Record<string, "damage" | "tank">>;
  itemSide: Readonly<Record<string, "damage" | "tank">>;
  unitItems: Readonly<Record<string, readonly ItemStat[]>>;
  artifacts: Readonly<Record<string, readonly ArtifactStat[]>>;
};

const extras = new Map<string, SeasonGuide>();
const listeners = new Set<() => void>();
let set18: SeasonGuide | null = null;
let currentId = "18";

function set18Guide(): SeasonGuide {
  if (set18) return set18;
  set18 = {
    id: "18",
    source: {
      name: META_SOURCE.name,
      url: META_SOURCE.url,
      compFeed: "https://api.tft.tools/team-compositions/1/16230",
      names: "https://ap.tft.tools/static/s18/ko.js",
      itemFeed: "https://d3.tft.tools/stats2/item/1100/{id}/16230/1",
      readOn: META_SOURCE.readOn,
      zone: META_SOURCE.zone,
      patch: META_SOURCE.patch,
      setLabel: META_SOURCE.setLabel,
      setNumber: 18,
    },
    champions: CHAMPIONS,
    traits: TRAITS,
    items: ITEMS,
    comps: COMPS,
    emblems: EMBLEMS,
    emblemHolders: EMBLEM_HOLDERS,
    holders: HOLDERS,
    traitSide: TRAIT_SIDE,
    itemSide: ITEM_SIDE,
    unitItems: UNIT_ITEMS,
    artifacts: COMP_ARTIFACTS,
  };
  return set18;
}

function emit() {
  for (const listener of listeners) listener();
}

export function registerExtra(guide: SeasonGuide) {
  extras.set(guide.id, guide);
  emit();
}

export function seasons(): readonly SeasonGuide[] {
  return [set18Guide(), ...extras.values()].sort((a, b) => a.source.setNumber - b.source.setNumber || a.id.localeCompare(b.id));
}

export function currentGuide(): SeasonGuide {
  return seasons().find((guide) => guide.id === currentId) ?? set18Guide();
}

export function selectGuide(id: string) {
  if (!seasons().some((guide) => guide.id === id) || id === currentId) return;
  currentId = id;
  emit();
}

export function subscribeGuide(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function guideId(): string {
  return currentGuide().id;
}

export function champions(): readonly Champion[] {
  return currentGuide().champions;
}

export function traits(): readonly TraitDef[] {
  return currentGuide().traits;
}

export function items(): readonly ItemDef[] {
  return currentGuide().items;
}

export function comps(): readonly Comp[] {
  return currentGuide().comps;
}

export function emblems(): readonly EmblemDef[] {
  return currentGuide().emblems;
}

export function holders(): Readonly<Record<string, readonly HolderCandidate[]>> {
  return currentGuide().holders;
}

export function traitSide(): Readonly<Record<string, "damage" | "tank">> {
  return currentGuide().traitSide;
}

export function itemSide(): Readonly<Record<string, "damage" | "tank">> {
  return currentGuide().itemSide;
}

export function unitItems(): Readonly<Record<string, readonly ItemStat[]>> {
  return currentGuide().unitItems;
}

export function artifacts(): Readonly<Record<string, readonly ArtifactStat[]>> {
  return currentGuide().artifacts;
}

export function champion(id: string): Champion {
  const found = currentGuide().champions.find((unit) => unit.id === id);
  if (!found) throw new Error(`unknown champion ${id}`);
  return found;
}

export function traitOf(id: string): TraitDef {
  const found = currentGuide().traits.find((trait) => trait.id === id);
  if (!found) throw new Error(`unknown trait ${id}`);
  return found;
}

export function itemOf(id: string): ItemDef {
  const found = currentGuide().items.find((item) => item.id === id);
  if (!found) throw new Error(`unknown item ${id}`);
  return found;
}

function isHolderList(value: EmblemHolder | readonly EmblemHolderRow[]): value is readonly EmblemHolderRow[] {
  return Array.isArray(value);
}

function holderRows(itemId: string): readonly EmblemHolderRow[] {
  const raw = currentGuide().emblemHolders[itemId];
  if (!raw) return [];
  if (isHolderList(raw)) return raw;
  return [raw];
}

function withPage(itemId: string, row: EmblemHolderRow): EmblemHolder {
  return { unitId: row.unitId, count: row.count, place: row.place, page: row.page || `https://tactics.tools/items/${itemId}` };
}

/** Most-played holder on the item table. Null when that table had no row. */
export function emblemHolder(itemId: string): EmblemHolder | null {
  const row = holderRows(itemId)[0];
  return row ? withPage(itemId, row) : null;
}

/**
 * Most-played holder from the item table who is on this board.
 * The table's first row wins when that unit is present. Otherwise the next row that is.
 * Null when nobody on the board appears in the table.
 */
export function emblemHolderOnBoard(itemId: string, units: readonly string[]): EmblemHolder | null {
  const present = new Set(units);
  const row = holderRows(itemId).find((entry) => present.has(entry.unitId));
  return row ? withPage(itemId, row) : null;
}
