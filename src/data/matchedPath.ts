import type { MatchedPath } from "../search/buildupSim.ts";

export const MATCHED_PATH: MatchedPath = {
  "trials": 400,
  "seed": 161979678,
  "hits": 98,
  "label": "나온 아이템",
  "policy": "라운드마다 리롤, 레벨, 50골드 이자 중 하나를 고른다. 한 라운드에서 나눌 수도 있다. 레벨 하나에 필요한 골드(4골드당 경험치 4)를 남기고 그 위로 리롤한 뒤, 남긴 골드로 레벨을 산다. 50골드 이자는 그대로 고를 수 있다. 레벨을 지날 때마다 조합 특성이 켜지고 피해와 수비가 모두 있는 보드면 통과다. 2성과 특성이 맞는 다른 구성도 통과한다. 2성은 비용의 2배, 3성은 3배이며 이 배수는 상점 확률이 아니다. 전투 승패는 반반이다. 조우 가중치, 상점, 이자, 경험치, 2·3·4단계 돌림판, 크립 전멸 보상을 공개된 표로 쓴다. 표에 적힌 재료 모루는 재료 8종에서 4개를 뽑아 핵심 아이템에 가장 도움이 되는 1개를 고르고, 완성 모루는 완성 아이템 4개 중 1개를 고른다. 구슬이 비용으로 적은 기물은 그 비용 상점 풀에서 균등하게 고른다. 구슬 표에 스패튤라 또는 뒤집개라고 적힌 줄은 그 아이템을 준다. 유물 모루가 적힌 줄은 유물 목록이 공개되어 있지 않아 유물을 만들지 않는다. 어느 쪽인지 적지 않은 아이콘, 복사기, 빛나는 상자는 넣지 않는다. 증강은 문장이 재료, 완성 아이템, 모루를 주는 것만 넣고, 같은 문장의 골드·경험치·기물·상징·유물은 넣지 않는다. 협곡야수 상점, 기물이 쓰는 칸 수, 체력은 넣지 않는다. 재료는 받는 즉시 합치지 않는다. 만들 수 있는 완성품은 캐리 핵심, 캐리 표의 다음 아이템, 저장된 탱커 아이템 순으로 하나씩 합친다. 마무리는 그 단계의 레벨, 핵심 기물, 골드, 별에 더해 아이템이 맞아야 한다. 캐리는 공개된 핵심 3개이고, 핵심을 못 구하면 그 기물 표의 다음 완성 아이템이다. 탱커는 그 조합에 저장된 탱커 기물이고, 그 기물이 필드에 있어야 한다. 아이템은 그 조합에 저장된 탱커 아이템만 쓴다. 그 목록에 탱커 아이템이 없으면 새 목록을 만들지 않는다. 가이드 레벨에 오른 뒤에는 그 단계의 최소 골드를 리롤과 구매로 깎지 않는다. 그 레벨의 보드는 저장된 탱커 기물을 두고, 리롤 중에도 그 기물이 없으면 산다. 같은 가치의 상점 기물은 더 싼 쪽을 먼저 산다. 50골드 이자 라운드에서는 다음 레벨에 필요한 골드를 핵심이 아닌 기물에 쓰지 않는다. 강한 보드가 찬 뒤에는 최종 덱에 없는 대기 기물을 판다. 돌림판의 82%와 15%는 아직 못 만든 핵심과 저장된 탱커 아이템이 가장 부족한 재료를 고른다. 그 규칙이 꺼지면 캐리 핵심 재료를 차선과 탱커 아이템보다 먼저 고른다. 3%는 재료 8종에서 균등하다. 차선 아이템은 아직 못 만든 핵심이나 저장된 탱커 아이템이 그 재료를 쓰면 합치지 않는다. 클래식 진은 그 예외다. 아리 공략이 칸을 바꿔 적은 대체만 그 칸을 채운다. 아이템 재조합기는 잘못 만든 완성 아이템과 필요한 조합에 안 쓰는 재료를 한 기물에 모아, 같은 종류 안에서 균등하게 다른 아이템으로 바꾼다. 방금 바꾼 것은 다음 사용에서 빠진다. 아이템 제거기는 크립 전멸마다 나와 임시 기물의 아이템을 최종 캐리와 탱커에게 옮긴다. 완성 모루와 재료 모루는 받는 즉시 열지 않고, 다음 돌림판이나 크립을 본 뒤에 고른다. 아이템 대기석은 20칸이고, 칸이 차면 가장 오래된 모루부터 연다. 팬과 스패튤라는 넣지 않는다. 최종 덱은 한 조합으로 고정하지 않는다. 가이드 단계가 남은 저장 조합 중에서, 가진 완성 아이템으로 캐리 핵심(없으면 그 기물 표의 다음 완성 아이템)과 저장된 탱커 아이템을 가장 많이 맞추는 조합을 고른다. 그 라운드의 리롤, 레벨, 50골드 이자, 또는 리롤 후 레벨은 고른 덱에 저장된 행동이다.",
  "summary": "2-1 리롤, 2-2~2-3 50골드 이자, 2-5 리롤, 2-6~3-1 50골드 이자, 3-2 레벨, 3-3 50골드 이자, 3-5 레벨, 3-6~4-1 50골드 이자, 4-2 레벨, 4-3 50골드 이자, 4-5 레벨, 4-6~4-7 50골드 이자, 5-1 리롤",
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
  "example": {
    "compId": "da-18-alune",
    "compName": "선봉대 알룬",
    "stage": "5-1",
    "level": 9,
    "url": "https://blitz.gg/ko/tft/comps/c_26dtcqqd",
    "text": "5-1에 9레벨, 알룬, 20골드 이상",
    "units": [
      {
        "championId": "DA_18_Alune",
        "copies": 1,
        "temporary": false
      },
      {
        "championId": "DA_Sentinel18",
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
        "championId": "DA_KogMaw18_AD",
        "copies": 1,
        "temporary": true
      },
      {
        "championId": "DA_18_Rammus",
        "copies": 1,
        "temporary": true
      },
      {
        "championId": "DA_18_Ahri",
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
    "damage": 17,
    "tank": 18,
    "ratio": 0.9444444444444444,
    "breakpoints": 8
  },
  "decks": [
    {
      "compId": "da-brambleback18-12222be6",
      "compName": "덩굴정령 · 파수꾼 · 조약돌",
      "stage": "4-2",
      "hits": 49
    },
    {
      "compId": "da-18-ahri-21947260",
      "compName": "아리 · 세트 · 라칸",
      "stage": "4-2",
      "hits": 4
    },
    {
      "compId": "da-18-alune",
      "compName": "선봉대 알룬",
      "stage": "5-1",
      "hits": 45
    }
  ]
};
