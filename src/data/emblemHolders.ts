/**
 * Which unit an emblem is played on.
 * Read 2026-11-28 KST from the tactics.tools item table
 * (page https://tactics.tools/items/{id},
 * feed https://d3.tft.tools/stats2/item/1100/{id}/16230/1).
 * The unit is the first row of that table, the most-played holder.
 * A missing row is left out. Nothing here is guessed.
 */
export const EMBLEM_HOLDER_SOURCE = {
  name: "tactics.tools",
  page: "https://tactics.tools/items/",
  feed: "https://d3.tft.tools/stats2/item/1100/{id}/16230/1",
  readOn: "2026-11-28",
  zone: "KST",
} as const;

export type EmblemHolder = {
  unitId: string;
  count: number;
  place: number;
  page: string;
};

export const EMBLEM_HOLDERS: Readonly<Record<string, EmblemHolder>> = {
  DA_18_EmblemExecutioner: { unitId: "DA_Karma18", count: 29325, place: 4.1, page: "https://tactics.tools/items/DA_18_EmblemExecutioner" },
  DA_18_EmblemElderwood: { unitId: "DA_18_Aphelios", count: 25431, place: 4.32, page: "https://tactics.tools/items/DA_18_EmblemElderwood" },
  DA_18_EmblemDefender: { unitId: "DA_18_Rengar", count: 10155, place: 4.22, page: "https://tactics.tools/items/DA_18_EmblemDefender" },
  DA_18_EmblemInvoker: { unitId: "DA_18_Ahri", count: 26437, place: 4.45, page: "https://tactics.tools/items/DA_18_EmblemInvoker" },
  DA_18_EmblemFae: { unitId: "DA_18_Sivir", count: 19327, place: 4.25, page: "https://tactics.tools/items/DA_18_EmblemFae" },
  DA_18_EmblemSlayer: { unitId: "DA_Nidalee18_AP", count: 6247, place: 4.37, page: "https://tactics.tools/items/DA_18_EmblemSlayer" },
  DA_18_EmblemFloraFatalis: { unitId: "DA_18_Zyra", count: 3708, place: 4.48, page: "https://tactics.tools/items/DA_18_EmblemFloraFatalis" },
  DA_18_EmblemSpellweaver: { unitId: "DA_18_Morgana", count: 10368, place: 4.3, page: "https://tactics.tools/items/DA_18_EmblemSpellweaver" },
  DA_18_EmblemLunar: { unitId: "DA_18_Morgana", count: 6911, place: 4.21, page: "https://tactics.tools/items/DA_18_EmblemLunar" },
  DA_18_EmblemBrawler: { unitId: "DA_18_MasterYi_AD", count: 25100, place: 4.09, page: "https://tactics.tools/items/DA_18_EmblemBrawler" },
  DA_18_EmblemBlackthorn: { unitId: "DA_18_Zyra", count: 5481, place: 4.67, page: "https://tactics.tools/items/DA_18_EmblemBlackthorn" },
  DA_18_EmblemVanguard: { unitId: "DA_18_Lillia", count: 7987, place: 3.88, page: "https://tactics.tools/items/DA_18_EmblemVanguard" },
  DA_18_EmblemRapidfire: { unitId: "DA_18_Zyra", count: 9642, place: 3.79, page: "https://tactics.tools/items/DA_18_EmblemRapidfire" },
};

export function emblemHolder(itemId: string): EmblemHolder | null {
  return EMBLEM_HOLDERS[itemId] ?? null;
}
