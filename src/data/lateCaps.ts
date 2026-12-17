/**
 * Published post-completion Level 9 / Level 10 cap boards, secondary carry builds,
 * and high-star win conditions for Set 19 compositions.
 *
 * Source: https://api-hc.metatft.com/tft-comps-api/comp_details?comp=<clusterId>&cluster_id=431
 * Read: 2026-12-17 KST (Set 19 Patch 19.2, cluster 431).
 * Used for late-game shop cap targets, secondary carry itemization, and post-8 UI advice only;
 * never injected into pseudoScore comp-match averages (preventing validation leakage).
 */

export type FinalLevelStat = {
  readonly level: number;
  readonly games: number;
  readonly avgPlace: number;
};

export type LateCapOption = {
  readonly level: 9 | 10;
  readonly addIds: readonly string[];
  readonly dropIds: readonly string[];
  readonly games: number;
  readonly avgPlace: number;
  readonly needsUnlock: boolean;
};

export type SubCarryBuild = {
  readonly unitId: string;
  readonly items: readonly string[];
  readonly games: number;
  readonly avgPlace: number;
};

export type HighStarWinOut = {
  readonly unitId: string;
  readonly star: 2 | 3;
  readonly games: number;
  readonly avgPlace: number;
};

export type CompLateCap = {
  readonly clusterId: string;
  readonly totalGames: number;
  readonly overallAvg: number;
  readonly finalLevels: readonly FinalLevelStat[];
  readonly capOptions: readonly LateCapOption[];
  readonly subCarries: readonly SubCarryBuild[];
  readonly winOuts: readonly HighStarWinOut[];
};

