import type { BuildPath } from "../search/buildupSim.ts";

export const STORED_PATHS_19: BuildPath[] = [
  {
    "compId": "s19-hyperpop-ziggs",
    "compName": "하이퍼팝 · 직스",
    "avgPlace": 4.46,
    "games": 281,
    "pathId": "best",
    "label": "최고 확률",
    "summary": "2-1~3-2 50골드 이자, 3-3 리롤, 3-5~3-6 50골드 이자, 3-7~4-1 리롤, 4-2 레벨, 4-3~4-5 50골드 이자, 4-6 리롤, 4-7 50골드 이자, 5-1 레벨",
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 아직 못 만든 핵심과 저장된 탱커 아이템이 가장 부족한 재료를 고른다. 그 규칙이 꺼지면 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 차선 아이템은 아직 못 만든 핵심이나 저장된 탱커 아이템이 그 재료를 쓰면 합치지 않는다. 아리 공략이 칸을 바꿔 적은 대체만 그 칸을 채운다. 아이템 재조합기는 잘못 만든 완성 아이템과 필요한 조합에 안 쓰는 재료를 한 기물에 모아, 같은 종류 안에서 균등하게 다른 아이템으로 바꾼다. 방금 바꾼 것은 다음 사용에서 빠진다. 아이템 제거기는 크립 전멸마다 나와 임시 기물의 아이템을 최종 캐리와 탱커에게 옮긴다. 완성 모루와 재료 모루는 받는 즉시 열지 않고, 다음 돌림판이나 크립을 본 뒤에 고른다. 아이템 대기석은 20칸이고, 칸이 차면 가장 오래된 모루부터 연다. 팬과 스패튤라는 넣지 않는다. 세트 19에서 해금된 기물은 그 비용의 상점 풀에 들어가고, 다음 상점의 가장 오른쪽 칸에 1장이 뜬다. 그 칸이 필요한 기물이면 레벨 골드와 50골드 이자보다 먼저 산다. 아직 한 장도 없으면 등장 가중치는 남은 복사 수의 20%다. 해금 전에는 상점 밖에 두지 않는다. 클래식 쓰레쉬는 특성을 켠 플레이어 전투 8회에 해금한다. 룰루와 트리스타나는 하이퍼팝을 켠 플레이어 전투 2회에 해금한다. 티모는 8회다. 세라핀은 2-4 전 유료 새로고침 4회다. 공개된 해금 문장은 빌드업의 단계다.",
    "trials": 400,
    "seed": 539643431,
    "unitHits": 295,
    "itemHits": 276,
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
        "action": "save"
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
    "chainHits": 269,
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
            "copies": 2,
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
        "itemIds": [
          "DA_SpiritVisage"
        ],
        "strength": 5,
        "damage": 3.5,
        "tank": 1.5,
        "ratio": 2.3333333333333335,
        "breakpoints": 2,
        "hits": 399,
        "priorHits": 400,
        "hitsGivenPrior": 399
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
            "copies": 8,
            "temporary": false
          },
          {
            "championId": "DA_Kobuko19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Yunara19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 3,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_StrikersFlail",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 21,
        "damage": 8,
        "tank": 13,
        "ratio": 0.6153846153846154,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "4-7",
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
            "championId": "DA_Kobuko19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Yunara19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Viego19",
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
        "strength": 26,
        "damage": 13,
        "tank": 13,
        "ratio": 1,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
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
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Yunara19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Viego19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Lulu19",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_JeweledGauntlet",
          "DA_StrikersFlail",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 26,
        "damage": 13,
        "tank": 13,
        "ratio": 1,
        "breakpoints": 5,
        "hits": 269,
        "priorHits": 399,
        "hitsGivenPrior": 269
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
        "note": "직스가 2성이고 재료나 완성 아이템이 1개 있으면 그 아이템을 직스에게 장착한 것으로 본다. 해금되면 그 비용의 상점 풀에 들어가고, 다음 상점의 가장 오른쪽 칸에 1장이 뜬다.",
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
        "note": "횟수는 따로 없다. TFT Flow는 트리스타나와 같이 빨리 해금된다고 하고, Hex & Roll은 초중반에 같이 진행된다고 한다. 2026-12-05 KST. 트리스타나의 좋은 라운드 몇 번을 2회로 같이 쓴다. 2-2부터 켜져 있으면 2회째는 2-3이다.",
        "hits": 399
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
        "note": "ko.js는 스테이지 2 공동 선택 전이고, Blitz와 Mobalytics(2026-12-02, 2026-12-05 KST에 다시 읽음)는 Stage 2 돌림판 전이다. 유료 새로고침 4회를 2-4 전에만 센다.",
        "hits": 0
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
        "note": "Mobalytics(2026-12-02 갱신, 2026-12-05 KST에 읽음)는 좋은 라운드 몇 번이면 된다고 한다. 몇 번을 2회로 둔다. 좋은 라운드의 정의가 없어 승리는 요구하지 않는다. 2-2부터 켜져 있으면 2회째는 2-3이다.",
        "hits": 399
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
        "note": "Hex & Roll(2026-11-30, 패치 19.1, 2026-12-05 KST에 다시 읽음)은 4하이퍼팝 3성이면 약 8전투, 2성이면 약 15전투라고 한다. 같은 글은 3성 다음에 티모라서 8을 쓴다. 별과 열광은 더하지 않고, 특성을 켠 전투 8회로 센다. 2-2부터면 8회째는 3-6이다. 15는 2성 예시라 쓰지 않는다.",
        "hits": 137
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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 아직 못 만든 핵심과 저장된 탱커 아이템이 가장 부족한 재료를 고른다. 그 규칙이 꺼지면 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 차선 아이템은 아직 못 만든 핵심이나 저장된 탱커 아이템이 그 재료를 쓰면 합치지 않는다. 아리 공략이 칸을 바꿔 적은 대체만 그 칸을 채운다. 아이템 재조합기는 잘못 만든 완성 아이템과 필요한 조합에 안 쓰는 재료를 한 기물에 모아, 같은 종류 안에서 균등하게 다른 아이템으로 바꾼다. 방금 바꾼 것은 다음 사용에서 빠진다. 아이템 제거기는 크립 전멸마다 나와 임시 기물의 아이템을 최종 캐리와 탱커에게 옮긴다. 완성 모루와 재료 모루는 받는 즉시 열지 않고, 다음 돌림판이나 크립을 본 뒤에 고른다. 아이템 대기석은 20칸이고, 칸이 차면 가장 오래된 모루부터 연다. 팬과 스패튤라는 넣지 않는다. 세트 19에서 해금된 기물은 그 비용의 상점 풀에 들어가고, 다음 상점의 가장 오른쪽 칸에 1장이 뜬다. 그 칸이 필요한 기물이면 레벨 골드와 50골드 이자보다 먼저 산다. 아직 한 장도 없으면 등장 가중치는 남은 복사 수의 20%다. 해금 전에는 상점 밖에 두지 않는다. 클래식 쓰레쉬는 특성을 켠 플레이어 전투 8회에 해금한다. 룰루와 트리스타나는 하이퍼팝을 켠 플레이어 전투 2회에 해금한다. 티모는 8회다. 세라핀은 2-4 전 유료 새로고침 4회다. 공개된 해금 문장은 빌드업의 단계다.",
    "trials": 400,
    "seed": 522441067,
    "unitHits": 273,
    "itemHits": 76,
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
    "chainHits": 75,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Sett19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Yunara19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Ziggs19",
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
          "DA_VoidStaff",
          "DA_SpearOfShojin"
        ],
        "strength": 6,
        "damage": 5,
        "tank": 1,
        "ratio": 5,
        "breakpoints": 3,
        "hits": 398,
        "priorHits": 400,
        "hitsGivenPrior": 398
      },
      {
        "stage": "3-2",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sett19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Bard19",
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
          "DA_VoidStaff",
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_GargoyleStoneplate"
        ],
        "strength": 14,
        "damage": 7.5,
        "tank": 6.5,
        "ratio": 1.1538461538461537,
        "breakpoints": 5,
        "hits": 400,
        "priorHits": 398,
        "hitsGivenPrior": 398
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
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Sett19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Bard19",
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
          "DA_VoidStaff",
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_GargoyleStoneplate"
        ],
        "strength": 17,
        "damage": 9.5,
        "tank": 7.5,
        "ratio": 1.2666666666666666,
        "breakpoints": 5,
        "hits": 400,
        "priorHits": 398,
        "hitsGivenPrior": 398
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
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Sett19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Karthus19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Bard19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Illaoi19",
            "copies": 1,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_VoidStaff",
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_GargoyleStoneplate",
          "DA_SunfireCape"
        ],
        "strength": 23,
        "damage": 11,
        "tank": 12,
        "ratio": 0.9166666666666666,
        "breakpoints": 5,
        "hits": 399,
        "priorHits": 398,
        "hitsGivenPrior": 397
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
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Bard19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Locke19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Pyke19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Aurora19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Sett19",
            "copies": 3,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_VoidStaff",
          "DA_Morellonomicon",
          "DA_SpearOfShojin",
          "DA_GargoyleStoneplate",
          "DA_SunfireCape"
        ],
        "strength": 30,
        "damage": 20,
        "tank": 10,
        "ratio": 2,
        "breakpoints": 8,
        "hits": 76,
        "priorHits": 397,
        "hitsGivenPrior": 75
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
        "hits": 180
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
        "hits": 344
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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 아직 못 만든 핵심과 저장된 탱커 아이템이 가장 부족한 재료를 고른다. 그 규칙이 꺼지면 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 차선 아이템은 아직 못 만든 핵심이나 저장된 탱커 아이템이 그 재료를 쓰면 합치지 않는다. 아리 공략이 칸을 바꿔 적은 대체만 그 칸을 채운다. 아이템 재조합기는 잘못 만든 완성 아이템과 필요한 조합에 안 쓰는 재료를 한 기물에 모아, 같은 종류 안에서 균등하게 다른 아이템으로 바꾼다. 방금 바꾼 것은 다음 사용에서 빠진다. 아이템 제거기는 크립 전멸마다 나와 임시 기물의 아이템을 최종 캐리와 탱커에게 옮긴다. 완성 모루와 재료 모루는 받는 즉시 열지 않고, 다음 돌림판이나 크립을 본 뒤에 고른다. 아이템 대기석은 20칸이고, 칸이 차면 가장 오래된 모루부터 연다. 팬과 스패튤라는 넣지 않는다. 세트 19에서 해금된 기물은 그 비용의 상점 풀에 들어가고, 다음 상점의 가장 오른쪽 칸에 1장이 뜬다. 그 칸이 필요한 기물이면 레벨 골드와 50골드 이자보다 먼저 산다. 아직 한 장도 없으면 등장 가중치는 남은 복사 수의 20%다. 해금 전에는 상점 밖에 두지 않는다. 클래식 쓰레쉬는 특성을 켠 플레이어 전투 8회에 해금한다. 룰루와 트리스타나는 하이퍼팝을 켠 플레이어 전투 2회에 해금한다. 티모는 8회다. 세라핀은 2-4 전 유료 새로고침 4회다. 공개된 해금 문장은 빌드업의 단계다.",
    "trials": 400,
    "seed": 793885610,
    "unitHits": 299,
    "itemHits": 47,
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
    "chainHits": 44,
    "milestones": [
      {
        "stage": "2-2",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Katarina19",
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
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_InfinityEdge",
          "DA_GargoyleStoneplate"
        ],
        "strength": 8,
        "damage": 4,
        "tank": 4,
        "ratio": 1,
        "breakpoints": 2,
        "hits": 398,
        "priorHits": 400,
        "hitsGivenPrior": 398
      },
      {
        "stage": "3-5",
        "level": 5,
        "title": "레벨 5 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Katarina19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Nasus19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Bard19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Renekton19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_InfinityEdge",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 14,
        "damage": 5,
        "tank": 9,
        "ratio": 0.5555555555555556,
        "breakpoints": 3,
        "hits": 400,
        "priorHits": 398,
        "hitsGivenPrior": 398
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
            "championId": "DA_Bard19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Nasus19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Renekton19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Katarina19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_InfinityEdge",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 17,
        "damage": 5,
        "tank": 12,
        "ratio": 0.4166666666666667,
        "breakpoints": 5,
        "hits": 391,
        "priorHits": 398,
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
            "championId": "DA_KSante19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Bard19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Nasus19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Thresh19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Renekton19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_InfinityEdge",
          "DA_Deathblade",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 28,
        "damage": 7,
        "tank": 21,
        "ratio": 0.3333333333333333,
        "breakpoints": 5,
        "hits": 400,
        "priorHits": 389,
        "hitsGivenPrior": 389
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
            "championId": "DA_Thresh19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_KSante19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Nasus19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Mel19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Vladimir19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_InfinityEdge",
          "DA_Deathblade",
          "DA_RedBuff",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 33,
        "damage": 14,
        "tank": 19,
        "ratio": 0.7368421052631579,
        "breakpoints": 8,
        "hits": 47,
        "priorHits": 389,
        "hitsGivenPrior": 44
      }
    ],
    "unlocks": [
      {
        "championId": "DA_Thresh19",
        "text": "클래식으로 적 275초 동안 매료 상태로 만들기",
        "textUrl": "https://ap.tft.tools/static/s19/ko.js",
        "english": "Enemies spend 275 seconds Captivated by Classical",
        "englishUrl": "https://app.blitz.gg/tft/set19/champions",
        "level": null,
        "levelText": null,
        "readOn": "2026-12-03",
        "note": "ko.js 원문(2026-12-03 KST)은 250초다. Hex & Roll은 그 250초를 PBE로 적고 패치 19.1을 275초로 적는다. 표시 문장은 275초다. 시뮬은 초를 더하지 않고, 클래식 2특성이 켜진 플레이어 전투 8회에 해금한다. 2-2부터 켜져 있으면 8회째는 3-6이다. Mobalytics Classical Carnage의 3단계 말을 그 라운드로 옮겼다. 2026-12-05 KST.",
        "hits": 244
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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 아직 못 만든 핵심과 저장된 탱커 아이템이 가장 부족한 재료를 고른다. 그 규칙이 꺼지면 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 차선 아이템은 아직 못 만든 핵심이나 저장된 탱커 아이템이 그 재료를 쓰면 합치지 않는다. 아리 공략이 칸을 바꿔 적은 대체만 그 칸을 채운다. 아이템 재조합기는 잘못 만든 완성 아이템과 필요한 조합에 안 쓰는 재료를 한 기물에 모아, 같은 종류 안에서 균등하게 다른 아이템으로 바꾼다. 방금 바꾼 것은 다음 사용에서 빠진다. 아이템 제거기는 크립 전멸마다 나와 임시 기물의 아이템을 최종 캐리와 탱커에게 옮긴다. 완성 모루와 재료 모루는 받는 즉시 열지 않고, 다음 돌림판이나 크립을 본 뒤에 고른다. 아이템 대기석은 20칸이고, 칸이 차면 가장 오래된 모루부터 연다. 팬과 스패튤라는 넣지 않는다. 세트 19에서 해금된 기물은 그 비용의 상점 풀에 들어가고, 다음 상점의 가장 오른쪽 칸에 1장이 뜬다. 그 칸이 필요한 기물이면 레벨 골드와 50골드 이자보다 먼저 산다. 아직 한 장도 없으면 등장 가중치는 남은 복사 수의 20%다. 해금 전에는 상점 밖에 두지 않는다. 클래식 쓰레쉬는 특성을 켠 플레이어 전투 8회에 해금한다. 룰루와 트리스타나는 하이퍼팝을 켠 플레이어 전투 2회에 해금한다. 티모는 8회다. 세라핀은 2-4 전 유료 새로고침 4회다. 공개된 해금 문장은 빌드업의 단계다.",
    "trials": 400,
    "seed": 1732995101,
    "unitHits": 347,
    "itemHits": 36,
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
    "chainHits": 36,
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
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Renekton19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Senna19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_SpiritVisage"
        ],
        "strength": 12,
        "damage": 6,
        "tank": 6,
        "ratio": 1,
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
            "championId": "DA_Ziggs19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Olaf19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Renekton19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Senna19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 14,
        "damage": 6.5,
        "tank": 7.5,
        "ratio": 0.8666666666666667,
        "breakpoints": 2,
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
            "championId": "DA_Ziggs19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Olaf19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Renekton19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Senna19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_InfinityEdge",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 17,
        "damage": 9.5,
        "tank": 7.5,
        "ratio": 1.2666666666666666,
        "breakpoints": 3,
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
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Renekton19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Annie19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Olaf19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Ezreal19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Lucian19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Senna19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_InfinityEdge",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 18,
        "damage": 9,
        "tank": 9,
        "ratio": 1,
        "breakpoints": 6,
        "hits": 391,
        "priorHits": 398,
        "hitsGivenPrior": 389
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
            "championId": "DA_Senna19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Renekton19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Annie19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Olaf19",
            "copies": 1,
            "temporary": true
          },
          {
            "championId": "DA_Ezreal19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GuinsoosRageblade",
          "DA_InfinityEdge",
          "DA_Deathblade",
          "DA_GargoyleStoneplate",
          "DA_SpiritVisage"
        ],
        "strength": 29,
        "damage": 16,
        "tank": 13,
        "ratio": 1.2307692307692308,
        "breakpoints": 6,
        "hits": 36,
        "priorHits": 389,
        "hitsGivenPrior": 36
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
        "hits": 399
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
    "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 아직 못 만든 핵심과 저장된 탱커 아이템이 가장 부족한 재료를 고른다. 그 규칙이 꺼지면 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 차선 아이템은 아직 못 만든 핵심이나 저장된 탱커 아이템이 그 재료를 쓰면 합치지 않는다. 아리 공략이 칸을 바꿔 적은 대체만 그 칸을 채운다. 아이템 재조합기는 잘못 만든 완성 아이템과 필요한 조합에 안 쓰는 재료를 한 기물에 모아, 같은 종류 안에서 균등하게 다른 아이템으로 바꾼다. 방금 바꾼 것은 다음 사용에서 빠진다. 아이템 제거기는 크립 전멸마다 나와 임시 기물의 아이템을 최종 캐리와 탱커에게 옮긴다. 완성 모루와 재료 모루는 받는 즉시 열지 않고, 다음 돌림판이나 크립을 본 뒤에 고른다. 아이템 대기석은 20칸이고, 칸이 차면 가장 오래된 모루부터 연다. 팬과 스패튤라는 넣지 않는다.",
    "trials": 400,
    "seed": 3763593823,
    "unitHits": 284,
    "itemHits": 77,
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
    "chainHits": 76,
    "milestones": [
      {
        "stage": "2-4",
        "level": 4,
        "title": "레벨 4 강한 보드",
        "kind": "board",
        "note": "조합 특성이 켜지고 피해와 수비가 있으면 통과한다. 아래는 그 보드 중 하나이다.",
        "units": [
          {
            "championId": "DA_Swain19",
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
            "championId": "DA_Ziggs19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [],
        "strength": 8,
        "damage": 2.5,
        "tank": 5.5,
        "ratio": 0.45454545454545453,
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
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sett19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lillia19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "strength": 12,
        "damage": 3.5,
        "tank": 8.5,
        "ratio": 0.4117647058823529,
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
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Sett19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lillia19",
            "copies": 2,
            "temporary": true
          }
        ],
        "itemIds": [
          "DA_RabadonsDeathcap",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "strength": 19,
        "damage": 4.5,
        "tank": 14.5,
        "ratio": 0.3103448275862069,
        "breakpoints": 4,
        "hits": 400,
        "priorHits": 399,
        "hitsGivenPrior": 399
      },
      {
        "stage": "3-5",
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
            "championId": "DA_Sett19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Ziggs19",
            "copies": 3,
            "temporary": true
          },
          {
            "championId": "DA_Galio19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_KSante19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Lillia19",
            "copies": 2,
            "temporary": true
          },
          {
            "championId": "DA_Viego19",
            "copies": 1,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_RabadonsDeathcap",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "strength": 22,
        "damage": 7.5,
        "tank": 14.5,
        "ratio": 0.5172413793103449,
        "breakpoints": 4,
        "hits": 398,
        "priorHits": 399,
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
            "championId": "DA_Garen19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_KSante19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Mel19",
            "copies": 2,
            "temporary": false
          },
          {
            "championId": "DA_Swain19",
            "copies": 1,
            "temporary": false
          },
          {
            "championId": "DA_Galio19",
            "copies": 3,
            "temporary": false
          },
          {
            "championId": "DA_Viego19",
            "copies": 3,
            "temporary": false
          }
        ],
        "itemIds": [
          "DA_SpearOfShojin",
          "DA_RabadonsDeathcap",
          "DA_NashorsTooth",
          "DA_GargoyleStoneplate",
          "DA_WarmogsArmor"
        ],
        "strength": 34,
        "damage": 15.5,
        "tank": 18.5,
        "ratio": 0.8378378378378378,
        "breakpoints": 7,
        "hits": 77,
        "priorHits": 397,
        "hitsGivenPrior": 76
      }
    ]
  }
];
