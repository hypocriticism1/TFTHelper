import type { BuildPath } from "../search/buildupSim.ts";

export const STORED_PATHS_19: BuildPath[] = [
  {
    "compId": "s19-hyperpop-ziggs",
    "compName": "하이퍼팝 · 직스",
    "avgPlace": 4.46,
    "games": 281,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1~3-2 50골드 이자, 3-3~3-5 리롤, 3-6 50골드 이자, 3-7~4-1 리롤, 4-2 레벨, 4-3~4-5 50골드 이자, 4-6 리롤, 4-7 50골드 이자, 5-1 레벨",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 지금 덱을 완성하는 재료 중 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 팬과 스패튤라는 넣지 않는다. 세트 19에서 해금 문장이 적힌 기물은 그 페이지에 상점 확률이 없어 풀에 넣지 않는다. 공개된 해금 문장은 빌드업의 단계다.",
    "trials": 400,
    "seed": 539643431,
    "unitHits": 360,
    "itemHits": 216,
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
        "action": "reroll"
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
        "action": "save"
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
    "chainHits": 202,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Ziggs19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Olaf19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Yunara19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Zoe19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 4,
        "damage": 3.5,
        "tank": 0.5,
        "ratio": 7,
        "breakpoints": 2,
        "hits": 398,
        "priorHits": 400,
        "hitsGivenPrior": 398
      },
      {
        "stage": "3-7",
        "level": 5,
        "title": "레벨 5 강한 보드",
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
            "championId": "DA_Kobuko19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Jax19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_StrikersFlail"
        ],
        "strength": 13,
        "damage": 6.5,
        "tank": 6.5,
        "ratio": 1,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 398,
        "hitsGivenPrior": 398
      },
      {
        "stage": "4-1",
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
            "championId": "DA_Kobuko19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Jax19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_StrikersFlail"
        ],
        "strength": 15,
        "damage": 8.5,
        "tank": 6.5,
        "ratio": 1.3076923076923077,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 398,
        "hitsGivenPrior": 398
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
            "championId": "DA_Kobuko19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Garen19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Viego19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Jax19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Xayah19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 27,
        "damage": 14.5,
        "tank": 12.5,
        "ratio": 1.16,
        "breakpoints": 6,
        "hits": 203,
        "priorHits": 398,
        "hitsGivenPrior": 202
      }
    ],
    "unlocks": [
      {
        "championId": "DA_Kobuko19",
        "text": "아이템 1개를 장착한 2성 직스",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "2-star Ziggs with 1 item",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": null,
        "levelText": null,
        "readOn": "2026-12-03",
        "note": "직스가 2성이고 재료나 완성 아이템이 1개 있으면 그 아이템을 직스에게 장착한 것으로 본다. 해금 기물은 상점에서 나오지 않는다.",
        "hits": 400
      },
      {
        "championId": "DA_Lulu19",
        "text": "특성을 활성화한 상태에서 하이퍼팝챔피언이 스킬 10회 사용",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "Have your Hyperpop champions cast 10 times with the trait active",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": null,
        "levelText": null,
        "readOn": "2026-12-03",
        "note": "스킬 횟수의 공개된 확률이 없어 이 400판에 넣지 않는다.",
        "hits": null
      },
      {
        "championId": "DA_Seraphine19_Indie",
        "text": "스테이지 2 공동 선택 전에 새로고침 4회",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "Reroll 4 times before Stage 2 Carousel",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": null,
        "levelText": null,
        "readOn": "2026-12-03",
        "note": "한국어 문장은 스테이지 2 공동 선택 전이고, 영어 문장은 Stage 2 Carousel 전이다. 기한이 달라 이 400판에 넣지 않는다.",
        "hits": null
      },
      {
        "championId": "DA_Tristana19",
        "text": "하이퍼팝이 활성화된 상태로 5킬 달성",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "Get 5 kills with Hyperpop active",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": null,
        "levelText": null,
        "readOn": "2026-12-03",
        "note": "처치 횟수의 공개된 확률이 없어 이 400판에 넣지 않는다.",
        "hits": null
      },
      {
        "championId": "DA_Teemo19",
        "text": "하이퍼팝열광 900개 수집",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "Collect 900 Hyperpop Hype",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": null,
        "levelText": null,
        "readOn": "2026-12-03",
        "note": "열광 수치의 공개된 확률이 없어 이 400판에 넣지 않는다.",
        "hits": null
      }
    ]
  },
  {
    "compId": "s19-da-mel19-254",
    "compName": "락 · 멜",
    "avgPlace": 4.72,
    "games": 254,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1~2-2 리롤, 2-3~3-2 50골드 이자, 3-3 레벨, 3-5~3-6 50골드 이자, 3-7 레벨, 4-1 50골드 이자, 4-2 리롤 후 레벨",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 지금 덱을 완성하는 재료 중 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 팬과 스패튤라는 넣지 않는다. 세트 19에서 해금 문장이 적힌 기물은 그 페이지에 상점 확률이 없어 풀에 넣지 않는다. 공개된 해금 문장은 빌드업의 단계다.",
    "trials": 400,
    "seed": 522441067,
    "unitHits": 301,
    "itemHits": 41,
    "guide": {
      "stage": "4-2",
      "level": 8,
      "url": "https://blitz.gg/tft/set19/comps/c_7mbkjgp3",
      "readOn": "2026-12-03",
      "text": "4-2에 8레벨과 멜"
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
        "action": "save"
      },
      {
        "stage": "4-2",
        "action": "split"
      }
    ],
    "chainHits": 40,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Jax19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Illaoi19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Zoe19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_VoidStaff",
          "DA_SunfireCape"
        ],
        "strength": 9,
        "damage": 5,
        "tank": 4,
        "ratio": 1.25,
        "breakpoints": 1,
        "hits": 399,
        "priorHits": 400,
        "hitsGivenPrior": 399
      },
      {
        "stage": "3-2",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Jax19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Illaoi19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Zoe19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Olaf19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_VoidStaff",
          "DA_Morellonomicon",
          "DA_SunfireCape"
        ],
        "strength": 10,
        "damage": 5.5,
        "tank": 4.5,
        "ratio": 1.2222222222222223,
        "breakpoints": 1,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "3-6",
        "level": 6,
        "title": "레벨 6 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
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
            "championId": "DA_Illaoi19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Jax19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_VoidStaff",
          "DA_Morellonomicon",
          "DA_SunfireCape"
        ],
        "strength": 16,
        "damage": 7.5,
        "tank": 8.5,
        "ratio": 0.8823529411764706,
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
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Bard19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Jax19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Illaoi19",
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
          "DA_VoidStaff",
          "DA_Morellonomicon",
          "DA_GargoyleStoneplate",
          "DA_SunfireCape"
        ],
        "strength": 20,
        "damage": 10.5,
        "tank": 9.5,
        "ratio": 1.105263157894737,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "4-2",
        "level": 8,
        "title": "4-2 최종 덱",
        "kind": "final",
        "note": "4-2에 8레벨과 멜",
        "units": [
          {
            "championId": "DA_Mel19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Bard19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Jax19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Illaoi19",
            "copies": 2,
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
          "DA_VoidStaff",
          "DA_Morellonomicon",
          "DA_RedBuff",
          "DA_GargoyleStoneplate",
          "DA_SunfireCape"
        ],
        "strength": 25,
        "damage": 15.5,
        "tank": 9.5,
        "ratio": 1.631578947368421,
        "breakpoints": 5,
        "hits": 40,
        "priorHits": 399,
        "hitsGivenPrior": 40
      }
    ],
    "unlocks": [
      {
        "championId": "DA_Alistar19",
        "text": "마법사 또는 원거리 딜러에게 쇠사슬 조끼 1개 장착",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "Req. Lvl 7 - A Chain Vest equipped to a Caster or Marksman",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": 7,
        "levelText": "Req. Lvl 7",
        "readOn": "2026-12-03",
        "note": "레벨 7 이상이고 가방에 아직 조합하지 않은 쇠사슬 조끼가 있으며 마법사나 원거리 딜러를 가지고 있으면 해금한다.",
        "hits": 107
      },
      {
        "championId": "DA_Pyke19",
        "text": "전투 종료 시 85골드 이상 소지",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "Req. Lvl 7 - Have 85 or more gold at the end of combat",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": 7,
        "levelText": "Req. Lvl 7",
        "readOn": "2026-12-03",
        "note": "레벨 7 이상인 전투가 끝났을 때 골드가 85 이상이면 해금한다. 이자는 그 골드에 더하지 않는다.",
        "hits": 397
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
    "summary": "2-1 리롤, 2-2 50골드 이자, 2-3 레벨, 2-5~3-6 50골드 이자, 3-7~4-1 레벨, 4-2 리롤",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 지금 덱을 완성하는 재료 중 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 팬과 스패튤라는 넣지 않는다. 세트 19에서 해금 문장이 적힌 기물은 그 페이지에 상점 확률이 없어 풀에 넣지 않는다. 공개된 해금 문장은 빌드업의 단계다.",
    "trials": 400,
    "seed": 793885610,
    "unitHits": 384,
    "itemHits": 0,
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
        "action": "reroll"
      },
      {
        "stage": "2-2",
        "action": "save"
      },
      {
        "stage": "2-3",
        "action": "level"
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
        "action": "save"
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
    "chainHits": 0,
    "milestones": [
      {
        "stage": "2-2",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Sett19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Illaoi19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Ezreal19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 5,
        "damage": 2,
        "tank": 3,
        "ratio": 0.6666666666666666,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
      },
      {
        "stage": "3-5",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Sett19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Bard19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Illaoi19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Yuumi19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_InfinityEdge"
        ],
        "strength": 9,
        "damage": 6,
        "tank": 3,
        "ratio": 2,
        "breakpoints": 5,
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
            "championId": "DA_Sett19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Bard19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Illaoi19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Yuumi19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Nasus19",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_InfinityEdge"
        ],
        "strength": 11,
        "damage": 6,
        "tank": 5,
        "ratio": 1.2,
        "breakpoints": 5,
        "hits": 387,
        "priorHits": 400,
        "hitsGivenPrior": 387
      },
      {
        "stage": "3-7",
        "level": 7,
        "title": "레벨 7 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Sett19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Bard19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Senna19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Yuumi19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Illaoi19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_InfinityEdge"
        ],
        "strength": 18,
        "damage": 13.5,
        "tank": 4.5,
        "ratio": 3,
        "breakpoints": 6,
        "hits": 389,
        "priorHits": 387,
        "hitsGivenPrior": 377
      },
      {
        "stage": "4-2",
        "level": 8,
        "title": "4-2 최종 덱",
        "kind": "final",
        "note": "4-2에 8레벨과 진",
        "units": [],
        "itemIds": [],
        "strength": 0,
        "damage": 0,
        "tank": 0,
        "ratio": 0,
        "breakpoints": 0,
        "hits": 0,
        "priorHits": 377,
        "hitsGivenPrior": 0
      }
    ],
    "unlocks": [
      {
        "championId": "DA_Thresh19",
        "text": "클래식으로 적 250초 동안 매료 상태로 만들기",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "Enemies spend 275 seconds Captivated by Classical",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": null,
        "levelText": null,
        "readOn": "2026-12-03",
        "note": "한국어 문장은 250초이고 영어 문장은 275초다. 초가 다르고 매료 시간의 확률이 없어 이 400판에 넣지 않는다.",
        "hits": null
      },
      {
        "championId": "DA_Vladimir19",
        "text": "전장 전방 가로 2열에 챔피언 1명만 배치",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "Req. Lvl 8 - Only 1 champion in the 2 front rows of the battlefield",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": 8,
        "levelText": "Req. Lvl 8",
        "readOn": "2026-12-03",
        "note": "레벨 8이면 전방 2열에 1명만 두는 배치로 해금한다. 그 배치는 플레이어가 고르는 단계라 별도 확률을 두지 않는다.",
        "hits": 400
      }
    ]
  },
  {
    "compId": "s19-da-jinx19-1115",
    "compName": "Ionic Spark · 징크스",
    "avgPlace": 5.41,
    "games": 1115,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1 리롤, 2-2~2-7 50골드 이자, 3-1 레벨, 3-2~3-3 50골드 이자, 3-5~3-6 레벨, 3-7~4-2 50골드 이자",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 지금 덱을 완성하는 재료 중 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 팬과 스패튤라는 넣지 않는다. 세트 19에서 해금 문장이 적힌 기물은 그 페이지에 상점 확률이 없어 풀에 넣지 않는다. 공개된 해금 문장은 빌드업의 단계다.",
    "trials": 400,
    "seed": 1732995101,
    "unitHits": 400,
    "itemHits": 30,
    "guide": {
      "stage": "4-2",
      "level": 8,
      "url": "https://blitz.gg/tft/set19/comps/c_f2xslhfn",
      "readOn": "2026-12-03",
      "text": "4-2에 8레벨, 징크스, 20골드 이상"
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
        "action": "level"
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
        "action": "save"
      }
    ],
    "chainHits": 30,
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
            "temporary": false
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Elise19",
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
        "strength": 6,
        "damage": 4,
        "tank": 2,
        "ratio": 2,
        "breakpoints": 1,
        "hits": 398,
        "priorHits": 400,
        "hitsGivenPrior": 398
      },
      {
        "stage": "2-7",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Annie19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Braum19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sett19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Elise19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_GargoyleStoneplate"
        ],
        "strength": 10,
        "damage": 3,
        "tank": 7,
        "ratio": 0.42857142857142855,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 398,
        "hitsGivenPrior": 398
      },
      {
        "stage": "3-4",
        "level": 6,
        "title": "레벨 6 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Annie19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Braum19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sett19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Elise19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_GargoyleStoneplate"
        ],
        "strength": 12,
        "damage": 5,
        "tank": 7,
        "ratio": 0.7142857142857143,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 398,
        "hitsGivenPrior": 398
      },
      {
        "stage": "3-5",
        "level": 7,
        "title": "레벨 7 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Jinx19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sett19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Xayah19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Elise19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Annie19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Braum19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_GargoyleStoneplate"
        ],
        "strength": 18,
        "damage": 11,
        "tank": 7,
        "ratio": 1.5714285714285714,
        "breakpoints": 6,
        "hits": 399,
        "priorHits": 398,
        "hitsGivenPrior": 397
      },
      {
        "stage": "4-2",
        "level": 8,
        "title": "4-2 최종 덱",
        "kind": "final",
        "note": "4-2에 8레벨, 징크스, 20골드 이상",
        "units": [
          {
            "championId": "DA_Jinx19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Shyvana19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Elise19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Xayah19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Sett19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Braum19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Annie19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_Deathblade",
          "DA_SpearOfShojin",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 25,
        "damage": 13,
        "tank": 12,
        "ratio": 1.0833333333333333,
        "breakpoints": 6,
        "hits": 30,
        "priorHits": 397,
        "hitsGivenPrior": 30
      }
    ],
    "unlocks": [
      {
        "championId": "DA_Jinx19",
        "text": "Ionic Spark또는 스타 제조기챔피언에게 장착한 아이템 3개",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "Req. Lvl 7 - 3 items on an Ionic Spark or Hitmaker champion",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": 7,
        "levelText": "Req. Lvl 7",
        "readOn": "2026-12-03",
        "note": "레벨 7 이상이고 Ionic Spark 또는 스타 제조기 기물과 아이템 3개가 있으면 해금한다. 아이템은 가진 재료와 완성 아이템이다.",
        "hits": 400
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
    "summary": "2-1 리롤, 2-2~3-1 50골드 이자, 3-2 레벨, 3-3 50골드 이자, 3-5~3-6 레벨, 3-7~4-1 50골드 이자, 4-2 리롤",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 지금 덱을 완성하는 재료 중 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 팬과 스패튤라는 넣지 않는다.",
    "trials": 400,
    "seed": 3763593823,
    "unitHits": 367,
    "itemHits": 25,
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
    "chainHits": 25,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Viego19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Katarina19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_GargoyleStoneplate"
        ],
        "strength": 12,
        "damage": 5,
        "tank": 7,
        "ratio": 0.7142857142857143,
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
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Viego19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Briar19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Illaoi19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "strength": 17,
        "damage": 7,
        "tank": 10,
        "ratio": 0.7,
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
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_KSante19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Karthus19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Viego19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Briar19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "strength": 20,
        "damage": 10.5,
        "tank": 9.5,
        "ratio": 1.105263157894737,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 400,
        "hitsGivenPrior": 400
      },
      {
        "stage": "3-5",
        "level": 7,
        "title": "레벨 7 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Yorick19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_KSante19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Karthus19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Viego19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Briar19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "strength": 24,
        "damage": 12.5,
        "tank": 11.5,
        "ratio": 1.0869565217391304,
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
        "note": "4-2에 8레벨과 아리",
        "units": [
          {
            "championId": "DA_19_Ahri",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Leona19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_KSante19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Viego19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Yorick19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_JeweledGauntlet",
          "DA_VoidStaff",
          "DA_ArchangelsStaff",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "strength": 27,
        "damage": 13.5,
        "tank": 13.5,
        "ratio": 1,
        "breakpoints": 6,
        "hits": 25,
        "priorHits": 397,
        "hitsGivenPrior": 25
      }
    ]
  }
];