export const SET19_LATE_CAPS: Readonly<Record<string, CompLateCap>> = {
  "s19-hyperpop-ziggs": {
    "clusterId": "431019",
    "totalGames": 55803,
    "overallAvg": 4.61,
    "finalLevels": [
      {
        "level": 7,
        "games": 12381,
        "avgPlace": 6.58
      },
      {
        "level": 8,
        "games": 18217,
        "avgPlace": 4.85
      },
      {
        "level": 9,
        "games": 16934,
        "avgPlace": 2.47
      },
      {
        "level": 10,
        "games": 2869,
        "avgPlace": 1.46
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 447,
        "avgPlace": 1.85,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Shyvana19"
        ],
        "dropIds": [],
        "games": 83,
        "avgPlace": 1.88,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Alistar19"
        ],
        "dropIds": [],
        "games": 143,
        "avgPlace": 2.48,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Vladimir19"
        ],
        "dropIds": [],
        "games": 111,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 86,
        "avgPlace": 1.24,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 352,
        "avgPlace": 1.37,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Seraphine19_Indie",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 8890,
        "avgPlace": 3.81
      },
      {
        "unitId": "DA_Teemo19",
        "items": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ],
        "games": 3369,
        "avgPlace": 3.18
      },
      {
        "unitId": "DA_Swain19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "games": 184,
        "avgPlace": 4.27
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 135,
        "avgPlace": 1.19
      },
      {
        "unitId": "DA_Garen19",
        "star": 3,
        "games": 88,
        "avgPlace": 1.24
      },
      {
        "unitId": "DA_Nidalee19",
        "star": 2,
        "games": 4363,
        "avgPlace": 1.77
      },
      {
        "unitId": "DA_Rell19",
        "star": 2,
        "games": 1673,
        "avgPlace": 1.82
      },
      {
        "unitId": "DA_Nunu19",
        "star": 2,
        "games": 1766,
        "avgPlace": 1.85
      },
      {
        "unitId": "DA_Teemo19",
        "star": 2,
        "games": 12487,
        "avgPlace": 1.92
      }
    ]
  },
  "s19-da-mel19-254": {
    "clusterId": "431034",
    "totalGames": 82400,
    "overallAvg": 4.45,
    "finalLevels": [
      {
        "level": 7,
        "games": 437,
        "avgPlace": 7.77
      },
      {
        "level": 8,
        "games": 42890,
        "avgPlace": 5.72
      },
      {
        "level": 9,
        "games": 35451,
        "avgPlace": 3.12
      },
      {
        "level": 10,
        "games": 3622,
        "avgPlace": 2.04
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 571,
        "avgPlace": 2.26,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 1810,
        "avgPlace": 2.34,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 1030,
        "avgPlace": 2.91,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 11709,
        "avgPlace": 3.09,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 33,
        "avgPlace": 1.64,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Sona19"
        ],
        "dropIds": [],
        "games": 42,
        "avgPlace": 1.67,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 85,
        "avgPlace": 1.95,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rell19",
          "DA_TwistedFate19"
        ],
        "dropIds": [],
        "games": 124,
        "avgPlace": 2.17,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Aurora19",
        "items": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ],
        "games": 15913,
        "avgPlace": 4.19
      },
      {
        "unitId": "DA_Alistar19",
        "items": [
          "DA_ProtectorsVow",
          "DA_ProtectorsVow",
          "DA_ProtectorsVow"
        ],
        "games": 15799,
        "avgPlace": 3.89
      },
      {
        "unitId": "DA_Bard19",
        "items": [
          "DA_Morellonomicon",
          "DA_VoidStaff"
        ],
        "games": 2511,
        "avgPlace": 4.37
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Aurora19",
        "star": 3,
        "games": 678,
        "avgPlace": 1.13
      },
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 103,
        "avgPlace": 1.13
      },
      {
        "unitId": "DA_Alistar19",
        "star": 3,
        "games": 292,
        "avgPlace": 1.14
      },
      {
        "unitId": "DA_Locke19",
        "star": 3,
        "games": 348,
        "avgPlace": 1.19
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 841,
        "avgPlace": 1.7
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 289,
        "avgPlace": 1.79
      }
    ]
  },
  "s19-da-19-ahri-271": {
    "clusterId": "431031",
    "totalGames": 17719,
    "overallAvg": 4.64,
    "finalLevels": [
      {
        "level": 7,
        "games": 27,
        "avgPlace": 7.59
      },
      {
        "level": 8,
        "games": 6473,
        "avgPlace": 6.26
      },
      {
        "level": 9,
        "games": 7212,
        "avgPlace": 4.24
      },
      {
        "level": 10,
        "games": 4007,
        "avgPlace": 2.72
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Nidalee19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Bard19"
        ],
        "games": 105,
        "avgPlace": 3.5,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_DrMundo19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Bard19"
        ],
        "games": 600,
        "avgPlace": 3.53,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rell19"
        ],
        "dropIds": [
          "DA_Bard19"
        ],
        "games": 57,
        "avgPlace": 3.56,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Lucian19",
          "DA_Nidalee19"
        ],
        "dropIds": [
          "DA_Bard19"
        ],
        "games": 63,
        "avgPlace": 3.78,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_DrMundo19",
          "DA_Nidalee19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Bard19"
        ],
        "games": 94,
        "avgPlace": 1.79,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_DrMundo19",
          "DA_Smeech19",
          "DA_Viego19"
        ],
        "dropIds": [
          "DA_Bard19"
        ],
        "games": 32,
        "avgPlace": 2.06,
        "needsUnlock": true
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Garen19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_SteraksGage",
          "DA_SteraksGage"
        ],
        "games": 899,
        "avgPlace": 4.23
      },
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 778,
        "avgPlace": 4.11
      },
      {
        "unitId": "DA_DrMundo19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ],
        "games": 149,
        "avgPlace": 2.71
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 52,
        "avgPlace": 1.02
      },
      {
        "unitId": "DA_19_Ahri",
        "star": 3,
        "games": 102,
        "avgPlace": 1.03
      },
      {
        "unitId": "DA_Garen19",
        "star": 3,
        "games": 64,
        "avgPlace": 1.25
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 786,
        "avgPlace": 1.3
      },
      {
        "unitId": "DA_Smeech19",
        "star": 2,
        "games": 2257,
        "avgPlace": 2.02
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 1859,
        "avgPlace": 2.05
      }
    ]
  },
  "s19-classical-jhin": {
    "clusterId": "431004",
    "totalGames": 141041,
    "overallAvg": 4.38,
    "finalLevels": [
      {
        "level": 7,
        "games": 170,
        "avgPlace": 7.49
      },
      {
        "level": 8,
        "games": 52557,
        "avgPlace": 6.13
      },
      {
        "level": 9,
        "games": 71736,
        "avgPlace": 3.66
      },
      {
        "level": 10,
        "games": 16572,
        "avgPlace": 1.92
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Lucian19"
        ],
        "games": 95,
        "avgPlace": 2.66,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 245,
        "avgPlace": 2.75,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19",
          "DA_Swain19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 86,
        "avgPlace": 3.16,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 504,
        "avgPlace": 3.55,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 51,
        "avgPlace": 1.55,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 109,
        "avgPlace": 1.59,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 2.08,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Shyvana19"
        ],
        "dropIds": [],
        "games": 35,
        "avgPlace": 2.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Vladimir19",
        "items": [
          "DA_AdaptiveHelm",
          "DA_BlueBuff",
          "DA_Morellonomicon"
        ],
        "games": 3350,
        "avgPlace": 3.55
      },
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_VoidStaff"
        ],
        "games": 1399,
        "avgPlace": 4.26
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Thresh19",
        "star": 3,
        "games": 452,
        "avgPlace": 1.03
      },
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 169,
        "avgPlace": 1.1
      },
      {
        "unitId": "DA_Jhin19",
        "star": 3,
        "games": 1336,
        "avgPlace": 1.13
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 1111,
        "avgPlace": 1.62
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 2261,
        "avgPlace": 1.64
      },
      {
        "unitId": "DA_Smeech19",
        "star": 2,
        "games": 20045,
        "avgPlace": 2.07
      }
    ]
  },
  "s19-da-jinx19-1115": {
    "clusterId": "431014",
    "totalGames": 67424,
    "overallAvg": 4.49,
    "finalLevels": [
      {
        "level": 7,
        "games": 93,
        "avgPlace": 7.34
      },
      {
        "level": 8,
        "games": 25465,
        "avgPlace": 5.98
      },
      {
        "level": 9,
        "games": 33565,
        "avgPlace": 3.9
      },
      {
        "level": 10,
        "games": 8300,
        "avgPlace": 2.22
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 301,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 919,
        "avgPlace": 3.01,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 1731,
        "avgPlace": 4.31,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 218,
        "avgPlace": 4.57,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 926,
        "avgPlace": 1.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Leona19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 32,
        "avgPlace": 2.09,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_MissFortune19",
          "DA_Xayah19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 3.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 988,
        "avgPlace": 3.74
      },
      {
        "unitId": "DA_Yuumi19",
        "items": [
          "DA_BlueBuff",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 887,
        "avgPlace": 3.97
      },
      {
        "unitId": "DA_Braum19",
        "items": [
          "DA_Evenshroud",
          "DA_SunfireCape"
        ],
        "games": 201,
        "avgPlace": 4.36
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 78,
        "avgPlace": 1.06
      },
      {
        "unitId": "DA_Shyvana19",
        "star": 3,
        "games": 483,
        "avgPlace": 1.09
      },
      {
        "unitId": "DA_Yuumi19",
        "star": 3,
        "games": 344,
        "avgPlace": 1.33
      },
      {
        "unitId": "DA_Jinx19",
        "star": 3,
        "games": 442,
        "avgPlace": 1.43
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 1260,
        "avgPlace": 1.79
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 779,
        "avgPlace": 1.9
      }
    ]
  },
  "s19-choreographer-ahri": {
    "clusterId": "431031",
    "totalGames": 17719,
    "overallAvg": 4.64,
    "finalLevels": [
      {
        "level": 7,
        "games": 27,
        "avgPlace": 7.59
      },
      {
        "level": 8,
        "games": 6473,
        "avgPlace": 6.26
      },
      {
        "level": 9,
        "games": 7212,
        "avgPlace": 4.24
      },
      {
        "level": 10,
        "games": 4007,
        "avgPlace": 2.72
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Nidalee19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Viego19"
        ],
        "games": 105,
        "avgPlace": 3.5,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_DrMundo19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Viego19"
        ],
        "games": 600,
        "avgPlace": 3.53,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rell19"
        ],
        "dropIds": [
          "DA_Viego19"
        ],
        "games": 57,
        "avgPlace": 3.56,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Lucian19",
          "DA_Nidalee19"
        ],
        "dropIds": [
          "DA_Viego19"
        ],
        "games": 63,
        "avgPlace": 3.78,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_DrMundo19",
          "DA_Nidalee19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Viego19"
        ],
        "games": 94,
        "avgPlace": 1.79,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_DrMundo19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 32,
        "avgPlace": 2.06,
        "needsUnlock": true
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Garen19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_SteraksGage",
          "DA_SteraksGage"
        ],
        "games": 899,
        "avgPlace": 4.23
      },
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 778,
        "avgPlace": 4.11
      },
      {
        "unitId": "DA_DrMundo19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ],
        "games": 149,
        "avgPlace": 2.71
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 52,
        "avgPlace": 1.02
      },
      {
        "unitId": "DA_19_Ahri",
        "star": 3,
        "games": 102,
        "avgPlace": 1.03
      },
      {
        "unitId": "DA_Garen19",
        "star": 3,
        "games": 64,
        "avgPlace": 1.25
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 786,
        "avgPlace": 1.3
      },
      {
        "unitId": "DA_Smeech19",
        "star": 2,
        "games": 2257,
        "avgPlace": 2.02
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 1859,
        "avgPlace": 2.05
      }
    ]
  },
  "s19-bodyguard-jax": {
    "clusterId": "431005",
    "totalGames": 124448,
    "overallAvg": 4.13,
    "finalLevels": [
      {
        "level": 7,
        "games": 32817,
        "avgPlace": 5.95
      },
      {
        "level": 8,
        "games": 40945,
        "avgPlace": 3.41
      },
      {
        "level": 9,
        "games": 31891,
        "avgPlace": 1.76
      },
      {
        "level": 10,
        "games": 2566,
        "avgPlace": 1.35
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rell19",
          "DA_Zeri19"
        ],
        "dropIds": [
          "DA_Leona19"
        ],
        "games": 90,
        "avgPlace": 1.31,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_DrMundo19",
          "DA_Zeri19"
        ],
        "dropIds": [
          "DA_Kennen19"
        ],
        "games": 347,
        "avgPlace": 1.4,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Tibbers19",
          "DA_Zeri19"
        ],
        "dropIds": [
          "DA_Kennen19"
        ],
        "games": 158,
        "avgPlace": 1.51,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Vladimir19"
        ],
        "dropIds": [],
        "games": 829,
        "avgPlace": 1.61,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Locke19",
          "DA_Zeri19"
        ],
        "dropIds": [],
        "games": 62,
        "avgPlace": 1.23,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_TwistedFate19",
          "DA_Zeri19"
        ],
        "dropIds": [],
        "games": 48,
        "avgPlace": 1.27,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Seraphine19_Indie",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 17671,
        "avgPlace": 3.43
      },
      {
        "unitId": "DA_Vi19",
        "items": [
          "DA_Bloodthirster",
          "DA_SteraksGage",
          "DA_TitansResolve"
        ],
        "games": 363,
        "avgPlace": 2.06
      },
      {
        "unitId": "DA_KSante19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ],
        "games": 236,
        "avgPlace": 3.65
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Leona19",
        "star": 3,
        "games": 109,
        "avgPlace": 1.03
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 65,
        "avgPlace": 1.32
      },
      {
        "unitId": "DA_Vladimir19",
        "star": 2,
        "games": 923,
        "avgPlace": 1.46
      },
      {
        "unitId": "DA_Nunu19",
        "star": 2,
        "games": 355,
        "avgPlace": 1.54
      },
      {
        "unitId": "DA_Zeri19",
        "star": 2,
        "games": 7506,
        "avgPlace": 1.57
      },
      {
        "unitId": "DA_Vi19",
        "star": 2,
        "games": 16752,
        "avgPlace": 1.58
      }
    ]
  },
  "s19-renegade-qiyana": {
    "clusterId": "431010",
    "totalGames": 79709,
    "overallAvg": 4.17,
    "finalLevels": [
      {
        "level": 7,
        "games": 30329,
        "avgPlace": 5.63
      },
      {
        "level": 8,
        "games": 28578,
        "avgPlace": 3.39
      },
      {
        "level": 9,
        "games": 13774,
        "avgPlace": 2.21
      },
      {
        "level": 10,
        "games": 3182,
        "avgPlace": 1.74
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Akali_TrueDamage19",
          "DA_Pyke19"
        ],
        "dropIds": [
          "DA_Aurora19"
        ],
        "games": 174,
        "avgPlace": 1.66,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Akali_TrueDamage19",
          "DA_Pyke19"
        ],
        "dropIds": [
          "DA_Kennen19"
        ],
        "games": 221,
        "avgPlace": 1.8,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Leona19"
        ],
        "dropIds": [],
        "games": 139,
        "avgPlace": 2.22,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Neeko19"
        ],
        "dropIds": [],
        "games": 51,
        "avgPlace": 2.22,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Akali_TrueDamage19",
          "DA_Leona19",
          "DA_Pyke19"
        ],
        "dropIds": [
          "DA_Kennen19"
        ],
        "games": 59,
        "avgPlace": 1.29,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Akali_TrueDamage19",
          "DA_Pyke19"
        ],
        "dropIds": [],
        "games": 224,
        "avgPlace": 1.43,
        "needsUnlock": true
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Evelynn19",
        "items": [
          "DA_NashorsTooth",
          "DA_RabadonsDeathcap",
          "DA_StrikersFlail"
        ],
        "games": 3975,
        "avgPlace": 3.47
      },
      {
        "unitId": "DA_Ekko19",
        "items": [
          "DA_Evenshroud",
          "DA_IonicSpark",
          "DA_SunfireCape"
        ],
        "games": 1090,
        "avgPlace": 2.88
      },
      {
        "unitId": "DA_Aurora19",
        "items": [
          "DA_Morellonomicon",
          "DA_VoidStaff"
        ],
        "games": 435,
        "avgPlace": 3.71
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Graves19",
        "star": 3,
        "games": 185,
        "avgPlace": 1.2
      },
      {
        "unitId": "DA_Aurora19",
        "star": 3,
        "games": 110,
        "avgPlace": 1.3
      },
      {
        "unitId": "DA_AkaliKDA19",
        "star": 2,
        "games": 95,
        "avgPlace": 1.46
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 96,
        "avgPlace": 1.51
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 458,
        "avgPlace": 1.63
      },
      {
        "unitId": "DA_Akali_TrueDamage19",
        "star": 2,
        "games": 3082,
        "avgPlace": 1.77
      }
    ]
  },
  "s19-oceansong-ashe": {
    "clusterId": "431000",
    "totalGames": 60844,
    "overallAvg": 4.2,
    "finalLevels": [
      {
        "level": 7,
        "games": 17566,
        "avgPlace": 5.24
      },
      {
        "level": 8,
        "games": 24362,
        "avgPlace": 3.33
      },
      {
        "level": 9,
        "games": 9330,
        "avgPlace": 2.24
      },
      {
        "level": 10,
        "games": 730,
        "avgPlace": 1.79
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 50,
        "avgPlace": 1.8,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Jax19",
          "DA_Vi19"
        ],
        "dropIds": [
          "DA_Yorick19"
        ],
        "games": 67,
        "avgPlace": 2.01,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Taliyah19",
          "DA_Vi19"
        ],
        "dropIds": [
          "DA_Yorick19"
        ],
        "games": 1027,
        "avgPlace": 2.04,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 155,
        "avgPlace": 2.17,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Taliyah19",
          "DA_Zeri19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 1.78,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rell19",
          "DA_Taliyah19"
        ],
        "dropIds": [],
        "games": 38,
        "avgPlace": 2,
        "needsUnlock": true
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Lulu19",
        "items": [
          "DA_ArchangelsStaff",
          "DA_BlueBuff",
          "DA_SpearOfShojin"
        ],
        "games": 4059,
        "avgPlace": 3.56
      },
      {
        "unitId": "DA_Taric19",
        "items": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "games": 215,
        "avgPlace": 4.83
      },
      {
        "unitId": "DA_Zac19",
        "items": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "games": 199,
        "avgPlace": 3.58
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 53,
        "avgPlace": 1.6
      },
      {
        "unitId": "DA_Vi19",
        "star": 2,
        "games": 829,
        "avgPlace": 1.98
      },
      {
        "unitId": "DA_Nidalee19",
        "star": 2,
        "games": 416,
        "avgPlace": 2
      },
      {
        "unitId": "DA_Taliyah19",
        "star": 2,
        "games": 1513,
        "avgPlace": 2.01
      },
      {
        "unitId": "DA_Rell19",
        "star": 2,
        "games": 179,
        "avgPlace": 2.22
      },
      {
        "unitId": "DA_Zeri19",
        "star": 2,
        "games": 372,
        "avgPlace": 2.24
      }
    ]
  },
  "s19-illbeats-draven": {
    "clusterId": "431022",
    "totalGames": 59447,
    "overallAvg": 4.31,
    "finalLevels": [
      {
        "level": 7,
        "games": 27637,
        "avgPlace": 6.07
      },
      {
        "level": 8,
        "games": 21083,
        "avgPlace": 3.16
      },
      {
        "level": 9,
        "games": 9313,
        "avgPlace": 1.95
      },
      {
        "level": 10,
        "games": 1219,
        "avgPlace": 1.73
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 257,
        "avgPlace": 1.6,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Alistar19"
        ],
        "dropIds": [],
        "games": 65,
        "avgPlace": 1.6,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Mel19"
        ],
        "dropIds": [],
        "games": 887,
        "avgPlace": 1.62,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Pyke19"
        ],
        "dropIds": [],
        "games": 108,
        "avgPlace": 1.67,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Mel19",
          "DA_Yuumi19"
        ],
        "dropIds": [],
        "games": 66,
        "avgPlace": 1.38,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rell19",
          "DA_Yuumi19"
        ],
        "dropIds": [],
        "games": 148,
        "avgPlace": 1.4,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_KaiSa19",
        "items": [
          "DA_GuinsoosRageblade",
          "DA_KrakensFury",
          "DA_LastWhisper"
        ],
        "games": 5180,
        "avgPlace": 3.82
      },
      {
        "unitId": "DA_Illaoi19",
        "items": [
          "DA_ProtectorsVow",
          "DA_ProtectorsVow",
          "DA_ProtectorsVow"
        ],
        "games": 895,
        "avgPlace": 4.24
      },
      {
        "unitId": "DA_Swain19",
        "items": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "games": 403,
        "avgPlace": 4.07
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Vayne19",
        "star": 3,
        "games": 69,
        "avgPlace": 1.19
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 43,
        "avgPlace": 1.7
      },
      {
        "unitId": "DA_Rell19",
        "star": 2,
        "games": 934,
        "avgPlace": 1.76
      },
      {
        "unitId": "DA_Vladimir19",
        "star": 2,
        "games": 65,
        "avgPlace": 1.91
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 99,
        "avgPlace": 1.96
      },
      {
        "unitId": "DA_Vi19",
        "star": 2,
        "games": 289,
        "avgPlace": 2.04
      }
    ]
  },
  "s19-juggernaut-vayne": {
    "clusterId": "431013",
    "totalGames": 135235,
    "overallAvg": 4.34,
    "finalLevels": [
      {
        "level": 7,
        "games": 314,
        "avgPlace": 7.85
      },
      {
        "level": 8,
        "games": 46135,
        "avgPlace": 6.14
      },
      {
        "level": 9,
        "games": 69540,
        "avgPlace": 3.71
      },
      {
        "level": 10,
        "games": 19243,
        "avgPlace": 2.21
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_TwistedFate19",
          "DA_Vi19"
        ],
        "dropIds": [
          "DA_Gnar19"
        ],
        "games": 448,
        "avgPlace": 2.68,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_TwistedFate19"
        ],
        "dropIds": [
          "DA_Gnar19"
        ],
        "games": 1195,
        "avgPlace": 2.69,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 1278,
        "avgPlace": 3.12,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19",
          "DA_TwistedFate19"
        ],
        "dropIds": [
          "DA_Gnar19"
        ],
        "games": 647,
        "avgPlace": 3.36,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Sona19",
          "DA_TwistedFate19"
        ],
        "dropIds": [
          "DA_Gnar19"
        ],
        "games": 42,
        "avgPlace": 1.83,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Mordekaiser19",
          "DA_TwistedFate19"
        ],
        "dropIds": [],
        "games": 35,
        "avgPlace": 1.83,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Braum19",
          "DA_TwistedFate19",
          "DA_Vi19"
        ],
        "dropIds": [
          "DA_Gnar19"
        ],
        "games": 51,
        "avgPlace": 1.92,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_TwistedFate19",
          "DA_Vi19"
        ],
        "dropIds": [],
        "games": 571,
        "avgPlace": 1.95,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Graves19",
        "items": [
          "DA_HandOfJustice",
          "DA_SteraksGage",
          "DA_StrikersFlail"
        ],
        "games": 5982,
        "avgPlace": 3.82
      },
      {
        "unitId": "DA_Yorick19",
        "items": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "games": 1423,
        "avgPlace": 4.42
      },
      {
        "unitId": "DA_Pyke19",
        "items": [
          "DA_EdgeOfNight",
          "DA_HandOfJustice",
          "DA_SteraksGage"
        ],
        "games": 786,
        "avgPlace": 3.26
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Yorick19",
        "star": 3,
        "games": 526,
        "avgPlace": 1.13
      },
      {
        "unitId": "DA_Graves19",
        "star": 3,
        "games": 1387,
        "avgPlace": 1.16
      },
      {
        "unitId": "DA_Vayne19",
        "star": 3,
        "games": 861,
        "avgPlace": 1.17
      },
      {
        "unitId": "DA_Zac19",
        "star": 3,
        "games": 377,
        "avgPlace": 1.17
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 740,
        "avgPlace": 1.84
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 2452,
        "avgPlace": 2.01
      }
    ]
  },
  "s19-swiftstriker-kayle": {
    "clusterId": "431007",
    "totalGames": 118377,
    "overallAvg": 4.28,
    "finalLevels": [
      {
        "level": 7,
        "games": 139,
        "avgPlace": 7.31
      },
      {
        "level": 8,
        "games": 44068,
        "avgPlace": 5.78
      },
      {
        "level": 9,
        "games": 60011,
        "avgPlace": 3.69
      },
      {
        "level": 10,
        "games": 14157,
        "avgPlace": 2.12
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Bard19"
        ],
        "games": 318,
        "avgPlace": 2.58,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 2648,
        "avgPlace": 2.88,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Zeri19"
        ],
        "dropIds": [],
        "games": 6281,
        "avgPlace": 3.57,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Zeri19",
          "DA_Ziggs19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 2975,
        "avgPlace": 3.71,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Smeech19",
          "DA_Sona19"
        ],
        "dropIds": [],
        "games": 265,
        "avgPlace": 1.84,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Mordekaiser19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 30,
        "avgPlace": 1.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Zeri19",
          "DA_Ziggs19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 47,
        "avgPlace": 2.15,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rell19",
          "DA_Zeri19",
          "DA_Ziggs19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 326,
        "avgPlace": 2.25,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 6887,
        "avgPlace": 3.6
      },
      {
        "unitId": "DA_Bard19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 2002,
        "avgPlace": 3.76
      },
      {
        "unitId": "DA_Locke19",
        "items": [
          "DA_EdgeOfNight",
          "DA_HandOfJustice",
          "DA_JeweledGauntlet"
        ],
        "games": 1559,
        "avgPlace": 3.83
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 187,
        "avgPlace": 1.08
      },
      {
        "unitId": "DA_Kayle19",
        "star": 3,
        "games": 395,
        "avgPlace": 1.13
      },
      {
        "unitId": "DA_Locke19",
        "star": 3,
        "games": 448,
        "avgPlace": 1.16
      },
      {
        "unitId": "DA_Yorick19",
        "star": 3,
        "games": 351,
        "avgPlace": 1.2
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 617,
        "avgPlace": 1.71
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 2942,
        "avgPlace": 1.83
      }
    ]
  },
  "s19-heavenscale-xayah": {
    "clusterId": "431032",
    "totalGames": 43768,
    "overallAvg": 4.49,
    "finalLevels": [
      {
        "level": 7,
        "games": 84,
        "avgPlace": 7.58
      },
      {
        "level": 8,
        "games": 12236,
        "avgPlace": 6.6
      },
      {
        "level": 9,
        "games": 23066,
        "avgPlace": 4.27
      },
      {
        "level": 10,
        "games": 7454,
        "avgPlace": 2.09
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_DrMundo19",
          "DA_Rakan19"
        ],
        "dropIds": [
          "DA_KSante19"
        ],
        "games": 102,
        "avgPlace": 2.31,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 181,
        "avgPlace": 2.6,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_DrMundo19"
        ],
        "dropIds": [],
        "games": 7053,
        "avgPlace": 3.38,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_DrMundo19",
          "DA_Rell19"
        ],
        "dropIds": [
          "DA_KSante19"
        ],
        "games": 327,
        "avgPlace": 3.56,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_DrMundo19",
          "DA_Rakan19",
          "DA_Rell19"
        ],
        "dropIds": [
          "DA_Alune19"
        ],
        "games": 37,
        "avgPlace": 1.35,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_DrMundo19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 464,
        "avgPlace": 1.49,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_DrMundo19",
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 1228,
        "avgPlace": 1.79,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_DrMundo19",
          "DA_TwistedFate19"
        ],
        "dropIds": [],
        "games": 247,
        "avgPlace": 1.87,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_MissFortune19",
        "items": [
          "DA_InfinityEdge",
          "DA_LastWhisper",
          "DA_SpearOfShojin"
        ],
        "games": 538,
        "avgPlace": 3.45
      },
      {
        "unitId": "DA_DrMundo19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ],
        "games": 490,
        "avgPlace": 2.99
      },
      {
        "unitId": "DA_Janna19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 470,
        "avgPlace": 3.67
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Xayah19",
        "star": 3,
        "games": 402,
        "avgPlace": 1.04
      },
      {
        "unitId": "DA_Wukong19",
        "star": 3,
        "games": 93,
        "avgPlace": 1.1
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 890,
        "avgPlace": 1.53
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 808,
        "avgPlace": 1.71
      },
      {
        "unitId": "DA_LeeSin19",
        "star": 2,
        "games": 15376,
        "avgPlace": 2.33
      }
    ]
  },
  "s19-jazz-ahri": {
    "clusterId": "431011",
    "totalGames": 68647,
    "overallAvg": 4.41,
    "finalLevels": [
      {
        "level": 7,
        "games": 89,
        "avgPlace": 7.37
      },
      {
        "level": 8,
        "games": 28756,
        "avgPlace": 6.12
      },
      {
        "level": 9,
        "games": 30096,
        "avgPlace": 3.6
      },
      {
        "level": 10,
        "games": 9702,
        "avgPlace": 1.83
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 1297,
        "avgPlace": 2.57,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Lucian19"
        ],
        "games": 139,
        "avgPlace": 2.67,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nidalee19"
        ],
        "dropIds": [],
        "games": 2007,
        "avgPlace": 3.73,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_DrMundo19"
        ],
        "dropIds": [],
        "games": 2652,
        "avgPlace": 4.27,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Smeech19",
          "DA_Yone19"
        ],
        "dropIds": [],
        "games": 41,
        "avgPlace": 1.49,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 521,
        "avgPlace": 1.62,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 50,
        "avgPlace": 2.32,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_DrMundo19",
          "DA_Nidalee19"
        ],
        "dropIds": [],
        "games": 159,
        "avgPlace": 2.43,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Yuumi19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 3897,
        "avgPlace": 3.77
      },
      {
        "unitId": "DA_Leona19",
        "items": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "games": 1098,
        "avgPlace": 3.95
      },
      {
        "unitId": "DA_DrMundo19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ],
        "games": 175,
        "avgPlace": 2.34
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Leona19",
        "star": 3,
        "games": 131,
        "avgPlace": 1
      },
      {
        "unitId": "DA_19_Ahri",
        "star": 3,
        "games": 528,
        "avgPlace": 1.06
      },
      {
        "unitId": "DA_Garen19",
        "star": 3,
        "games": 331,
        "avgPlace": 1.14
      },
      {
        "unitId": "DA_Yuumi19",
        "star": 3,
        "games": 558,
        "avgPlace": 1.22
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 1250,
        "avgPlace": 1.52
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 1476,
        "avgPlace": 1.55
      }
    ]
  },
  "s19-pentakill-mordekaiser": {
    "clusterId": "431001",
    "totalGames": 32409,
    "overallAvg": 4.38,
    "finalLevels": [
      {
        "level": 7,
        "games": 133,
        "avgPlace": 7.49
      },
      {
        "level": 8,
        "games": 9116,
        "avgPlace": 6.31
      },
      {
        "level": 9,
        "games": 18959,
        "avgPlace": 3.95
      },
      {
        "level": 10,
        "games": 4149,
        "avgPlace": 1.92
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Kayle19",
          "DA_Rakan19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 57,
        "avgPlace": 2.09,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 427,
        "avgPlace": 2.1,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 5390,
        "avgPlace": 3.88,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Yone19"
        ],
        "dropIds": [],
        "games": 423,
        "avgPlace": 4.04,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_19_Ahri",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 66,
        "avgPlace": 1.47,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Kayle19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 63,
        "avgPlace": 1.49,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rell19",
          "DA_Syndra19"
        ],
        "dropIds": [],
        "games": 62,
        "avgPlace": 2.03,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_19_Ahri",
          "DA_Syndra19"
        ],
        "dropIds": [],
        "games": 51,
        "avgPlace": 2.16,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Garen19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_SteraksGage",
          "DA_SteraksGage"
        ],
        "games": 1107,
        "avgPlace": 4.02
      },
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 1105,
        "avgPlace": 3.8
      },
      {
        "unitId": "DA_Nidalee19",
        "items": [
          "DA_JeweledGauntlet",
          "DA_Morellonomicon",
          "DA_VoidStaff"
        ],
        "games": 383,
        "avgPlace": 3.66
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Yorick19",
        "star": 3,
        "games": 84,
        "avgPlace": 1.19
      },
      {
        "unitId": "DA_Garen19",
        "star": 3,
        "games": 48,
        "avgPlace": 1.19
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 1098,
        "avgPlace": 1.48
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 394,
        "avgPlace": 1.61
      }
    ]
  },
  "s19-emblem-da-hitmaker19-emblem": {
    "clusterId": "431004",
    "totalGames": 141041,
    "overallAvg": 4.38,
    "finalLevels": [
      {
        "level": 7,
        "games": 170,
        "avgPlace": 7.49
      },
      {
        "level": 8,
        "games": 52557,
        "avgPlace": 6.13
      },
      {
        "level": 9,
        "games": 71736,
        "avgPlace": 3.66
      },
      {
        "level": 10,
        "games": 16572,
        "avgPlace": 1.92
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Lucian19"
        ],
        "games": 95,
        "avgPlace": 2.66,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 2085,
        "avgPlace": 2.76,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 504,
        "avgPlace": 3.55,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 5581,
        "avgPlace": 3.63,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 51,
        "avgPlace": 1.55,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 109,
        "avgPlace": 1.59,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 2.08,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Shyvana19"
        ],
        "dropIds": [],
        "games": 35,
        "avgPlace": 2.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Jhin19",
        "items": [
          "DA_Deathblade",
          "DA_InfinityEdge",
          "DA_LastWhisper"
        ],
        "games": 33038,
        "avgPlace": 4.24
      },
      {
        "unitId": "DA_Vladimir19",
        "items": [
          "DA_AdaptiveHelm",
          "DA_BlueBuff",
          "DA_Morellonomicon"
        ],
        "games": 3350,
        "avgPlace": 3.55
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Thresh19",
        "star": 3,
        "games": 452,
        "avgPlace": 1.03
      },
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 169,
        "avgPlace": 1.1
      },
      {
        "unitId": "DA_Jhin19",
        "star": 3,
        "games": 1336,
        "avgPlace": 1.13
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 1111,
        "avgPlace": 1.62
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 2261,
        "avgPlace": 1.64
      },
      {
        "unitId": "DA_Smeech19",
        "star": 2,
        "games": 20045,
        "avgPlace": 2.07
      }
    ]
  },
  "s19-emblem-da-mosher19-emblem": {
    "clusterId": "431004",
    "totalGames": 141041,
    "overallAvg": 4.38,
    "finalLevels": [
      {
        "level": 7,
        "games": 170,
        "avgPlace": 7.49
      },
      {
        "level": 8,
        "games": 52557,
        "avgPlace": 6.13
      },
      {
        "level": 9,
        "games": 71736,
        "avgPlace": 3.66
      },
      {
        "level": 10,
        "games": 16572,
        "avgPlace": 1.92
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Lucian19"
        ],
        "games": 95,
        "avgPlace": 2.66,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 2085,
        "avgPlace": 2.76,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 504,
        "avgPlace": 3.55,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 5581,
        "avgPlace": 3.63,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 51,
        "avgPlace": 1.55,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 109,
        "avgPlace": 1.59,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 2.08,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Shyvana19"
        ],
        "dropIds": [],
        "games": 35,
        "avgPlace": 2.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Jhin19",
        "items": [
          "DA_Deathblade",
          "DA_InfinityEdge",
          "DA_LastWhisper"
        ],
        "games": 33038,
        "avgPlace": 4.24
      },
      {
        "unitId": "DA_Vladimir19",
        "items": [
          "DA_AdaptiveHelm",
          "DA_BlueBuff",
          "DA_Morellonomicon"
        ],
        "games": 3350,
        "avgPlace": 3.55
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Thresh19",
        "star": 3,
        "games": 452,
        "avgPlace": 1.03
      },
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 169,
        "avgPlace": 1.1
      },
      {
        "unitId": "DA_Jhin19",
        "star": 3,
        "games": 1336,
        "avgPlace": 1.13
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 1111,
        "avgPlace": 1.62
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 2261,
        "avgPlace": 1.64
      },
      {
        "unitId": "DA_Smeech19",
        "star": 2,
        "games": 20045,
        "avgPlace": 2.07
      }
    ]
  },
  "s19-emblem-da-pentakill19-emblem": {
    "clusterId": "431020",
    "totalGames": 35242,
    "overallAvg": 4.6,
    "finalLevels": [
      {
        "level": 7,
        "games": 322,
        "avgPlace": 7.48
      },
      {
        "level": 8,
        "games": 13822,
        "avgPlace": 6.13
      },
      {
        "level": 9,
        "games": 17093,
        "avgPlace": 3.84
      },
      {
        "level": 10,
        "games": 3877,
        "avgPlace": 2.1
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 391,
        "avgPlace": 2.32,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Gnar19",
          "DA_Rakan19"
        ],
        "dropIds": [
          "DA_Swain19"
        ],
        "games": 73,
        "avgPlace": 2.59,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19",
          "DA_Zeri19"
        ],
        "dropIds": [
          "DA_Viego19"
        ],
        "games": 65,
        "avgPlace": 3.05,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19",
          "DA_Rell19"
        ],
        "dropIds": [
          "DA_Viego19"
        ],
        "games": 52,
        "avgPlace": 3.21,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 31,
        "avgPlace": 1.58,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Gnar19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 93,
        "avgPlace": 1.85,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 84,
        "avgPlace": 1.9,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Zeri19"
        ],
        "dropIds": [],
        "games": 45,
        "avgPlace": 2.13,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Mordekaiser19",
        "items": [
          "DA_Bloodthirster",
          "DA_EdgeOfNight",
          "DA_GuinsoosRageblade"
        ],
        "games": 6106,
        "avgPlace": 4.16
      },
      {
        "unitId": "DA_Swain19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ],
        "games": 76,
        "avgPlace": 5.72
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Kayle19",
        "star": 3,
        "games": 96,
        "avgPlace": 1.18
      },
      {
        "unitId": "DA_Yorick19",
        "star": 3,
        "games": 98,
        "avgPlace": 1.22
      },
      {
        "unitId": "DA_Locke19",
        "star": 3,
        "games": 60,
        "avgPlace": 1.25
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 952,
        "avgPlace": 1.63
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 317,
        "avgPlace": 1.73
      }
    ]
  },
  "s19-emblem-da-heartsteel19-emblem": {
    "clusterId": "431014",
    "totalGames": 67424,
    "overallAvg": 4.49,
    "finalLevels": [
      {
        "level": 7,
        "games": 93,
        "avgPlace": 7.34
      },
      {
        "level": 8,
        "games": 25465,
        "avgPlace": 5.98
      },
      {
        "level": 9,
        "games": 33565,
        "avgPlace": 3.9
      },
      {
        "level": 10,
        "games": 8300,
        "avgPlace": 2.22
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 301,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 919,
        "avgPlace": 3.01,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 1731,
        "avgPlace": 4.31,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 218,
        "avgPlace": 4.57,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 926,
        "avgPlace": 1.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Leona19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 32,
        "avgPlace": 2.09,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_MissFortune19",
          "DA_Xayah19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 3.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 988,
        "avgPlace": 3.74
      },
      {
        "unitId": "DA_Yuumi19",
        "items": [
          "DA_BlueBuff",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 887,
        "avgPlace": 3.97
      },
      {
        "unitId": "DA_Braum19",
        "items": [
          "DA_Evenshroud",
          "DA_SunfireCape"
        ],
        "games": 201,
        "avgPlace": 4.36
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 78,
        "avgPlace": 1.06
      },
      {
        "unitId": "DA_Shyvana19",
        "star": 3,
        "games": 483,
        "avgPlace": 1.09
      },
      {
        "unitId": "DA_Yuumi19",
        "star": 3,
        "games": 344,
        "avgPlace": 1.33
      },
      {
        "unitId": "DA_Jinx19",
        "star": 3,
        "games": 442,
        "avgPlace": 1.43
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 1260,
        "avgPlace": 1.79
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 779,
        "avgPlace": 1.9
      }
    ]
  },
  "s19-emblem-da-oceansong19-emblem": {
    "clusterId": "431006",
    "totalGames": 23117,
    "overallAvg": 4.51,
    "finalLevels": [
      {
        "level": 7,
        "games": 45,
        "avgPlace": 7.49
      },
      {
        "level": 8,
        "games": 7607,
        "avgPlace": 6.26
      },
      {
        "level": 9,
        "games": 12813,
        "avgPlace": 3.94
      },
      {
        "level": 10,
        "games": 2649,
        "avgPlace": 2.19
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 79,
        "avgPlace": 2.44,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Pyke19",
          "DA_Rakan19"
        ],
        "dropIds": [
          "DA_Syndra19"
        ],
        "games": 55,
        "avgPlace": 2.49,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nidalee19"
        ],
        "dropIds": [],
        "games": 117,
        "avgPlace": 3.32,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Garen19"
        ],
        "dropIds": [],
        "games": 92,
        "avgPlace": 3.62,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Pyke19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 84,
        "avgPlace": 1.64,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Pyke19",
          "DA_Rakan19",
          "DA_Zoe19"
        ],
        "dropIds": [
          "DA_Syndra19"
        ],
        "games": 31,
        "avgPlace": 1.81,
        "needsUnlock": true
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Taliyah19",
        "items": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ],
        "games": 1569,
        "avgPlace": 4.02
      },
      {
        "unitId": "DA_Graves19",
        "items": [
          "DA_HandOfJustice",
          "DA_Quicksilver",
          "DA_SteraksGage"
        ],
        "games": 420,
        "avgPlace": 4.28
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Zac19",
        "star": 3,
        "games": 42,
        "avgPlace": 1.14
      },
      {
        "unitId": "DA_Graves19",
        "star": 3,
        "games": 121,
        "avgPlace": 1.17
      },
      {
        "unitId": "DA_Yuumi19",
        "star": 3,
        "games": 99,
        "avgPlace": 1.38
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 405,
        "avgPlace": 1.6
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 183,
        "avgPlace": 2.09
      }
    ]
  },
  "s19-emblem-da-illbeats19-emblem": {
    "clusterId": "431014",
    "totalGames": 67424,
    "overallAvg": 4.49,
    "finalLevels": [
      {
        "level": 7,
        "games": 93,
        "avgPlace": 7.34
      },
      {
        "level": 8,
        "games": 25465,
        "avgPlace": 5.98
      },
      {
        "level": 9,
        "games": 33565,
        "avgPlace": 3.9
      },
      {
        "level": 10,
        "games": 8300,
        "avgPlace": 2.22
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 301,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 919,
        "avgPlace": 3.01,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 1731,
        "avgPlace": 4.31,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 218,
        "avgPlace": 4.57,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 926,
        "avgPlace": 1.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Leona19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 32,
        "avgPlace": 2.09,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_MissFortune19",
          "DA_Xayah19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 3.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 988,
        "avgPlace": 3.74
      },
      {
        "unitId": "DA_Yuumi19",
        "items": [
          "DA_BlueBuff",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 887,
        "avgPlace": 3.97
      },
      {
        "unitId": "DA_Braum19",
        "items": [
          "DA_Evenshroud",
          "DA_SunfireCape"
        ],
        "games": 201,
        "avgPlace": 4.36
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 78,
        "avgPlace": 1.06
      },
      {
        "unitId": "DA_Shyvana19",
        "star": 3,
        "games": 483,
        "avgPlace": 1.09
      },
      {
        "unitId": "DA_Yuumi19",
        "star": 3,
        "games": 344,
        "avgPlace": 1.33
      },
      {
        "unitId": "DA_Jinx19",
        "star": 3,
        "games": 442,
        "avgPlace": 1.43
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 1260,
        "avgPlace": 1.79
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 779,
        "avgPlace": 1.9
      }
    ]
  },
  "s19-emblem-da-renegade19-emblem": {
    "clusterId": "431034",
    "totalGames": 82400,
    "overallAvg": 4.45,
    "finalLevels": [
      {
        "level": 7,
        "games": 437,
        "avgPlace": 7.77
      },
      {
        "level": 8,
        "games": 42890,
        "avgPlace": 5.72
      },
      {
        "level": 9,
        "games": 35451,
        "avgPlace": 3.12
      },
      {
        "level": 10,
        "games": 3622,
        "avgPlace": 2.04
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 571,
        "avgPlace": 2.26,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 1810,
        "avgPlace": 2.34,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 1030,
        "avgPlace": 2.91,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 11709,
        "avgPlace": 3.09,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 33,
        "avgPlace": 1.64,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Sona19"
        ],
        "dropIds": [],
        "games": 42,
        "avgPlace": 1.67,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 85,
        "avgPlace": 1.95,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rell19",
          "DA_TwistedFate19"
        ],
        "dropIds": [],
        "games": 124,
        "avgPlace": 2.17,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Aurora19",
        "items": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ],
        "games": 15913,
        "avgPlace": 4.19
      },
      {
        "unitId": "DA_Alistar19",
        "items": [
          "DA_ProtectorsVow",
          "DA_ProtectorsVow",
          "DA_ProtectorsVow"
        ],
        "games": 15799,
        "avgPlace": 3.89
      },
      {
        "unitId": "DA_Bard19",
        "items": [
          "DA_Morellonomicon",
          "DA_VoidStaff"
        ],
        "games": 2511,
        "avgPlace": 4.37
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Aurora19",
        "star": 3,
        "games": 678,
        "avgPlace": 1.13
      },
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 103,
        "avgPlace": 1.13
      },
      {
        "unitId": "DA_Alistar19",
        "star": 3,
        "games": 292,
        "avgPlace": 1.14
      },
      {
        "unitId": "DA_Locke19",
        "star": 3,
        "games": 348,
        "avgPlace": 1.19
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 841,
        "avgPlace": 1.7
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 289,
        "avgPlace": 1.79
      }
    ]
  },
  "s19-emblem-da-jazz19-emblem": {
    "clusterId": "431014",
    "totalGames": 67424,
    "overallAvg": 4.49,
    "finalLevels": [
      {
        "level": 7,
        "games": 93,
        "avgPlace": 7.34
      },
      {
        "level": 8,
        "games": 25465,
        "avgPlace": 5.98
      },
      {
        "level": 9,
        "games": 33565,
        "avgPlace": 3.9
      },
      {
        "level": 10,
        "games": 8300,
        "avgPlace": 2.22
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 301,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 919,
        "avgPlace": 3.01,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 1731,
        "avgPlace": 4.31,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 218,
        "avgPlace": 4.57,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 926,
        "avgPlace": 1.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Leona19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 32,
        "avgPlace": 2.09,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_MissFortune19",
          "DA_Xayah19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 3.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 988,
        "avgPlace": 3.74
      },
      {
        "unitId": "DA_Yuumi19",
        "items": [
          "DA_BlueBuff",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 887,
        "avgPlace": 3.97
      },
      {
        "unitId": "DA_Braum19",
        "items": [
          "DA_Evenshroud",
          "DA_SunfireCape"
        ],
        "games": 201,
        "avgPlace": 4.36
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 78,
        "avgPlace": 1.06
      },
      {
        "unitId": "DA_Shyvana19",
        "star": 3,
        "games": 483,
        "avgPlace": 1.09
      },
      {
        "unitId": "DA_Yuumi19",
        "star": 3,
        "games": 344,
        "avgPlace": 1.33
      },
      {
        "unitId": "DA_Jinx19",
        "star": 3,
        "games": 442,
        "avgPlace": 1.43
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 1260,
        "avgPlace": 1.79
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 779,
        "avgPlace": 1.9
      }
    ]
  },
  "s19-emblem-da-virtuosos19-emblem": {
    "clusterId": "431004",
    "totalGames": 141041,
    "overallAvg": 4.38,
    "finalLevels": [
      {
        "level": 7,
        "games": 170,
        "avgPlace": 7.49
      },
      {
        "level": 8,
        "games": 52557,
        "avgPlace": 6.13
      },
      {
        "level": 9,
        "games": 71736,
        "avgPlace": 3.66
      },
      {
        "level": 10,
        "games": 16572,
        "avgPlace": 1.92
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Lucian19"
        ],
        "games": 95,
        "avgPlace": 2.66,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 2085,
        "avgPlace": 2.76,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 504,
        "avgPlace": 3.55,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 5581,
        "avgPlace": 3.63,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 51,
        "avgPlace": 1.55,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 109,
        "avgPlace": 1.59,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 2.08,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nunu19",
          "DA_Shyvana19"
        ],
        "dropIds": [],
        "games": 35,
        "avgPlace": 2.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Jhin19",
        "items": [
          "DA_Deathblade",
          "DA_InfinityEdge",
          "DA_LastWhisper"
        ],
        "games": 33038,
        "avgPlace": 4.24
      },
      {
        "unitId": "DA_Vladimir19",
        "items": [
          "DA_AdaptiveHelm",
          "DA_BlueBuff",
          "DA_Morellonomicon"
        ],
        "games": 3350,
        "avgPlace": 3.55
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Thresh19",
        "star": 3,
        "games": 452,
        "avgPlace": 1.03
      },
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 169,
        "avgPlace": 1.1
      },
      {
        "unitId": "DA_Jhin19",
        "star": 3,
        "games": 1336,
        "avgPlace": 1.13
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 1111,
        "avgPlace": 1.62
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 2261,
        "avgPlace": 1.64
      },
      {
        "unitId": "DA_Smeech19",
        "star": 2,
        "games": 20045,
        "avgPlace": 2.07
      }
    ]
  },
  "s19-emblem-da-choreographer19-emblem": {
    "clusterId": "431014",
    "totalGames": 67424,
    "overallAvg": 4.49,
    "finalLevels": [
      {
        "level": 7,
        "games": 93,
        "avgPlace": 7.34
      },
      {
        "level": 8,
        "games": 25465,
        "avgPlace": 5.98
      },
      {
        "level": 9,
        "games": 33565,
        "avgPlace": 3.9
      },
      {
        "level": 10,
        "games": 8300,
        "avgPlace": 2.22
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 301,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 919,
        "avgPlace": 3.01,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 1731,
        "avgPlace": 4.31,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 218,
        "avgPlace": 4.57,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 926,
        "avgPlace": 1.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Leona19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 32,
        "avgPlace": 2.09,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_MissFortune19",
          "DA_Xayah19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 3.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 988,
        "avgPlace": 3.74
      },
      {
        "unitId": "DA_Yuumi19",
        "items": [
          "DA_BlueBuff",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 887,
        "avgPlace": 3.97
      },
      {
        "unitId": "DA_Braum19",
        "items": [
          "DA_Evenshroud",
          "DA_SunfireCape"
        ],
        "games": 201,
        "avgPlace": 4.36
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 78,
        "avgPlace": 1.06
      },
      {
        "unitId": "DA_Shyvana19",
        "star": 3,
        "games": 483,
        "avgPlace": 1.09
      },
      {
        "unitId": "DA_Yuumi19",
        "star": 3,
        "games": 344,
        "avgPlace": 1.33
      },
      {
        "unitId": "DA_Jinx19",
        "star": 3,
        "games": 442,
        "avgPlace": 1.43
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 1260,
        "avgPlace": 1.79
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 779,
        "avgPlace": 1.9
      }
    ]
  },
  "s19-emblem-da-demonvision19-emblem": {
    "clusterId": "431018",
    "totalGames": 7562,
    "overallAvg": 4.78,
    "finalLevels": [
      {
        "level": 7,
        "games": 52,
        "avgPlace": 7.48
      },
      {
        "level": 8,
        "games": 2824,
        "avgPlace": 6.23
      },
      {
        "level": 9,
        "games": 3710,
        "avgPlace": 4.21
      },
      {
        "level": 10,
        "games": 967,
        "avgPlace": 2.57
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_TwistedFate19"
        ],
        "dropIds": [],
        "games": 190,
        "avgPlace": 3.64,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Kayle19",
          "DA_TwistedFate19"
        ],
        "dropIds": [
          "DA_Gnar19"
        ],
        "games": 64,
        "avgPlace": 3.7,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_TwistedFate19",
          "DA_Varus19"
        ],
        "dropIds": [
          "DA_Camille19"
        ],
        "games": 65,
        "avgPlace": 3.75,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_TwistedFate19",
          "DA_Varus19"
        ],
        "dropIds": [],
        "games": 69,
        "avgPlace": 3.12,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Locke19",
        "items": [
          "DA_EdgeOfNight",
          "DA_HandOfJustice",
          "DA_JeweledGauntlet"
        ],
        "games": 140,
        "avgPlace": 4.95
      },
      {
        "unitId": "DA_Pyke19",
        "items": [
          "DA_EdgeOfNight",
          "DA_HandOfJustice",
          "DA_SteraksGage"
        ],
        "games": 118,
        "avgPlace": 4.23
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Vayne19",
        "star": 3,
        "games": 40,
        "avgPlace": 1.43
      },
      {
        "unitId": "DA_Locke19",
        "star": 3,
        "games": 45,
        "avgPlace": 1.44
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 102,
        "avgPlace": 1.88
      },
      {
        "unitId": "DA_Smeech19",
        "star": 2,
        "games": 71,
        "avgPlace": 2.17
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 88,
        "avgPlace": 2.32
      }
    ]
  },
  "s19-emblem-da-kda19-emblem": {
    "clusterId": "431014",
    "totalGames": 67424,
    "overallAvg": 4.49,
    "finalLevels": [
      {
        "level": 7,
        "games": 93,
        "avgPlace": 7.34
      },
      {
        "level": 8,
        "games": 25465,
        "avgPlace": 5.98
      },
      {
        "level": 9,
        "games": 33565,
        "avgPlace": 3.9
      },
      {
        "level": 10,
        "games": 8300,
        "avgPlace": 2.22
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 301,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 919,
        "avgPlace": 3.01,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 1731,
        "avgPlace": 4.31,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 218,
        "avgPlace": 4.57,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 926,
        "avgPlace": 1.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Leona19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 32,
        "avgPlace": 2.09,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_MissFortune19",
          "DA_Xayah19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 3.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 988,
        "avgPlace": 3.74
      },
      {
        "unitId": "DA_Yuumi19",
        "items": [
          "DA_BlueBuff",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 887,
        "avgPlace": 3.97
      },
      {
        "unitId": "DA_Braum19",
        "items": [
          "DA_Evenshroud",
          "DA_SunfireCape"
        ],
        "games": 201,
        "avgPlace": 4.36
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 78,
        "avgPlace": 1.06
      },
      {
        "unitId": "DA_Shyvana19",
        "star": 3,
        "games": 483,
        "avgPlace": 1.09
      },
      {
        "unitId": "DA_Yuumi19",
        "star": 3,
        "games": 344,
        "avgPlace": 1.33
      },
      {
        "unitId": "DA_Jinx19",
        "star": 3,
        "games": 442,
        "avgPlace": 1.43
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 1260,
        "avgPlace": 1.79
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 779,
        "avgPlace": 1.9
      }
    ]
  },
  "s19-emblem-da-arcanist19-emblem": {
    "clusterId": "431014",
    "totalGames": 67424,
    "overallAvg": 4.49,
    "finalLevels": [
      {
        "level": 7,
        "games": 93,
        "avgPlace": 7.34
      },
      {
        "level": 8,
        "games": 25465,
        "avgPlace": 5.98
      },
      {
        "level": 9,
        "games": 33565,
        "avgPlace": 3.9
      },
      {
        "level": 10,
        "games": 8300,
        "avgPlace": 2.22
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 301,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 919,
        "avgPlace": 3.01,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 1731,
        "avgPlace": 4.31,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 218,
        "avgPlace": 4.57,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 926,
        "avgPlace": 1.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Leona19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 32,
        "avgPlace": 2.09,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_MissFortune19",
          "DA_Xayah19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 3.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 988,
        "avgPlace": 3.74
      },
      {
        "unitId": "DA_Yuumi19",
        "items": [
          "DA_BlueBuff",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 887,
        "avgPlace": 3.97
      },
      {
        "unitId": "DA_Braum19",
        "items": [
          "DA_Evenshroud",
          "DA_SunfireCape"
        ],
        "games": 201,
        "avgPlace": 4.36
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 78,
        "avgPlace": 1.06
      },
      {
        "unitId": "DA_Shyvana19",
        "star": 3,
        "games": 483,
        "avgPlace": 1.09
      },
      {
        "unitId": "DA_Yuumi19",
        "star": 3,
        "games": 344,
        "avgPlace": 1.33
      },
      {
        "unitId": "DA_Jinx19",
        "star": 3,
        "games": 442,
        "avgPlace": 1.43
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 1260,
        "avgPlace": 1.79
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 779,
        "avgPlace": 1.9
      }
    ]
  },
  "s19-emblem-da-swiftstriker19-emblem": {
    "clusterId": "431019",
    "totalGames": 55803,
    "overallAvg": 4.61,
    "finalLevels": [
      {
        "level": 7,
        "games": 12381,
        "avgPlace": 6.58
      },
      {
        "level": 8,
        "games": 18217,
        "avgPlace": 4.85
      },
      {
        "level": 9,
        "games": 16934,
        "avgPlace": 2.47
      },
      {
        "level": 10,
        "games": 2869,
        "avgPlace": 1.46
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 447,
        "avgPlace": 1.85,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Shyvana19"
        ],
        "dropIds": [],
        "games": 83,
        "avgPlace": 1.88,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Alistar19"
        ],
        "dropIds": [],
        "games": 143,
        "avgPlace": 2.48,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Vladimir19"
        ],
        "dropIds": [],
        "games": 111,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 86,
        "avgPlace": 1.24,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Nidalee19",
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 352,
        "avgPlace": 1.37,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Kobuko19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "games": 12485,
        "avgPlace": 4.17
      },
      {
        "unitId": "DA_Ziggs19",
        "items": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 8181,
        "avgPlace": 4.54
      },
      {
        "unitId": "DA_Teemo19",
        "items": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ],
        "games": 3369,
        "avgPlace": 3.18
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 135,
        "avgPlace": 1.19
      },
      {
        "unitId": "DA_Garen19",
        "star": 3,
        "games": 88,
        "avgPlace": 1.24
      },
      {
        "unitId": "DA_Nidalee19",
        "star": 2,
        "games": 4363,
        "avgPlace": 1.77
      },
      {
        "unitId": "DA_Rell19",
        "star": 2,
        "games": 1673,
        "avgPlace": 1.82
      },
      {
        "unitId": "DA_Nunu19",
        "star": 2,
        "games": 1766,
        "avgPlace": 1.85
      },
      {
        "unitId": "DA_Teemo19",
        "star": 2,
        "games": 12487,
        "avgPlace": 1.92
      }
    ]
  },
  "s19-emblem-da-manager19-emblem": {
    "clusterId": "431014",
    "totalGames": 67424,
    "overallAvg": 4.49,
    "finalLevels": [
      {
        "level": 7,
        "games": 93,
        "avgPlace": 7.34
      },
      {
        "level": 8,
        "games": 25465,
        "avgPlace": 5.98
      },
      {
        "level": 9,
        "games": 33565,
        "avgPlace": 3.9
      },
      {
        "level": 10,
        "games": 8300,
        "avgPlace": 2.22
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [
          "DA_Mel19"
        ],
        "games": 301,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 919,
        "avgPlace": 3.01,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Rell19"
        ],
        "dropIds": [],
        "games": 1731,
        "avgPlace": 4.31,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Nunu19"
        ],
        "dropIds": [],
        "games": 218,
        "avgPlace": 4.57,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Rakan19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 926,
        "avgPlace": 1.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Leona19",
          "DA_Smeech19"
        ],
        "dropIds": [],
        "games": 32,
        "avgPlace": 2.09,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_MissFortune19",
          "DA_Xayah19"
        ],
        "dropIds": [],
        "games": 37,
        "avgPlace": 3.14,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Mel19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 988,
        "avgPlace": 3.74
      },
      {
        "unitId": "DA_Yuumi19",
        "items": [
          "DA_BlueBuff",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 887,
        "avgPlace": 3.97
      },
      {
        "unitId": "DA_Braum19",
        "items": [
          "DA_Evenshroud",
          "DA_SunfireCape"
        ],
        "games": 201,
        "avgPlace": 4.36
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Mel19",
        "star": 3,
        "games": 78,
        "avgPlace": 1.06
      },
      {
        "unitId": "DA_Shyvana19",
        "star": 3,
        "games": 483,
        "avgPlace": 1.09
      },
      {
        "unitId": "DA_Yuumi19",
        "star": 3,
        "games": 344,
        "avgPlace": 1.33
      },
      {
        "unitId": "DA_Jinx19",
        "star": 3,
        "games": 442,
        "avgPlace": 1.43
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 1260,
        "avgPlace": 1.79
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 779,
        "avgPlace": 1.9
      }
    ]
  },
  "s19-emblem-da-frontman19-emblem": {
    "clusterId": "431019",
    "totalGames": 55803,
    "overallAvg": 4.61,
    "finalLevels": [
      {
        "level": 7,
        "games": 12381,
        "avgPlace": 6.58
      },
      {
        "level": 8,
        "games": 18217,
        "avgPlace": 4.85
      },
      {
        "level": 9,
        "games": 16934,
        "avgPlace": 2.47
      },
      {
        "level": 10,
        "games": 2869,
        "avgPlace": 1.46
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Garen19"
        ],
        "dropIds": [],
        "games": 447,
        "avgPlace": 1.85,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Garen19",
          "DA_Shyvana19"
        ],
        "dropIds": [
          "DA_Nunu19"
        ],
        "games": 83,
        "avgPlace": 1.88,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Alistar19",
          "DA_Garen19"
        ],
        "dropIds": [
          "DA_Nunu19"
        ],
        "games": 143,
        "avgPlace": 2.48,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Garen19",
          "DA_Vladimir19"
        ],
        "dropIds": [
          "DA_Nunu19"
        ],
        "games": 111,
        "avgPlace": 2.87,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Garen19",
          "DA_Nidalee19"
        ],
        "dropIds": [],
        "games": 86,
        "avgPlace": 1.24,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Garen19",
          "DA_Nidalee19",
          "DA_Rell19"
        ],
        "dropIds": [
          "DA_Nunu19"
        ],
        "games": 352,
        "avgPlace": 1.37,
        "needsUnlock": false
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Ziggs19",
        "items": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 8181,
        "avgPlace": 4.54
      },
      {
        "unitId": "DA_Teemo19",
        "items": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ],
        "games": 3369,
        "avgPlace": 3.18
      },
      {
        "unitId": "DA_Swain19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "games": 184,
        "avgPlace": 4.27
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 135,
        "avgPlace": 1.19
      },
      {
        "unitId": "DA_Garen19",
        "star": 3,
        "games": 88,
        "avgPlace": 1.24
      },
      {
        "unitId": "DA_Nidalee19",
        "star": 2,
        "games": 4363,
        "avgPlace": 1.77
      },
      {
        "unitId": "DA_Rell19",
        "star": 2,
        "games": 1673,
        "avgPlace": 1.82
      },
      {
        "unitId": "DA_Nunu19",
        "star": 2,
        "games": 1766,
        "avgPlace": 1.85
      },
      {
        "unitId": "DA_Teemo19",
        "star": 2,
        "games": 12487,
        "avgPlace": 1.92
      }
    ]
  },
  "s19-emblem-da-juggernaut19-emblem": {
    "clusterId": "431026",
    "totalGames": 19365,
    "overallAvg": 4.43,
    "finalLevels": [
      {
        "level": 7,
        "games": 293,
        "avgPlace": 7.45
      },
      {
        "level": 8,
        "games": 6172,
        "avgPlace": 6.2
      },
      {
        "level": 9,
        "games": 9684,
        "avgPlace": 3.9
      },
      {
        "level": 10,
        "games": 3127,
        "avgPlace": 2.19
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Gnar19",
          "DA_Rakan19"
        ],
        "dropIds": [
          "DA_Pyke19"
        ],
        "games": 185,
        "avgPlace": 2.86,
        "needsUnlock": true
      },
      {
        "level": 9,
        "addIds": [
          "DA_Gnar19",
          "DA_Vi19"
        ],
        "dropIds": [
          "DA_Pyke19"
        ],
        "games": 198,
        "avgPlace": 3.39,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Gnar19",
          "DA_Vi19"
        ],
        "dropIds": [
          "DA_Braum19"
        ],
        "games": 90,
        "avgPlace": 3.53,
        "needsUnlock": false
      },
      {
        "level": 9,
        "addIds": [
          "DA_Gnar19",
          "DA_Samira19"
        ],
        "dropIds": [
          "DA_TwistedFate19"
        ],
        "games": 116,
        "avgPlace": 5.28,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Ekko19",
          "DA_Gnar19",
          "DA_Vi19"
        ],
        "dropIds": [
          "DA_Pyke19"
        ],
        "games": 102,
        "avgPlace": 1.85,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Gnar19",
          "DA_Rakan19"
        ],
        "dropIds": [],
        "games": 240,
        "avgPlace": 2.03,
        "needsUnlock": true
      },
      {
        "level": 10,
        "addIds": [
          "DA_Annie19",
          "DA_Gnar19",
          "DA_Vi19"
        ],
        "dropIds": [
          "DA_Pyke19"
        ],
        "games": 34,
        "avgPlace": 2.06,
        "needsUnlock": false
      },
      {
        "level": 10,
        "addIds": [
          "DA_Gnar19",
          "DA_Sona19"
        ],
        "dropIds": [],
        "games": 62,
        "avgPlace": 2.23,
        "needsUnlock": true
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Yorick19",
        "items": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ],
        "games": 531,
        "avgPlace": 3.94
      },
      {
        "unitId": "DA_Draven19",
        "items": [
          "DA_InfinityEdge",
          "DA_LastWhisper",
          "DA_SpearOfShojin"
        ],
        "games": 423,
        "avgPlace": 3.66
      },
      {
        "unitId": "DA_TwistedFate19",
        "items": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_VoidStaff"
        ],
        "games": 118,
        "avgPlace": 3.43
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Yorick19",
        "star": 3,
        "games": 80,
        "avgPlace": 1.26
      },
      {
        "unitId": "DA_Vayne19",
        "star": 3,
        "games": 123,
        "avgPlace": 1.28
      },
      {
        "unitId": "DA_Sona19",
        "star": 2,
        "games": 174,
        "avgPlace": 1.91
      },
      {
        "unitId": "DA_Rakan19",
        "star": 2,
        "games": 459,
        "avgPlace": 1.92
      },
      {
        "unitId": "DA_Mordekaiser19",
        "star": 2,
        "games": 35,
        "avgPlace": 2.26
      }
    ]
  },
  "s19-emblem-da-bodyguard19-emblem": {
    "clusterId": "431040",
    "totalGames": 5398,
    "overallAvg": 4.91,
    "finalLevels": [
      {
        "level": 7,
        "games": 1746,
        "avgPlace": 5.91
      },
      {
        "level": 8,
        "games": 1880,
        "avgPlace": 4.06
      },
      {
        "level": 9,
        "games": 849,
        "avgPlace": 2.63
      },
      {
        "level": 10,
        "games": 116,
        "avgPlace": 3.02
      }
    ],
    "capOptions": [],
    "subCarries": [
      {
        "unitId": "DA_Jax19",
        "items": [
          "DA_Bloodthirster",
          "DA_SpearOfShojin",
          "DA_TitansResolve"
        ],
        "games": 2166,
        "avgPlace": 4.51
      },
      {
        "unitId": "DA_RenataGlasc19",
        "items": [
          "DA_ArchangelsStaff",
          "DA_ArchangelsStaff",
          "DA_HextechGunblade"
        ],
        "games": 335,
        "avgPlace": 4.72
      },
      {
        "unitId": "DA_Nasus19",
        "items": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "games": 127,
        "avgPlace": 4.2
      }
    ],
    "winOuts": [
      {
        "unitId": "DA_Vi19",
        "star": 2,
        "games": 288,
        "avgPlace": 2.09
      }
    ]
  },
  "s19-emblem-da-ionicspark19-emblem": {
    "clusterId": "431030",
    "totalGames": 1993,
    "overallAvg": 4.49,
    "finalLevels": [
      {
        "level": 7,
        "games": 186,
        "avgPlace": 6.47
      },
      {
        "level": 8,
        "games": 928,
        "avgPlace": 5.09
      },
      {
        "level": 9,
        "games": 703,
        "avgPlace": 3.44
      },
      {
        "level": 10,
        "games": 136,
        "avgPlace": 2.16
      }
    ],
    "capOptions": [
      {
        "level": 9,
        "addIds": [
          "DA_Tibbers19"
        ],
        "dropIds": [],
        "games": 142,
        "avgPlace": 3.01,
        "needsUnlock": true
      }
    ],
    "subCarries": [
      {
        "unitId": "DA_Elise19",
        "items": [
          "DA_HandOfJustice",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ],
        "games": 534,
        "avgPlace": 4.35
      },
      {
        "unitId": "DA_Aurora19",
        "items": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ],
        "games": 55,
        "avgPlace": 3.8
      }
    ],
    "winOuts": []
  }
};

export function lateCapFor(compId: string): CompLateCap | null {
  return SET19_LATE_CAPS[compId] ?? null;
}
