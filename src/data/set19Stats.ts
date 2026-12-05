/**
 * One-star health, attack damage, and the published itemization role.
 * tactics.tools set 19 unit file, read 2026-12-05 KST:
 * https://ap.tft.tools/static/s19/data.js
 * A stored 0 is not a body. Tank is an itemization name containing "tank".
 * Dealer is assassin, fighter, caster, or marksman. Anything else is open.
 */
export type UnitRole = "tank" | "dealer" | "open";

export const SET19_STATS_SOURCE = {
  name: "tactics.tools",
  url: "https://ap.tft.tools/static/s19/data.js",
  path: "units[id].stats and units[id].itemization",
  readOn: "2026-12-05",
  zone: "KST",
} as const;

export const SET19_STATS: Readonly<Record<string, { hp: number | null; damage: number | null; role: UnitRole }>> = {
  "DA_Elise19": {
    "hp": 700,
    "damage": 50,
    "role": "tank"
  },
  "DA_Gnar19": {
    "hp": 500,
    "damage": 40,
    "role": "open"
  },
  "DA_Katarina19": {
    "hp": 650,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Kayn19": {
    "hp": 650,
    "damage": 42,
    "role": "dealer"
  },
  "DA_Kennen19": {
    "hp": 700,
    "damage": 45,
    "role": "tank"
  },
  "DA_Kobuko19": {
    "hp": 700,
    "damage": 65,
    "role": "tank"
  },
  "DA_Lillia19": {
    "hp": 700,
    "damage": 45,
    "role": "tank"
  },
  "DA_Neeko19": {
    "hp": 500,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Olaf19": {
    "hp": 650,
    "damage": 60,
    "role": "tank"
  },
  "DA_Sett19": {
    "hp": 700,
    "damage": 45,
    "role": "tank"
  },
  "DA_Taric19": {
    "hp": 700,
    "damage": 65,
    "role": "tank"
  },
  "DA_Varus19": {
    "hp": 500,
    "damage": 35,
    "role": "dealer"
  },
  "DA_Yunara19": {
    "hp": 500,
    "damage": 50,
    "role": "dealer"
  },
  "DA_Ziggs19": {
    "hp": 500,
    "damage": 10,
    "role": "dealer"
  },
  "DA_Zoe19": {
    "hp": 500,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Annie19": {
    "hp": 900,
    "damage": 50,
    "role": "tank"
  },
  "DA_Ashe19": {
    "hp": 550,
    "damage": 50,
    "role": "dealer"
  },
  "DA_Camille19": {
    "hp": 750,
    "damage": 45,
    "role": "dealer"
  },
  "DA_Ezreal19": {
    "hp": 550,
    "damage": 40,
    "role": "dealer"
  },
  "DA_Gragas19": {
    "hp": 950,
    "damage": 50,
    "role": "tank"
  },
  "DA_Illaoi19": {
    "hp": 950,
    "damage": 50,
    "role": "tank"
  },
  "DA_Jax19": {
    "hp": 750,
    "damage": 15,
    "role": "dealer"
  },
  "DA_Karthus19": {
    "hp": 550,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Lucian19": {
    "hp": 550,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Lulu19": {
    "hp": 550,
    "damage": 35,
    "role": "dealer"
  },
  "DA_Lux19": {
    "hp": 550,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Nasus19": {
    "hp": 950,
    "damage": 50,
    "role": "tank"
  },
  "DA_Qiyana19": {
    "hp": 750,
    "damage": 45,
    "role": "dealer"
  },
  "DA_RenataGlasc19": {
    "hp": 550,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Renekton19": {
    "hp": 950,
    "damage": 50,
    "role": "tank"
  },
  "DA_Samira19": {
    "hp": 550,
    "damage": 42,
    "role": "dealer"
  },
  "DA_Seraphine19_Indie": {
    "hp": 700,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Tristana19": {
    "hp": 550,
    "damage": 45,
    "role": "dealer"
  },
  "DA_Amumu19": {
    "hp": 1200,
    "damage": 50,
    "role": "tank"
  },
  "DA_Bard19": {
    "hp": 650,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Braum19": {
    "hp": 1100,
    "damage": 55,
    "role": "tank"
  },
  "DA_Briar19": {
    "hp": 850,
    "damage": 50,
    "role": "dealer"
  },
  "DA_Draven19": {
    "hp": 650,
    "damage": 45,
    "role": "dealer"
  },
  "DA_Ekko19": {
    "hp": 1100,
    "damage": 50,
    "role": "tank"
  },
  "DA_Evelynn19": {
    "hp": 850,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Galio19": {
    "hp": 1100,
    "damage": 50,
    "role": "tank"
  },
  "DA_KSante19": {
    "hp": 1100,
    "damage": 50,
    "role": "tank"
  },
  "DA_KaiSa19": {
    "hp": 650,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Malzahar19": {
    "hp": 800,
    "damage": 35,
    "role": "dealer"
  },
  "DA_Senna19": {
    "hp": 650,
    "damage": 55,
    "role": "dealer"
  },
  "DA_Swain19": {
    "hp": 1100,
    "damage": 40,
    "role": "tank"
  },
  "DA_Syndra19": {
    "hp": 650,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Tibbers19": {
    "hp": null,
    "damage": 50,
    "role": "tank"
  },
  "DA_Viego19": {
    "hp": 850,
    "damage": 55,
    "role": "dealer"
  },
  "DA_19_Ahri": {
    "hp": 850,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Alistar19": {
    "hp": 1400,
    "damage": 60,
    "role": "tank"
  },
  "DA_Alune19": {
    "hp": 800,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Aurora19": {
    "hp": 850,
    "damage": 35,
    "role": "dealer"
  },
  "DA_Garen19": {
    "hp": 1300,
    "damage": 60,
    "role": "tank"
  },
  "DA_Graves19": {
    "hp": 1100,
    "damage": 85,
    "role": "dealer"
  },
  "DA_Jhin19": {
    "hp": 804,
    "damage": 30,
    "role": "open"
  },
  "DA_Jinx19": {
    "hp": 850,
    "damage": 55,
    "role": "dealer"
  },
  "DA_Kayle19": {
    "hp": 850,
    "damage": 10,
    "role": "dealer"
  },
  "DA_Leona19": {
    "hp": 1300,
    "damage": 60,
    "role": "tank"
  },
  "DA_Locke19": {
    "hp": null,
    "damage": 10,
    "role": "dealer"
  },
  "DA_Mel19": {
    "hp": 850,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Shyvana19": {
    "hp": null,
    "damage": 55,
    "role": "tank"
  },
  "DA_Thresh19": {
    "hp": 1200,
    "damage": 50,
    "role": "tank"
  },
  "DA_Vayne19": {
    "hp": 850,
    "damage": 62,
    "role": "dealer"
  },
  "DA_Wukong19": {
    "hp": 1350,
    "damage": 60,
    "role": "tank"
  },
  "DA_Xayah19": {
    "hp": 850,
    "damage": 55,
    "role": "dealer"
  },
  "DA_Yasuo19": {
    "hp": 1100,
    "damage": 60,
    "role": "dealer"
  },
  "DA_Yone19": {
    "hp": 1150,
    "damage": 58,
    "role": "dealer"
  },
  "DA_Yorick19": {
    "hp": 1300,
    "damage": 65,
    "role": "tank"
  },
  "DA_Yuumi19": {
    "hp": 850,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Zac19": {
    "hp": 1300,
    "damage": 65,
    "role": "tank"
  },
  "DA_AkaliKDA19": {
    "hp": 1200,
    "damage": 60,
    "role": "dealer"
  },
  "DA_Akali_TrueDamage19": {
    "hp": 1200,
    "damage": 50,
    "role": "dealer"
  },
  "DA_Aphelios19": {
    "hp": 900,
    "damage": 60,
    "role": "dealer"
  },
  "DA_BaronNashor19": {
    "hp": 2500,
    "damage": 140,
    "role": "dealer"
  },
  "DA_DrMundo19": {
    "hp": 1300,
    "damage": 80,
    "role": "tank"
  },
  "DA_Gwen19": {
    "hp": 1200,
    "damage": 10,
    "role": "dealer"
  },
  "DA_Janna19": {
    "hp": 900,
    "damage": 35,
    "role": "dealer"
  },
  "DA_LeeSin19": {
    "hp": 1200,
    "damage": 60,
    "role": "dealer"
  },
  "DA_MissFortune19": {
    "hp": 900,
    "damage": 80,
    "role": "dealer"
  },
  "DA_Mordekaiser19": {
    "hp": 1200,
    "damage": 75,
    "role": "dealer"
  },
  "DA_Nidalee19": {
    "hp": 1200,
    "damage": 50,
    "role": "dealer"
  },
  "DA_Nunu19": {
    "hp": 1200,
    "damage": 15,
    "role": "open"
  },
  "DA_Pyke19": {
    "hp": 1200,
    "damage": 70,
    "role": "dealer"
  },
  "DA_Rakan19": {
    "hp": 1450,
    "damage": 65,
    "role": "dealer"
  },
  "DA_Rell19": {
    "hp": 1400,
    "damage": 50,
    "role": "tank"
  },
  "DA_Smeech19": {
    "hp": 1300,
    "damage": 70,
    "role": "open"
  },
  "DA_Sona19": {
    "hp": null,
    "damage": null,
    "role": "open"
  },
  "DA_Taliyah19": {
    "hp": 950,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Teemo19": {
    "hp": 900,
    "damage": 55,
    "role": "dealer"
  },
  "DA_TwistedFate19": {
    "hp": 900,
    "damage": 30,
    "role": "dealer"
  },
  "DA_Vi19": {
    "hp": 1200,
    "damage": 80,
    "role": "dealer"
  },
  "DA_Vladimir19": {
    "hp": 1150,
    "damage": 40,
    "role": "dealer"
  },
  "DA_Zeri19": {
    "hp": 900,
    "damage": 60,
    "role": "dealer"
  }
};
