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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 캐리의 핵심 3개(핵심을 못 구하면 그 기물 표의 다음 완성 아이템)와 저장된 탱커 아이템을 모두 만들 수 있을 때 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 가장 비싼 기물(리롤은 가장 비싼 3성)에 그 조합에 저장된 탱커 아이템을 둔다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판에서 고르는 재료는 모루와 같이 캐리 핵심과 저장된 탱커 아이템에 더 가까운 쪽이다.",
    "trials": 400,
    "seed": 682404709,
    "unitHits": 194,
    "itemHits": 39,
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
    "chainHits": 35,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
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
            "championId": "DA_18_Kobuko",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 7,
        "damage": 3,
        "tank": 4,
        "ratio": 0.75,
        "breakpoints": 2,
        "hits": 391,
        "priorHits": 400,
        "hitsGivenPrior": 391
      },
      {
        "stage": "3-1",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Warwick",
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
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_18_Alistar",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 11,
        "damage": 3,
        "tank": 8,
        "ratio": 0.375,
        "breakpoints": 2,
        "hits": 400,
        "priorHits": 391,
        "hitsGivenPrior": 391
      },
      {
        "stage": "3-4",
        "level": 6,
        "title": "레벨 6 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_18_Warwick",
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
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Cinderling18",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Alistar",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 12,
        "damage": 4,
        "tank": 8,
        "ratio": 0.5,
        "breakpoints": 3,
        "hits": 398,
        "priorHits": 391,
        "hitsGivenPrior": 389
      },
      {
        "stage": "3-7",
        "level": 7,
        "title": "레벨 7 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Brambleback18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Krug18",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_18_Alistar",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_EdgeOfNight",
          "DA_ProtectorsVow"
        ],
        "strength": 18,
        "damage": 7,
        "tank": 11,
        "ratio": 0.6363636363636364,
        "breakpoints": 3,
        "hits": 398,
        "priorHits": 389,
        "hitsGivenPrior": 387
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
            "championId": "DA_Taric18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Krug18",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_18_Alistar",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Warwick",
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
          "DA_EdgeOfNight",
          "DA_TitansResolve",
          "DA_Bloodthirster",
          "DA_ProtectorsVow"
        ],
        "strength": 30,
        "damage": 11,
        "tank": 19,
        "ratio": 0.5789473684210527,
        "breakpoints": 4,
        "hits": 39,
        "priorHits": 387,
        "hitsGivenPrior": 35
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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 캐리의 핵심 3개(핵심을 못 구하면 그 기물 표의 다음 완성 아이템)와 저장된 탱커 아이템을 모두 만들 수 있을 때 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 가장 비싼 기물(리롤은 가장 비싼 3성)에 그 조합에 저장된 탱커 아이템을 둔다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판에서 고르는 재료는 모루와 같이 캐리 핵심과 저장된 탱커 아이템에 더 가까운 쪽이다.",
    "trials": 400,
    "seed": 3766833793,
    "unitHits": 389,
    "itemHits": 2,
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
    "chainHits": 2,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Leona",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Azir",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 8,
        "damage": 3.5,
        "tank": 4.5,
        "ratio": 0.7777777777777778,
        "breakpoints": 4,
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
            "championId": "DA_Fiddlesticks18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_LeBlanc",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Leona",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Azir",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_CrimsonRaptor18",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 12,
        "damage": 8,
        "tank": 4,
        "ratio": 2,
        "breakpoints": 4,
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
            "championId": "DA_18_LeBlanc",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Leona",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Azir",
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
            "temporary": false
          }
        ],
        "itemIds": [],
        "strength": 13,
        "damage": 8,
        "tank": 5,
        "ratio": 1.6,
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
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_LeBlanc",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Azir",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_CrimsonRaptor18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_MasterYi_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Yorick",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "strength": 23,
        "damage": 13,
        "tank": 10,
        "ratio": 1.3,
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
            "championId": "DA_18_Ahri",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Taric18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Fiddlesticks18",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Soraka",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Azir",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_CrimsonRaptor18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_MasterYi_AD",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "strength": 33,
        "damage": 19,
        "tank": 14,
        "ratio": 1.3571428571428572,
        "breakpoints": 6,
        "hits": 2,
        "priorHits": 400,
        "hitsGivenPrior": 2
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
    "summary": "2-1 리롤, 2-2~2-3 50골드 이자, 2-5 리롤, 2-6~3-1 50골드 이자, 3-2 레벨, 3-3 50골드 이자, 3-5 레벨, 3-6~4-1 50골드 이자, 4-2 레벨, 4-3 50골드 이자, 4-5 레벨, 4-6~4-7 50골드 이자, 5-1 리롤",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 캐리의 핵심 3개(핵심을 못 구하면 그 기물 표의 다음 완성 아이템)와 저장된 탱커 아이템을 모두 만들 수 있을 때 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 가장 비싼 기물(리롤은 가장 비싼 3성)에 그 조합에 저장된 탱커 아이템을 둔다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판에서 고르는 재료는 모루와 같이 캐리 핵심과 저장된 탱커 아이템에 더 가까운 쪽이다.",
    "trials": 400,
    "seed": 2696057884,
    "unitHits": 302,
    "itemHits": 85,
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
        "action": "reroll"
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
        "action": "reroll"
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
        "action": "level"
      },
      {
        "stage": "4-6",
        "action": "save"
      },
      {
        "stage": "4-7",
        "action": "save"
      },
      {
        "stage": "5-1",
        "action": "reroll"
      }
    ],
    "chainHits": 85,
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
            "championId": "DA_18_Elise",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Warwick",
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
        "strength": 8,
        "damage": 3,
        "tank": 5,
        "ratio": 0.6,
        "breakpoints": 3,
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
            "championId": "DA_18_Elise",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Veigar",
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
        "strength": 9,
        "damage": 3,
        "tank": 6,
        "ratio": 0.5,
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
            "championId": "DA_18_Elise",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Cassiopeia",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Camille",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 12,
        "damage": 7,
        "tank": 5,
        "ratio": 1.4,
        "breakpoints": 5,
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
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Elise",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Camille",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Warwick",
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
        "strength": 15,
        "damage": 8.5,
        "tank": 6.5,
        "ratio": 1.3076923076923077,
        "breakpoints": 6,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
      },
      {
        "stage": "4-4",
        "level": 8,
        "title": "레벨 8 강한 보드",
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
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Elise",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Camille",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Veigar",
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
        "strength": 16,
        "damage": 8.5,
        "tank": 7.5,
        "ratio": 1.1333333333333333,
        "breakpoints": 6,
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
            "championId": "DA_Taric18",
            "copies": 1,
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
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Veigar",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Sentinel18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Morgana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Aphelios",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_StrikersFlail",
          "DA_GargoyleStoneplate",
          "DA_ProtectorsVow"
        ],
        "strength": 31,
        "damage": 15.5,
        "tank": 15.5,
        "ratio": 1,
        "breakpoints": 9,
        "hits": 85,
        "priorHits": 400,
        "hitsGivenPrior": 85
      }
    ]
  }
];
