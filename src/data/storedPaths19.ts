import type { BuildPath } from "../search/buildupSim.ts";

export const STORED_PATHS_19: BuildPath[] = [
  {
    "compId": "s19-hyperpop-ziggs",
    "compName": "하이퍼팝 · 직스",
    "avgPlace": 4.46,
    "games": 281,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1~3-2 50골드 이자, 3-3~3-5 리롤, 3-6 50골드 이자, 3-7 레벨, 4-1 리롤, 4-2 레벨, 4-3 50골드 이자, 4-5 리롤, 4-6 레벨, 4-7 50골드 이자, 5-1 레벨",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나만 고른다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판만 공개된 표를 쓴다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 세트 19에서 해제 퀘스트가 적힌 기물은 그 페이지에 상점 확률이 없어 풀에 넣지 않는다.",
    "trials": 400,
    "seed": 539643431,
    "guide": {
      "stage": "5-1",
      "level": 7,
      "url": "https://blitz.gg/tft/comps/c_eytalwzf",
      "readOn": "2026-12-03",
      "text": "5-1에 7레벨과 3성 직스"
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
        "action": "save"
      },
      {
        "stage": "3-3",
        "action": "reroll"
      },
      {
        "stage": "3-5",
        "action": "reroll"
      },
      {
        "stage": "3-6",
        "action": "save"
      },
      {
        "stage": "3-7",
        "action": "level"
      },
      {
        "stage": "4-1",
        "action": "reroll"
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
        "action": "level"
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
    "chainHits": 247,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Annie19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Yunara19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 7,
        "damage": 6,
        "tank": 1,
        "ratio": 6,
        "breakpoints": 1,
        "hits": 397,
        "priorHits": 400,
        "hitsGivenPrior": 397
      },
      {
        "stage": "3-6",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Ziggs19",
            "copies": 7,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Yunara19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Annie19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade"
        ],
        "strength": 11,
        "damage": 8.5,
        "tank": 2.5,
        "ratio": 3.4,
        "breakpoints": 2,
        "hits": 400,
        "priorHits": 397,
        "hitsGivenPrior": 397
      },
      {
        "stage": "4-5",
        "level": 6,
        "title": "레벨 6 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Ziggs19",
            "copies": 9,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Yunara19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Annie19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade"
        ],
        "strength": 14,
        "damage": 11.5,
        "tank": 2.5,
        "ratio": 4.6,
        "breakpoints": 2,
        "hits": 400,
        "priorHits": 397,
        "hitsGivenPrior": 397
      },
      {
        "stage": "5-1",
        "level": 7,
        "title": "5-1 최종 덱",
        "kind": "final",
        "note": "5-1에 7레벨과 3성 직스",
        "units": [
          {
            "championId": "DA_Ziggs19",
            "copies": 9,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Yunara19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Annie19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Zoe19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade"
        ],
        "strength": 15,
        "damage": 12.5,
        "tank": 2.5,
        "ratio": 5,
        "breakpoints": 2,
        "hits": 249,
        "priorHits": 397,
        "hitsGivenPrior": 247
      }
    ]
  },
  {
    "compId": "s19-classical-jhin",
    "compName": "클래식 · 진",
    "avgPlace": 5.39,
    "games": 838,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1~3-2 50골드 이자, 3-3 레벨, 3-5~3-6 50골드 이자, 3-7~4-1 레벨, 4-2 리롤",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나만 고른다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판만 공개된 표를 쓴다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 세트 19에서 해제 퀘스트가 적힌 기물은 그 페이지에 상점 확률이 없어 풀에 넣지 않는다.",
    "trials": 400,
    "seed": 793885610,
    "guide": {
      "stage": "4-2",
      "level": 8,
      "url": "https://lum.gg/tft/team/jhin-classical",
      "readOn": "2026-12-03",
      "text": "4-2에 8레벨과 진"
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
        "action": "save"
      },
      {
        "stage": "3-3",
        "action": "level"
      },
      {
        "stage": "3-5",
        "action": "save"
      },
      {
        "stage": "3-6",
        "action": "save"
      },
      {
        "stage": "3-7",
        "action": "level"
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
    "chainHits": 353,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Nasus19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Katarina19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Kennen19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Lillia19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 5,
        "damage": 1,
        "tank": 4,
        "ratio": 0.25,
        "breakpoints": 2,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
      },
      {
        "stage": "3-2",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Nasus19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Katarina19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Kennen19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Varus19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 6,
        "damage": 3,
        "tank": 3,
        "ratio": 1,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
      },
      {
        "stage": "3-6",
        "level": 6,
        "title": "레벨 6 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Nasus19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Katarina19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Varus19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Kennen19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_InfinityEdge"
        ],
        "strength": 10,
        "damage": 4,
        "tank": 6,
        "ratio": 0.6666666666666666,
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
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Nasus19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Katarina19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Varus19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Kennen19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_InfinityEdge"
        ],
        "strength": 13,
        "damage": 4,
        "tank": 9,
        "ratio": 0.4444444444444444,
        "breakpoints": 5,
        "hits": 397,
        "priorHits": 400,
        "hitsGivenPrior": 397
      },
      {
        "stage": "4-2",
        "level": 8,
        "title": "4-2 최종 덱",
        "kind": "final",
        "note": "4-2에 8레벨과 진",
        "units": [
          {
            "championId": "DA_Jhin19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Nasus19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Mel19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Katarina19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Kennen19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_InfinityEdge"
        ],
        "strength": 17,
        "damage": 8,
        "tank": 9,
        "ratio": 0.8888888888888888,
        "breakpoints": 6,
        "hits": 354,
        "priorHits": 397,
        "hitsGivenPrior": 353
      }
    ]
  },
  {
    "compId": "s19-choreographer-ahri",
    "compName": "안무가 · 아리",
    "avgPlace": 5.47,
    "games": 447,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1~2-2 리롤, 2-3~2-6 50골드 이자, 2-7 레벨, 3-1~3-3 50골드 이자, 3-5~3-6 레벨, 3-7~4-1 50골드 이자, 4-2 리롤",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나만 고른다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판만 공개된 표를 쓴다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 세트 19에서 해제 퀘스트가 적힌 기물은 그 페이지에 상점 확률이 없어 풀에 넣지 않는다.",
    "trials": 400,
    "seed": 3763593823,
    "guide": {
      "stage": "4-2",
      "level": 8,
      "url": "https://lum.gg/tft/team/ahri-choreographer",
      "readOn": "2026-12-03",
      "text": "4-2에 8레벨과 아리"
    },
    "actions": [
      {
        "stage": "2-1",
        "action": "reroll"
      },
      {
        "stage": "2-2",
        "action": "reroll"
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
        "action": "level"
      },
      {
        "stage": "3-1",
        "action": "save"
      },
      {
        "stage": "3-2",
        "action": "save"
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
        "action": "level"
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
        "action": "reroll"
      }
    ],
    "chainHits": 187,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Olaf19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lillia19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [],
        "strength": 8,
        "damage": 0.5,
        "tank": 7.5,
        "ratio": 0.06666666666666667,
        "breakpoints": 2,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
      },
      {
        "stage": "2-6",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Olaf19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lillia19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 3,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 10,
        "damage": 2.5,
        "tank": 7.5,
        "ratio": 0.3333333333333333,
        "breakpoints": 2,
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
            "championId": "DA_Olaf19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lillia19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Zoe19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 12,
        "damage": 4.5,
        "tank": 7.5,
        "ratio": 0.6,
        "breakpoints": 3,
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
            "championId": "DA_Olaf19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Garen19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lillia19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_RenataGlasc19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 3,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 15,
        "damage": 3.5,
        "tank": 11.5,
        "ratio": 0.30434782608695654,
        "breakpoints": 4,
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
            "championId": "DA_19_Ahri",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Garen19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Mel19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Lillia19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Olaf19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 19,
        "damage": 7.5,
        "tank": 11.5,
        "ratio": 0.6521739130434783,
        "breakpoints": 6,
        "hits": 187,
        "priorHits": 400,
        "hitsGivenPrior": 187
      }
    ]
  }
];
