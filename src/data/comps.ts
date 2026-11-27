import type { Comp } from "./types.ts";

/**
 * Diamond+ Set 18 patch 18.7 clusters from the tactics.tools team composition page.
 * Read 2026-11-28 KST from https://tactics.tools/team-compositions
 * (feed https://api.tft.tools/team-compositions/1/16230).
 * Average place and game counts are that snapshot. They are not this lobby's win rate.
 */
export const META_SOURCE = {
  name: "tactics.tools",
  url: "https://tactics.tools/team-compositions",
  readOn: "2026-11-28",
  zone: "KST",
  patch: "18.7",
  setLabel: "세트 18",
} as const;

export const COMPS: readonly Comp[] = [
  {
    "id": "da-18-alune",
    "name": "선봉대 알룬",
    "pattern": "item-holder",
    "targetLevel": 8,
    "spikeLevel": 8,
    "avgPlace": 3.86,
    "games": 4469,
    "units": [
      "DA_18_Rakan",
      "DA_18_Diana",
      "DA_Fiddlesticks18",
      "DA_Sentinel18",
      "DA_18_Lillia",
      "DA_18_Morgana",
      "DA_18_Alune",
      "DA_Taric18"
    ],
    "carryId": "DA_18_Alune",
    "threeStar": [],
    "carryItems": [
      "DA_JeweledGauntlet",
      "DA_SpearOfShojin",
      "DA_ArchangelsStaff"
    ],
    "tankId": "DA_Sentinel18",
    "tankItems": [
      "DA_GargoyleStoneplate",
      "DA_ProtectorsVow"
    ]
  },
  {
    "id": "da-18-masteryi-ad",
    "name": "개화 마스터 이",
    "pattern": "reroll",
    "targetLevel": 8,
    "spikeLevel": 7,
    "avgPlace": 4.26,
    "games": 3486,
    "units": [
      "DA_18_Yorick",
      "DA_KogMaw18_AD",
      "DA_Krug18",
      "DA_18_MasterYi_AD",
      "DA_18_Rengar",
      "DA_Vi18",
      "DA_Nidalee18_AP",
      "DA_18_Sett"
    ],
    "carryId": "DA_18_MasterYi_AD",
    "threeStar": [
      "DA_18_MasterYi_AD",
      "DA_18_Rengar",
      "DA_Vi18"
    ],
    "carryItems": [
      "DA_EdgeOfNight",
      "DA_GuinsoosRageblade",
      "DA_Quicksilver"
    ],
    "tankId": "DA_Vi18",
    "tankItems": [
      "DA_GargoyleStoneplate",
      "DA_SpiritVisage"
    ]
  },
  {
    "id": "da-draven18",
    "name": "드레이븐 · 장로 드래곤",
    "pattern": "item-holder",
    "targetLevel": 8,
    "spikeLevel": 8,
    "avgPlace": 4.27,
    "games": 3807,
    "units": [
      "DA_Amumu18",
      "DA_Sentinel18",
      "DA_Draven18",
      "DA_18_ElderDragon",
      "DA_18_Ivern",
      "DA_18_Kennen",
      "DA_18_Maokai",
      "DA_Taric18"
    ],
    "carryId": "DA_Draven18",
    "threeStar": [],
    "carryItems": [
      "DA_GuinsoosRageblade",
      "DA_KrakensFury",
      "DA_InfinityEdge"
    ],
    "tankId": "DA_18_Maokai",
    "tankItems": [
      "DA_GargoyleStoneplate",
      "DA_WarmogsArmor"
    ]
  },
  {
    "id": "da-crimsonraptor18",
    "name": "협곡야수 어미 부리",
    "pattern": "reroll",
    "targetLevel": 8,
    "spikeLevel": 7,
    "avgPlace": 4.3,
    "games": 3777,
    "units": [
      "DA_18_Xayah",
      "DA_18_Alistar",
      "DA_18_Hecarim",
      "DA_Krug18",
      "DA_CrimsonRaptor18",
      "DA_Sentinel18",
      "DA_18_Aphelios",
      "DA_18_Zyra"
    ],
    "carryId": "DA_CrimsonRaptor18",
    "threeStar": [
      "DA_CrimsonRaptor18",
      "DA_18_Hecarim"
    ],
    "carryItems": [
      "DA_GuinsoosRageblade",
      "DA_HextechGunblade",
      "DA_TitansResolve"
    ],
    "tankId": "DA_18_Hecarim",
    "tankItems": [
      "DA_GargoyleStoneplate",
      "DA_ProtectorsVow"
    ]
  },
  {
    "id": "da-brambleback18",
    "name": "협곡야수 덩굴정령",
    "pattern": "item-holder",
    "targetLevel": 8,
    "spikeLevel": 7,
    "avgPlace": 4.45,
    "games": 4060,
    "units": [
      "DA_18_Sentry",
      "DA_Murkwolf18",
      "DA_Krug18",
      "DA_Sentinel18",
      "DA_Brambleback18",
      "DA_18_Sett",
      "DA_18_ElderDragon",
      "DA_Taric18"
    ],
    "carryId": "DA_Brambleback18",
    "threeStar": [],
    "carryItems": [
      "DA_GuinsoosRageblade",
      "DA_EdgeOfNight",
      "DA_Quicksilver"
    ],
    "tankId": "DA_Krug18",
    "tankItems": [
      "DA_GargoyleStoneplate",
      "DA_SpiritVisage"
    ]
  },
  {
    "id": "da-18-veigar",
    "name": "주문술사 베이가",
    "pattern": "reroll",
    "targetLevel": 8,
    "spikeLevel": 7,
    "avgPlace": 4.67,
    "games": 2820,
    "units": [
      "DA_18_Ornn",
      "DA_18_RekSai",
      "DA_18_Veigar",
      "DA_18_Alistar",
      "DA_18_LeBlanc",
      "DA_18_Cassiopeia",
      "DA_Fiddlesticks18",
      "DA_18_Soraka"
    ],
    "carryId": "DA_18_Veigar",
    "threeStar": [
      "DA_18_Veigar",
      "DA_18_Ornn",
      "DA_18_RekSai",
      "DA_18_Alistar",
      "DA_18_LeBlanc"
    ],
    "carryItems": [
      "DA_JeweledGauntlet",
      "DA_BlueBuff",
      "DA_HextechGunblade"
    ],
    "tankId": "DA_18_Ornn",
    "tankItems": [
      "DA_GargoyleStoneplate",
      "DA_WarmogsArmor"
    ]
  },
  {
    "id": "da-18-xayah",
    "name": "요정 자야",
    "pattern": "reroll",
    "targetLevel": 8,
    "spikeLevel": 7,
    "avgPlace": 4.74,
    "games": 1602,
    "units": [
      "DA_18_Leona",
      "DA_18_Rakan",
      "DA_18_Xayah",
      "DA_18_Kayle",
      "DA_18_Sejuani",
      "DA_18_Diana",
      "DA_18_Tristana",
      "DA_18_Lillia"
    ],
    "carryId": "DA_18_Xayah",
    "threeStar": [
      "DA_18_Xayah",
      "DA_18_Leona",
      "DA_18_Rakan",
      "DA_18_Kayle",
      "DA_18_Sejuani"
    ],
    "carryItems": [
      "DA_InfinityEdge",
      "DA_Deathblade",
      "DA_KrakensFury"
    ],
    "tankId": "DA_18_Rakan",
    "tankItems": [
      "DA_GargoyleStoneplate",
      "DA_ProtectorsVow"
    ]
  }
];

export function compById(id: string): Comp | null {
  return COMPS.find((comp) => comp.id === id) ?? null;
}
