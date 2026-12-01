import type { BuildPath } from "../search/buildupSim.ts";

export const STORED_PATHS: BuildPath[] = [
  {
    "compId": "da-brambleback18-12222be6",
    "compName": "덩굴정령 · 파수꾼 · 조약돌",
    "avgPlace": 3.51,
    "games": 594,
    "pathId": "econ",
    "label": "경제",
    "summary": "2-1에 골드 21, 3-2에 경험치와 무료 리롤, 4-2에 8레벨 리롤 20.",
    "policy": "전투·증강 라운드의 승패는 각각 반반이다. 조우자는 파일 가중치로 뽑고, 기물을 주는 조우만 보드에 넣는다. 증강은 그 판의 등급이 같을 때만 적용한다. 2·3·4단계 돌림판에서 조합 아이템에 맞는 재료를 고른다. 필요한 기물은 보이면 산다. 3-2 다음부터 5코스트가 비어 있으면 9레벨까지 경험치를 사고, 그 뒤에 리롤한다.",
    "trials": 400,
    "seed": 2233211468,
    "augments": [
      {
        "stage": "2-1",
        "tier": "Gold",
        "name": "Gain 21 Gold",
        "effect": "골드 21"
      },
      {
        "stage": "3-2",
        "tier": "Gold",
        "name": "Epoch",
        "effect": "지금과 이후 스테이지 시작마다 경험치 4, 무료 리롤 2"
      },
      {
        "stage": "4-2",
        "tier": "Gold",
        "name": "Epic Rolldown",
        "effect": "8레벨에 무료 리롤 20"
      }
    ],
    "chainHits": 47,
    "milestones": [
      {
        "stage": "2-1",
        "title": "2-1 임시 보드",
        "itemRule": "none",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Sentry",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Camille",
            "copies": 1,
            "temporary": true
          }
        ],
        "strength": 3,
        "damage": 2,
        "tank": 1,
        "ratio": 2,
        "breakpoints": 1,
        "hits": 285,
        "priorHits": 400,
        "hitsGivenPrior": 285
      },
      {
        "stage": "3-2",
        "title": "3-2 1코스트 2성",
        "itemRule": "any",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Sentry",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Camille",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 5,
        "damage": 4,
        "tank": 1,
        "ratio": 4,
        "breakpoints": 1,
        "hits": 380,
        "priorHits": 285,
        "hitsGivenPrior": 273
      },
      {
        "stage": "4-2",
        "title": "4-2 3코스트와 완성 아이템",
        "itemRule": "comp",
        "goalItemId": "DA_GuinsoosRageblade",
        "units": [
          {
            "championId": "DA_18_Sentry",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Camille",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 9,
        "damage": 5,
        "tank": 4,
        "ratio": 1.25,
        "breakpoints": 3,
        "hits": 331,
        "priorHits": 273,
        "hitsGivenPrior": 226
      },
      {
        "stage": "7-7",
        "title": "7-7 최종 덱",
        "itemRule": "comp",
        "goalItemId": "DA_GuinsoosRageblade",
        "units": [
          {
            "championId": "DA_18_Sentry",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sentinel18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Brambleback18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_ElderDragon",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Ivern",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Taric18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 19,
        "damage": 7,
        "tank": 12,
        "ratio": 0.5833333333333334,
        "breakpoints": 7,
        "hits": 72,
        "priorHits": 226,
        "hitsGivenPrior": 47
      }
    ]
  },
  {
    "compId": "da-brambleback18-12222be6",
    "compName": "덩굴정령 · 파수꾼 · 조약돌",
    "avgPlace": 3.51,
    "games": 594,
    "pathId": "item",
    "label": "아이템",
    "summary": "2-1에 대천사의 지팡이, 3-2에 경험치와 무료 리롤, 4-2에 8레벨 리롤 20.",
    "policy": "전투·증강 라운드의 승패는 각각 반반이다. 조우자는 파일 가중치로 뽑고, 기물을 주는 조우만 보드에 넣는다. 증강은 그 판의 등급이 같을 때만 적용한다. 2·3·4단계 돌림판에서 조합 아이템에 맞는 재료를 고른다. 필요한 기물은 보이면 산다. 3-2 다음부터 5코스트가 비어 있으면 9레벨까지 경험치를 사고, 그 뒤에 리롤한다.",
    "trials": 400,
    "seed": 538600910,
    "augments": [
      {
        "stage": "2-1",
        "tier": "Gold",
        "name": "Seraphim's Staff",
        "effect": "대천사의 지팡이"
      },
      {
        "stage": "3-2",
        "tier": "Gold",
        "name": "Epoch",
        "effect": "지금과 이후 스테이지 시작마다 경험치 4, 무료 리롤 2"
      },
      {
        "stage": "4-2",
        "tier": "Gold",
        "name": "Epic Rolldown",
        "effect": "8레벨에 무료 리롤 20"
      }
    ],
    "chainHits": 22,
    "milestones": [
      {
        "stage": "2-1",
        "title": "2-1 임시 보드",
        "itemRule": "none",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Sentry",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Camille",
            "copies": 1,
            "temporary": true
          }
        ],
        "strength": 3,
        "damage": 2,
        "tank": 1,
        "ratio": 2,
        "breakpoints": 1,
        "hits": 160,
        "priorHits": 400,
        "hitsGivenPrior": 160
      },
      {
        "stage": "3-2",
        "title": "3-2 1코스트 2성",
        "itemRule": "any",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Sentry",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Camille",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 5,
        "damage": 4,
        "tank": 1,
        "ratio": 4,
        "breakpoints": 1,
        "hits": 371,
        "priorHits": 160,
        "hitsGivenPrior": 152
      },
      {
        "stage": "4-2",
        "title": "4-2 3코스트와 완성 아이템",
        "itemRule": "comp",
        "goalItemId": "DA_GuinsoosRageblade",
        "units": [
          {
            "championId": "DA_18_Sentry",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Camille",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 9,
        "damage": 5,
        "tank": 4,
        "ratio": 1.25,
        "breakpoints": 3,
        "hits": 334,
        "priorHits": 152,
        "hitsGivenPrior": 131
      },
      {
        "stage": "7-7",
        "title": "7-7 최종 덱",
        "itemRule": "comp",
        "goalItemId": "DA_GuinsoosRageblade",
        "units": [
          {
            "championId": "DA_18_Sentry",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sentinel18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Brambleback18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_ElderDragon",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Ivern",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Taric18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 19,
        "damage": 7,
        "tank": 12,
        "ratio": 0.5833333333333334,
        "breakpoints": 7,
        "hits": 68,
        "priorHits": 131,
        "hitsGivenPrior": 22
      }
    ]
  },
  {
    "compId": "da-18-ahri-21947260",
    "compName": "아리 · 세트 · 라칸",
    "avgPlace": 3.53,
    "games": 1047,
    "pathId": "econ",
    "label": "경제",
    "summary": "2-1에 골드 21, 3-2에 경험치와 무료 리롤, 4-2에 8레벨 리롤 20.",
    "policy": "전투·증강 라운드의 승패는 각각 반반이다. 조우자는 파일 가중치로 뽑고, 기물을 주는 조우만 보드에 넣는다. 증강은 그 판의 등급이 같을 때만 적용한다. 2·3·4단계 돌림판에서 조합 아이템에 맞는 재료를 고른다. 필요한 기물은 보이면 산다. 3-2 다음부터 5코스트가 비어 있으면 9레벨까지 경험치를 사고, 그 뒤에 리롤한다.",
    "trials": 400,
    "seed": 3627962280,
    "augments": [
      {
        "stage": "2-1",
        "tier": "Gold",
        "name": "Gain 21 Gold",
        "effect": "골드 21"
      },
      {
        "stage": "3-2",
        "tier": "Gold",
        "name": "Epoch",
        "effect": "지금과 이후 스테이지 시작마다 경험치 4, 무료 리롤 2"
      },
      {
        "stage": "4-2",
        "tier": "Gold",
        "name": "Epic Rolldown",
        "effect": "8레벨에 무료 리롤 20"
      }
    ],
    "chainHits": 116,
    "milestones": [
      {
        "stage": "2-1",
        "title": "2-1 임시 보드",
        "itemRule": "none",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          }
        ],
        "strength": 3,
        "damage": 1,
        "tank": 2,
        "ratio": 0.5,
        "breakpoints": 2,
        "hits": 308,
        "priorHits": 400,
        "hitsGivenPrior": 308
      },
      {
        "stage": "3-2",
        "title": "3-2 1코스트 2성",
        "itemRule": "any",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          }
        ],
        "strength": 3,
        "damage": 1,
        "tank": 2,
        "ratio": 0.5,
        "breakpoints": 2,
        "hits": 364,
        "priorHits": 308,
        "hitsGivenPrior": 286
      },
      {
        "stage": "4-2",
        "title": "4-2 3코스트와 완성 아이템",
        "itemRule": "comp",
        "goalItemId": "DA_JeweledGauntlet",
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 7,
        "damage": 3.5,
        "tank": 3.5,
        "ratio": 1,
        "breakpoints": 3,
        "hits": 327,
        "priorHits": 286,
        "hitsGivenPrior": 238
      },
      {
        "stage": "7-7",
        "title": "7-7 최종 덱",
        "itemRule": "comp",
        "goalItemId": "DA_JeweledGauntlet",
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Ahri",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Sett",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Zyra",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Taric18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 27,
        "damage": 6.5,
        "tank": 20.5,
        "ratio": 0.3170731707317073,
        "breakpoints": 10,
        "hits": 195,
        "priorHits": 238,
        "hitsGivenPrior": 116
      }
    ]
  },
  {
    "compId": "da-18-ahri-21947260",
    "compName": "아리 · 세트 · 라칸",
    "avgPlace": 3.53,
    "games": 1047,
    "pathId": "item",
    "label": "아이템",
    "summary": "2-1에 대천사의 지팡이, 3-2에 경험치와 무료 리롤, 4-2에 8레벨 리롤 20.",
    "policy": "전투·증강 라운드의 승패는 각각 반반이다. 조우자는 파일 가중치로 뽑고, 기물을 주는 조우만 보드에 넣는다. 증강은 그 판의 등급이 같을 때만 적용한다. 2·3·4단계 돌림판에서 조합 아이템에 맞는 재료를 고른다. 필요한 기물은 보이면 산다. 3-2 다음부터 5코스트가 비어 있으면 9레벨까지 경험치를 사고, 그 뒤에 리롤한다.",
    "trials": 400,
    "seed": 3618931962,
    "augments": [
      {
        "stage": "2-1",
        "tier": "Gold",
        "name": "Seraphim's Staff",
        "effect": "대천사의 지팡이"
      },
      {
        "stage": "3-2",
        "tier": "Gold",
        "name": "Epoch",
        "effect": "지금과 이후 스테이지 시작마다 경험치 4, 무료 리롤 2"
      },
      {
        "stage": "4-2",
        "tier": "Gold",
        "name": "Epic Rolldown",
        "effect": "8레벨에 무료 리롤 20"
      }
    ],
    "chainHits": 77,
    "milestones": [
      {
        "stage": "2-1",
        "title": "2-1 임시 보드",
        "itemRule": "none",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          }
        ],
        "strength": 3,
        "damage": 1,
        "tank": 2,
        "ratio": 0.5,
        "breakpoints": 2,
        "hits": 214,
        "priorHits": 400,
        "hitsGivenPrior": 214
      },
      {
        "stage": "3-2",
        "title": "3-2 1코스트 2성",
        "itemRule": "any",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          }
        ],
        "strength": 3,
        "damage": 1,
        "tank": 2,
        "ratio": 0.5,
        "breakpoints": 2,
        "hits": 364,
        "priorHits": 214,
        "hitsGivenPrior": 200
      },
      {
        "stage": "4-2",
        "title": "4-2 3코스트와 완성 아이템",
        "itemRule": "comp",
        "goalItemId": "DA_JeweledGauntlet",
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 7,
        "damage": 3.5,
        "tank": 3.5,
        "ratio": 1,
        "breakpoints": 3,
        "hits": 336,
        "priorHits": 200,
        "hitsGivenPrior": 171
      },
      {
        "stage": "7-7",
        "title": "7-7 최종 덱",
        "itemRule": "comp",
        "goalItemId": "DA_JeweledGauntlet",
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Ahri",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Sett",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Zyra",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Taric18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 27,
        "damage": 6.5,
        "tank": 20.5,
        "ratio": 0.3170731707317073,
        "breakpoints": 10,
        "hits": 200,
        "priorHits": 171,
        "hitsGivenPrior": 77
      }
    ]
  },
  {
    "compId": "da-18-alune",
    "compName": "선봉대 알룬",
    "avgPlace": 3.55,
    "games": 1961,
    "pathId": "econ",
    "label": "경제",
    "summary": "2-1에 골드 21, 3-2에 경험치와 무료 리롤, 4-2에 8레벨 리롤 20.",
    "policy": "전투·증강 라운드의 승패는 각각 반반이다. 조우자는 파일 가중치로 뽑고, 기물을 주는 조우만 보드에 넣는다. 증강은 그 판의 등급이 같을 때만 적용한다. 2·3·4단계 돌림판에서 조합 아이템에 맞는 재료를 고른다. 필요한 기물은 보이면 산다. 3-2 다음부터 5코스트가 비어 있으면 9레벨까지 경험치를 사고, 그 뒤에 리롤한다.",
    "trials": 400,
    "seed": 477262267,
    "augments": [
      {
        "stage": "2-1",
        "tier": "Gold",
        "name": "Gain 21 Gold",
        "effect": "골드 21"
      },
      {
        "stage": "3-2",
        "tier": "Gold",
        "name": "Epoch",
        "effect": "지금과 이후 스테이지 시작마다 경험치 4, 무료 리롤 2"
      },
      {
        "stage": "4-2",
        "tier": "Gold",
        "name": "Epic Rolldown",
        "effect": "8레벨에 무료 리롤 20"
      }
    ],
    "chainHits": 71,
    "milestones": [
      {
        "stage": "2-1",
        "title": "2-1 임시 보드",
        "itemRule": "none",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          }
        ],
        "strength": 2,
        "damage": 1,
        "tank": 1,
        "ratio": 1,
        "breakpoints": 1,
        "hits": 339,
        "priorHits": 400,
        "hitsGivenPrior": 339
      },
      {
        "stage": "3-2",
        "title": "3-2 1코스트 2성",
        "itemRule": "any",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          }
        ],
        "strength": 2,
        "damage": 1,
        "tank": 1,
        "ratio": 1,
        "breakpoints": 1,
        "hits": 390,
        "priorHits": 339,
        "hitsGivenPrior": 332
      },
      {
        "stage": "4-2",
        "title": "4-2 3코스트와 완성 아이템",
        "itemRule": "comp",
        "goalItemId": "DA_JeweledGauntlet",
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 9,
        "damage": 5,
        "tank": 4,
        "ratio": 1.25,
        "breakpoints": 3,
        "hits": 286,
        "priorHits": 332,
        "hitsGivenPrior": 237
      },
      {
        "stage": "7-7",
        "title": "7-7 최종 덱",
        "itemRule": "comp",
        "goalItemId": "DA_JeweledGauntlet",
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sentinel18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Morgana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Alune",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Taric18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 26,
        "damage": 9,
        "tank": 17,
        "ratio": 0.5294117647058824,
        "breakpoints": 9,
        "hits": 121,
        "priorHits": 237,
        "hitsGivenPrior": 71
      }
    ]
  },
  {
    "compId": "da-18-alune",
    "compName": "선봉대 알룬",
    "avgPlace": 3.55,
    "games": 1961,
    "pathId": "item",
    "label": "아이템",
    "summary": "2-1에 대천사의 지팡이, 3-2에 경험치와 무료 리롤, 4-2에 8레벨 리롤 20.",
    "policy": "전투·증강 라운드의 승패는 각각 반반이다. 조우자는 파일 가중치로 뽑고, 기물을 주는 조우만 보드에 넣는다. 증강은 그 판의 등급이 같을 때만 적용한다. 2·3·4단계 돌림판에서 조합 아이템에 맞는 재료를 고른다. 필요한 기물은 보이면 산다. 3-2 다음부터 5코스트가 비어 있으면 9레벨까지 경험치를 사고, 그 뒤에 리롤한다.",
    "trials": 400,
    "seed": 1867627977,
    "augments": [
      {
        "stage": "2-1",
        "tier": "Gold",
        "name": "Seraphim's Staff",
        "effect": "대천사의 지팡이"
      },
      {
        "stage": "3-2",
        "tier": "Gold",
        "name": "Epoch",
        "effect": "지금과 이후 스테이지 시작마다 경험치 4, 무료 리롤 2"
      },
      {
        "stage": "4-2",
        "tier": "Gold",
        "name": "Epic Rolldown",
        "effect": "8레벨에 무료 리롤 20"
      }
    ],
    "chainHits": 66,
    "milestones": [
      {
        "stage": "2-1",
        "title": "2-1 임시 보드",
        "itemRule": "none",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          }
        ],
        "strength": 2,
        "damage": 1,
        "tank": 1,
        "ratio": 1,
        "breakpoints": 1,
        "hits": 267,
        "priorHits": 400,
        "hitsGivenPrior": 267
      },
      {
        "stage": "3-2",
        "title": "3-2 1코스트 2성",
        "itemRule": "any",
        "goalItemId": null,
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          }
        ],
        "strength": 2,
        "damage": 1,
        "tank": 1,
        "ratio": 1,
        "breakpoints": 1,
        "hits": 387,
        "priorHits": 267,
        "hitsGivenPrior": 263
      },
      {
        "stage": "4-2",
        "title": "4-2 3코스트와 완성 아이템",
        "itemRule": "comp",
        "goalItemId": "DA_JeweledGauntlet",
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 9,
        "damage": 5,
        "tank": 4,
        "ratio": 1.25,
        "breakpoints": 3,
        "hits": 275,
        "priorHits": 263,
        "hitsGivenPrior": 185
      },
      {
        "stage": "7-7",
        "title": "7-7 최종 덱",
        "itemRule": "comp",
        "goalItemId": "DA_JeweledGauntlet",
        "units": [
          {
            "championId": "DA_18_Rakan",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sentinel18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Morgana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Alune",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Taric18",
            "copies": 1,
            "temporary": false
          }
        ],
        "strength": 26,
        "damage": 9,
        "tank": 17,
        "ratio": 0.5294117647058824,
        "breakpoints": 9,
        "hits": 135,
        "priorHits": 185,
        "hitsGivenPrior": 66
      }
    ]
  }
];
