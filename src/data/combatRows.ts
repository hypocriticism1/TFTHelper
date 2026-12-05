/**
 * Level-8 boards from MetaTFT set 19, queue 1100, cluster 430.
 * Collected 2026-12-05 KST.
 * List: https://api-hc.metatft.com/tft-comps-api/comps_data
 * Row: https://api-hc.metatft.com/tft-comps-api/comp_details?comp={cluster}&cluster_id=430
 * Live patch at collection, from https://api-hc.metatft.com/tft-stat-api/games?days=1
 * current_patch: 19.1b, started 2026-12-03T04:05:55.530Z.
 * The cluster record was published 2026-12-03T21:01:37.024Z, after that patch started.
 * tactics.tools comp rows do not carry a star or an item list, so these rows are MetaTFT.
 *
 * A row is options["8"] with at least 300 games and eight distinct units.
 * Star is that cluster's unique modal tier for the unit, and only tiers 1, 2, and 3.
 * The option itself does not publish a star. Four-star attack damage is not in the
 * published curve, so a four-star modal drops the row.
 * Health and attack damage come from the tactics.tools unit file. A 0 is dropped.
 * Items are that cluster's most common build for the unit. The option does not
 * publish items. Traits are the option's traits_list with the trailing tier removed.
 * The same eight units keep the row with the most games.
 * Top 4 is not on these records.
 */
export const COMBAT_ROW_SOURCE = {
  name: "MetaTFT",
  listUrl: "https://api-hc.metatft.com/tft-comps-api/comps_data",
  rowUrl: "https://api-hc.metatft.com/tft-comps-api/comp_details?comp={cluster}&cluster_id=430",
  patchUrl: "https://api-hc.metatft.com/tft-stat-api/games?days=1",
  patch: "19.1b",
  patchStartedAt: "2026-12-03T04:05:55.530Z",
  clusterPublishedAt: "2026-12-03T21:01:37.024Z",
  set: "TFTSet19",
  queue: 1100,
  clusterId: 430,
  readOn: "2026-12-05",
  zone: "KST",
  minGames: 300,
  level: 8,
} as const;

export type CombatPublicRow = {
  id: string;
  cluster: string;
  games: number;
  place: number;
  units: readonly { id: string; star: 1 | 2 | 3 }[];
  items: readonly { unitId: string; itemIds: readonly string[] }[];
  traits: readonly string[];
};

