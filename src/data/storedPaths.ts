import type { BuildPath } from "../search/buildupSim.ts";

export const STORED_PATHS: BuildPath[] = [
  {
    "compId": "da-brambleback18-12222be6",
    "compName": "덩굴정령 · 파수꾼 · 조약돌",
    "avgPlace": 3.51,
    "games": 594,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1~3-1 50골드 이자, 3-2 레벨, 3-3 50골드 이자, 3-5 레벨, 3-6 50골드 이자, 3-7 레벨, 4-1 50골드 이자, 4-2 리롤",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 가장 비싼 기물(리롤은 가장 비싼 3성)에 그 조합에 저장된 탱커 아이템을 둔다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다.",
    "trials": 400,
    "seed": 682404709,
    "unitHits": 173,
    "itemHits": 3,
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
        "action": "level"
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
    "chainHits": 3,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_KogMaw18_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Kobuko",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Sentry",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Camille",
            "copies": 3,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade"
        ],
        "strength": 7,
        "damage": 6,
        "tank": 1,
        "ratio": 6,
        "breakpoints": 2,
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
            "championId": "DA_KogMaw18_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Sentry",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Camille",
            "copies": 3,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_EdgeOfNight"
        ],
        "strength": 10,
        "damage": 8,
        "tank": 2,
        "ratio": 4,
        "breakpoints": 4,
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
            "championId": "DA_KogMaw18_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Sentry",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Camille",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_EdgeOfNight",
          "DA_ProtectorsVow"
        ],
        "strength": 12,
        "damage": 8,
        "tank": 4,
        "ratio": 2,
        "breakpoints": 5,
        "hits": 400,
        "priorHits": 394,
        "hitsGivenPrior": 394
      },
      {
        "stage": "3-6",
        "level": 7,
        "title": "레벨 7 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Taric18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_KogMaw18_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Sentry",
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
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_EdgeOfNight",
          "DA_ProtectorsVow"
        ],
        "strength": 17,
        "damage": 4,
        "tank": 13,
        "ratio": 0.3076923076923077,
        "breakpoints": 7,
        "hits": 398,
        "priorHits": 394,
        "hitsGivenPrior": 392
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
            "championId": "DA_KogMaw18_AD",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Murkwolf18",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Sentry",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Krug18",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_EdgeOfNight",
          "DA_SteraksGage",
          "DA_ProtectorsVow"
        ],
        "strength": 26,
        "damage": 14,
        "tank": 12,
        "ratio": 1.1666666666666667,
        "breakpoints": 7,
        "hits": 3,
        "priorHits": 392,
        "hitsGivenPrior": 3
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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 가장 비싼 기물(리롤은 가장 비싼 3성)에 그 조합에 저장된 탱커 아이템을 둔다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다.",
    "trials": 400,
    "seed": 3766833793,
    "unitHits": 389,
    "itemHits": 0,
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
    "chainHits": 0,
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
          "DA_SpearOfShojin",
          "DA_GargoyleStoneplate"
        ],
        "strength": 13,
        "damage": 6.5,
        "tank": 6.5,
        "ratio": 1,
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
          "DA_GargoyleStoneplate"
        ],
        "strength": 16,
        "damage": 8,
        "tank": 8,
        "ratio": 1,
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
        "units": [],
        "itemIds": [],
        "strength": 0,
        "damage": 0,
        "tank": 0,
        "ratio": 0,
        "breakpoints": 0,
        "hits": 0,
        "priorHits": 400,
        "hitsGivenPrior": 0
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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 가장 비싼 기물(리롤은 가장 비싼 3성)에 그 조합에 저장된 탱커 아이템을 둔다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다.",
    "trials": 400,
    "seed": 2696057884,
    "unitHits": 300,
    "itemHits": 32,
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
    "chainHits": 32,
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
            "championId": "DA_Karma18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 8,
        "damage": 4.5,
        "tank": 3.5,
        "ratio": 1.2857142857142858,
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
            "championId": "DA_Karma18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet"
        ],
        "strength": 11,
        "damage": 6,
        "tank": 5,
        "ratio": 1.2,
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
            "championId": "DA_18_Leona",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karma18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_ArchangelsStaff"
        ],
        "strength": 13,
        "damage": 7,
        "tank": 6,
        "ratio": 1.1666666666666667,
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
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karma18",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_ArchangelsStaff",
          "DA_GargoyleStoneplate"
        ],
        "strength": 19,
        "damage": 7,
        "tank": 12,
        "ratio": 0.5833333333333334,
        "breakpoints": 7,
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
            "championId": "DA_18_Diana",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karma18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_18_Elise",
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
        "strength": 21,
        "damage": 7,
        "tank": 14,
        "ratio": 0.5,
        "breakpoints": 7,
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
            "championId": "DA_18_Lillia",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_18_Warwick",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_18_Rakan",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Scuttlecrab18",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Brambleback18",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_SpearOfShojin",
          "DA_ArchangelsStaff",
          "DA_GargoyleStoneplate",
          "DA_ProtectorsVow"
        ],
        "strength": 35,
        "damage": 16,
        "tank": 19,
        "ratio": 0.8421052631578947,
        "breakpoints": 10,
        "hits": 32,
        "priorHits": 400,
        "hitsGivenPrior": 32
      }
    ]
  }
];
