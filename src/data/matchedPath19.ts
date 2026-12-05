import type { MatchedPath } from "../search/buildupSim.ts";

export const MATCHED_PATH_19: MatchedPath = {
  "trials": 400,
  "seed": 1003853202,
  "hits": 56,
  "label": "나온 아이템",
  "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 지금 덱을 완성하는 재료 중 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 팬과 스패튤라는 넣지 않는다. 최종 덱은 한 조합으로 고정하지 않는다. 가이드 단계가 남은 저장 조합 중에서, 가진 완성 아이템으로 캐리 핵심(없으면 그 기물 표의 다음 완성 아이템)과 저장된 탱커 아이템을 가장 많이 맞추는 조합을 고른다. 그 라운드의 리롤, 레벨, 50골드 이자, 또는 리롤 후 레벨은 고른 덱에 저장된 행동이다. 세트 19에서 해금된 기물은 그 비용의 상점 풀에 들어가고, 다음 상점의 가장 오른쪽 칸에 1장이 뜬다. 그 칸이 필요한 기물이면 레벨 골드와 50골드 이자보다 먼저 산다. 아직 한 장도 없으면 등장 가중치는 남은 복사 수의 20%다. 해금 전에는 상점 밖에 두지 않는다. 클래식 쓰레쉬는 특성을 켠 플레이어 전투 8회에 해금한다. 룰루와 트리스타나는 하이퍼팝을 켠 플레이어 전투 2회에 해금한다. 티모는 8회다. 세라핀은 2-4 전 유료 새로고침 4회다. 공개된 해금 문장은 빌드업의 단계다.",
  "summary": "2-1~3-2 50골드 이자, 3-3~3-5 리롤, 3-6 50골드 이자, 3-7~4-1 리롤, 4-2 레벨, 4-3~4-5 50골드 이자, 4-6 리롤, 4-7 50골드 이자, 5-1 레벨",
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
  "example": {
    "compId": "s19-hyperpop-ziggs",
    "compName": "하이퍼팝 · 직스",
    "stage": "5-1",
    "level": 7,
    "url": "https://blitz.gg/tft/comps/c_eytalwzf",
    "text": "5-1에 7레벨과 3성 직스",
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
        "championId": "DA_Sett19",
        "copies": 1,
        "temporary": true
      },
      {
        "championId": "DA_Senna19",
        "copies": 1,
        "temporary": true
      },
      {
        "championId": "DA_Annie19",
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
      "DA_GuinsoosRageblade",
      "DA_JeweledGauntlet",
      "DA_StrikersFlail",
      "DA_GargoyleStoneplate",
      "DA_SpiritVisage"
    ],
    "strength": 19,
    "damage": 10.5,
    "tank": 8.5,
    "ratio": 1.2352941176470589,
    "breakpoints": 4
  },
  "decks": [
    {
      "compId": "s19-hyperpop-ziggs",
      "compName": "하이퍼팝 · 직스",
      "stage": "5-1",
      "hits": 42
    },
    {
      "compId": "s19-da-mel19-254",
      "compName": "락 · 멜",
      "stage": "4-2",
      "hits": 9
    },
    {
      "compId": "s19-classical-jhin",
      "compName": "클래식 · 진",
      "stage": "4-2",
      "hits": 2
    },
    {
      "compId": "s19-da-jinx19-1115",
      "compName": "Ionic Spark · 징크스",
      "stage": "4-2",
      "hits": 2
    },
    {
      "compId": "s19-choreographer-ahri",
      "compName": "안무가 · 아리",
      "stage": "4-2",
      "hits": 1
    }
  ]
};
