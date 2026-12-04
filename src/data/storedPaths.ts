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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나만 고른다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 유물 모루, 뒤집개, 스패튤라는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다.",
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
    "chainHits": 186,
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
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_Quicksilver",
          "DA_ProtectorsVow"
        ],
        "strength": 9,
        "damage": 5.5,
        "tank": 3.5,
        "ratio": 1.5714285714285714,
        "breakpoints": 1,
        "hits": 394,
        "priorHits": 400,
        "hitsGivenPrior": 394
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
            "temporary": true
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_RekSai",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_Quicksilver",
          "DA_ProtectorsVow"
        ],
        "strength": 10,
        "damage": 5.5,
        "tank": 4.5,
        "ratio": 1.2222222222222223,
        "breakpoints": 2,
        "hits": 400,
        "priorHits": 394,
        "hitsGivenPrior": 394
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
            "temporary": true
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_RekSai",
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
          "DA_EdgeOfNight",
          "DA_Quicksilver",
          "DA_ProtectorsVow"
        ],
        "strength": 11,
        "damage": 6.5,
        "tank": 4.5,
        "ratio": 1.4444444444444444,
        "breakpoints": 2,
        "hits": 400,
        "priorHits": 394,
        "hitsGivenPrior": 394
      },
      {
        "stage": "3-7",
        "level": 7,
        "title": "레벨 7 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Hecarim",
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
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_RekSai",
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
          "DA_EdgeOfNight",
          "DA_Quicksilver",
          "DA_ProtectorsVow"
        ],
        "strength": 14,
        "damage": 6.5,
        "tank": 7.5,
        "ratio": 0.8666666666666667,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 394,
        "hitsGivenPrior": 394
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
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Hecarim",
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
            "championId": "DA_18_Kobuko",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Akali_AD",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_RekSai",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_EdgeOfNight",
          "DA_Quicksilver",
          "DA_ProtectorsVow"
        ],
        "strength": 24,
        "damage": 13.5,
        "tank": 10.5,
        "ratio": 1.2857142857142858,
        "breakpoints": 4,
        "hits": 189,
        "priorHits": 394,
        "hitsGivenPrior": 186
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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나만 고른다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 유물 모루, 뒤집개, 스패튤라는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다.",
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
    "chainHits": 389,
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
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 5,
        "damage": 1.5,
        "tank": 3.5,
        "ratio": 0.42857142857142855,
        "breakpoints": 2,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
      },
      {
        "stage": "3-1",
        "level": 5,
        "title": "레벨 5 강한 보드",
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
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin"
        ],
        "strength": 6,
        "damage": 1.5,
        "tank": 4.5,
        "ratio": 0.3333333333333333,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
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
            "championId": "DA_18_Cassiopeia",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Shen",
            "copies": 1,
            "temporary": true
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
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin"
        ],
        "strength": 12,
        "damage": 6.5,
        "tank": 5.5,
        "ratio": 1.1818181818181819,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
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
            "championId": "DA_18_Cassiopeia",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Shen",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": true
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
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ],
        "strength": 16,
        "damage": 9,
        "tank": 7,
        "ratio": 1.2857142857142858,
        "breakpoints": 5,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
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
            "championId": "DA_18_Shen",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Cassiopeia",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": true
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
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail"
        ],
        "strength": 20,
        "damage": 13,
        "tank": 7,
        "ratio": 1.8571428571428572,
        "breakpoints": 5,
        "hits": 389,
        "priorHits": 400,
        "hitsGivenPrior": 389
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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나만 고른다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 유물 모루, 뒤집개, 스패튤라는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다.",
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
    "chainHits": 132,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Shen",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Vi18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 2,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_ArchangelsStaff"
        ],
        "strength": 10,
        "damage": 2,
        "tank": 8,
        "ratio": 0.25,
        "breakpoints": 1,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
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
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Vi18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_ArchangelsStaff"
        ],
        "strength": 14,
        "damage": 4.5,
        "tank": 9.5,
        "ratio": 0.47368421052631576,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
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
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Vi18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Sejuani",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_ArchangelsStaff"
        ],
        "strength": 16,
        "damage": 4.5,
        "tank": 11.5,
        "ratio": 0.391304347826087,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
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
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Vi18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_CrimsonRaptor18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_ArchangelsStaff"
        ],
        "strength": 18,
        "damage": 7.5,
        "tank": 10.5,
        "ratio": 0.7142857142857143,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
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
            "championId": "DA_Fiddlesticks18",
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
            "championId": "DA_18_Shen",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_CrimsonRaptor18",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_ArchangelsStaff",
          "DA_GargoyleStoneplate"
        ],
        "strength": 28,
        "damage": 15,
        "tank": 13,
        "ratio": 1.1538461538461537,
        "breakpoints": 8,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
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
            "championId": "DA_Fiddlesticks18",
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
            "championId": "DA_18_Shen",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_CrimsonRaptor18",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_ArchangelsStaff",
          "DA_GargoyleStoneplate"
        ],
        "strength": 29,
        "damage": 15,
        "tank": 14,
        "ratio": 1.0714285714285714,
        "breakpoints": 9,
        "hits": 132,
        "priorHits": 400,
        "hitsGivenPrior": 132
      }
    ]
  }
];
