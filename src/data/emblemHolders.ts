/**
 * Which unit an emblem is played on.
 * Read 2026-11-29 KST from the tactics.tools item table
 * (page https://tactics.tools/items/{id},
 * feed https://d3.tft.tools/stats2/item/1100/{id}/16230/1).
 * The unit is the first row of that table, the most-played holder.
 * A missing row is left out. Nothing here is guessed.
 */
export const EMBLEM_HOLDER_SOURCE = {
  name: "tactics.tools",
  page: "https://tactics.tools/items/",
  feed: "https://d3.tft.tools/stats2/item/1100/{id}/16230/1",
  readOn: "2026-11-29",
  zone: "KST",
} as const;

export type EmblemHolder = {
  unitId: string;
  count: number;
  place: number;
  page: string;
};

export const EMBLEM_HOLDERS: Readonly<Record<string, EmblemHolder>> = {
  DA_18_EmblemExecutioner: { unitId: "DA_Karma18", count: 29436, place: 4.1, page: "https://tactics.tools/items/DA_18_EmblemExecutioner" },
  DA_18_EmblemElderwood: { unitId: "DA_18_Aphelios", count: 25544, place: 4.32, page: "https://tactics.tools/items/DA_18_EmblemElderwood" },
  DA_18_EmblemDefender: { unitId: "DA_18_Rengar", count: 10201, place: 4.22, page: "https://tactics.tools/items/DA_18_EmblemDefender" },
  DA_18_EmblemInvoker: { unitId: "DA_18_Ahri", count: 26542, place: 4.45, page: "https://tactics.tools/items/DA_18_EmblemInvoker" },
  DA_18_EmblemFae: { unitId: "DA_18_Sivir", count: 19401, place: 4.25, page: "https://tactics.tools/items/DA_18_EmblemFae" },
  DA_18_EmblemSlayer: { unitId: "DA_Nidalee18_AP", count: 6275, place: 4.37, page: "https://tactics.tools/items/DA_18_EmblemSlayer" },
  DA_18_EmblemFloraFatalis: { unitId: "DA_18_Zyra", count: 3730, place: 4.49, page: "https://tactics.tools/items/DA_18_EmblemFloraFatalis" },
  DA_18_EmblemSpellweaver: { unitId: "DA_18_Morgana", count: 10410, place: 4.3, page: "https://tactics.tools/items/DA_18_EmblemSpellweaver" },
  DA_18_EmblemLunar: { unitId: "DA_18_Morgana", count: 6939, place: 4.2, page: "https://tactics.tools/items/DA_18_EmblemLunar" },
  DA_18_EmblemBrawler: { unitId: "DA_18_MasterYi_AD", count: 25224, place: 4.09, page: "https://tactics.tools/items/DA_18_EmblemBrawler" },
  DA_18_EmblemBlackthorn: { unitId: "DA_18_Zyra", count: 5505, place: 4.67, page: "https://tactics.tools/items/DA_18_EmblemBlackthorn" },
  DA_18_EmblemVanguard: { unitId: "DA_18_Lillia", count: 8015, place: 3.88, page: "https://tactics.tools/items/DA_18_EmblemVanguard" },
  DA_18_EmblemRapidfire: { unitId: "DA_18_Zyra", count: 9681, place: 3.79, page: "https://tactics.tools/items/DA_18_EmblemRapidfire" },
  DA_18_EmblemBlossom: { unitId: "DA_18_Sivir", count: 3817, place: 4.23, page: "https://tactics.tools/items/DA_18_EmblemBlossom" },
  DA_18_EmblemCoven: { unitId: "DA_18_Diana", count: 2353, place: 5.01, page: "https://tactics.tools/items/DA_18_EmblemCoven" },
  DA_18_EmblemHunter: { unitId: "DA_Nidalee18_AP", count: 15835, place: 4.36, page: "https://tactics.tools/items/DA_18_EmblemHunter" },
  DA_18_EmblemInferno: { unitId: "DA_18_Ashe", count: 12590, place: 3.79, page: "https://tactics.tools/items/DA_18_EmblemInferno" },
  DA_18_EmblemJuggernaut: { unitId: "DA_Sentinel18", count: 5737, place: 4.2, page: "https://tactics.tools/items/DA_18_EmblemJuggernaut" },
  DA_18_EmblemPrimal: { unitId: "DA_18_Ashe", count: 3983, place: 3.82, page: "https://tactics.tools/items/DA_18_EmblemPrimal" },
  DA_18_EmblemSprykin: { unitId: "DA_18_Rengar", count: 3119, place: 4.72, page: "https://tactics.tools/items/DA_18_EmblemSprykin" },
  DA_18_EmblemFloraFatalisAugment: { unitId: "DA_18_Veigar", count: 7324, place: 4.12, page: "https://tactics.tools/items/DA_18_EmblemFloraFatalisAugment" },
};

export function emblemHolder(itemId: string): EmblemHolder | null {
  return EMBLEM_HOLDERS[itemId] ?? null;
}
