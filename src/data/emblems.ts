import type { EmblemDef } from "./types.ts";

/**
 * Trait emblems on the 2026-11-28 KST team-comp page.
 * compId is the Emblem-tab board (spatComps, no extra trait) for that emblem.
 * Emblems with no such board stay selectable and do not point at a generic comp.
 */
export const EMBLEMS: readonly EmblemDef[] = [
  {"id": "DA_18_EmblemExecutioner", "name": "처형자 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_executioner.png", "games": 113, "avgPlace": 4.22, "compId": "da-18-azir-executioner"},
  {"id": "DA_18_EmblemElderwood", "name": "나무정령 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_elderwood.png", "games": 92, "avgPlace": 6.39, "compId": "da-18-ezreal-elderwood"},
  {"id": "DA_18_EmblemDefender", "name": "엄호대 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_defender.png", "games": 41140, "avgPlace": 4.24},
  {"id": "DA_18_EmblemInvoker", "name": "기원자 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_invoker.png", "games": 149, "avgPlace": 3.69, "compId": "da-18-alune-invoker"},
  {"id": "DA_18_EmblemFae", "name": "요정 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_fae.png", "games": 57225, "avgPlace": 4.34},
  {"id": "DA_18_EmblemSlayer", "name": "약탈자 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_ravager.png", "games": 32, "avgPlace": 3.48, "compId": "da-18-alune-slayer"},
  {"id": "DA_18_EmblemFloraFatalis", "name": "치명적인 꽃 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_florafatalis.png", "games": 30, "avgPlace": 3.07, "compId": "da-18-alune-flora"},
  {"id": "DA_18_EmblemSpellweaver", "name": "주문술사 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_spellweaver.png", "games": 33, "avgPlace": 3.3, "compId": "da-18-alune-spellweaver"},
  {"id": "DA_18_EmblemLunar", "name": "달빛 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_lunar.png", "games": 99, "avgPlace": 2.98, "compId": "da-18-alune-lunar"},
  {"id": "DA_18_EmblemBrawler", "name": "싸움꾼 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_brawler.png", "games": 75, "avgPlace": 4.19, "compId": "da-18-masteryi-ad-8b472e75"},
  {"id": "DA_18_EmblemBlackthorn", "name": "검은 가시 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_blackthorn.png", "games": 33299, "avgPlace": 4.53},
  {"id": "DA_18_EmblemVanguard", "name": "선봉대 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_vanguard.png", "games": 69, "avgPlace": 2.96, "compId": "da-18-alune-a88a8c48"},
  {"id": "DA_18_EmblemRapidfire", "name": "속사포 상징", "icon": "https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/traits/spatula/set18/tft18_emblem_rapidfire.png", "games": 48615, "avgPlace": 4.19},
];
