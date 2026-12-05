/**
 * One-star health and attack damage for the eight measured boards.
 * Star columns are not in these files. They are the published display rule:
 * health ×1.8 and ×1.8×1.8, attack damage ×1.5 and ×1.5×1.5, then Math.round.
 * TFT Codex rules, read 2026-12-05 KST: https://tftcodex.com/tools/rules.html
 * (two-star health 1.8×, three-star health 3.24×).
 * MetaTFT unit panel, fetched the same day:
 * https://www.metatft.com/assets/main-DNySpXXg.js
 * Codex Ahri, updated 5 Dec 2026 04:54 UTC, prints 850 / 1,530 / 2,754 and 40 / 60 / 90:
 * https://tftcodex.com/champions/ahri.html
 * That row matches DA_18_Ahri, not the set-19 Ahri record.
 * A stored 0 is not a body. Locke and Shyvana have health 0 in the set-19 file.
 */

export const UNIT_BODY_SOURCE = {
  set18: {
    name: "Community Dragon",
    url: "https://raw.communitydragon.org/latest/cdragon/tft/en_us.json",
    path: "sets['18'].champions[].stats",
    readOn: "2026-12-05",
    zone: "KST",
  },
  set19: {
    name: "tactics.tools",
    url: "https://ap.tft.tools/static/s19/data.js",
    path: "units[id].stats",
    readOn: "2026-12-05",
    zone: "KST",
  },
} as const;

export type UnitBody = {
  hp: number | null;
  damage: number | null;
  set: "18" | "19";
};

export const UNIT_BODIES: Readonly<Record<string, UnitBody>> = {
  DA_18_Sentry: { hp: 500, damage: 35, set: "18" },
  DA_Murkwolf18: { hp: 700, damage: 50, set: "18" },
  DA_Krug18: { hp: 1100, damage: 55, set: "18" },
  DA_Sentinel18: { hp: 1300, damage: 75, set: "18" },
  DA_Brambleback18: { hp: 1100, damage: 120, set: "18" },
  DA_18_ElderDragon: { hp: 1800, damage: 125, set: "18" },
  DA_18_Ivern: { hp: 1000, damage: 60, set: "18" },
  DA_Taric18: { hp: 1300, damage: 55, set: "18" },
  DA_18_Rakan: { hp: 700, damage: 45, set: "18" },
  DA_18_Yorick: { hp: 650, damage: 50, set: "18" },
  DA_Fiddlesticks18: { hp: 1000, damage: 50, set: "18" },
  DA_18_Ahri: { hp: 850, damage: 40, set: "18" },
  DA_18_Lillia: { hp: 1300, damage: 40, set: "18" },
  DA_18_Sett: { hp: 1200, damage: 80, set: "18" },
  DA_18_Zyra: { hp: 850, damage: 40, set: "18" },
  DA_18_Diana: { hp: 850, damage: 30, set: "18" },
  DA_18_Morgana: { hp: 1100, damage: 45, set: "18" },
  DA_18_Alune: { hp: 900, damage: 40, set: "18" },
  DA_Kobuko19: { hp: 700, damage: 65, set: "19" },
  DA_Ziggs19: { hp: 500, damage: 10, set: "19" },
  DA_Lulu19: { hp: 550, damage: 35, set: "19" },
  DA_Seraphine19_Indie: { hp: 700, damage: 30, set: "19" },
  DA_Tristana19: { hp: 550, damage: 45, set: "19" },
  DA_Swain19: { hp: 1100, damage: 40, set: "19" },
  DA_Garen19: { hp: 1300, damage: 60, set: "19" },
  DA_Teemo19: { hp: 900, damage: 55, set: "19" },
  DA_Bard19: { hp: 650, damage: 30, set: "19" },
  DA_Galio19: { hp: 1100, damage: 50, set: "19" },
  DA_Alistar19: { hp: 1400, damage: 60, set: "19" },
  DA_Aurora19: { hp: 850, damage: 35, set: "19" },
  DA_Locke19: { hp: null, damage: 10, set: "19" },
  DA_Mel19: { hp: 850, damage: 30, set: "19" },
  DA_Pyke19: { hp: 1200, damage: 70, set: "19" },
  DA_Lucian19: { hp: 550, damage: 30, set: "19" },
  DA_Nasus19: { hp: 950, damage: 50, set: "19" },
  DA_KSante19: { hp: 1100, damage: 50, set: "19" },
  DA_Jhin19: { hp: 804, damage: 30, set: "19" },
  DA_Thresh19: { hp: 1200, damage: 50, set: "19" },
  DA_Vladimir19: { hp: 1150, damage: 40, set: "19" },
  DA_Annie19: { hp: 900, damage: 50, set: "19" },
  DA_Braum19: { hp: 1100, damage: 55, set: "19" },
  DA_Jinx19: { hp: 850, damage: 55, set: "19" },
  DA_Shyvana19: { hp: null, damage: 55, set: "19" },
  DA_Yuumi19: { hp: 850, damage: 30, set: "19" },
  DA_Viego19: { hp: 850, damage: 55, set: "19" },
  DA_19_Ahri: { hp: 850, damage: 30, set: "19" },
  DA_Leona19: { hp: 1300, damage: 60, set: "19" },
};

export function starPoints(base: number | null, star: 1 | 2 | 3, kind: "hp" | "ad"): number | null {
  if (base == null) return null;
  const step = kind === "hp" ? 1.8 : 1.5;
  const factor = star === 1 ? 1 : star === 2 ? step : step * step;
  return Math.round(base * factor);
}
