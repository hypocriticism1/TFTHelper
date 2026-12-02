import type { BuildPath } from "../search/buildupSim.ts";

export const STORED_PATHS: BuildPath[] = [
  {
    "compId": "da-brambleback18-12222be6",
    "compName": "덩굴정령 · 파수꾼 · 조약돌",
    "avgPlace": 3.51,
    "games": 594,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1~3-1 50골드 이자, 3-2 레벨, 3-3 50골드 이자, 3-5 레벨, 3-6~3-7 50골드 이자, 4-1 레벨, 4-2 리롤",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나만 고른다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판만 공개된 표를 쓴다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다.",
    "trials": 400,
    "seed": 682404709,
    "guide": {
      "stage": "4-2",
      "level": 8,
      "url": "https://hexcomps.com/ko/comps/riftbeast-brambleback",
      "readOn": "2026-12-02",
      "text": "4-2에 8레벨과 2성 덩굴정령"
    },
    "actions": [
      {
        "stage": "2-1",
        "action": "save"
      },
      {
        "stage": "2-2",
        "action": "save"
      },
      {
        "stage": "2-3",
        "action": "save"
      },
      {
        "stage": "2-5",
        "action": "save"
      },
      {
        "stage": "2-6",
        "action": "save"
      },
      {
        "stage": "2-7",
        "action": "save"
      },
      {
        "stage": "3-1",
        "action": "save"
      },
      {
        "stage": "3-2",
        "action": "level"
      },
      {
        "stage": "3-3",
        "action": "save"
      },
      {
        "stage": "3-5",
        "action": "level"
      },
      {
        "stage": "3-6",
        "action": "save"
      },
      {
        "stage": "3-7",
        "action": "save"
      },
      {
        "stage": "4-1",
        "action": "level"
      },
      {
        "stage": "4-2",
        "action": "reroll"
      }
    ],
    "chainHits": 84,
    "milestones": [
      {
        "stage": "2-1",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Cinderling18",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 5,
        "damage": 4,
        "tank": 1,
        "ratio": 4,
        "breakpoints": 1,
        "hits": 392,
        "priorHits": 400,
        "hitsGivenPrior": 392
      },
      {
        "stage": "3-1",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Cinderling18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Sentry",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [],
        "strength": 5,
        "damage": 4,
        "tank": 1,
        "ratio": 4,
        "breakpoints": 2,
        "hits": 400,
        "priorHits": 392,
        "hitsGivenPrior": 392
      },
      {
        "stage": "3-4",
        "level": 6,
        "title": "레벨 6 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_CrimsonRaptor18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Alistar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Cinderling18",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade"
        ],
        "strength": 11,
        "damage": 8,
        "tank": 3,
        "ratio": 2.6666666666666665,
        "breakpoints": 3,
        "hits": 398,
        "priorHits": 392,
        "hitsGivenPrior": 390
      },
      {
        "stage": "3-7",
        "level": 7,
        "title": "레벨 7 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_CrimsonRaptor18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Alistar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Elise",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade"
        ],
        "strength": 15,
        "damage": 7,
        "tank": 8,
        "ratio": 0.875,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 390,
        "hitsGivenPrior": 390
      },
      {
        "stage": "4-2",
        "level": 8,
        "title": "4-2 최종 덱",
        "kind": "final",
        "note": "4-2에 8레벨과 2성 덩굴정령",
        "units": [
          {
            "championId": "DA_Brambleback18",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Alistar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_CrimsonRaptor18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Elise",
            "copies": 1,
            "temporary": true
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
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade"
        ],
        "strength": 23,
        "damage": 15,
        "tank": 8,
        "ratio": 1.875,
        "breakpoints": 3,
        "hits": 84,
        "priorHits": 390,
        "hitsGivenPrior": 84
      }
    ]
  },
  {
    "compId": "da-18-ahri-21947260",
    "compName": "아리 · 세트 · 라칸",
    "avgPlace": 3.53,
    "games": 1047,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1~3-1 50골드 이자, 3-2 레벨, 3-3 50골드 이자, 3-5 레벨, 3-6~3-7 50골드 이자, 4-1 레벨, 4-2 리롤",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나만 고른다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판만 공개된 표를 쓴다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다.",
    "trials": 400,
    "seed": 3766833793,
    "guide": {
      "stage": "4-2",
      "level": 8,
      "url": "https://hexcomps.com/ko/comps/spellweaver-ahri-zyra",
      "readOn": "2026-12-02",
      "text": "4-2에 8레벨과 아리"
    },
    "actions": [
      {
        "stage": "2-1",
        "action": "save"
      },
      {
        "stage": "2-2",
        "action": "save"
      },
      {
        "stage": "2-3",
        "action": "save"
      },
      {
        "stage": "2-5",
        "action": "save"
      },
      {
        "stage": "2-6",
        "action": "save"
      },
      {
        "stage": "2-7",
        "action": "save"
      },
      {
        "stage": "3-1",
        "action": "save"
      },
      {
        "stage": "3-2",
        "action": "level"
      },
      {
        "stage": "3-3",
        "action": "save"
      },
      {
        "stage": "3-5",
        "action": "level"
      },
      {
        "stage": "3-6",
        "action": "save"
      },
      {
        "stage": "3-7",
        "action": "save"
      },
      {
        "stage": "4-1",
        "action": "level"
      },
      {
        "stage": "4-2",
        "action": "reroll"
      }
    ],
    "chainHits": 350,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_RekSai",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [],
        "strength": 4,
        "damage": 0.5,
        "tank": 3.5,
        "ratio": 0.14285714285714285,
        "breakpoints": 2,
        "hits": 399,
        "priorHits": 400,
        "hitsGivenPrior": 399
      },
      {
        "stage": "3-1",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_RekSai",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [],
        "strength": 7,
        "damage": 2,
        "tank": 5,
        "ratio": 0.4,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "3-4",
        "level": 6,
        "title": "레벨 6 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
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
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_RekSai",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 12,
        "damage": 3,
        "tank": 9,
        "ratio": 0.3333333333333333,
        "breakpoints": 6,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "3-7",
        "level": 7,
        "title": "레벨 7 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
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
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_RekSai",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 13,
        "damage": 3,
        "tank": 10,
        "ratio": 0.3,
        "breakpoints": 7,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "4-2",
        "level": 8,
        "title": "4-2 최종 덱",
        "kind": "final",
        "note": "4-2에 8레벨과 아리",
        "units": [
          {
            "championId": "DA_18_Ahri",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Lillia",
            "copies": 2,
            "temporary": false
          },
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
            "championId": "DA_CrimsonRaptor18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_RekSai",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 19,
        "damage": 9.5,
        "tank": 9.5,
        "ratio": 1,
        "breakpoints": 7,
        "hits": 351,
        "priorHits": 399,
        "hitsGivenPrior": 350
      }
    ]
  },
  {
    "compId": "da-18-alune",
    "compName": "선봉대 알룬",
    "avgPlace": 3.55,
    "games": 1961,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1~2-3 50골드 이자, 2-5 레벨, 2-6~3-1 50골드 이자, 3-2 레벨, 3-3 50골드 이자, 3-5 레벨, 3-6~4-1 50골드 이자, 4-2 레벨, 4-3 50골드 이자, 4-5~4-6 리롤, 4-7 50골드 이자, 5-1 레벨",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나만 고른다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판만 공개된 표를 쓴다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다.",
    "trials": 400,
    "seed": 2696057884,
    "guide": {
      "stage": "5-1",
      "level": 9,
      "url": "https://blitz.gg/ko/tft/comps/c_26dtcqqd",
      "readOn": "2026-12-02",
      "text": "5-1에 9레벨, 알룬, 20골드 이상"
    },
    "actions": [
      {
        "stage": "2-1",
        "action": "save"
      },
      {
        "stage": "2-2",
        "action": "save"
      },
      {
        "stage": "2-3",
        "action": "save"
      },
      {
        "stage": "2-5",
        "action": "level"
      },
      {
        "stage": "2-6",
        "action": "save"
      },
      {
        "stage": "2-7",
        "action": "save"
      },
      {
        "stage": "3-1",
        "action": "save"
      },
      {
        "stage": "3-2",
        "action": "level"
      },
      {
        "stage": "3-3",
        "action": "save"
      },
      {
        "stage": "3-5",
        "action": "level"
      },
      {
        "stage": "3-6",
        "action": "save"
      },
      {
        "stage": "3-7",
        "action": "save"
      },
      {
        "stage": "4-1",
        "action": "save"
      },
      {
        "stage": "4-2",
        "action": "level"
      },
      {
        "stage": "4-3",
        "action": "save"
      },
      {
        "stage": "4-5",
        "action": "reroll"
      },
      {
        "stage": "4-6",
        "action": "reroll"
      },
      {
        "stage": "4-7",
        "action": "save"
      },
      {
        "stage": "5-1",
        "action": "level"
      }
    ],
    "chainHits": 67,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 6,
        "damage": 2.5,
        "tank": 3.5,
        "ratio": 0.7142857142857143,
        "breakpoints": 3,
        "hits": 399,
        "priorHits": 400,
        "hitsGivenPrior": 399
      },
      {
        "stage": "3-1",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 7,
        "damage": 3,
        "tank": 4,
        "ratio": 0.75,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "3-4",
        "level": 6,
        "title": "레벨 6 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sentinel18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Sejuani",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          },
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
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 14,
        "damage": 3.5,
        "tank": 10.5,
        "ratio": 0.3333333333333333,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "4-1",
        "level": 7,
        "title": "레벨 7 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sentinel18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Sejuani",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 15,
        "damage": 4,
        "tank": 11,
        "ratio": 0.36363636363636365,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "4-7",
        "level": 8,
        "title": "레벨 8 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Alune",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sentinel18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Sejuani",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 23,
        "damage": 8,
        "tank": 15,
        "ratio": 0.5333333333333333,
        "breakpoints": 6,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "5-1",
        "level": 9,
        "title": "5-1 최종 덱",
        "kind": "final",
        "note": "5-1에 9레벨, 알룬, 20골드 이상",
        "units": [
          {
            "championId": "DA_18_Alune",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sentinel18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Sejuani",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Xayah",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 24,
        "damage": 9,
        "tank": 15,
        "ratio": 0.6,
        "breakpoints": 6,
        "hits": 67,
        "priorHits": 399,
        "hitsGivenPrior": 67
      }
    ]
  }
];
