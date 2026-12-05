import type { MatchedPath } from "../search/buildupSim.ts";

export const MATCHED_PATH_19: MatchedPath = {
  "trials": 400,
  "seed": 1003853202,
  "hits": 29,
  "label": "나온 아이템",
  "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 특정 증강, 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 캐리의 핵심 3개(핵심을 못 구하면 그 기물 표의 다음 완성 아이템)와 저장된 탱커 아이템을 모두 만들 수 있을 때 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 가장 비싼 기물(리롤은 가장 비싼 3성)에 그 조합에 저장된 탱커 아이템을 둔다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판에서 고르는 재료는 모루와 같이 캐리 핵심과 저장된 탱커 아이템에 더 가까운 쪽이다. 최종 덱은 한 조합으로 고정하지 않는다. 가이드 단계가 남은 저장 조합 중에서, 가진 완성 아이템으로 캐리 핵심(없으면 그 기물 표의 다음 완성 아이템)과 저장된 탱커 아이템을 가장 많이 맞추는 조합을 고른다. 그 라운드의 리롤, 레벨, 50골드 이자, 또는 리롤 후 레벨은 고른 덱에 저장된 행동이다. 세트 19에서 해금 문장이 적힌 기물은 그 페이지에 상점 확률이 없어 풀에 넣지 않는다. 공개된 해금 문장은 빌드업의 단계다.",
  "summary": "2-1~3-2 50골드 이자, 3-3 레벨, 3-5~3-6 50골드 이자, 3-7 레벨, 4-1 50골드 이자, 4-2 리롤 후 레벨",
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
      "action": "save"
    },
    {
      "stage": "4-2",
      "action": "split"
    }
  ],
  "example": {
    "compId": "s19-da-mel19-254",
    "compName": "락 · 멜",
    "stage": "4-2",
    "level": 8,
    "url": "https://blitz.gg/tft/set19/comps/c_7mbkjgp3",
    "text": "4-2에 8레벨과 멜",
    "units": [
      {
        "championId": "DA_Mel19",
        "copies": 1,
        "temporary": false
      },
      {
        "championId": "DA_Pyke19",
        "copies": 1,
        "temporary": false
      },
      {
        "championId": "DA_Swain19",
        "copies": 2,
        "temporary": false
      },
      {
        "championId": "DA_Sett19",
        "copies": 1,
        "temporary": true
      },
      {
        "championId": "DA_Locke19",
        "copies": 1,
        "temporary": false
      },
      {
        "championId": "DA_Jax19",
        "copies": 1,
        "temporary": true
      },
      {
        "championId": "DA_Aurora19",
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
      "DA_SpearOfShojin",
      "DA_GiantSlayer",
      "DA_GargoyleStoneplate",
      "DA_SunfireCape"
    ],
    "strength": 22,
    "damage": 13.5,
    "tank": 8.5,
    "ratio": 1.588235294117647,
    "breakpoints": 7
  },
  "decks": [
    {
      "compId": "s19-hyperpop-ziggs",
      "compName": "하이퍼팝 · 직스",
      "stage": "5-1",
      "hits": 0
    },
    {
      "compId": "s19-da-mel19-254",
      "compName": "락 · 멜",
      "stage": "4-2",
      "hits": 16
    },
    {
      "compId": "s19-classical-jhin",
      "compName": "클래식 · 진",
      "stage": "4-2",
      "hits": 8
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
      "hits": 3
    }
  ]
};