export const COMBAT_ROWS: readonly CombatPublicRow[] = [
  {
    "id": "430000:DA_Galio19&DA_Jhin19&DA_KSante19&DA_Lucian19&DA_Mel19&DA_Nasus19&DA_RenataGlasc19&DA_Thresh19",
    "cluster": "430000",
    "games": 372,
    "place": 6.0323,
    "units": [
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Jhin19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Lucian19",
        "star": 2
      },
      {
        "id": "DA_Mel19",
        "star": 2
      },
      {
        "id": "DA_Nasus19",
        "star": 2
      },
      {
        "id": "DA_RenataGlasc19",
        "star": 2
      },
      {
        "id": "DA_Thresh19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Jhin19",
        "itemIds": [
          "DA_Deathblade",
          "DA_InfinityEdge",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lucian19",
        "itemIds": [
          "DA_Component_BFSword"
        ]
      },
      {
        "unitId": "DA_Mel19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Nasus19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Thresh19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Encore19",
      "DA_Frontman19",
      "DA_Heartsteel19",
      "DA_Jazz19",
      "DA_RnB19",
      "DA_Virtuosos19"
    ]
  },
  {
    "id": "430000:DA_Galio19&DA_Jhin19&DA_KSante19&DA_Lucian19&DA_Mel19&DA_Nasus19&DA_Thresh19&DA_Vladimir19",
    "cluster": "430000",
    "games": 16800,
    "place": 5.4763,
    "units": [
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Jhin19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Lucian19",
        "star": 2
      },
      {
        "id": "DA_Mel19",
        "star": 2
      },
      {
        "id": "DA_Nasus19",
        "star": 2
      },
      {
        "id": "DA_Thresh19",
        "star": 2
      },
      {
        "id": "DA_Vladimir19",
        "star": 1
      }
    ],
    "items": [
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Jhin19",
        "itemIds": [
          "DA_Deathblade",
          "DA_InfinityEdge",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lucian19",
        "itemIds": [
          "DA_Component_BFSword"
        ]
      },
      {
        "unitId": "DA_Mel19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Nasus19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Thresh19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ]
      },
      {
        "unitId": "DA_Vladimir19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Bodyguard19",
      "DA_Encore19",
      "DA_Frontman19",
      "DA_Heartsteel19",
      "DA_Jazz19",
      "DA_RnB19",
      "DA_Virtuosos19"
    ]
  },
  {
    "id": "430001:DA_19_Ahri&DA_Alune19&DA_DrMundo19&DA_Garen19&DA_KSante19&DA_Leona19&DA_Malzahar19&DA_Yone19",
    "cluster": "430001",
    "games": 1303,
    "place": 5.2855,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 2
      },
      {
        "id": "DA_Alune19",
        "star": 2
      },
      {
        "id": "DA_DrMundo19",
        "star": 1
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Malzahar19",
        "star": 2
      },
      {
        "id": "DA_Yone19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Alune19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_DrMundo19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SteraksGage",
          "DA_SteraksGage"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Malzahar19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yone19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Choreographer19",
      "DA_DrMundo19_UniqueTrait",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_KDA19",
      "DA_Malzahar19_UniqueTrait",
      "DA_Manager19",
      "DA_Prodigy19"
    ]
  },
  {
    "id": "430001:DA_19_Ahri&DA_Alune19&DA_Garen19&DA_KSante19&DA_Leona19&DA_Malzahar19&DA_Nidalee19&DA_Yone19",
    "cluster": "430001",
    "games": 769,
    "place": 4.8856,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 2
      },
      {
        "id": "DA_Alune19",
        "star": 2
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Malzahar19",
        "star": 2
      },
      {
        "id": "DA_Nidalee19",
        "star": 1
      },
      {
        "id": "DA_Yone19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Alune19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SteraksGage",
          "DA_SteraksGage"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Malzahar19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Nidalee19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yone19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Choreographer19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_KDA19",
      "DA_Malzahar19_UniqueTrait",
      "DA_Manager19",
      "DA_Nidalee19_UniqueTrait",
      "DA_Prodigy19"
    ]
  },
  {
    "id": "430001:DA_19_Ahri&DA_Alune19&DA_Garen19&DA_KSante19&DA_Leona19&DA_Malzahar19&DA_Viego19&DA_Yone19",
    "cluster": "430001",
    "games": 10973,
    "place": 4.9409,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 2
      },
      {
        "id": "DA_Alune19",
        "star": 2
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Malzahar19",
        "star": 2
      },
      {
        "id": "DA_Viego19",
        "star": 2
      },
      {
        "id": "DA_Yone19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Alune19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SteraksGage",
          "DA_SteraksGage"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Malzahar19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yone19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Choreographer19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_KDA19",
      "DA_Malzahar19_UniqueTrait",
      "DA_Manager19",
      "DA_Mosher19",
      "DA_Prodigy19"
    ]
  },
  {
    "id": "430002:DA_Gnar19&DA_Graves19&DA_Olaf19&DA_Pyke19&DA_Taric19&DA_Vayne19&DA_Yorick19&DA_Zac19",
    "cluster": "430002",
    "games": 7696,
    "place": 5.8577,
    "units": [
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_Graves19",
        "star": 2
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Pyke19",
        "star": 1
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_Vayne19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_TacticiansCrown"
        ]
      },
      {
        "unitId": "DA_Graves19",
        "itemIds": [
          "DA_HandOfJustice",
          "DA_SteraksGage",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Pyke19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Vayne19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_KrakensFury",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ]
      }
    ],
    "traits": [
      "DA_DemonVision19",
      "DA_Juggernaut19",
      "DA_OceanSong19",
      "DA_Pentakill19",
      "DA_Renegade19",
      "DA_Trickshot19"
    ]
  },
  {
    "id": "430002:DA_Gnar19&DA_Graves19&DA_Olaf19&DA_Taric19&DA_TwistedFate19&DA_Vayne19&DA_Yorick19&DA_Zac19",
    "cluster": "430002",
    "games": 602,
    "place": 5.5449,
    "units": [
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_Graves19",
        "star": 2
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_TwistedFate19",
        "star": 2
      },
      {
        "id": "DA_Vayne19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_TacticiansCrown"
        ]
      },
      {
        "unitId": "DA_Graves19",
        "itemIds": [
          "DA_HandOfJustice",
          "DA_SteraksGage",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_TwistedFate19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Vayne19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_KrakensFury",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ]
      }
    ],
    "traits": [
      "DA_Juggernaut19",
      "DA_OceanSong19",
      "DA_Pentakill19",
      "DA_Trickshot19",
      "DA_TwistedFate19_UniqueTrait"
    ]
  },
  {
    "id": "430002:DA_Graves19&DA_Olaf19&DA_Pyke19&DA_Taric19&DA_TwistedFate19&DA_Vayne19&DA_Yorick19&DA_Zac19",
    "cluster": "430002",
    "games": 1261,
    "place": 5.7224,
    "units": [
      {
        "id": "DA_Graves19",
        "star": 2
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Pyke19",
        "star": 1
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_TwistedFate19",
        "star": 2
      },
      {
        "id": "DA_Vayne19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Graves19",
        "itemIds": [
          "DA_HandOfJustice",
          "DA_SteraksGage",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Pyke19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_TwistedFate19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Vayne19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_KrakensFury",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ]
      }
    ],
    "traits": [
      "DA_DemonVision19",
      "DA_Juggernaut19",
      "DA_OceanSong19",
      "DA_Renegade19",
      "DA_Trickshot19",
      "DA_TwistedFate19_UniqueTrait"
    ]
  },
  {
    "id": "430003:DA_Ashe19&DA_Bard19&DA_Galio19&DA_Jax19&DA_KSante19&DA_Renekton19&DA_Vi19&DA_Zac19",
    "cluster": "430003",
    "games": 1356,
    "place": 2.8267,
    "units": [
      {
        "id": "DA_Ashe19",
        "star": 3
      },
      {
        "id": "DA_Bard19",
        "star": 2
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Jax19",
        "star": 3
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Renekton19",
        "star": 3
      },
      {
        "id": "DA_Vi19",
        "star": 1
      },
      {
        "id": "DA_Zac19",
        "star": 1
      }
    ],
    "items": [
      {
        "unitId": "DA_Ashe19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_LastWhisper",
          "DA_RedBuff"
        ]
      },
      {
        "unitId": "DA_Bard19",
        "itemIds": [
          "DA_Bard19_UniqueItem"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Jax19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Renekton19",
        "itemIds": [
          "DA_HandOfJustice",
          "DA_InfinityEdge",
          "DA_SteraksGage"
        ]
      },
      {
        "unitId": "DA_Vi19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_EDM19",
      "DA_Frontman19",
      "DA_Heartsteel19",
      "DA_Jazz19",
      "DA_Juggernaut19",
      "DA_OceanSong19",
      "DA_Swiftstriker19"
    ]
  },
  {
    "id": "430004:DA_Amumu19&DA_Aphelios19&DA_Briar19&DA_Camille19&DA_Kayn19&DA_Viego19&DA_Yasuo19&DA_Yone19",
    "cluster": "430004",
    "games": 592,
    "place": 2.8716,
    "units": [
      {
        "id": "DA_Amumu19",
        "star": 3
      },
      {
        "id": "DA_Aphelios19",
        "star": 1
      },
      {
        "id": "DA_Briar19",
        "star": 3
      },
      {
        "id": "DA_Camille19",
        "star": 2
      },
      {
        "id": "DA_Kayn19",
        "star": 2
      },
      {
        "id": "DA_Viego19",
        "star": 3
      },
      {
        "id": "DA_Yasuo19",
        "star": 2
      },
      {
        "id": "DA_Yone19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Amumu19",
        "itemIds": [
          "DA_Evenshroud",
          "DA_GargoyleStoneplate",
          "DA_SunfireCape"
        ]
      },
      {
        "unitId": "DA_Aphelios19",
        "itemIds": [
          "DA_Mosher19_Emblem"
        ]
      },
      {
        "unitId": "DA_Briar19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_SteraksGage",
          "DA_TitansResolve"
        ]
      },
      {
        "unitId": "DA_Camille19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Kayn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_EdgeOfNight",
          "DA_HandOfJustice",
          "DA_InfinityEdge"
        ]
      },
      {
        "unitId": "DA_Yasuo19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yone19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Amumu19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_Mosher19"
    ]
  },
  {
    "id": "430004:DA_Amumu19&DA_Briar19&DA_Camille19&DA_Garen19&DA_Kayn19&DA_Viego19&DA_Yasuo19&DA_Yone19",
    "cluster": "430004",
    "games": 7321,
    "place": 3.0413,
    "units": [
      {
        "id": "DA_Amumu19",
        "star": 3
      },
      {
        "id": "DA_Briar19",
        "star": 3
      },
      {
        "id": "DA_Camille19",
        "star": 2
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_Kayn19",
        "star": 2
      },
      {
        "id": "DA_Viego19",
        "star": 3
      },
      {
        "id": "DA_Yasuo19",
        "star": 2
      },
      {
        "id": "DA_Yone19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Amumu19",
        "itemIds": [
          "DA_Evenshroud",
          "DA_GargoyleStoneplate",
          "DA_SunfireCape"
        ]
      },
      {
        "unitId": "DA_Briar19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_SteraksGage",
          "DA_TitansResolve"
        ]
      },
      {
        "unitId": "DA_Camille19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_Mosher19_Emblem"
        ]
      },
      {
        "unitId": "DA_Kayn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_EdgeOfNight",
          "DA_HandOfJustice",
          "DA_InfinityEdge"
        ]
      },
      {
        "unitId": "DA_Yasuo19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yone19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Amumu19_UniqueTrait",
      "DA_Choreographer19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_Mosher19"
    ]
  },
  {
    "id": "430004:DA_Amumu19&DA_Briar19&DA_Camille19&DA_Kayn19&DA_Nidalee19&DA_Viego19&DA_Yasuo19&DA_Yone19",
    "cluster": "430004",
    "games": 442,
    "place": 2.9163,
    "units": [
      {
        "id": "DA_Amumu19",
        "star": 3
      },
      {
        "id": "DA_Briar19",
        "star": 3
      },
      {
        "id": "DA_Camille19",
        "star": 2
      },
      {
        "id": "DA_Kayn19",
        "star": 2
      },
      {
        "id": "DA_Nidalee19",
        "star": 1
      },
      {
        "id": "DA_Viego19",
        "star": 3
      },
      {
        "id": "DA_Yasuo19",
        "star": 2
      },
      {
        "id": "DA_Yone19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Amumu19",
        "itemIds": [
          "DA_Evenshroud",
          "DA_GargoyleStoneplate",
          "DA_SunfireCape"
        ]
      },
      {
        "unitId": "DA_Briar19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_SteraksGage",
          "DA_TitansResolve"
        ]
      },
      {
        "unitId": "DA_Camille19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Kayn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Nidalee19",
        "itemIds": [
          "DA_Mosher19_Emblem"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_EdgeOfNight",
          "DA_HandOfJustice",
          "DA_InfinityEdge"
        ]
      },
      {
        "unitId": "DA_Yasuo19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yone19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Amumu19_UniqueTrait",
      "DA_Choreographer19",
      "DA_Heartsteel19",
      "DA_Mosher19",
      "DA_Nidalee19_UniqueTrait"
    ]
  },
  {
    "id": "430005:DA_Braum19&DA_Draven19&DA_Gnar19&DA_KaiSa19&DA_Olaf19&DA_Vayne19&DA_Yorick19&DA_Zac19",
    "cluster": "430005",
    "games": 412,
    "place": 5.8131,
    "units": [
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_Draven19",
        "star": 2
      },
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_KaiSa19",
        "star": 2
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Vayne19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Draven19",
        "itemIds": [
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_TacticiansCrown"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Vayne19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_InfinityEdge",
          "DA_KrakensFury"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_ProtectorsVow",
          "DA_SpiritVisage"
        ]
      }
    ],
    "traits": [
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_Pentakill19",
      "DA_Trickshot19"
    ]
  },
  {
    "id": "430005:DA_Braum19&DA_Draven19&DA_Gnar19&DA_Olaf19&DA_Pyke19&DA_Vayne19&DA_Yorick19&DA_Zac19",
    "cluster": "430005",
    "games": 1674,
    "place": 5.9176,
    "units": [
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_Draven19",
        "star": 2
      },
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Pyke19",
        "star": 2
      },
      {
        "id": "DA_Vayne19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Draven19",
        "itemIds": [
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_TacticiansCrown"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Pyke19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Vayne19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_InfinityEdge",
          "DA_KrakensFury"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_ProtectorsVow",
          "DA_SpiritVisage"
        ]
      }
    ],
    "traits": [
      "DA_DemonVision19",
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_Pentakill19",
      "DA_Trickshot19"
    ]
  },
  {
    "id": "430005:DA_Braum19&DA_Draven19&DA_Gnar19&DA_Olaf19&DA_Samira19&DA_Vayne19&DA_Yorick19&DA_Zac19",
    "cluster": "430005",
    "games": 371,
    "place": 6.2561,
    "units": [
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_Draven19",
        "star": 2
      },
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Samira19",
        "star": 2
      },
      {
        "id": "DA_Vayne19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Draven19",
        "itemIds": [
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_TacticiansCrown"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Vayne19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_InfinityEdge",
          "DA_KrakensFury"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_ProtectorsVow",
          "DA_SpiritVisage"
        ]
      }
    ],
    "traits": [
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_Pentakill19",
      "DA_Trickshot19"
    ]
  },
  {
    "id": "430005:DA_Braum19&DA_Draven19&DA_Gnar19&DA_Olaf19&DA_TwistedFate19&DA_Vayne19&DA_Yorick19&DA_Zac19",
    "cluster": "430005",
    "games": 1557,
    "place": 5.1047,
    "units": [
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_Draven19",
        "star": 2
      },
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_TwistedFate19",
        "star": 2
      },
      {
        "id": "DA_Vayne19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Draven19",
        "itemIds": [
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_TacticiansCrown"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_TwistedFate19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_HextechGunblade",
          "DA_JeweledGauntlet"
        ]
      },
      {
        "unitId": "DA_Vayne19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_InfinityEdge",
          "DA_KrakensFury"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_ProtectorsVow",
          "DA_SpiritVisage"
        ]
      }
    ],
    "traits": [
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_Pentakill19",
      "DA_Trickshot19",
      "DA_TwistedFate19_UniqueTrait"
    ]
  },
  {
    "id": "430008:DA_Bard19&DA_Camille19&DA_Galio19&DA_Kayle19&DA_Mel19&DA_Olaf19&DA_Swain19&DA_Yorick19",
    "cluster": "430008",
    "games": 550,
    "place": 5.9873,
    "units": [
      {
        "id": "DA_Bard19",
        "star": 2
      },
      {
        "id": "DA_Camille19",
        "star": 2
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Kayle19",
        "star": 2
      },
      {
        "id": "DA_Mel19",
        "star": 2
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Swain19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Bard19",
        "itemIds": [
          "DA_Bard19_UniqueItem"
        ]
      },
      {
        "unitId": "DA_Camille19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Kayle19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Mel19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_DemonVision19",
      "DA_Frontman19",
      "DA_Jazz19",
      "DA_Juggernaut19",
      "DA_Pentakill19",
      "DA_RnB19",
      "DA_Swiftstriker19"
    ]
  },
  {
    "id": "430009:DA_Graves19&DA_Illaoi19&DA_Pyke19&DA_Renekton19&DA_Taliyah19&DA_Taric19&DA_Yuumi19&DA_Zac19",
    "cluster": "430009",
    "games": 832,
    "place": 5.5072,
    "units": [
      {
        "id": "DA_Graves19",
        "star": 2
      },
      {
        "id": "DA_Illaoi19",
        "star": 2
      },
      {
        "id": "DA_Pyke19",
        "star": 1
      },
      {
        "id": "DA_Renekton19",
        "star": 2
      },
      {
        "id": "DA_Taliyah19",
        "star": 1
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_Yuumi19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Graves19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_SteraksGage",
          "DA_TitansResolve"
        ]
      },
      {
        "unitId": "DA_Illaoi19",
        "itemIds": [
          "DA_Oceansong19_Emblem"
        ]
      },
      {
        "unitId": "DA_Pyke19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Renekton19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taliyah19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yuumi19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_Oceansong19_Emblem",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      }
    ],
    "traits": [
      "DA_Encore19",
      "DA_Frontman19",
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_OceanSong19",
      "DA_Renegade19"
    ]
  },
  {
    "id": "430009:DA_Graves19&DA_Illaoi19&DA_Renekton19&DA_Syndra19&DA_Taliyah19&DA_Taric19&DA_Yuumi19&DA_Zac19",
    "cluster": "430009",
    "games": 733,
    "place": 5.2824,
    "units": [
      {
        "id": "DA_Graves19",
        "star": 2
      },
      {
        "id": "DA_Illaoi19",
        "star": 2
      },
      {
        "id": "DA_Renekton19",
        "star": 2
      },
      {
        "id": "DA_Syndra19",
        "star": 2
      },
      {
        "id": "DA_Taliyah19",
        "star": 1
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_Yuumi19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Graves19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_SteraksGage",
          "DA_TitansResolve"
        ]
      },
      {
        "unitId": "DA_Illaoi19",
        "itemIds": [
          "DA_Oceansong19_Emblem"
        ]
      },
      {
        "unitId": "DA_Renekton19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Syndra19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taliyah19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yuumi19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_Oceansong19_Emblem",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      }
    ],
    "traits": [
      "DA_Encore19",
      "DA_Frontman19",
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_OceanSong19"
    ]
  },
  {
    "id": "430009:DA_Graves19&DA_Illaoi19&DA_Renekton19&DA_Taliyah19&DA_Taric19&DA_Yuumi19&DA_Zac19&DA_Zoe19",
    "cluster": "430009",
    "games": 536,
    "place": 5.8246,
    "units": [
      {
        "id": "DA_Graves19",
        "star": 2
      },
      {
        "id": "DA_Illaoi19",
        "star": 2
      },
      {
        "id": "DA_Renekton19",
        "star": 2
      },
      {
        "id": "DA_Taliyah19",
        "star": 1
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_Yuumi19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      },
      {
        "id": "DA_Zoe19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Graves19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_SteraksGage",
          "DA_TitansResolve"
        ]
      },
      {
        "unitId": "DA_Illaoi19",
        "itemIds": [
          "DA_Oceansong19_Emblem"
        ]
      },
      {
        "unitId": "DA_Renekton19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taliyah19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yuumi19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_Oceansong19_Emblem",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Zoe19",
        "itemIds": [
          "DA_TacticiansCrown"
        ]
      }
    ],
    "traits": [
      "DA_Encore19",
      "DA_Frontman19",
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_OceanSong19"
    ]
  },
  {
    "id": "430009:DA_Graves19&DA_Pyke19&DA_Renekton19&DA_Taliyah19&DA_Taric19&DA_Yuumi19&DA_Zac19&DA_Zoe19",
    "cluster": "430009",
    "games": 328,
    "place": 6.3079,
    "units": [
      {
        "id": "DA_Graves19",
        "star": 2
      },
      {
        "id": "DA_Pyke19",
        "star": 1
      },
      {
        "id": "DA_Renekton19",
        "star": 2
      },
      {
        "id": "DA_Taliyah19",
        "star": 1
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_Yuumi19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      },
      {
        "id": "DA_Zoe19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Graves19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_SteraksGage",
          "DA_TitansResolve"
        ]
      },
      {
        "unitId": "DA_Pyke19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Renekton19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taliyah19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yuumi19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_Oceansong19_Emblem",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Zoe19",
        "itemIds": [
          "DA_TacticiansCrown"
        ]
      }
    ],
    "traits": [
      "DA_Encore19",
      "DA_Juggernaut19",
      "DA_OceanSong19",
      "DA_Renegade19"
    ]
  },
  {
    "id": "430009:DA_Graves19&DA_Renekton19&DA_Syndra19&DA_Taliyah19&DA_Taric19&DA_Yuumi19&DA_Zac19&DA_Zoe19",
    "cluster": "430009",
    "games": 340,
    "place": 5.7088,
    "units": [
      {
        "id": "DA_Graves19",
        "star": 2
      },
      {
        "id": "DA_Renekton19",
        "star": 2
      },
      {
        "id": "DA_Syndra19",
        "star": 2
      },
      {
        "id": "DA_Taliyah19",
        "star": 1
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_Yuumi19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      },
      {
        "id": "DA_Zoe19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Graves19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_SteraksGage",
          "DA_TitansResolve"
        ]
      },
      {
        "unitId": "DA_Renekton19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Syndra19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taliyah19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yuumi19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_Oceansong19_Emblem",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Zoe19",
        "itemIds": [
          "DA_TacticiansCrown"
        ]
      }
    ],
    "traits": [
      "DA_Encore19",
      "DA_Juggernaut19",
      "DA_OceanSong19"
    ]
  },
  {
    "id": "430010:DA_Garen19&DA_Jax19&DA_KSante19&DA_Kennen19&DA_Leona19&DA_Lillia19&DA_Nasus19&DA_RenataGlasc19",
    "cluster": "430010",
    "games": 540,
    "place": 3.1722,
    "units": [
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_Jax19",
        "star": 3
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Kennen19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 1
      },
      {
        "id": "DA_Lillia19",
        "star": 2
      },
      {
        "id": "DA_Nasus19",
        "star": 3
      },
      {
        "id": "DA_RenataGlasc19",
        "star": 3
      }
    ],
    "items": [
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Jax19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_SpearOfShojin",
          "DA_TitansResolve"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Kennen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lillia19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Nasus19",
        "itemIds": [
          "DA_IonicSpark",
          "DA_SpiritVisage",
          "DA_SunfireCape"
        ]
      },
      {
        "unitId": "DA_RenataGlasc19",
        "itemIds": [
          "DA_ArchangelsStaff",
          "DA_BlueBuff",
          "DA_HextechGunblade"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Choreographer19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_KDA19",
      "DA_Virtuosos19"
    ]
  },
  {
    "id": "430011:DA_Alune19&DA_Amumu19&DA_Braum19&DA_DrMundo19&DA_Ekko19&DA_Lux19&DA_Malzahar19&DA_Neeko19",
    "cluster": "430011",
    "games": 764,
    "place": 3.5877,
    "units": [
      {
        "id": "DA_Alune19",
        "star": 2
      },
      {
        "id": "DA_Amumu19",
        "star": 3
      },
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_DrMundo19",
        "star": 1
      },
      {
        "id": "DA_Ekko19",
        "star": 2
      },
      {
        "id": "DA_Lux19",
        "star": 2
      },
      {
        "id": "DA_Malzahar19",
        "star": 3
      },
      {
        "id": "DA_Neeko19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Alune19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Amumu19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_DrMundo19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Ekko19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ]
      },
      {
        "unitId": "DA_Lux19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Malzahar19",
        "itemIds": [
          "DA_HextechGunblade",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Neeko19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Amumu19_UniqueTrait",
      "DA_DrMundo19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_Juggernaut19",
      "DA_Malzahar19_UniqueTrait",
      "DA_Manager19",
      "DA_Prodigy19"
    ]
  },
  {
    "id": "430011:DA_Alune19&DA_Amumu19&DA_Braum19&DA_Ekko19&DA_Leona19&DA_Lux19&DA_Malzahar19&DA_Neeko19",
    "cluster": "430011",
    "games": 1110,
    "place": 3.2207,
    "units": [
      {
        "id": "DA_Alune19",
        "star": 2
      },
      {
        "id": "DA_Amumu19",
        "star": 3
      },
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_Ekko19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 1
      },
      {
        "id": "DA_Lux19",
        "star": 2
      },
      {
        "id": "DA_Malzahar19",
        "star": 3
      },
      {
        "id": "DA_Neeko19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Alune19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Amumu19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Ekko19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lux19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Malzahar19",
        "itemIds": [
          "DA_HextechGunblade",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Neeko19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Amumu19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_Juggernaut19",
      "DA_KDA19",
      "DA_Malzahar19_UniqueTrait",
      "DA_Manager19",
      "DA_Prodigy19"
    ]
  },
  {
    "id": "430012:DA_Garen19&DA_Kobuko19&DA_Lulu19&DA_Seraphine19_Indie&DA_Swain19&DA_Teemo19&DA_Tristana19&DA_Ziggs19",
    "cluster": "430012",
    "games": 9711,
    "place": 3.389,
    "units": [
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_Kobuko19",
        "star": 3
      },
      {
        "id": "DA_Lulu19",
        "star": 3
      },
      {
        "id": "DA_Seraphine19_Indie",
        "star": 3
      },
      {
        "id": "DA_Swain19",
        "star": 2
      },
      {
        "id": "DA_Teemo19",
        "star": 1
      },
      {
        "id": "DA_Tristana19",
        "star": 3
      },
      {
        "id": "DA_Ziggs19",
        "star": 3
      }
    ],
    "items": [
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Kobuko19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ]
      },
      {
        "unitId": "DA_Lulu19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Seraphine19_Indie",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Teemo19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Tristana19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Ziggs19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Choreographer19",
      "DA_Frontman19",
      "DA_Garen19_UniqueTrait",
      "DA_GlitterBomb19",
      "DA_Seraphine19_SuperstarTrait",
      "DA_Teemo19_UniqueTrait"
    ]
  },
  {
    "id": "430012:DA_Kobuko19&DA_Lulu19&DA_Nidalee19&DA_Seraphine19_Indie&DA_Swain19&DA_Teemo19&DA_Tristana19&DA_Ziggs19",
    "cluster": "430012",
    "games": 418,
    "place": 3.9258,
    "units": [
      {
        "id": "DA_Kobuko19",
        "star": 3
      },
      {
        "id": "DA_Lulu19",
        "star": 3
      },
      {
        "id": "DA_Nidalee19",
        "star": 1
      },
      {
        "id": "DA_Seraphine19_Indie",
        "star": 3
      },
      {
        "id": "DA_Swain19",
        "star": 2
      },
      {
        "id": "DA_Teemo19",
        "star": 1
      },
      {
        "id": "DA_Tristana19",
        "star": 3
      },
      {
        "id": "DA_Ziggs19",
        "star": 3
      }
    ],
    "items": [
      {
        "unitId": "DA_Kobuko19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ]
      },
      {
        "unitId": "DA_Lulu19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Nidalee19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Seraphine19_Indie",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Teemo19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Tristana19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Ziggs19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Choreographer19",
      "DA_Frontman19",
      "DA_GlitterBomb19",
      "DA_Nidalee19_UniqueTrait",
      "DA_Seraphine19_SuperstarTrait",
      "DA_Teemo19_UniqueTrait"
    ]
  },
  {
    "id": "430013:DA_Annie19&DA_Braum19&DA_Graves19&DA_Karthus19&DA_Olaf19&DA_Taric19&DA_Yorick19&DA_Zac19",
    "cluster": "430013",
    "games": 929,
    "place": 3.5565,
    "units": [
      {
        "id": "DA_Annie19",
        "star": 2
      },
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_Graves19",
        "star": 2
      },
      {
        "id": "DA_Karthus19",
        "star": 2
      },
      {
        "id": "DA_Olaf19",
        "star": 3
      },
      {
        "id": "DA_Taric19",
        "star": 3
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Annie19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Graves19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Karthus19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_InfinityEdge",
          "DA_KrakensFury"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_Crownguard",
          "DA_Evenshroud",
          "DA_ProtectorsVow"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Juggernaut19",
      "DA_OceanSong19",
      "DA_Pentakill19"
    ]
  },
  {
    "id": "430015:DA_Annie19&DA_Ashe19&DA_Lulu19&DA_Syndra19&DA_Taric19&DA_Yorick19&DA_Zac19&DA_Ziggs19",
    "cluster": "430015",
    "games": 449,
    "place": 3.1626,
    "units": [
      {
        "id": "DA_Annie19",
        "star": 3
      },
      {
        "id": "DA_Ashe19",
        "star": 3
      },
      {
        "id": "DA_Lulu19",
        "star": 3
      },
      {
        "id": "DA_Syndra19",
        "star": 2
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 1
      },
      {
        "id": "DA_Zac19",
        "star": 1
      },
      {
        "id": "DA_Ziggs19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Annie19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Ashe19",
        "itemIds": [
          "DA_Deathblade",
          "DA_InfinityEdge",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Lulu19",
        "itemIds": [
          "DA_ArchangelsStaff",
          "DA_BlueBuff",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Syndra19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Ziggs19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Choreographer19",
      "DA_GlitterBomb19",
      "DA_Juggernaut19",
      "DA_OceanSong19",
      "DA_Swiftstriker19"
    ]
  },
  {
    "id": "430018:DA_Ashe19&DA_Galio19&DA_Illaoi19&DA_Renekton19&DA_Swain19&DA_Taric19&DA_Zac19&DA_Zoe19",
    "cluster": "430018",
    "games": 583,
    "place": 4.1286,
    "units": [
      {
        "id": "DA_Ashe19",
        "star": 3
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Illaoi19",
        "star": 2
      },
      {
        "id": "DA_Renekton19",
        "star": 3
      },
      {
        "id": "DA_Swain19",
        "star": 2
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      },
      {
        "id": "DA_Zoe19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Ashe19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_KrakensFury",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Illaoi19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Renekton19",
        "itemIds": [
          "DA_HandOfJustice",
          "DA_InfinityEdge",
          "DA_SteraksGage"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Zoe19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Frontman19",
      "DA_Juggernaut19",
      "DA_OceanSong19"
    ]
  },
  {
    "id": "430018:DA_Ashe19&DA_Graves19&DA_Renekton19&DA_Swain19&DA_Syndra19&DA_Taric19&DA_Zac19&DA_Zoe19",
    "cluster": "430018",
    "games": 491,
    "place": 3.4969,
    "units": [
      {
        "id": "DA_Ashe19",
        "star": 3
      },
      {
        "id": "DA_Graves19",
        "star": 2
      },
      {
        "id": "DA_Renekton19",
        "star": 3
      },
      {
        "id": "DA_Swain19",
        "star": 2
      },
      {
        "id": "DA_Syndra19",
        "star": 2
      },
      {
        "id": "DA_Taric19",
        "star": 2
      },
      {
        "id": "DA_Zac19",
        "star": 2
      },
      {
        "id": "DA_Zoe19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Ashe19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_KrakensFury",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Graves19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Renekton19",
        "itemIds": [
          "DA_HandOfJustice",
          "DA_InfinityEdge",
          "DA_SteraksGage"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Syndra19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Taric19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Zac19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Zoe19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Frontman19",
      "DA_Juggernaut19",
      "DA_OceanSong19"
    ]
  },
  {
    "id": "430020:DA_Braum19&DA_Draven19&DA_Garen19&DA_Gnar19&DA_TwistedFate19&DA_Viego19&DA_Yone19&DA_Yorick19",
    "cluster": "430020",
    "games": 1821,
    "place": 2.7364,
    "units": [
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_Draven19",
        "star": 3
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_TwistedFate19",
        "star": 1
      },
      {
        "id": "DA_Viego19",
        "star": 3
      },
      {
        "id": "DA_Yone19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Draven19",
        "itemIds": [
          "DA_BlueBuff",
          "DA_InfinityEdge",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_TwistedFate19",
        "itemIds": [
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_EdgeOfNight",
          "DA_HandOfJustice",
          "DA_InfinityEdge"
        ]
      },
      {
        "unitId": "DA_Yone19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Choreographer19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_Mosher19",
      "DA_Pentakill19",
      "DA_Trickshot19",
      "DA_TwistedFate19_UniqueTrait"
    ]
  },
  {
    "id": "430020:DA_Braum19&DA_Draven19&DA_Gnar19&DA_KaiSa19&DA_TwistedFate19&DA_Viego19&DA_Yone19&DA_Yorick19",
    "cluster": "430020",
    "games": 1375,
    "place": 3.3898,
    "units": [
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_Draven19",
        "star": 3
      },
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_KaiSa19",
        "star": 2
      },
      {
        "id": "DA_TwistedFate19",
        "star": 1
      },
      {
        "id": "DA_Viego19",
        "star": 3
      },
      {
        "id": "DA_Yone19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Draven19",
        "itemIds": [
          "DA_BlueBuff",
          "DA_InfinityEdge",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_KaiSa19",
        "itemIds": [
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_TwistedFate19",
        "itemIds": [
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_EdgeOfNight",
          "DA_HandOfJustice",
          "DA_InfinityEdge"
        ]
      },
      {
        "unitId": "DA_Yone19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Heartsteel19",
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_Mosher19",
      "DA_Pentakill19",
      "DA_Trickshot19",
      "DA_TwistedFate19_UniqueTrait"
    ]
  },
  {
    "id": "430021:DA_Amumu19&DA_Bard19&DA_Galio19&DA_Jax19&DA_KSante19&DA_Mel19&DA_Swain19&DA_Vi19",
    "cluster": "430021",
    "games": 372,
    "place": 2.9489,
    "units": [
      {
        "id": "DA_Amumu19",
        "star": 3
      },
      {
        "id": "DA_Bard19",
        "star": 2
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Jax19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Mel19",
        "star": 1
      },
      {
        "id": "DA_Swain19",
        "star": 2
      },
      {
        "id": "DA_Vi19",
        "star": 1
      }
    ],
    "items": [
      {
        "unitId": "DA_Amumu19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ]
      },
      {
        "unitId": "DA_Bard19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Jax19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Mel19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Vi19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Amumu19_UniqueTrait",
      "DA_Arcanist19",
      "DA_Bodyguard19",
      "DA_EDM19",
      "DA_Frontman19",
      "DA_Heartsteel19",
      "DA_Jazz19",
      "DA_RnB19",
      "DA_Swiftstriker19"
    ]
  },
  {
    "id": "430024:DA_19_Ahri&DA_Bard19&DA_Galio19&DA_Garen19&DA_KSante19&DA_Leona19&DA_Mel19&DA_Swain19",
    "cluster": "430024",
    "games": 2549,
    "place": 5.6277,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 2
      },
      {
        "id": "DA_Bard19",
        "star": 2
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Mel19",
        "star": 2
      },
      {
        "id": "DA_Swain19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Bard19",
        "itemIds": [
          "DA_Bard19_UniqueItem"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Mel19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Bodyguard19",
      "DA_Choreographer19",
      "DA_Frontman19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_Jazz19",
      "DA_KDA19",
      "DA_RnB19"
    ]
  },
  {
    "id": "430024:DA_19_Ahri&DA_DrMundo19&DA_Galio19&DA_Garen19&DA_KSante19&DA_Leona19&DA_Mel19&DA_Swain19",
    "cluster": "430024",
    "games": 939,
    "place": 5.8978,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 2
      },
      {
        "id": "DA_DrMundo19",
        "star": 1
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Mel19",
        "star": 2
      },
      {
        "id": "DA_Swain19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_DrMundo19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Mel19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Bodyguard19",
      "DA_Choreographer19",
      "DA_DrMundo19_UniqueTrait",
      "DA_Frontman19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_KDA19",
      "DA_Manager19",
      "DA_RnB19"
    ]
  },
  {
    "id": "430024:DA_19_Ahri&DA_Galio19&DA_Garen19&DA_KSante19&DA_Leona19&DA_Lucian19&DA_Mel19&DA_Swain19",
    "cluster": "430024",
    "games": 1727,
    "place": 5.1847,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 2
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Lucian19",
        "star": 1
      },
      {
        "id": "DA_Mel19",
        "star": 2
      },
      {
        "id": "DA_Swain19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Mel19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Bodyguard19",
      "DA_Choreographer19",
      "DA_Frontman19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_Jazz19",
      "DA_KDA19",
      "DA_RnB19"
    ]
  },
  {
    "id": "430024:DA_19_Ahri&DA_Galio19&DA_Garen19&DA_KSante19&DA_Leona19&DA_Mel19&DA_Nidalee19&DA_Swain19",
    "cluster": "430024",
    "games": 654,
    "place": 5.4266,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 2
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Mel19",
        "star": 2
      },
      {
        "id": "DA_Nidalee19",
        "star": 1
      },
      {
        "id": "DA_Swain19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Mel19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Nidalee19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Bodyguard19",
      "DA_Choreographer19",
      "DA_Frontman19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_KDA19",
      "DA_Nidalee19_UniqueTrait",
      "DA_RnB19"
    ]
  },
  {
    "id": "430024:DA_19_Ahri&DA_Galio19&DA_Garen19&DA_KSante19&DA_Leona19&DA_Mel19&DA_Rell19&DA_Swain19",
    "cluster": "430024",
    "games": 350,
    "place": 5.6229,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 2
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Mel19",
        "star": 2
      },
      {
        "id": "DA_Rell19",
        "star": 1
      },
      {
        "id": "DA_Swain19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Mel19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Rell19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Bodyguard19",
      "DA_Choreographer19",
      "DA_Frontman19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_KDA19",
      "DA_Rell19_UniqueTrait",
      "DA_RnB19"
    ]
  },
  {
    "id": "430024:DA_19_Ahri&DA_Galio19&DA_Garen19&DA_KSante19&DA_Leona19&DA_Mel19&DA_Swain19&DA_Viego19",
    "cluster": "430024",
    "games": 7790,
    "place": 5.4908,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 2
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Mel19",
        "star": 2
      },
      {
        "id": "DA_Swain19",
        "star": 2
      },
      {
        "id": "DA_Viego19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_RabadonsDeathcap",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Mel19",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Bodyguard19",
      "DA_Choreographer19",
      "DA_Frontman19",
      "DA_Garen19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_KDA19",
      "DA_RnB19"
    ]
  },
  {
    "id": "430025:DA_DrMundo19&DA_Gnar19&DA_Karthus19&DA_Kayle19&DA_Mordekaiser19&DA_Olaf19&DA_Viego19&DA_Yorick19",
    "cluster": "430025",
    "games": 373,
    "place": 4.8311,
    "units": [
      {
        "id": "DA_DrMundo19",
        "star": 1
      },
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_Karthus19",
        "star": 2
      },
      {
        "id": "DA_Kayle19",
        "star": 2
      },
      {
        "id": "DA_Mordekaiser19",
        "star": 1
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Viego19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_DrMundo19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_InfinityEdge"
        ]
      },
      {
        "unitId": "DA_Karthus19",
        "itemIds": [
          "DA_BlueBuff"
        ]
      },
      {
        "unitId": "DA_Kayle19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Mordekaiser19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_EdgeOfNight",
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      }
    ],
    "traits": [
      "DA_DrMundo19_UniqueTrait",
      "DA_Juggernaut19",
      "DA_Pentakill19"
    ]
  },
  {
    "id": "430025:DA_Garen19&DA_Gnar19&DA_Karthus19&DA_Kayle19&DA_Mordekaiser19&DA_Olaf19&DA_Viego19&DA_Yorick19",
    "cluster": "430025",
    "games": 418,
    "place": 4.9689,
    "units": [
      {
        "id": "DA_Garen19",
        "star": 2
      },
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_Karthus19",
        "star": 2
      },
      {
        "id": "DA_Kayle19",
        "star": 2
      },
      {
        "id": "DA_Mordekaiser19",
        "star": 1
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Viego19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Garen19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_InfinityEdge"
        ]
      },
      {
        "unitId": "DA_Karthus19",
        "itemIds": [
          "DA_BlueBuff"
        ]
      },
      {
        "unitId": "DA_Kayle19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Mordekaiser19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_EdgeOfNight",
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      }
    ],
    "traits": [
      "DA_Choreographer19",
      "DA_Garen19_UniqueTrait",
      "DA_Juggernaut19",
      "DA_Pentakill19"
    ]
  },
  {
    "id": "430025:DA_Gnar19&DA_Karthus19&DA_Kayle19&DA_Mordekaiser19&DA_Olaf19&DA_Swain19&DA_Viego19&DA_Yorick19",
    "cluster": "430025",
    "games": 1347,
    "place": 5.4722,
    "units": [
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_Karthus19",
        "star": 2
      },
      {
        "id": "DA_Kayle19",
        "star": 2
      },
      {
        "id": "DA_Mordekaiser19",
        "star": 1
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Swain19",
        "star": 2
      },
      {
        "id": "DA_Viego19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_InfinityEdge"
        ]
      },
      {
        "unitId": "DA_Karthus19",
        "itemIds": [
          "DA_BlueBuff"
        ]
      },
      {
        "unitId": "DA_Kayle19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Mordekaiser19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_EdgeOfNight",
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      }
    ],
    "traits": [
      "DA_Arcanist19",
      "DA_Juggernaut19",
      "DA_Pentakill19"
    ]
  },
  {
    "id": "430025:DA_Gnar19&DA_Karthus19&DA_Kayle19&DA_Mordekaiser19&DA_Olaf19&DA_Vayne19&DA_Viego19&DA_Yorick19",
    "cluster": "430025",
    "games": 304,
    "place": 4.6579,
    "units": [
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_Karthus19",
        "star": 2
      },
      {
        "id": "DA_Kayle19",
        "star": 2
      },
      {
        "id": "DA_Mordekaiser19",
        "star": 1
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Vayne19",
        "star": 2
      },
      {
        "id": "DA_Viego19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_InfinityEdge"
        ]
      },
      {
        "unitId": "DA_Karthus19",
        "itemIds": [
          "DA_BlueBuff"
        ]
      },
      {
        "unitId": "DA_Kayle19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Mordekaiser19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_EdgeOfNight",
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Vayne19",
        "itemIds": [
          "DA_Pentakill19_Emblem"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      }
    ],
    "traits": [
      "DA_Juggernaut19",
      "DA_Pentakill19",
      "DA_Trickshot19"
    ]
  },
  {
    "id": "430025:DA_Gnar19&DA_Karthus19&DA_Kayle19&DA_Mordekaiser19&DA_Olaf19&DA_Viego19&DA_Yorick19&DA_Zeri19",
    "cluster": "430025",
    "games": 584,
    "place": 4.5788,
    "units": [
      {
        "id": "DA_Gnar19",
        "star": 2
      },
      {
        "id": "DA_Karthus19",
        "star": 2
      },
      {
        "id": "DA_Kayle19",
        "star": 2
      },
      {
        "id": "DA_Mordekaiser19",
        "star": 1
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Viego19",
        "star": 2
      },
      {
        "id": "DA_Yorick19",
        "star": 2
      },
      {
        "id": "DA_Zeri19",
        "star": 1
      }
    ],
    "items": [
      {
        "unitId": "DA_Gnar19",
        "itemIds": [
          "DA_InfinityEdge"
        ]
      },
      {
        "unitId": "DA_Karthus19",
        "itemIds": [
          "DA_BlueBuff"
        ]
      },
      {
        "unitId": "DA_Kayle19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_VoidStaff"
        ]
      },
      {
        "unitId": "DA_Mordekaiser19",
        "itemIds": [
          "DA_Bloodthirster",
          "DA_EdgeOfNight",
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Viego19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yorick19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Zeri19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Juggernaut19",
      "DA_Pentakill19",
      "DA_Swiftstriker19",
      "DA_Zeri19_UniqueTrait"
    ]
  },
  {
    "id": "430027:DA_19_Ahri&DA_AkaliKDA19&DA_Ekko19&DA_Evelynn19&DA_Gragas19&DA_Leona19&DA_Lillia19&DA_Neeko19",
    "cluster": "430027",
    "games": 611,
    "place": 3.2504,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 1
      },
      {
        "id": "DA_AkaliKDA19",
        "star": 1
      },
      {
        "id": "DA_Ekko19",
        "star": 2
      },
      {
        "id": "DA_Evelynn19",
        "star": 2
      },
      {
        "id": "DA_Gragas19",
        "star": 3
      },
      {
        "id": "DA_Leona19",
        "star": 1
      },
      {
        "id": "DA_Lillia19",
        "star": 3
      },
      {
        "id": "DA_Neeko19",
        "star": 3
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_AkaliKDA19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Ekko19",
        "itemIds": [
          "DA_KDA19_Emblem"
        ]
      },
      {
        "unitId": "DA_Evelynn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gragas19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lillia19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Neeko19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Juggernaut19",
      "DA_KDA19",
      "DA_Prodigy19"
    ]
  },
  {
    "id": "430027:DA_19_Ahri&DA_AkaliKDA19&DA_Evelynn19&DA_Gragas19&DA_Leona19&DA_Lillia19&DA_Neeko19&DA_Seraphine19_Indie",
    "cluster": "430027",
    "games": 366,
    "place": 2.7951,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 1
      },
      {
        "id": "DA_AkaliKDA19",
        "star": 1
      },
      {
        "id": "DA_Evelynn19",
        "star": 2
      },
      {
        "id": "DA_Gragas19",
        "star": 3
      },
      {
        "id": "DA_Leona19",
        "star": 1
      },
      {
        "id": "DA_Lillia19",
        "star": 3
      },
      {
        "id": "DA_Neeko19",
        "star": 3
      },
      {
        "id": "DA_Seraphine19_Indie",
        "star": 3
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_AkaliKDA19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Evelynn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gragas19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lillia19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Neeko19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Seraphine19_Indie",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_KDA19",
      "DA_Seraphine19_SuperstarTrait"
    ]
  },
  {
    "id": "430027:DA_AkaliKDA19&DA_Ekko19&DA_Evelynn19&DA_Gragas19&DA_KaiSa19&DA_Leona19&DA_Lillia19&DA_Neeko19",
    "cluster": "430027",
    "games": 967,
    "place": 3.6215,
    "units": [
      {
        "id": "DA_AkaliKDA19",
        "star": 1
      },
      {
        "id": "DA_Ekko19",
        "star": 2
      },
      {
        "id": "DA_Evelynn19",
        "star": 2
      },
      {
        "id": "DA_Gragas19",
        "star": 3
      },
      {
        "id": "DA_KaiSa19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 1
      },
      {
        "id": "DA_Lillia19",
        "star": 3
      },
      {
        "id": "DA_Neeko19",
        "star": 3
      }
    ],
    "items": [
      {
        "unitId": "DA_AkaliKDA19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Ekko19",
        "itemIds": [
          "DA_KDA19_Emblem"
        ]
      },
      {
        "unitId": "DA_Evelynn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gragas19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_KaiSa19",
        "itemIds": [
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lillia19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Neeko19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Juggernaut19",
      "DA_KDA19",
      "DA_Prodigy19"
    ]
  },
  {
    "id": "430027:DA_AkaliKDA19&DA_Ekko19&DA_Evelynn19&DA_Gragas19&DA_KaiSa19&DA_Lillia19&DA_Neeko19&DA_Seraphine19_Indie",
    "cluster": "430027",
    "games": 399,
    "place": 2.6842,
    "units": [
      {
        "id": "DA_AkaliKDA19",
        "star": 1
      },
      {
        "id": "DA_Ekko19",
        "star": 2
      },
      {
        "id": "DA_Evelynn19",
        "star": 2
      },
      {
        "id": "DA_Gragas19",
        "star": 3
      },
      {
        "id": "DA_KaiSa19",
        "star": 2
      },
      {
        "id": "DA_Lillia19",
        "star": 3
      },
      {
        "id": "DA_Neeko19",
        "star": 3
      },
      {
        "id": "DA_Seraphine19_Indie",
        "star": 3
      }
    ],
    "items": [
      {
        "unitId": "DA_AkaliKDA19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Ekko19",
        "itemIds": [
          "DA_KDA19_Emblem"
        ]
      },
      {
        "unitId": "DA_Evelynn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gragas19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_KaiSa19",
        "itemIds": [
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Lillia19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Neeko19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Seraphine19_Indie",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      }
    ],
    "traits": [
      "DA_Juggernaut19",
      "DA_KDA19",
      "DA_Prodigy19",
      "DA_Seraphine19_SuperstarTrait"
    ]
  },
  {
    "id": "430027:DA_AkaliKDA19&DA_Ekko19&DA_Evelynn19&DA_Gragas19&DA_Leona19&DA_Lillia19&DA_Neeko19&DA_Seraphine19_Indie",
    "cluster": "430027",
    "games": 2830,
    "place": 1.9555,
    "units": [
      {
        "id": "DA_AkaliKDA19",
        "star": 1
      },
      {
        "id": "DA_Ekko19",
        "star": 2
      },
      {
        "id": "DA_Evelynn19",
        "star": 2
      },
      {
        "id": "DA_Gragas19",
        "star": 3
      },
      {
        "id": "DA_Leona19",
        "star": 1
      },
      {
        "id": "DA_Lillia19",
        "star": 3
      },
      {
        "id": "DA_Neeko19",
        "star": 3
      },
      {
        "id": "DA_Seraphine19_Indie",
        "star": 3
      }
    ],
    "items": [
      {
        "unitId": "DA_AkaliKDA19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Ekko19",
        "itemIds": [
          "DA_KDA19_Emblem"
        ]
      },
      {
        "unitId": "DA_Evelynn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gragas19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lillia19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Neeko19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Seraphine19_Indie",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Juggernaut19",
      "DA_KDA19",
      "DA_Prodigy19",
      "DA_Seraphine19_SuperstarTrait"
    ]
  },
  {
    "id": "430027:DA_AkaliKDA19&DA_Evelynn19&DA_Gragas19&DA_KaiSa19&DA_Leona19&DA_Lillia19&DA_Neeko19&DA_Seraphine19_Indie",
    "cluster": "430027",
    "games": 605,
    "place": 3.3306,
    "units": [
      {
        "id": "DA_AkaliKDA19",
        "star": 1
      },
      {
        "id": "DA_Evelynn19",
        "star": 2
      },
      {
        "id": "DA_Gragas19",
        "star": 3
      },
      {
        "id": "DA_KaiSa19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 1
      },
      {
        "id": "DA_Lillia19",
        "star": 3
      },
      {
        "id": "DA_Neeko19",
        "star": 3
      },
      {
        "id": "DA_Seraphine19_Indie",
        "star": 3
      }
    ],
    "items": [
      {
        "unitId": "DA_AkaliKDA19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Evelynn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gragas19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_KaiSa19",
        "itemIds": [
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lillia19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Neeko19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Seraphine19_Indie",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_KDA19",
      "DA_Seraphine19_SuperstarTrait"
    ]
  },
  {
    "id": "430027:DA_Ekko19&DA_Evelynn19&DA_Gragas19&DA_KaiSa19&DA_Leona19&DA_Lillia19&DA_Neeko19&DA_Seraphine19_Indie",
    "cluster": "430027",
    "games": 1369,
    "place": 2.3981,
    "units": [
      {
        "id": "DA_Ekko19",
        "star": 2
      },
      {
        "id": "DA_Evelynn19",
        "star": 2
      },
      {
        "id": "DA_Gragas19",
        "star": 3
      },
      {
        "id": "DA_KaiSa19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 1
      },
      {
        "id": "DA_Lillia19",
        "star": 3
      },
      {
        "id": "DA_Neeko19",
        "star": 3
      },
      {
        "id": "DA_Seraphine19_Indie",
        "star": 3
      }
    ],
    "items": [
      {
        "unitId": "DA_Ekko19",
        "itemIds": [
          "DA_KDA19_Emblem"
        ]
      },
      {
        "unitId": "DA_Evelynn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gragas19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_KaiSa19",
        "itemIds": [
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lillia19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Neeko19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Seraphine19_Indie",
        "itemIds": [
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_VoidStaff"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Juggernaut19",
      "DA_KDA19",
      "DA_Prodigy19",
      "DA_Seraphine19_SuperstarTrait"
    ]
  },
  {
    "id": "430030:DA_Ezreal19&DA_Galio19&DA_Jhin19&DA_KSante19&DA_Lucian19&DA_Nasus19&DA_Sett19&DA_Yuumi19",
    "cluster": "430030",
    "games": 1786,
    "place": 3.4502,
    "units": [
      {
        "id": "DA_Ezreal19",
        "star": 3
      },
      {
        "id": "DA_Galio19",
        "star": 2
      },
      {
        "id": "DA_Jhin19",
        "star": 1
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Lucian19",
        "star": 2
      },
      {
        "id": "DA_Nasus19",
        "star": 3
      },
      {
        "id": "DA_Sett19",
        "star": 2
      },
      {
        "id": "DA_Yuumi19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Ezreal19",
        "itemIds": [
          "DA_BlueBuff",
          "DA_InfinityEdge",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Galio19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Jhin19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lucian19",
        "itemIds": [
          "DA_LastWhisper",
          "DA_RedBuff",
          "DA_SpearOfShojin"
        ]
      },
      {
        "unitId": "DA_Nasus19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Sett19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yuumi19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Encore19",
      "DA_Frontman19",
      "DA_Heartsteel19",
      "DA_Jazz19",
      "DA_Virtuosos19"
    ]
  },
  {
    "id": "430031:DA_Braum19&DA_Draven19&DA_Gragas19&DA_KaiSa19&DA_Leona19&DA_Lillia19&DA_Samira19&DA_TwistedFate19",
    "cluster": "430031",
    "games": 505,
    "place": 3.4535,
    "units": [
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_Draven19",
        "star": 3
      },
      {
        "id": "DA_Gragas19",
        "star": 2
      },
      {
        "id": "DA_KaiSa19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Lillia19",
        "star": 2
      },
      {
        "id": "DA_Samira19",
        "star": 2
      },
      {
        "id": "DA_TwistedFate19",
        "star": 1
      }
    ],
    "items": [
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_Crownguard",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Draven19",
        "itemIds": [
          "DA_BlueBuff",
          "DA_InfinityEdge",
          "DA_LastWhisper"
        ]
      },
      {
        "unitId": "DA_Gragas19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KaiSa19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_LastWhisper",
          "DA_RedBuff"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Lillia19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Samira19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_TwistedFate19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_KDA19",
      "DA_Trickshot19",
      "DA_TwistedFate19_UniqueTrait"
    ]
  },
  {
    "id": "430032:DA_Braum19&DA_Draven19&DA_Illaoi19&DA_KaiSa19&DA_Olaf19&DA_Swain19&DA_Vayne19&DA_Yuumi19",
    "cluster": "430032",
    "games": 1513,
    "place": 2.1315,
    "units": [
      {
        "id": "DA_Braum19",
        "star": 2
      },
      {
        "id": "DA_Draven19",
        "star": 2
      },
      {
        "id": "DA_Illaoi19",
        "star": 2
      },
      {
        "id": "DA_KaiSa19",
        "star": 2
      },
      {
        "id": "DA_Olaf19",
        "star": 2
      },
      {
        "id": "DA_Swain19",
        "star": 2
      },
      {
        "id": "DA_Vayne19",
        "star": 2
      },
      {
        "id": "DA_Yuumi19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Braum19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SteadfastHeart",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Draven19",
        "itemIds": [
          "DA_BlueBuff",
          "DA_InfinityEdge",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_Illaoi19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KaiSa19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_LastWhisper",
          "DA_RedBuff"
        ]
      },
      {
        "unitId": "DA_Olaf19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Swain19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Vayne19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yuumi19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_DemonVision19",
      "DA_Frontman19",
      "DA_Illbeats19",
      "DA_Juggernaut19",
      "DA_KDA19",
      "DA_Trickshot19"
    ]
  },
  {
    "id": "430042:DA_19_Ahri&DA_AkaliKDA19&DA_Evelynn19&DA_Gragas19&DA_KaiSa19&DA_Leona19&DA_Lillia19&DA_Neeko19",
    "cluster": "430042",
    "games": 5161,
    "place": 3.9033,
    "units": [
      {
        "id": "DA_19_Ahri",
        "star": 2
      },
      {
        "id": "DA_AkaliKDA19",
        "star": 1
      },
      {
        "id": "DA_Evelynn19",
        "star": 2
      },
      {
        "id": "DA_Gragas19",
        "star": 2
      },
      {
        "id": "DA_KaiSa19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Lillia19",
        "star": 2
      },
      {
        "id": "DA_Neeko19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_19_Ahri",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ]
      },
      {
        "unitId": "DA_AkaliKDA19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Evelynn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Gragas19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KaiSa19",
        "itemIds": [
          "DA_GuinsoosRageblade"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage",
          "DA_WarmogsArmor"
        ]
      },
      {
        "unitId": "DA_Lillia19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Neeko19",
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_KDA19"
    ]
  },
  {
    "id": "430048:DA_Alune19&DA_Aphelios19&DA_DrMundo19&DA_Ezreal19&DA_KSante19&DA_Kayn19&DA_Sett19&DA_Yone19",
    "cluster": "430048",
    "games": 771,
    "place": 5.1232,
    "units": [
      {
        "id": "DA_Alune19",
        "star": 2
      },
      {
        "id": "DA_Aphelios19",
        "star": 1
      },
      {
        "id": "DA_DrMundo19",
        "star": 1
      },
      {
        "id": "DA_Ezreal19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Kayn19",
        "star": 2
      },
      {
        "id": "DA_Sett19",
        "star": 2
      },
      {
        "id": "DA_Yone19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Alune19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Aphelios19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_InfinityEdge",
          "DA_KrakensFury"
        ]
      },
      {
        "unitId": "DA_DrMundo19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Ezreal19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Kayn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Sett19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yone19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_DrMundo19_UniqueTrait",
      "DA_Heartsteel19",
      "DA_Manager19",
      "DA_Mosher19"
    ]
  },
  {
    "id": "430048:DA_Alune19&DA_Aphelios19&DA_Ezreal19&DA_KSante19&DA_Kayn19&DA_Leona19&DA_Sett19&DA_Yone19",
    "cluster": "430048",
    "games": 3238,
    "place": 5.0834,
    "units": [
      {
        "id": "DA_Alune19",
        "star": 2
      },
      {
        "id": "DA_Aphelios19",
        "star": 1
      },
      {
        "id": "DA_Ezreal19",
        "star": 2
      },
      {
        "id": "DA_KSante19",
        "star": 2
      },
      {
        "id": "DA_Kayn19",
        "star": 2
      },
      {
        "id": "DA_Leona19",
        "star": 2
      },
      {
        "id": "DA_Sett19",
        "star": 2
      },
      {
        "id": "DA_Yone19",
        "star": 2
      }
    ],
    "items": [
      {
        "unitId": "DA_Alune19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Aphelios19",
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_InfinityEdge",
          "DA_KrakensFury"
        ]
      },
      {
        "unitId": "DA_Ezreal19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_KSante19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Kayn19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Leona19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Sett19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      },
      {
        "unitId": "DA_Yone19",
        "itemIds": [
          "DA_ThiefsGloves"
        ]
      }
    ],
    "traits": [
      "DA_Bodyguard19",
      "DA_Heartsteel19",
      "DA_Manager19",
      "DA_Mosher19"
    ]
  }
];
