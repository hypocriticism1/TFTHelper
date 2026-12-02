import type { GuideFinish } from "./published.ts";
import type { ShopAction } from "../search/buildupSim.ts";

/**
 * Finish lines read 2026-12-03 KST.
 * Hyperpop: https://blitz.gg/tft/comps/c_eytalwzf
 *   level 4 at 2-3, level 5 at 3-2 and slow roll, level 6 at 4-2, level 7 at 5-1.
 *   The win condition on that page is 3-star Ziggs.
 * Jhin: https://lum.gg/tft/team/jhin-classical
 *   level 8 at 4-2. Updated Dec 3, 2026.
 * Ahri: https://lum.gg/tft/team/ahri-choreographer
 *   level 8 at 4-2. Updated Dec 3, 2026.
 * Jinx Jazz (https://lum.gg/tft/team/jinx-jazz) also says level 8 at 4-2,
 * and that carry is an unlock with no shop rate, so it has no stored path.
 */
export const SET19_FINISHES: readonly GuideFinish[] = [
  {
    compId: "s19-hyperpop-ziggs",
    stage: "5-1",
    level: 7,
    carryCopies: 9,
    minGold: 0,
    url: "https://blitz.gg/tft/comps/c_eytalwzf",
    readOn: "2026-12-03",
    text: "5-1에 7레벨과 3성 직스",
  },
  {
    compId: "s19-classical-jhin",
    stage: "4-2",
    level: 8,
    carryCopies: 1,
    minGold: 0,
    url: "https://lum.gg/tft/team/jhin-classical",
    readOn: "2026-12-03",
    text: "4-2에 8레벨과 진",
  },
  {
    compId: "s19-choreographer-ahri",
    stage: "4-2",
    level: 8,
    carryCopies: 1,
    minGold: 0,
    url: "https://lum.gg/tft/team/ahri-choreographer",
    readOn: "2026-12-03",
    text: "4-2에 8레벨과 아리",
  },
];

/** Level rounds named on those pages. Unlisted rounds stay on 50-gold interest until the search moves them. */
export const SET19_MARKS: Readonly<Record<string, Readonly<Record<string, ShopAction>>>> = {
  "s19-hyperpop-ziggs": {
    "2-3": "level",
    "3-2": "level",
    "3-3": "reroll",
    "3-5": "reroll",
    "3-6": "reroll",
    "3-7": "reroll",
    "4-1": "reroll",
    "4-2": "level",
    "5-1": "level",
  },
  "s19-classical-jhin": {
    "2-5": "level",
    "3-2": "level",
    "3-6": "level",
    "4-2": "level",
  },
  "s19-choreographer-ahri": {
    "2-5": "level",
    "3-2": "level",
    "3-6": "level",
    "4-2": "level",
  },
};

/**
 * Units whose data.js unlock text says they are not in the opening shop.
 * Read 2026-12-03 KST from https://ap.tft.tools/static/s19/data.js
 * No per-shop unlock rate was on that page, so the shop roll does not include them.
 */
export const SET19_UNLOCKS: readonly string[] = [
  "DA_AkaliKDA19",
  "DA_Akali_TrueDamage19",
  "DA_Alistar19",
  "DA_Alune19",
  "DA_Aphelios19",
  "DA_Ashe19",
  "DA_BaronNashor19",
  "DA_Evelynn19",
  "DA_Gwen19",
  "DA_Janna19",
  "DA_Jinx19",
  "DA_Kayle19",
  "DA_Kobuko19",
  "DA_LeeSin19",
  "DA_Lulu19",
  "DA_Mordekaiser19",
  "DA_Pyke19",
  "DA_Rakan19",
  "DA_Samira19",
  "DA_Seraphine19_Indie",
  "DA_Smeech19",
  "DA_Sona19",
  "DA_Taliyah19",
  "DA_Teemo19",
  "DA_Thresh19",
  "DA_Tibbers19",
  "DA_Tristana19",
  "DA_Vayne19",
  "DA_Vladimir19",
  "DA_Wukong19",
  "DA_Yasuo19",
  "DA_Zac19",
];
