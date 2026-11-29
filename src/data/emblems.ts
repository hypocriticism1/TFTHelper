import { emblems } from "./guide.ts";
import type { EmblemDef } from "./types.ts";

/**
 * Every Set 18 trait emblem on the tactics.tools item table for patch 16230.
 * Read 2026-11-29 KST.
 * Names: https://ap.tft.tools/static/s18/ko.js
 * Item pages: https://tactics.tools/items/{id}
 * Item feeds: https://d3.tft.tools/stats2/item/1100/{id}/16230/1
 * Boards: https://tactics.tools/team-compositions
 * (feed https://api.tft.tools/team-compositions/1/16230, spatComps, no extra trait).
 * compId is that Emblem-tab board. Emblems with no such row stay selectable
 * and do not point at a generic trait comp. games and avgPlace are the board
 * row when compId is set, otherwise the item feed's base row.
 */
export const EMBLEM_SOURCE = {
  name: "tactics.tools",
  page: "https://tactics.tools/team-compositions",
  compFeed: "https://api.tft.tools/team-compositions/1/16230",
  itemPage: "https://tactics.tools/items/",
  itemFeed: "https://d3.tft.tools/stats2/item/1100/{id}/16230/1",
  names: "https://ap.tft.tools/static/s18/ko.js",
  readOn: "2026-11-29",
  zone: "KST",
} as const;

const ICON = "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_";

export const EMBLEMS: readonly EmblemDef[] = [
  {"id": "DA_18_EmblemBlossom", "name": "개화 상징", "icon": `${ICON}blossom.png`, "games": 36085, "avgPlace": 4.44},
  {"id": "DA_18_EmblemBlackthorn", "name": "검은 가시 상징", "icon": `${ICON}blackthorn.png`, "games": 75, "avgPlace": 3.93, "compId": "da-18-veigar-blackthorn"},
  {"id": "DA_18_EmblemInvoker", "name": "기원자 상징", "icon": `${ICON}invoker.png`, "games": 346, "avgPlace": 4.23, "compId": "da-18-teemo-invoker"},
  {"id": "DA_18_EmblemElderwood", "name": "나무정령 상징", "icon": `${ICON}elderwood.png`, "games": 359, "avgPlace": 6.13, "compId": "da-18-ezreal-elderwood"},
  {"id": "DA_18_EmblemSprykin", "name": "날렵이 상징", "icon": `${ICON}sprykin.png`, "games": 33, "avgPlace": 4.88, "compId": "da-18-teemo-sprykin"},
  {"id": "DA_18_EmblemLunar", "name": "달빛 상징", "icon": `${ICON}lunar.png`, "games": 99, "avgPlace": 3, "compId": "da-18-alune-lunar"},
  {"id": "DA_18_EmblemHunter", "name": "사냥꾼 상징", "icon": `${ICON}hunter.png`, "games": 8, "avgPlace": 3.93, "compId": "da-18-amumu-hunter"},
  {"id": "DA_18_EmblemVanguard", "name": "선봉대 상징", "icon": `${ICON}vanguard.png`, "games": 70, "avgPlace": 2.95, "compId": "da-18-alune-a88a8c48"},
  {"id": "DA_18_EmblemRapidfire", "name": "속사포 상징", "icon": `${ICON}rapidfire.png`, "games": 55, "avgPlace": 3.52, "compId": "da-18-karma-rapidfire"},
  {"id": "DA_18_EmblemBrawler", "name": "싸움꾼 상징", "icon": `${ICON}brawler.png`, "games": 78, "avgPlace": 4.18, "compId": "da-18-masteryi-ad-8b472e75"},
  {"id": "DA_18_EmblemCoven", "name": "악의 여단 상징", "icon": `${ICON}coven.png`, "games": 15730, "avgPlace": 5.12},
  {"id": "DA_18_EmblemSlayer", "name": "약탈자 상징", "icon": `${ICON}ravager.png`, "games": 135, "avgPlace": 5.1, "compId": "da-18-aphelios-slayer"},
  {"id": "DA_18_EmblemDefender", "name": "엄호대 상징", "icon": `${ICON}defender.png`, "games": 351, "avgPlace": 4.38, "compId": "da-18-cassiopeia-defender"},
  {"id": "DA_18_EmblemFae", "name": "요정 상징", "icon": `${ICON}fae.png`, "games": 237, "avgPlace": 4.08, "compId": "da-18-aphelios-fae"},
  {"id": "DA_18_EmblemPrimal", "name": "원시 상징", "icon": `${ICON}primal.png`, "games": 9, "avgPlace": 3.95, "compId": "da-18-amumu-primal"},
  {"id": "DA_18_EmblemJuggernaut", "name": "전쟁기계 상징", "icon": `${ICON}juggernaut.png`, "games": 37, "avgPlace": 4.73, "compId": "da-18-zyra-juggernaut"},
  {"id": "DA_18_EmblemSpellweaver", "name": "주문술사 상징", "icon": `${ICON}spellweaver.png`, "games": 120, "avgPlace": 4.65, "compId": "da-18-veigar-spellweaver"},
  {"id": "DA_18_EmblemInferno", "name": "지옥불 상징", "icon": `${ICON}inferno.png`, "games": 14, "avgPlace": 4, "compId": "da-18-akali-inferno"},
  {"id": "DA_18_EmblemExecutioner", "name": "처형자 상징", "icon": `${ICON}executioner.png`, "games": 2692, "avgPlace": 4.39, "compId": "da-18-karma-executioner"},
  {"id": "DA_18_EmblemFloraFatalis", "name": "치명적인 꽃 상징", "icon": `${ICON}florafatalis.png`, "games": 135, "avgPlace": 5.19, "compId": "da-18-veigar-flora"},
  {"id": "DA_18_EmblemFloraFatalisAugment", "name": "치명적인 꽃 상징", "icon": "https://ap.tft.tools/img/items_s14/DA_18_EmblemFloraFatalisAugment.png", "games": 15316, "avgPlace": 4.36},
];

/** One line for held emblems whose item page had no Emblem-tab board. */
export function emblemGapLine(held: Readonly<Record<string, number>>): string {
  const names = emblems().filter((emblem) => !emblem.compId && (held[emblem.id] ?? 0) > 0).map((emblem) => emblem.name);
  if (names.length === 0) return "";
  return `${names.join(", ")}은 전용 덱이 없습니다.`;
}
