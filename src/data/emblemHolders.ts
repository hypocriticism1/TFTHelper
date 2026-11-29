/**
 * Which units an emblem is played on.
 * Read 2026-11-29 KST from the tactics.tools item table
 * (page https://tactics.tools/items/{id},
 * feed https://d3.tft.tools/stats2/item/1100/{id}/16230/1).
 * Rows are that feed's units array, most-played first.
 * A specialized board uses the first row whose unit is on that board.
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

export type EmblemHolderRow = {
  unitId: string;
  count: number;
  place: number;
  page?: string;
};

export const EMBLEM_HOLDERS: Readonly<Record<string, readonly EmblemHolderRow[]>> = {
  "DA_18_EmblemBlackthorn": [
    {
      "unitId": "DA_18_Zyra",
      "count": 5656,
      "place": 4.67
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 3212,
      "place": 4.61
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 2141,
      "place": 3.92
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 1750,
      "place": 4.51
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 1445,
      "place": 4.26
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 1292,
      "place": 4.55
    },
    {
      "unitId": "DA_Amumu18",
      "count": 1179,
      "place": 4.44
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 1179,
      "place": 4.59
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 1128,
      "place": 4.37
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 994,
      "place": 4.08
    },
    {
      "unitId": "DA_18_Alune",
      "count": 901,
      "place": 3.54
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 900,
      "place": 4.51
    },
    {
      "unitId": "DA_18_Sett",
      "count": 836,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 833,
      "place": 4.58
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 767,
      "place": 4.49
    },
    {
      "unitId": "DA_18_Diana",
      "count": 766,
      "place": 4.85
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 738,
      "place": 4.54
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 736,
      "place": 5.22
    },
    {
      "unitId": "DA_Krug18",
      "count": 730,
      "place": 4.74
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 657,
      "place": 4.61
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 616,
      "place": 3.93
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 592,
      "place": 4.89
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 588,
      "place": 4.57
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 523,
      "place": 4.59
    },
    {
      "unitId": "DA_Taric18",
      "count": 497,
      "place": 3.79
    },
    {
      "unitId": "DA_Vi18",
      "count": 483,
      "place": 5
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 479,
      "place": 4.24
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 479,
      "place": 4.47
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 456,
      "place": 4.31
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 392,
      "place": 4.59
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 345,
      "place": 4.87
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 265,
      "place": 4.85
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 261,
      "place": 4.98
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 221,
      "place": 5.06
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 218,
      "place": 4.68
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 218,
      "place": 4.97
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 212,
      "place": 5.07
    },
    {
      "unitId": "DA_Karma18",
      "count": 211,
      "place": 4.44
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 179,
      "place": 4.49
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 178,
      "place": 4.52
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 166,
      "place": 4.27
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 159,
      "place": 4.7
    },
    {
      "unitId": "DA_18_Elise",
      "count": 157,
      "place": 5.97
    },
    {
      "unitId": "DA_18_Leona",
      "count": 148,
      "place": 4.35
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 125,
      "place": 3.64
    },
    {
      "unitId": "DA_18_Shen",
      "count": 125,
      "place": 5.26
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 123,
      "place": 4.74
    },
    {
      "unitId": "DA_Draven18",
      "count": 115,
      "place": 5.25
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 103,
      "place": 5.08
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 101,
      "place": 5.31
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 92,
      "place": 4.9
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 81,
      "place": 4.89
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 74,
      "place": 3.69
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 72,
      "place": 4.36
    },
    {
      "unitId": "DA_18_Camille",
      "count": 67,
      "place": 6.3
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 58,
      "place": 3.45
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 55,
      "place": 3.44
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 52,
      "place": 3.46
    },
    {
      "unitId": "DA_18_Varus",
      "count": 49,
      "place": 5.59
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 44,
      "place": 6.23
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 40,
      "place": 3.33
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 40,
      "place": 5.23
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 36,
      "place": 4.47
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 33,
      "place": 4.3
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 33,
      "place": 5.12
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 31,
      "place": 4.97
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 20,
      "place": 3.15
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 14,
      "place": 6.21
    }
  ],
  "DA_18_EmblemBlossom": [
    {
      "unitId": "DA_18_Sivir",
      "count": 3945,
      "place": 4.23
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 2940,
      "place": 4.56
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 2841,
      "place": 4.54
    },
    {
      "unitId": "DA_18_Alune",
      "count": 2151,
      "place": 4.16
    },
    {
      "unitId": "DA_Vi18",
      "count": 1972,
      "place": 4.58
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 1962,
      "place": 3.85
    },
    {
      "unitId": "DA_Krug18",
      "count": 1591,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 1571,
      "place": 3.85
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 1440,
      "place": 4.26
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 1427,
      "place": 4.65
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 1395,
      "place": 4.5
    },
    {
      "unitId": "DA_Amumu18",
      "count": 1336,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 1332,
      "place": 3.81
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 1163,
      "place": 4.68
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 1135,
      "place": 4.79
    },
    {
      "unitId": "DA_Taric18",
      "count": 1088,
      "place": 3.71
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 1088,
      "place": 4.33
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 1060,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 869,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Azir",
      "count": 734,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Diana",
      "count": 621,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 533,
      "place": 4.02
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 528,
      "place": 4.56
    },
    {
      "unitId": "DA_18_Leona",
      "count": 492,
      "place": 4.7
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 426,
      "place": 5.21
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 331,
      "place": 4.77
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 316,
      "place": 4.71
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 309,
      "place": 3.18
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 307,
      "place": 5.03
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 292,
      "place": 4.74
    },
    {
      "unitId": "DA_Draven18",
      "count": 285,
      "place": 4.32
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 282,
      "place": 5.34
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 275,
      "place": 4.96
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 272,
      "place": 4.4
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 199,
      "place": 4.67
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 193,
      "place": 5.08
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 154,
      "place": 3.51
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 150,
      "place": 4.94
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 148,
      "place": 4.74
    },
    {
      "unitId": "DA_18_Shen",
      "count": 136,
      "place": 4.9
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 135,
      "place": 4.64
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 133,
      "place": 4.88
    },
    {
      "unitId": "DA_18_Elise",
      "count": 132,
      "place": 6.13
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 125,
      "place": 3.67
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 119,
      "place": 5.34
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 118,
      "place": 5.07
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 117,
      "place": 3.89
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 117,
      "place": 5.3
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 108,
      "place": 5
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 91,
      "place": 3.6
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 81,
      "place": 5.02
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 74,
      "place": 3.15
    },
    {
      "unitId": "DA_18_Varus",
      "count": 72,
      "place": 5.42
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 72,
      "place": 5.81
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 70,
      "place": 4.17
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 68,
      "place": 5.44
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 62,
      "place": 5.66
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 58,
      "place": 4.62
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 55,
      "place": 4.4
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 50,
      "place": 6.52
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 49,
      "place": 4.86
    },
    {
      "unitId": "DA_18_Camille",
      "count": 45,
      "place": 6.69
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 41,
      "place": 5.15
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 40,
      "place": 5.8
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 39,
      "place": 3.51
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 39,
      "place": 5.46
    }
  ],
  "DA_18_EmblemBrawler": [
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 26081,
      "place": 4.08
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 8089,
      "place": 3.94
    },
    {
      "unitId": "DA_Vi18",
      "count": 4730,
      "place": 3.71
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 4052,
      "place": 3.98
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 3604,
      "place": 3.54
    },
    {
      "unitId": "DA_Taric18",
      "count": 3185,
      "place": 3.28
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 3091,
      "place": 4
    },
    {
      "unitId": "DA_Amumu18",
      "count": 2710,
      "place": 4.04
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 2518,
      "place": 4.21
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 2133,
      "place": 4.29
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 1827,
      "place": 4.21
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 1434,
      "place": 4.44
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 1283,
      "place": 4.36
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 1268,
      "place": 4.18
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 1210,
      "place": 4.26
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 1208,
      "place": 4.06
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 1090,
      "place": 3.63
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 876,
      "place": 4.4
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 783,
      "place": 3.76
    },
    {
      "unitId": "DA_18_Diana",
      "count": 703,
      "place": 4.44
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 429,
      "place": 4.31
    },
    {
      "unitId": "DA_18_Elise",
      "count": 349,
      "place": 5.76
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 343,
      "place": 4.61
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 324,
      "place": 4.87
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 318,
      "place": 4.43
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 302,
      "place": 3.64
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 214,
      "place": 4.41
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 213,
      "place": 4.57
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 210,
      "place": 4.2
    },
    {
      "unitId": "DA_18_Leona",
      "count": 198,
      "place": 4.35
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 195,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Shen",
      "count": 163,
      "place": 4.79
    },
    {
      "unitId": "DA_18_Azir",
      "count": 162,
      "place": 4.46
    },
    {
      "unitId": "DA_Draven18",
      "count": 137,
      "place": 4.36
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 135,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 131,
      "place": 4.21
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 108,
      "place": 5.4
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 89,
      "place": 3.98
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 87,
      "place": 4.57
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 74,
      "place": 5.36
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 72,
      "place": 5.01
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 68,
      "place": 4.09
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 67,
      "place": 5.36
    },
    {
      "unitId": "DA_18_Camille",
      "count": 63,
      "place": 6.44
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 57,
      "place": 4.68
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 52,
      "place": 4.52
    },
    {
      "unitId": "DA_18_Alune",
      "count": 46,
      "place": 4.26
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 40,
      "place": 5.28
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 36,
      "place": 6.31
    },
    {
      "unitId": "DA_Karma18",
      "count": 34,
      "place": 4.24
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 34,
      "place": 4.71
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 32,
      "place": 3.56
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 28,
      "place": 4.46
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 28,
      "place": 4.61
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 20,
      "place": 3.05
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 20,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Varus",
      "count": 19,
      "place": 6.05
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 18,
      "place": 3.67
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 15,
      "place": 5.73
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 13,
      "place": 4.92
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 12,
      "place": 3.58
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 8,
      "place": 2.5
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 6,
      "place": 1.67
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 4,
      "place": 3.75
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 2,
      "place": 3
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 2,
      "place": 4
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 1,
      "place": 7
    }
  ],
  "DA_18_EmblemCoven": [
    {
      "unitId": "DA_18_Diana",
      "count": 2447,
      "place": 5
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 1884,
      "place": 4.97
    },
    {
      "unitId": "DA_Taric18",
      "count": 1104,
      "place": 4.3
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 1084,
      "place": 5.4
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 993,
      "place": 5.61
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 959,
      "place": 5.28
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 717,
      "place": 5.01
    },
    {
      "unitId": "DA_Amumu18",
      "count": 669,
      "place": 4.8
    },
    {
      "unitId": "DA_Vi18",
      "count": 619,
      "place": 5.39
    },
    {
      "unitId": "DA_Krug18",
      "count": 588,
      "place": 5.02
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 498,
      "place": 4.74
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 449,
      "place": 5.01
    },
    {
      "unitId": "DA_18_Sett",
      "count": 389,
      "place": 5.36
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 358,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 308,
      "place": 5.27
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 255,
      "place": 5.09
    },
    {
      "unitId": "DA_18_Shen",
      "count": 255,
      "place": 5.11
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 230,
      "place": 4.95
    },
    {
      "unitId": "DA_18_Alune",
      "count": 201,
      "place": 4.44
    },
    {
      "unitId": "DA_18_Leona",
      "count": 162,
      "place": 5.14
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 147,
      "place": 5.55
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 130,
      "place": 5.05
    },
    {
      "unitId": "DA_Karma18",
      "count": 130,
      "place": 5.31
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 125,
      "place": 5.56
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 124,
      "place": 5.62
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 119,
      "place": 5.76
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 118,
      "place": 5.45
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 110,
      "place": 5.38
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 101,
      "place": 5.46
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 98,
      "place": 5.76
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 86,
      "place": 6.24
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 85,
      "place": 5.73
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 83,
      "place": 4.96
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 73,
      "place": 5.52
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 72,
      "place": 5.5
    },
    {
      "unitId": "DA_18_Azir",
      "count": 61,
      "place": 5.44
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 56,
      "place": 5.77
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 52,
      "place": 5.98
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 50,
      "place": 6.52
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 45,
      "place": 6.07
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 39,
      "place": 5.49
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 39,
      "place": 5.95
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 39,
      "place": 6.03
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 38,
      "place": 5.37
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 38,
      "place": 5.71
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 34,
      "place": 4.91
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 33,
      "place": 5.52
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 33,
      "place": 6.27
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 32,
      "place": 6.38
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 30,
      "place": 5.3
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 29,
      "place": 3.66
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 29,
      "place": 3.97
    },
    {
      "unitId": "DA_18_Varus",
      "count": 28,
      "place": 4.89
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 22,
      "place": 5.91
    },
    {
      "unitId": "DA_Draven18",
      "count": 21,
      "place": 5.67
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 20,
      "place": 4.4
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 18,
      "place": 5.44
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 17,
      "place": 5.94
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 14,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 12,
      "place": 4.33
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 10,
      "place": 4.5
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 10,
      "place": 4.8
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 9,
      "place": 5.44
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 9,
      "place": 6.67
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 8,
      "place": 5.25
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 7,
      "place": 2.71
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 4,
      "place": 4
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 1,
      "place": 1
    }
  ],
  "DA_18_EmblemDefender": [
    {
      "unitId": "DA_18_Rengar",
      "count": 10531,
      "place": 4.21
    },
    {
      "unitId": "DA_Amumu18",
      "count": 3126,
      "place": 4.16
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 2990,
      "place": 4.3
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 2536,
      "place": 4.28
    },
    {
      "unitId": "DA_Taric18",
      "count": 2303,
      "place": 3.52
    },
    {
      "unitId": "DA_18_Sett",
      "count": 1811,
      "place": 4.43
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 1756,
      "place": 3.95
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 1607,
      "place": 4.12
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 1571,
      "place": 3.94
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 1514,
      "place": 3.68
    },
    {
      "unitId": "DA_Vi18",
      "count": 1470,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 1466,
      "place": 3.7
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 1130,
      "place": 4.54
    },
    {
      "unitId": "DA_18_Diana",
      "count": 928,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 831,
      "place": 4.81
    },
    {
      "unitId": "DA_Krug18",
      "count": 796,
      "place": 4.36
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 659,
      "place": 4.16
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 655,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 564,
      "place": 3.79
    },
    {
      "unitId": "DA_18_Elise",
      "count": 431,
      "place": 5.66
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 307,
      "place": 4.34
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 302,
      "place": 4.46
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 267,
      "place": 4.97
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 263,
      "place": 4.62
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 242,
      "place": 4.95
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 230,
      "place": 4.54
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 217,
      "place": 4.86
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 191,
      "place": 4.32
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 176,
      "place": 4.88
    },
    {
      "unitId": "DA_18_Alune",
      "count": 172,
      "place": 3.86
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 156,
      "place": 4.72
    },
    {
      "unitId": "DA_18_Azir",
      "count": 155,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Camille",
      "count": 154,
      "place": 5.39
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 153,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 152,
      "place": 4.42
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 147,
      "place": 4.87
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 142,
      "place": 4.61
    },
    {
      "unitId": "DA_Draven18",
      "count": 130,
      "place": 4.65
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 129,
      "place": 4.47
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 120,
      "place": 4.15
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 114,
      "place": 4.76
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 113,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 102,
      "place": 4.89
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 100,
      "place": 4.52
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 91,
      "place": 2.88
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 91,
      "place": 5.58
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 86,
      "place": 4.1
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 78,
      "place": 4.53
    },
    {
      "unitId": "DA_18_Varus",
      "count": 63,
      "place": 5.05
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 63,
      "place": 5.25
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 52,
      "place": 4.81
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 46,
      "place": 4.83
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 45,
      "place": 5.13
    },
    {
      "unitId": "DA_Karma18",
      "count": 33,
      "place": 5.03
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 32,
      "place": 3.25
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 27,
      "place": 3.3
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 20,
      "place": 3.55
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 20,
      "place": 6.95
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 18,
      "place": 4.06
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 16,
      "place": 3.88
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 14,
      "place": 4
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 13,
      "place": 2.54
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 11,
      "place": 2.82
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 11,
      "place": 4.36
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 9,
      "place": 3.22
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 8,
      "place": 5.75
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 7,
      "place": 5.86
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 6,
      "place": 7
    }
  ],
  "DA_18_EmblemElderwood": [
    {
      "unitId": "DA_18_Aphelios",
      "count": 26321,
      "place": 4.32
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 14913,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 14435,
      "place": 4.25
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 8955,
      "place": 3.74
    },
    {
      "unitId": "DA_Draven18",
      "count": 7812,
      "place": 3.8
    },
    {
      "unitId": "DA_Taric18",
      "count": 7000,
      "place": 3.53
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 5343,
      "place": 4.43
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 3384,
      "place": 4.35
    },
    {
      "unitId": "DA_18_Diana",
      "count": 3255,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 2311,
      "place": 4.36
    },
    {
      "unitId": "DA_18_Alune",
      "count": 2279,
      "place": 3.83
    },
    {
      "unitId": "DA_Amumu18",
      "count": 2017,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Sett",
      "count": 1579,
      "place": 4.75
    },
    {
      "unitId": "DA_Krug18",
      "count": 1074,
      "place": 4.29
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 1013,
      "place": 4.78
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 868,
      "place": 4.31
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 662,
      "place": 3.92
    },
    {
      "unitId": "DA_Vi18",
      "count": 627,
      "place": 4.69
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 578,
      "place": 4.37
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 560,
      "place": 5.11
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 511,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 495,
      "place": 4.6
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 420,
      "place": 4.19
    },
    {
      "unitId": "DA_18_Leona",
      "count": 387,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 385,
      "place": 4.41
    },
    {
      "unitId": "DA_18_Shen",
      "count": 366,
      "place": 5.04
    },
    {
      "unitId": "DA_18_Azir",
      "count": 358,
      "place": 4.78
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 347,
      "place": 4.91
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 345,
      "place": 4.73
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 342,
      "place": 4.5
    },
    {
      "unitId": "DA_18_Elise",
      "count": 319,
      "place": 5.76
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 315,
      "place": 4.52
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 303,
      "place": 4.45
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 285,
      "place": 4.56
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 264,
      "place": 5.01
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 246,
      "place": 3.36
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 197,
      "place": 4.96
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 196,
      "place": 4.56
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 191,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Varus",
      "count": 191,
      "place": 5.65
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 185,
      "place": 4.77
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 161,
      "place": 4.37
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 159,
      "place": 4.74
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 151,
      "place": 4.46
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 145,
      "place": 4.7
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 140,
      "place": 4.93
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 132,
      "place": 3.6
    },
    {
      "unitId": "DA_Karma18",
      "count": 120,
      "place": 4.65
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 105,
      "place": 5.3
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 94,
      "place": 4.41
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 89,
      "place": 4.07
    },
    {
      "unitId": "DA_18_Camille",
      "count": 82,
      "place": 5.46
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 78,
      "place": 4.69
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 68,
      "place": 4.85
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 53,
      "place": 5.91
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 51,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 51,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 47,
      "place": 4.49
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 46,
      "place": 3.89
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 42,
      "place": 6.38
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 27,
      "place": 4.63
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 26,
      "place": 4.12
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 26,
      "place": 5.12
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 16,
      "place": 5.06
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 12,
      "place": 5.58
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 11,
      "place": 3.64
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 1,
      "place": 5
    }
  ],
  "DA_18_EmblemExecutioner": [
    {
      "unitId": "DA_Karma18",
      "count": 30290,
      "place": 4.11
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 21109,
      "place": 4.26
    },
    {
      "unitId": "DA_Draven18",
      "count": 14032,
      "place": 4.13
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 8994,
      "place": 4.52
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 4966,
      "place": 4.01
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 4225,
      "place": 4.57
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 3215,
      "place": 3.95
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 3200,
      "place": 4.61
    },
    {
      "unitId": "DA_18_Alune",
      "count": 2253,
      "place": 4.04
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 1923,
      "place": 4.71
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 1759,
      "place": 4.25
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 1471,
      "place": 3.62
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 1304,
      "place": 4.83
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 1300,
      "place": 3.35
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 1242,
      "place": 4.72
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 1142,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Diana",
      "count": 959,
      "place": 4.67
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 916,
      "place": 2.56
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 908,
      "place": 5.01
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 821,
      "place": 4.96
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 732,
      "place": 5.17
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 685,
      "place": 3.51
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 625,
      "place": 4.96
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 595,
      "place": 5.12
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 538,
      "place": 4.97
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 529,
      "place": 4.96
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 506,
      "place": 4.5
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 406,
      "place": 3.33
    },
    {
      "unitId": "DA_Amumu18",
      "count": 324,
      "place": 4.72
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 281,
      "place": 4.32
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 277,
      "place": 4.84
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 276,
      "place": 3.42
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 259,
      "place": 4.97
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 255,
      "place": 3.71
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 241,
      "place": 4.9
    },
    {
      "unitId": "DA_18_Varus",
      "count": 232,
      "place": 5.77
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 227,
      "place": 3.49
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 215,
      "place": 4.93
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 187,
      "place": 3.9
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 178,
      "place": 5.12
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 167,
      "place": 6.92
    },
    {
      "unitId": "DA_Vi18",
      "count": 141,
      "place": 5.14
    },
    {
      "unitId": "DA_18_Sett",
      "count": 136,
      "place": 4.73
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 124,
      "place": 5.45
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 120,
      "place": 5.86
    },
    {
      "unitId": "DA_Taric18",
      "count": 117,
      "place": 4.21
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 114,
      "place": 4.77
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 110,
      "place": 5.14
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 107,
      "place": 4.34
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 103,
      "place": 2.72
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 103,
      "place": 4.32
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 102,
      "place": 6.8
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 94,
      "place": 4.78
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 82,
      "place": 5.1
    },
    {
      "unitId": "DA_Krug18",
      "count": 71,
      "place": 4.83
    },
    {
      "unitId": "DA_18_Leona",
      "count": 68,
      "place": 4.78
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 66,
      "place": 5.27
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 65,
      "place": 5.37
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 65,
      "place": 5.63
    },
    {
      "unitId": "DA_18_Shen",
      "count": 64,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 58,
      "place": 5.69
    },
    {
      "unitId": "DA_18_Camille",
      "count": 52,
      "place": 6.58
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 42,
      "place": 5.24
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 36,
      "place": 5.14
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 34,
      "place": 4.44
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 30,
      "place": 5.47
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 30,
      "place": 5.6
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 28,
      "place": 5.07
    },
    {
      "unitId": "DA_18_Elise",
      "count": 22,
      "place": 6.77
    }
  ],
  "DA_18_EmblemFae": [
    {
      "unitId": "DA_18_Sivir",
      "count": 19992,
      "place": 4.26
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 7879,
      "place": 4.41
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 5075,
      "place": 4.26
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 3009,
      "place": 4.01
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 2981,
      "place": 4.22
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 2140,
      "place": 3.87
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 1865,
      "place": 4.39
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 1112,
      "place": 4.54
    },
    {
      "unitId": "DA_Draven18",
      "count": 1111,
      "place": 4.33
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 1052,
      "place": 3.99
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 1015,
      "place": 3.57
    },
    {
      "unitId": "DA_Vi18",
      "count": 886,
      "place": 4.95
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 858,
      "place": 4.19
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 758,
      "place": 4.57
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 704,
      "place": 4.15
    },
    {
      "unitId": "DA_18_Alune",
      "count": 698,
      "place": 3.82
    },
    {
      "unitId": "DA_Taric18",
      "count": 629,
      "place": 3.54
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 603,
      "place": 4.65
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 597,
      "place": 4.94
    },
    {
      "unitId": "DA_18_Diana",
      "count": 553,
      "place": 4.62
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 551,
      "place": 4.56
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 544,
      "place": 4.71
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 535,
      "place": 4.45
    },
    {
      "unitId": "DA_Amumu18",
      "count": 502,
      "place": 4.34
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 431,
      "place": 4.16
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 431,
      "place": 4.3
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 382,
      "place": 4.81
    },
    {
      "unitId": "DA_18_Elise",
      "count": 354,
      "place": 5.59
    },
    {
      "unitId": "DA_18_Sett",
      "count": 352,
      "place": 4.51
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 348,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Azir",
      "count": 313,
      "place": 5.09
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 282,
      "place": 5.1
    },
    {
      "unitId": "DA_18_Leona",
      "count": 267,
      "place": 4.74
    },
    {
      "unitId": "DA_Krug18",
      "count": 264,
      "place": 4.24
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 258,
      "place": 3.07
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 257,
      "place": 4.88
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 256,
      "place": 5.17
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 248,
      "place": 5.85
    },
    {
      "unitId": "DA_18_Varus",
      "count": 225,
      "place": 5.03
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 208,
      "place": 4.67
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 181,
      "place": 4.8
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 161,
      "place": 5.04
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 137,
      "place": 4.34
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 137,
      "place": 5.08
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 131,
      "place": 3.46
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 128,
      "place": 5.49
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 127,
      "place": 3.93
    },
    {
      "unitId": "DA_Karma18",
      "count": 121,
      "place": 5.2
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 121,
      "place": 5.23
    },
    {
      "unitId": "DA_18_Shen",
      "count": 116,
      "place": 5.12
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 107,
      "place": 5.67
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 92,
      "place": 4.73
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 90,
      "place": 4.72
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 83,
      "place": 3.57
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 79,
      "place": 5.42
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 77,
      "place": 5.56
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 75,
      "place": 4.48
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 64,
      "place": 2.78
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 63,
      "place": 4.63
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 60,
      "place": 3.17
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 60,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Camille",
      "count": 52,
      "place": 5.92
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 49,
      "place": 3.65
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 46,
      "place": 4
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 43,
      "place": 5.33
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 38,
      "place": 4.21
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 38,
      "place": 5.82
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 36,
      "place": 4.39
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 23,
      "place": 4.7
    }
  ],
  "DA_18_EmblemFloraFatalis": [
    {
      "unitId": "DA_18_Zyra",
      "count": 3840,
      "place": 4.49
    },
    {
      "unitId": "DA_18_Alune",
      "count": 2720,
      "place": 3.78
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 2448,
      "place": 4.58
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 2337,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 2240,
      "place": 3.5
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 2116,
      "place": 4.78
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 2102,
      "place": 3.7
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 2079,
      "place": 4.6
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 1655,
      "place": 4.63
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 1148,
      "place": 4.23
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 1030,
      "place": 4.33
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 819,
      "place": 4.06
    },
    {
      "unitId": "DA_18_Azir",
      "count": 721,
      "place": 4.81
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 645,
      "place": 4.32
    },
    {
      "unitId": "DA_Karma18",
      "count": 580,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 541,
      "place": 4.4
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 530,
      "place": 3.9
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 522,
      "place": 4.63
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 434,
      "place": 4.65
    },
    {
      "unitId": "DA_18_Diana",
      "count": 387,
      "place": 4.65
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 386,
      "place": 3.34
    },
    {
      "unitId": "DA_Taric18",
      "count": 378,
      "place": 3.72
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 365,
      "place": 4.06
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 297,
      "place": 2.82
    },
    {
      "unitId": "DA_Amumu18",
      "count": 285,
      "place": 4.53
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 271,
      "place": 4.75
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 266,
      "place": 4.65
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 246,
      "place": 5.26
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 226,
      "place": 3.68
    },
    {
      "unitId": "DA_Vi18",
      "count": 212,
      "place": 5.08
    },
    {
      "unitId": "DA_18_Sett",
      "count": 209,
      "place": 4.42
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 200,
      "place": 4.5
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 187,
      "place": 3
    },
    {
      "unitId": "DA_Krug18",
      "count": 170,
      "place": 4.23
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 164,
      "place": 3.58
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 162,
      "place": 4.28
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 158,
      "place": 3.49
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 145,
      "place": 4.28
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 134,
      "place": 5.11
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 127,
      "place": 4.78
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 123,
      "place": 4.34
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 118,
      "place": 4.12
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 115,
      "place": 3.24
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 114,
      "place": 4.91
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 106,
      "place": 4.08
    },
    {
      "unitId": "DA_18_Varus",
      "count": 98,
      "place": 5.27
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 95,
      "place": 4.16
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 89,
      "place": 5.18
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 89,
      "place": 5.19
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 70,
      "place": 4.43
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 70,
      "place": 5.34
    },
    {
      "unitId": "DA_18_Shen",
      "count": 67,
      "place": 4.19
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 65,
      "place": 3.83
    },
    {
      "unitId": "DA_Draven18",
      "count": 64,
      "place": 5.25
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 62,
      "place": 4.06
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 60,
      "place": 4.35
    },
    {
      "unitId": "DA_18_Elise",
      "count": 58,
      "place": 6.09
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 53,
      "place": 4.57
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 50,
      "place": 5
    },
    {
      "unitId": "DA_18_Leona",
      "count": 44,
      "place": 4.34
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 43,
      "place": 3.09
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 41,
      "place": 5.32
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 38,
      "place": 4.89
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 37,
      "place": 5.59
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 36,
      "place": 4.31
    },
    {
      "unitId": "DA_18_Camille",
      "count": 33,
      "place": 5.88
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 26,
      "place": 4.65
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 26,
      "place": 5.38
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 21,
      "place": 5.57
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 20,
      "place": 3.65
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 20,
      "place": 5.15
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 17,
      "place": 6.76
    }
  ],
  "DA_18_EmblemFloraFatalisAugment": [
    {
      "unitId": "DA_18_Veigar",
      "count": 7584,
      "place": 4.13
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 1936,
      "place": 4.67
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 1370,
      "place": 4.77
    },
    {
      "unitId": "DA_18_Alune",
      "count": 750,
      "place": 4.06
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 718,
      "place": 4.65
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 590,
      "place": 4.14
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 488,
      "place": 4.81
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 370,
      "place": 4.8
    },
    {
      "unitId": "DA_Karma18",
      "count": 316,
      "place": 4.1
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 227,
      "place": 4.01
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 223,
      "place": 4.41
    },
    {
      "unitId": "DA_18_Azir",
      "count": 211,
      "place": 5.23
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 159,
      "place": 5.4
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 141,
      "place": 4.08
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 66,
      "place": 3.62
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 55,
      "place": 4.58
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 50,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 43,
      "place": 5.19
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 34,
      "place": 4.76
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 33,
      "place": 5.09
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 32,
      "place": 5.34
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 30,
      "place": 3.83
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 27,
      "place": 3.3
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 27,
      "place": 3.33
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 24,
      "place": 4.63
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 23,
      "place": 5.35
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 22,
      "place": 3.45
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 21,
      "place": 4.43
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 20,
      "place": 4.95
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 17,
      "place": 3.53
    },
    {
      "unitId": "DA_18_Diana",
      "count": 14,
      "place": 5.57
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 12,
      "place": 4.58
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 12,
      "place": 4.58
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 12,
      "place": 6.08
    },
    {
      "unitId": "DA_Draven18",
      "count": 12,
      "place": 6.08
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 11,
      "place": 3.45
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 11,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 10,
      "place": 4.9
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 10,
      "place": 5.5
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 9,
      "place": 5.11
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 9,
      "place": 6.67
    },
    {
      "unitId": "DA_Amumu18",
      "count": 8,
      "place": 4.63
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 7,
      "place": 5.57
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 7,
      "place": 6
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 6,
      "place": 4
    },
    {
      "unitId": "DA_18_Sett",
      "count": 6,
      "place": 5.17
    },
    {
      "unitId": "DA_Vi18",
      "count": 6,
      "place": 5.5
    },
    {
      "unitId": "DA_18_Varus",
      "count": 6,
      "place": 6.33
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 5,
      "place": 4.8
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 5,
      "place": 5.4
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 5,
      "place": 5.4
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 5,
      "place": 6
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 4,
      "place": 3.25
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 4,
      "place": 5.5
    },
    {
      "unitId": "DA_Taric18",
      "count": 3,
      "place": 3.33
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 3,
      "place": 4.33
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 3,
      "place": 7
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 3,
      "place": 8
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 2,
      "place": 2.5
    },
    {
      "unitId": "DA_Krug18",
      "count": 2,
      "place": 5
    },
    {
      "unitId": "DA_18_Camille",
      "count": 2,
      "place": 6
    },
    {
      "unitId": "DA_18_Shen",
      "count": 2,
      "place": 6.5
    },
    {
      "unitId": "DA_18_Elise",
      "count": 1,
      "place": 3
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 1,
      "place": 3
    },
    {
      "unitId": "DA_18_Leona",
      "count": 1,
      "place": 4
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 1,
      "place": 5
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 1,
      "place": 5
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 1,
      "place": 7
    }
  ],
  "DA_18_EmblemHunter": [
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 16306,
      "place": 4.36
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 5188,
      "place": 4.12
    },
    {
      "unitId": "DA_Vi18",
      "count": 2543,
      "place": 4.51
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 2387,
      "place": 4.44
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 2332,
      "place": 4.22
    },
    {
      "unitId": "DA_Draven18",
      "count": 2247,
      "place": 4.2
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 1759,
      "place": 4.77
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 1488,
      "place": 4.24
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 1436,
      "place": 4.33
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 972,
      "place": 4.05
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 938,
      "place": 4.71
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 830,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 799,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 555,
      "place": 4.8
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 526,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 490,
      "place": 4.49
    },
    {
      "unitId": "DA_18_Diana",
      "count": 438,
      "place": 4.75
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 426,
      "place": 4.89
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 381,
      "place": 4.79
    },
    {
      "unitId": "DA_18_Varus",
      "count": 325,
      "place": 4.75
    },
    {
      "unitId": "DA_Amumu18",
      "count": 312,
      "place": 4.53
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 297,
      "place": 4.54
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 286,
      "place": 5.06
    },
    {
      "unitId": "DA_Taric18",
      "count": 259,
      "place": 3.74
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 240,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Sett",
      "count": 234,
      "place": 4.85
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 222,
      "place": 4.73
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 220,
      "place": 3.67
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 218,
      "place": 4.17
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 214,
      "place": 4.81
    },
    {
      "unitId": "DA_18_Camille",
      "count": 213,
      "place": 6.31
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 212,
      "place": 4.9
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 211,
      "place": 5.5
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 203,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Azir",
      "count": 177,
      "place": 5.11
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 177,
      "place": 5.66
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 160,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 160,
      "place": 5.3
    },
    {
      "unitId": "DA_Karma18",
      "count": 159,
      "place": 4.99
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 157,
      "place": 5.4
    },
    {
      "unitId": "DA_18_Shen",
      "count": 150,
      "place": 4.43
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 142,
      "place": 4.69
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 131,
      "place": 4.14
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 124,
      "place": 3.86
    },
    {
      "unitId": "DA_18_Alune",
      "count": 117,
      "place": 4.79
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 115,
      "place": 3.56
    },
    {
      "unitId": "DA_Krug18",
      "count": 113,
      "place": 4.27
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 113,
      "place": 4.96
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 106,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 104,
      "place": 4.68
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 95,
      "place": 4.59
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 95,
      "place": 4.97
    },
    {
      "unitId": "DA_18_Elise",
      "count": 94,
      "place": 5.84
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 85,
      "place": 5.12
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 76,
      "place": 5.5
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 75,
      "place": 3.96
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 73,
      "place": 4.97
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 65,
      "place": 4.85
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 55,
      "place": 5.53
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 39,
      "place": 3.69
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 38,
      "place": 3.92
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 32,
      "place": 5.13
    },
    {
      "unitId": "DA_18_Leona",
      "count": 28,
      "place": 4.04
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 26,
      "place": 6.15
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 24,
      "place": 3.92
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 17,
      "place": 6.41
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 16,
      "place": 3.44
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 15,
      "place": 4.6
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 3,
      "place": 4.67
    }
  ],
  "DA_18_EmblemInferno": [
    {
      "unitId": "DA_18_Ashe",
      "count": 13002,
      "place": 3.79
    },
    {
      "unitId": "DA_Draven18",
      "count": 4988,
      "place": 4.07
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 4910,
      "place": 4.67
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 3378,
      "place": 3.45
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 2818,
      "place": 4.16
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 2711,
      "place": 4.4
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 2255,
      "place": 4.73
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 1925,
      "place": 4.52
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 1305,
      "place": 4.27
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 1236,
      "place": 4.68
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 1042,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Alune",
      "count": 999,
      "place": 4.15
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 966,
      "place": 4.71
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 956,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Azir",
      "count": 859,
      "place": 4.35
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 554,
      "place": 4.85
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 551,
      "place": 4.61
    },
    {
      "unitId": "DA_18_Diana",
      "count": 521,
      "place": 4.4
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 497,
      "place": 4.44
    },
    {
      "unitId": "DA_18_Camille",
      "count": 453,
      "place": 5.64
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 435,
      "place": 5.24
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 417,
      "place": 4.52
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 413,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 370,
      "place": 4.82
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 361,
      "place": 4.91
    },
    {
      "unitId": "DA_Vi18",
      "count": 356,
      "place": 4.61
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 343,
      "place": 4.17
    },
    {
      "unitId": "DA_Taric18",
      "count": 331,
      "place": 3.8
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 317,
      "place": 2.58
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 294,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 255,
      "place": 3.76
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 245,
      "place": 3.6
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 227,
      "place": 3.16
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 222,
      "place": 4.82
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 214,
      "place": 4.49
    },
    {
      "unitId": "DA_Karma18",
      "count": 173,
      "place": 4.88
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 155,
      "place": 6.83
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 148,
      "place": 4.7
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 136,
      "place": 5.09
    },
    {
      "unitId": "DA_18_Leona",
      "count": 132,
      "place": 4.68
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 126,
      "place": 4.21
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 120,
      "place": 3.4
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 118,
      "place": 5.13
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 114,
      "place": 3.71
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 112,
      "place": 5.09
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 102,
      "place": 4.45
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 94,
      "place": 4.4
    },
    {
      "unitId": "DA_18_Sett",
      "count": 93,
      "place": 4.34
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 87,
      "place": 3.36
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 87,
      "place": 3.68
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 84,
      "place": 4.8
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 84,
      "place": 5.3
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 80,
      "place": 5.33
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 79,
      "place": 5.13
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 75,
      "place": 4.52
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 69,
      "place": 4.93
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 69,
      "place": 5.35
    },
    {
      "unitId": "DA_Krug18",
      "count": 68,
      "place": 4.1
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 56,
      "place": 3.55
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 55,
      "place": 4.45
    },
    {
      "unitId": "DA_18_Elise",
      "count": 54,
      "place": 5.67
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 53,
      "place": 4.53
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 47,
      "place": 4.57
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 41,
      "place": 5.68
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 38,
      "place": 4.66
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 33,
      "place": 5.18
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 20,
      "place": 4.65
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 18,
      "place": 4.33
    }
  ],
  "DA_18_EmblemInvoker": [
    {
      "unitId": "DA_18_Ahri",
      "count": 27313,
      "place": 4.44
    },
    {
      "unitId": "DA_18_Alune",
      "count": 20685,
      "place": 3.96
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 7193,
      "place": 3.55
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 6090,
      "place": 4.28
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 3629,
      "place": 5.55
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 2911,
      "place": 4.14
    },
    {
      "unitId": "DA_Taric18",
      "count": 2239,
      "place": 3.85
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 2166,
      "place": 4.35
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 2025,
      "place": 4.29
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 1796,
      "place": 4.04
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 1784,
      "place": 4.43
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 1591,
      "place": 4.61
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 1357,
      "place": 3.08
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 1355,
      "place": 4.51
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 1298,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 1174,
      "place": 4.19
    },
    {
      "unitId": "DA_18_Diana",
      "count": 1139,
      "place": 4.97
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 1087,
      "place": 4.47
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 842,
      "place": 4.92
    },
    {
      "unitId": "DA_Karma18",
      "count": 743,
      "place": 5.22
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 634,
      "place": 4.98
    },
    {
      "unitId": "DA_18_Sett",
      "count": 617,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 576,
      "place": 5.01
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 557,
      "place": 3.25
    },
    {
      "unitId": "DA_Krug18",
      "count": 527,
      "place": 4.47
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 514,
      "place": 4.58
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 460,
      "place": 3.62
    },
    {
      "unitId": "DA_Amumu18",
      "count": 396,
      "place": 5.08
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 389,
      "place": 4.73
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 376,
      "place": 3.7
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 369,
      "place": 3.71
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 366,
      "place": 3.75
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 314,
      "place": 2.97
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 307,
      "place": 3.4
    },
    {
      "unitId": "DA_18_Azir",
      "count": 291,
      "place": 4.81
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 288,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 281,
      "place": 4.76
    },
    {
      "unitId": "DA_Vi18",
      "count": 266,
      "place": 4.84
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 265,
      "place": 5.44
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 261,
      "place": 5.14
    },
    {
      "unitId": "DA_18_Elise",
      "count": 261,
      "place": 5.72
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 224,
      "place": 4.52
    },
    {
      "unitId": "DA_18_Varus",
      "count": 176,
      "place": 5.07
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 170,
      "place": 4.11
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 164,
      "place": 5.09
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 155,
      "place": 5.28
    },
    {
      "unitId": "DA_Draven18",
      "count": 152,
      "place": 5.78
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 149,
      "place": 4.67
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 131,
      "place": 5.4
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 119,
      "place": 5.72
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 112,
      "place": 5.29
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 103,
      "place": 5.11
    },
    {
      "unitId": "DA_18_Camille",
      "count": 96,
      "place": 6.13
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 93,
      "place": 6.01
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 92,
      "place": 6.49
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 79,
      "place": 3.1
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 79,
      "place": 4.58
    },
    {
      "unitId": "DA_18_Shen",
      "count": 56,
      "place": 5.05
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 54,
      "place": 4.59
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 54,
      "place": 5.33
    },
    {
      "unitId": "DA_18_Leona",
      "count": 52,
      "place": 4.06
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 51,
      "place": 5.29
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 44,
      "place": 6.2
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 42,
      "place": 4.1
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 42,
      "place": 5.02
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 42,
      "place": 5.26
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 35,
      "place": 5.43
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 21,
      "place": 5
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 13,
      "place": 6.23
    }
  ],
  "DA_18_EmblemJuggernaut": [
    {
      "unitId": "DA_Sentinel18",
      "count": 5906,
      "place": 4.19
    },
    {
      "unitId": "DA_Taric18",
      "count": 5238,
      "place": 3.45
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 4646,
      "place": 3.68
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 3934,
      "place": 4
    },
    {
      "unitId": "DA_18_Sett",
      "count": 3243,
      "place": 4.07
    },
    {
      "unitId": "DA_Krug18",
      "count": 2347,
      "place": 4.19
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 1773,
      "place": 4.52
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 1450,
      "place": 4.58
    },
    {
      "unitId": "DA_18_Leona",
      "count": 1413,
      "place": 3.95
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 1361,
      "place": 3.89
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 1275,
      "place": 4.52
    },
    {
      "unitId": "DA_18_Diana",
      "count": 1176,
      "place": 4.53
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 1088,
      "place": 4.81
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 848,
      "place": 4.84
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 799,
      "place": 4.54
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 721,
      "place": 4.68
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 712,
      "place": 4.46
    },
    {
      "unitId": "DA_18_Shen",
      "count": 660,
      "place": 4.33
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 647,
      "place": 4.47
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 552,
      "place": 4.28
    },
    {
      "unitId": "DA_18_Elise",
      "count": 523,
      "place": 6.13
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 498,
      "place": 4.29
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 363,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 284,
      "place": 4.7
    },
    {
      "unitId": "DA_18_Azir",
      "count": 274,
      "place": 5.07
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 249,
      "place": 4.9
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 243,
      "place": 4.86
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 191,
      "place": 4.83
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 162,
      "place": 4.5
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 154,
      "place": 5.11
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 145,
      "place": 4.83
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 132,
      "place": 3.98
    },
    {
      "unitId": "DA_18_Alune",
      "count": 131,
      "place": 4.26
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 116,
      "place": 5.09
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 110,
      "place": 4.88
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 99,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Camille",
      "count": 91,
      "place": 5.48
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 89,
      "place": 4.81
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 82,
      "place": 4.79
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 73,
      "place": 3.27
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 68,
      "place": 4.09
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 68,
      "place": 5.13
    },
    {
      "unitId": "DA_Karma18",
      "count": 62,
      "place": 5.32
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 58,
      "place": 5.36
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 53,
      "place": 5.47
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 45,
      "place": 5.07
    },
    {
      "unitId": "DA_Draven18",
      "count": 40,
      "place": 4.78
    },
    {
      "unitId": "DA_18_Varus",
      "count": 38,
      "place": 4.32
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 38,
      "place": 5
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 38,
      "place": 5.26
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 38,
      "place": 5.45
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 37,
      "place": 4.95
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 36,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 35,
      "place": 3.83
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 28,
      "place": 5.25
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 25,
      "place": 3.84
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 21,
      "place": 3.24
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 21,
      "place": 4.67
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 20,
      "place": 4.95
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 20,
      "place": 5
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 20,
      "place": 5.6
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 17,
      "place": 4.18
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 14,
      "place": 4.86
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 11,
      "place": 3
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 11,
      "place": 5.73
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 6,
      "place": 3.5
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 4,
      "place": 6.75
    }
  ],
  "DA_18_EmblemLunar": [
    {
      "unitId": "DA_18_Morgana",
      "count": 7183,
      "place": 4.2
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 4701,
      "place": 4.25
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 4438,
      "place": 3.44
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 3084,
      "place": 4.2
    },
    {
      "unitId": "DA_18_Varus",
      "count": 2381,
      "place": 4.41
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 2329,
      "place": 4.19
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 2002,
      "place": 4.36
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 1959,
      "place": 4.57
    },
    {
      "unitId": "DA_Taric18",
      "count": 1669,
      "place": 3.64
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 1480,
      "place": 3.93
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 1419,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 1369,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 1349,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 1348,
      "place": 4.11
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 1177,
      "place": 4.84
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 1029,
      "place": 4.45
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 1001,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 911,
      "place": 4.45
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 865,
      "place": 4.41
    },
    {
      "unitId": "DA_Amumu18",
      "count": 816,
      "place": 4.27
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 710,
      "place": 4.51
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 692,
      "place": 4.63
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 666,
      "place": 4.33
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 596,
      "place": 3.24
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 582,
      "place": 4.08
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 575,
      "place": 4.48
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 553,
      "place": 4.97
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 551,
      "place": 2.97
    },
    {
      "unitId": "DA_18_Leona",
      "count": 547,
      "place": 4.01
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 531,
      "place": 4.65
    },
    {
      "unitId": "DA_Vi18",
      "count": 475,
      "place": 4.49
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 467,
      "place": 3.71
    },
    {
      "unitId": "DA_Karma18",
      "count": 458,
      "place": 4.95
    },
    {
      "unitId": "DA_Draven18",
      "count": 434,
      "place": 4.74
    },
    {
      "unitId": "DA_18_Azir",
      "count": 409,
      "place": 4.73
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 408,
      "place": 4.18
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 331,
      "place": 5.25
    },
    {
      "unitId": "DA_18_Shen",
      "count": 325,
      "place": 3.99
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 309,
      "place": 4.79
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 306,
      "place": 4.41
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 294,
      "place": 4.17
    },
    {
      "unitId": "DA_Krug18",
      "count": 292,
      "place": 4.18
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 266,
      "place": 3.23
    },
    {
      "unitId": "DA_18_Elise",
      "count": 263,
      "place": 5.12
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 261,
      "place": 4.92
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 241,
      "place": 4.51
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 240,
      "place": 3.56
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 226,
      "place": 3.37
    },
    {
      "unitId": "DA_18_Sett",
      "count": 202,
      "place": 4.33
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 181,
      "place": 3.27
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 173,
      "place": 4.61
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 152,
      "place": 4.1
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 143,
      "place": 3.81
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 142,
      "place": 2.76
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 138,
      "place": 3.57
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 138,
      "place": 4.84
    },
    {
      "unitId": "DA_18_Camille",
      "count": 131,
      "place": 5.78
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 122,
      "place": 6.13
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 117,
      "place": 5.09
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 109,
      "place": 4.96
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 107,
      "place": 3.79
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 65,
      "place": 4.85
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 57,
      "place": 3.16
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 56,
      "place": 4.88
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 54,
      "place": 5.56
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 52,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 52,
      "place": 4.79
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 44,
      "place": 5
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 31,
      "place": 4.81
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 21,
      "place": 5.29
    }
  ],
  "DA_18_EmblemPrimal": [
    {
      "unitId": "DA_18_Ashe",
      "count": 4099,
      "place": 3.82
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 3071,
      "place": 4.57
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 2127,
      "place": 4.59
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 1492,
      "place": 3.84
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 1429,
      "place": 4.58
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 1041,
      "place": 3.87
    },
    {
      "unitId": "DA_Amumu18",
      "count": 919,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 885,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 878,
      "place": 4.63
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 863,
      "place": 4.54
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 842,
      "place": 4.82
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 808,
      "place": 4.56
    },
    {
      "unitId": "DA_18_Diana",
      "count": 799,
      "place": 4.61
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 749,
      "place": 4.65
    },
    {
      "unitId": "DA_Draven18",
      "count": 736,
      "place": 4.38
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 590,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Sett",
      "count": 582,
      "place": 4.33
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 504,
      "place": 4.68
    },
    {
      "unitId": "DA_Taric18",
      "count": 495,
      "place": 3.91
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 467,
      "place": 4.67
    },
    {
      "unitId": "DA_Krug18",
      "count": 466,
      "place": 4.16
    },
    {
      "unitId": "DA_18_Azir",
      "count": 435,
      "place": 4.8
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 420,
      "place": 4.5
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 413,
      "place": 4.75
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 403,
      "place": 4.78
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 402,
      "place": 4.84
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 396,
      "place": 4.71
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 395,
      "place": 4.85
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 342,
      "place": 4.61
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 325,
      "place": 4.46
    },
    {
      "unitId": "DA_18_Alune",
      "count": 316,
      "place": 3.84
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 253,
      "place": 4.79
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 248,
      "place": 4.73
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 245,
      "place": 4.78
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 244,
      "place": 4.72
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 231,
      "place": 4.95
    },
    {
      "unitId": "DA_18_Varus",
      "count": 230,
      "place": 4.78
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 221,
      "place": 5.73
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 199,
      "place": 4.62
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 183,
      "place": 4.45
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 176,
      "place": 3.9
    },
    {
      "unitId": "DA_Karma18",
      "count": 176,
      "place": 4.91
    },
    {
      "unitId": "DA_18_Shen",
      "count": 172,
      "place": 4.62
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 172,
      "place": 5.13
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 172,
      "place": 5.42
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 134,
      "place": 4.99
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 130,
      "place": 4.65
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 126,
      "place": 3.48
    },
    {
      "unitId": "DA_18_Elise",
      "count": 117,
      "place": 5.78
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 102,
      "place": 3.77
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 102,
      "place": 4.74
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 101,
      "place": 4.69
    },
    {
      "unitId": "DA_18_Camille",
      "count": 90,
      "place": 6.04
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 88,
      "place": 3.41
    },
    {
      "unitId": "DA_18_Leona",
      "count": 88,
      "place": 4.3
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 88,
      "place": 4.33
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 84,
      "place": 3.48
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 80,
      "place": 5.31
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 69,
      "place": 4.39
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 66,
      "place": 4.97
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 65,
      "place": 5.14
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 61,
      "place": 5.1
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 56,
      "place": 2.93
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 56,
      "place": 5.61
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 55,
      "place": 3.13
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 54,
      "place": 5.35
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 49,
      "place": 4.33
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 47,
      "place": 3.43
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 42,
      "place": 5.71
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 19,
      "place": 4.16
    }
  ],
  "DA_18_EmblemRapidfire": [
    {
      "unitId": "DA_18_Zyra",
      "count": 10067,
      "place": 3.78
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 7246,
      "place": 4.52
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 4116,
      "place": 4.23
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 2586,
      "place": 3.34
    },
    {
      "unitId": "DA_Draven18",
      "count": 2234,
      "place": 4.14
    },
    {
      "unitId": "DA_18_Azir",
      "count": 1992,
      "place": 4.24
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 1761,
      "place": 4.7
    },
    {
      "unitId": "DA_18_Diana",
      "count": 1701,
      "place": 4.31
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 1560,
      "place": 4.25
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 1474,
      "place": 4.11
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 1441,
      "place": 4.3
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 1170,
      "place": 4.39
    },
    {
      "unitId": "DA_18_Alune",
      "count": 1082,
      "place": 3.78
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 1069,
      "place": 3.83
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 914,
      "place": 4.05
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 906,
      "place": 4.36
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 892,
      "place": 4.13
    },
    {
      "unitId": "DA_18_Camille",
      "count": 725,
      "place": 4.89
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 682,
      "place": 3.84
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 666,
      "place": 4.58
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 622,
      "place": 4.51
    },
    {
      "unitId": "DA_18_Leona",
      "count": 490,
      "place": 4.54
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 485,
      "place": 4.31
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 455,
      "place": 4.47
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 453,
      "place": 5.16
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 444,
      "place": 4.25
    },
    {
      "unitId": "DA_Krug18",
      "count": 444,
      "place": 4.28
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 395,
      "place": 3.95
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 342,
      "place": 4.15
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 331,
      "place": 3.06
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 319,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 293,
      "place": 4.6
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 273,
      "place": 3.21
    },
    {
      "unitId": "DA_18_Shen",
      "count": 259,
      "place": 4.47
    },
    {
      "unitId": "DA_Taric18",
      "count": 214,
      "place": 3.91
    },
    {
      "unitId": "DA_Vi18",
      "count": 208,
      "place": 4.47
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 208,
      "place": 4.82
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 200,
      "place": 4.86
    },
    {
      "unitId": "DA_Karma18",
      "count": 170,
      "place": 4.82
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 160,
      "place": 4.63
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 144,
      "place": 6.05
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 141,
      "place": 4.52
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 141,
      "place": 4.76
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 124,
      "place": 5.07
    },
    {
      "unitId": "DA_Amumu18",
      "count": 120,
      "place": 4.48
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 119,
      "place": 3
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 115,
      "place": 4.79
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 110,
      "place": 4.68
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 104,
      "place": 5.03
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 99,
      "place": 3.42
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 99,
      "place": 4.51
    },
    {
      "unitId": "DA_18_Elise",
      "count": 91,
      "place": 4.7
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 89,
      "place": 3.76
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 85,
      "place": 3.4
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 79,
      "place": 4.84
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 78,
      "place": 3.12
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 76,
      "place": 2.96
    },
    {
      "unitId": "DA_18_Sett",
      "count": 73,
      "place": 3.9
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 61,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 59,
      "place": 5.12
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 59,
      "place": 6.31
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 50,
      "place": 5.06
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 47,
      "place": 3.23
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 36,
      "place": 4.42
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 30,
      "place": 4.67
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 27,
      "place": 4.07
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 26,
      "place": 3.58
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 25,
      "place": 5.72
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 7,
      "place": 3.57
    }
  ],
  "DA_18_EmblemSlayer": [
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 6463,
      "place": 4.37
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 5583,
      "place": 3.85
    },
    {
      "unitId": "DA_18_Elise",
      "count": 2418,
      "place": 5.03
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 2237,
      "place": 4.31
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 2061,
      "place": 4.21
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 1362,
      "place": 4.01
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 1333,
      "place": 4.31
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 1007,
      "place": 4.98
    },
    {
      "unitId": "DA_18_Azir",
      "count": 890,
      "place": 4.68
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 776,
      "place": 4.81
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 703,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Varus",
      "count": 604,
      "place": 4.69
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 541,
      "place": 4.61
    },
    {
      "unitId": "DA_Vi18",
      "count": 519,
      "place": 4.89
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 515,
      "place": 4.44
    },
    {
      "unitId": "DA_Krug18",
      "count": 483,
      "place": 4.78
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 466,
      "place": 3.99
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 453,
      "place": 4.72
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 440,
      "place": 4.95
    },
    {
      "unitId": "DA_Taric18",
      "count": 438,
      "place": 3.73
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 432,
      "place": 4.67
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 418,
      "place": 4.3
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 396,
      "place": 4.94
    },
    {
      "unitId": "DA_18_Sett",
      "count": 375,
      "place": 4.3
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 350,
      "place": 5.02
    },
    {
      "unitId": "DA_Amumu18",
      "count": 338,
      "place": 4.52
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 323,
      "place": 5.4
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 308,
      "place": 4.27
    },
    {
      "unitId": "DA_18_Alune",
      "count": 293,
      "place": 3.93
    },
    {
      "unitId": "DA_Draven18",
      "count": 275,
      "place": 5.01
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 272,
      "place": 4.59
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 262,
      "place": 4.71
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 241,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 223,
      "place": 4.42
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 216,
      "place": 4.74
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 208,
      "place": 4.87
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 206,
      "place": 5.34
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 202,
      "place": 5.16
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 187,
      "place": 5.61
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 183,
      "place": 5.11
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 182,
      "place": 4.93
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 170,
      "place": 4.92
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 164,
      "place": 5.62
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 154,
      "place": 4.69
    },
    {
      "unitId": "DA_18_Leona",
      "count": 149,
      "place": 4.42
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 149,
      "place": 5.32
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 124,
      "place": 3.4
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 102,
      "place": 4.87
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 102,
      "place": 6.03
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 100,
      "place": 5.29
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 96,
      "place": 6.02
    },
    {
      "unitId": "DA_18_Shen",
      "count": 93,
      "place": 4.74
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 86,
      "place": 5.16
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 80,
      "place": 3.25
    },
    {
      "unitId": "DA_Karma18",
      "count": 66,
      "place": 4.85
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 63,
      "place": 4.7
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 60,
      "place": 5.25
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 52,
      "place": 3.44
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 50,
      "place": 4.86
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 44,
      "place": 3.84
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 29,
      "place": 2.86
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 29,
      "place": 3.59
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 27,
      "place": 5.19
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 21,
      "place": 3.76
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 17,
      "place": 2.12
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 15,
      "place": 4.93
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 13,
      "place": 3.46
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 9,
      "place": 4.89
    }
  ],
  "DA_18_EmblemSpellweaver": [
    {
      "unitId": "DA_18_Morgana",
      "count": 10757,
      "place": 4.29
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 5301,
      "place": 4.22
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 3861,
      "place": 4.47
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 3320,
      "place": 3.58
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 2796,
      "place": 4.76
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 2064,
      "place": 3.92
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 1996,
      "place": 4.59
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 1704,
      "place": 4.64
    },
    {
      "unitId": "DA_18_Diana",
      "count": 1501,
      "place": 4.76
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 1228,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Azir",
      "count": 1123,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 1101,
      "place": 4.48
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 1048,
      "place": 2.97
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 893,
      "place": 4.7
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 824,
      "place": 3.19
    },
    {
      "unitId": "DA_Taric18",
      "count": 777,
      "place": 3.85
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 762,
      "place": 3.45
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 698,
      "place": 3.91
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 645,
      "place": 4.66
    },
    {
      "unitId": "DA_18_Sett",
      "count": 627,
      "place": 4.93
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 594,
      "place": 3.15
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 559,
      "place": 4.08
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 486,
      "place": 4.98
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 433,
      "place": 4.74
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 424,
      "place": 4.51
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 384,
      "place": 2.53
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 372,
      "place": 5.02
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 366,
      "place": 5.09
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 351,
      "place": 4.6
    },
    {
      "unitId": "DA_18_Elise",
      "count": 333,
      "place": 6.03
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 327,
      "place": 4.91
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 326,
      "place": 5.17
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 292,
      "place": 4.9
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 282,
      "place": 3.5
    },
    {
      "unitId": "DA_Amumu18",
      "count": 281,
      "place": 4.54
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 277,
      "place": 3.37
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 271,
      "place": 3.57
    },
    {
      "unitId": "DA_18_Shen",
      "count": 244,
      "place": 4.67
    },
    {
      "unitId": "DA_Krug18",
      "count": 219,
      "place": 4.76
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 210,
      "place": 4.58
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 198,
      "place": 5.08
    },
    {
      "unitId": "DA_18_Leona",
      "count": 197,
      "place": 4.92
    },
    {
      "unitId": "DA_Vi18",
      "count": 168,
      "place": 5.18
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 159,
      "place": 2.97
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 148,
      "place": 4.62
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 141,
      "place": 4.88
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 126,
      "place": 5.64
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 110,
      "place": 5.11
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 103,
      "place": 5.47
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 102,
      "place": 4.8
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 89,
      "place": 6.55
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 86,
      "place": 5.19
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 81,
      "place": 4.86
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 74,
      "place": 5.64
    },
    {
      "unitId": "DA_18_Camille",
      "count": 69,
      "place": 6.91
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 59,
      "place": 6.49
    },
    {
      "unitId": "DA_18_Varus",
      "count": 58,
      "place": 4.45
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 53,
      "place": 5.51
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 44,
      "place": 5.25
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 43,
      "place": 3.91
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 40,
      "place": 5.95
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 34,
      "place": 4.76
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 28,
      "place": 5.07
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 25,
      "place": 6
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 19,
      "place": 5.11
    },
    {
      "unitId": "DA_Draven18",
      "count": 18,
      "place": 6.78
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 17,
      "place": 5.47
    }
  ],
  "DA_18_EmblemSprykin": [
    {
      "unitId": "DA_18_Rengar",
      "count": 3191,
      "place": 4.72
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 2481,
      "place": 4.52
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 2378,
      "place": 4.43
    },
    {
      "unitId": "DA_18_Lillia",
      "count": 1965,
      "place": 4.52
    },
    {
      "unitId": "DA_Sentinel18",
      "count": 1450,
      "place": 4.33
    },
    {
      "unitId": "DA_18_Hecarim",
      "count": 1379,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 1308,
      "place": 3.63
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 1178,
      "place": 4.57
    },
    {
      "unitId": "DA_Amumu18",
      "count": 1138,
      "place": 4.3
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 1104,
      "place": 4.65
    },
    {
      "unitId": "DA_Vi18",
      "count": 1100,
      "place": 4.44
    },
    {
      "unitId": "DA_Taric18",
      "count": 1053,
      "place": 3.63
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 1048,
      "place": 4.36
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 1040,
      "place": 4.55
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 951,
      "place": 4.76
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 894,
      "place": 3.84
    },
    {
      "unitId": "DA_18_Sett",
      "count": 798,
      "place": 4.53
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 741,
      "place": 4.29
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 730,
      "place": 4.33
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 695,
      "place": 4.45
    },
    {
      "unitId": "DA_18_Azir",
      "count": 664,
      "place": 4.96
    },
    {
      "unitId": "DA_18_Diana",
      "count": 580,
      "place": 4.68
    },
    {
      "unitId": "DA_Draven18",
      "count": 542,
      "place": 4.29
    },
    {
      "unitId": "DA_Krug18",
      "count": 531,
      "place": 4.53
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 525,
      "place": 4.67
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 446,
      "place": 4.68
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 423,
      "place": 4.11
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 421,
      "place": 4.77
    },
    {
      "unitId": "DA_18_Rakan",
      "count": 385,
      "place": 4.93
    },
    {
      "unitId": "DA_18_Alune",
      "count": 272,
      "place": 4.13
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 269,
      "place": 4.76
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 262,
      "place": 4.6
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 236,
      "place": 4.79
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 230,
      "place": 4.83
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 228,
      "place": 3
    },
    {
      "unitId": "DA_18_Shen",
      "count": 208,
      "place": 5.11
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 206,
      "place": 4.89
    },
    {
      "unitId": "DA_18_Elise",
      "count": 172,
      "place": 5.82
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 168,
      "place": 4.71
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 162,
      "place": 5.38
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 155,
      "place": 5.21
    },
    {
      "unitId": "DA_18_Leona",
      "count": 142,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 141,
      "place": 4.95
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 127,
      "place": 4.39
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 125,
      "place": 4.84
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 121,
      "place": 4.74
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 118,
      "place": 4.92
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 113,
      "place": 4.92
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 79,
      "place": 3.34
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 73,
      "place": 5.58
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 64,
      "place": 4.84
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 55,
      "place": 4.65
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 54,
      "place": 6.35
    },
    {
      "unitId": "DA_Karma18",
      "count": 50,
      "place": 4.9
    },
    {
      "unitId": "DA_18_Camille",
      "count": 48,
      "place": 6.56
    },
    {
      "unitId": "DA_18_Varus",
      "count": 44,
      "place": 5.34
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 40,
      "place": 5.6
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 39,
      "place": 3.44
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 37,
      "place": 4.38
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 35,
      "place": 3.8
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 33,
      "place": 3.79
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 25,
      "place": 3.8
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 24,
      "place": 4.67
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 23,
      "place": 5.17
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 14,
      "place": 5.57
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 13,
      "place": 3
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 8,
      "place": 4.75
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 7,
      "place": 4
    }
  ],
  "DA_18_EmblemVanguard": [
    {
      "unitId": "DA_18_Lillia",
      "count": 8278,
      "place": 3.88
    },
    {
      "unitId": "DA_18_Maokai",
      "count": 5934,
      "place": 3.68
    },
    {
      "unitId": "DA_Amumu18",
      "count": 5933,
      "place": 4.06
    },
    {
      "unitId": "DA_Krug18",
      "count": 5001,
      "place": 3.89
    },
    {
      "unitId": "DA_18_Sett",
      "count": 4871,
      "place": 4.09
    },
    {
      "unitId": "DA_18_Morgana",
      "count": 3682,
      "place": 4.35
    },
    {
      "unitId": "DA_Fiddlesticks18",
      "count": 2849,
      "place": 4.44
    },
    {
      "unitId": "DA_18_Alistar",
      "count": 2444,
      "place": 4.08
    },
    {
      "unitId": "DA_Vi18",
      "count": 2383,
      "place": 4.37
    },
    {
      "unitId": "DA_18_Kennen",
      "count": 1411,
      "place": 3.72
    },
    {
      "unitId": "DA_18_Ivern",
      "count": 1349,
      "place": 3.86
    },
    {
      "unitId": "DA_18_Malphite",
      "count": 1192,
      "place": 4.39
    },
    {
      "unitId": "DA_18_ElderDragon",
      "count": 972,
      "place": 4.31
    },
    {
      "unitId": "DA_18_Ornn",
      "count": 939,
      "place": 4.47
    },
    {
      "unitId": "DA_18_Sejuani",
      "count": 896,
      "place": 3.95
    },
    {
      "unitId": "DA_18_Rammus",
      "count": 896,
      "place": 4.31
    },
    {
      "unitId": "DA_18_Cassiopeia",
      "count": 848,
      "place": 4.62
    },
    {
      "unitId": "DA_Brambleback18",
      "count": 748,
      "place": 4.65
    },
    {
      "unitId": "DA_Scuttlecrab18",
      "count": 716,
      "place": 4.34
    },
    {
      "unitId": "DA_18_Yorick",
      "count": 560,
      "place": 4.88
    },
    {
      "unitId": "DA_18_Leona",
      "count": 493,
      "place": 4.26
    },
    {
      "unitId": "DA_18_Alune",
      "count": 415,
      "place": 3.86
    },
    {
      "unitId": "DA_18_Camille",
      "count": 415,
      "place": 5.87
    },
    {
      "unitId": "DA_18_Shen",
      "count": 325,
      "place": 4.57
    },
    {
      "unitId": "DA_18_Kobuko",
      "count": 282,
      "place": 4.27
    },
    {
      "unitId": "DA_Nidalee18_AP",
      "count": 248,
      "place": 4.72
    },
    {
      "unitId": "DA_18_Xayah",
      "count": 246,
      "place": 4.35
    },
    {
      "unitId": "DA_KogMaw18_AD",
      "count": 240,
      "place": 4.27
    },
    {
      "unitId": "DA_18_RekSai",
      "count": 237,
      "place": 4.54
    },
    {
      "unitId": "DA_18_Zyra",
      "count": 236,
      "place": 4.5
    },
    {
      "unitId": "DA_18_LeBlanc",
      "count": 218,
      "place": 4.63
    },
    {
      "unitId": "DA_CrimsonRaptor18",
      "count": 201,
      "place": 4.42
    },
    {
      "unitId": "DA_Murkwolf18",
      "count": 201,
      "place": 4.46
    },
    {
      "unitId": "DA_18_Aphelios",
      "count": 186,
      "place": 4.72
    },
    {
      "unitId": "DA_18_Rengar",
      "count": 182,
      "place": 4.82
    },
    {
      "unitId": "DA_18_Ezreal",
      "count": 178,
      "place": 4.84
    },
    {
      "unitId": "DA_18_Sentry",
      "count": 175,
      "place": 4.61
    },
    {
      "unitId": "DA_18_Caitlyn",
      "count": 149,
      "place": 5.89
    },
    {
      "unitId": "DA_18_GnarSmall",
      "count": 126,
      "place": 2.9
    },
    {
      "unitId": "DA_Karma18",
      "count": 113,
      "place": 5
    },
    {
      "unitId": "DA_18_Lux_Moonbeam",
      "count": 105,
      "place": 3.34
    },
    {
      "unitId": "DA_18_Soraka",
      "count": 101,
      "place": 4.72
    },
    {
      "unitId": "DA_18_Azir",
      "count": 101,
      "place": 4.96
    },
    {
      "unitId": "DA_18_Ahri",
      "count": 99,
      "place": 4.74
    },
    {
      "unitId": "DA_18_Sivir",
      "count": 98,
      "place": 4.83
    },
    {
      "unitId": "DA_18_Ashe",
      "count": 97,
      "place": 3.98
    },
    {
      "unitId": "DA_18_Varus",
      "count": 82,
      "place": 4.71
    },
    {
      "unitId": "DA_18_Lux_Coven",
      "count": 81,
      "place": 4.17
    },
    {
      "unitId": "DA_18_KhaZix",
      "count": 78,
      "place": 4.69
    },
    {
      "unitId": "DA_18_Tristana",
      "count": 72,
      "place": 4.94
    },
    {
      "unitId": "DA_18_Kayle",
      "count": 71,
      "place": 4.38
    },
    {
      "unitId": "DA_18_Lux_Elderwood",
      "count": 69,
      "place": 3.78
    },
    {
      "unitId": "DA_18_MasterYi_AD",
      "count": 69,
      "place": 5.22
    },
    {
      "unitId": "DA_Draven18",
      "count": 67,
      "place": 4.91
    },
    {
      "unitId": "DA_18_Warwick",
      "count": 61,
      "place": 4.9
    },
    {
      "unitId": "DA_18_Yunara",
      "count": 59,
      "place": 5.17
    },
    {
      "unitId": "DA_18_Veigar",
      "count": 56,
      "place": 4.21
    },
    {
      "unitId": "DA_18_Teemo",
      "count": 44,
      "place": 5.11
    },
    {
      "unitId": "DA_18_Lux_Primal",
      "count": 42,
      "place": 4.07
    },
    {
      "unitId": "DA_18_Akali_AD",
      "count": 41,
      "place": 5.71
    },
    {
      "unitId": "DA_Cinderling18",
      "count": 35,
      "place": 4.83
    },
    {
      "unitId": "DA_Lux18_Base",
      "count": 19,
      "place": 2.16
    },
    {
      "unitId": "DA_18_Lux_Fae",
      "count": 19,
      "place": 3.63
    },
    {
      "unitId": "DA_Lux18_Blossom",
      "count": 17,
      "place": 3.06
    },
    {
      "unitId": "DA_Lux18_Blackthorn",
      "count": 17,
      "place": 3.29
    },
    {
      "unitId": "DA_18_Lux_Inferno",
      "count": 15,
      "place": 4.27
    },
    {
      "unitId": "DA_Gromp18_AP",
      "count": 15,
      "place": 5.2
    },
    {
      "unitId": "DA_18_Lux_Sunbeam",
      "count": 14,
      "place": 4.43
    }
  ]
};

function withPage(itemId: string, row: EmblemHolderRow): EmblemHolder {
  return { ...row, page: `https://tactics.tools/items/${itemId}` };
}

export function emblemHolder(itemId: string): EmblemHolder | null {
  const row = EMBLEM_HOLDERS[itemId]?.[0];
  return row ? withPage(itemId, row) : null;
}

export function emblemHolderOnBoard(itemId: string, units: readonly string[]): EmblemHolder | null {
  const present = new Set(units);
  const row = (EMBLEM_HOLDERS[itemId] ?? []).find((entry) => present.has(entry.unitId));
  return row ? withPage(itemId, row) : null;
}
