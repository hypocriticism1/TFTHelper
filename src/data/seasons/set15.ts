import type { SeasonGuide } from "../guide.ts";

// Item feeds https://d3.tft.tools/stats2/item/1100/{id}/15230/1 returned HTTP 520 on 2026-11-29.
// emblemHolders rows are the emblem lines on each unit feed
// https://d3.tft.tools/stats2/unit/1100/{id}/15230/1, most-played first.
// Those lines match the item table (checked on set 18). TFT15_Lulu's feed returned 400.
// Lulu is not on a stored emblem board.

export const SET15 = {
  "id": "15",
  "source": {
    "name": "tactics.tools",
    "url": "https://tactics.tools/team-compositions",
    "compFeed": "https://api.tft.tools/team-compositions/1/15230",
    "names": "https://ap.tft.tools/static/s15/ko.js",
    "roster": "https://tactics.tools/_next/static/chunks/pages/_app-7ab2aed9b346e4ef.js",
    "itemFeed": "https://d3.tft.tools/stats2/item/1100/{id}/15230/1",
    "readOn": "2026-11-29",
    "zone": "KST",
    "patch": "15.9",
    "setLabel": "세트 15",
    "setNumber": 15
  },
  "champions": [
    {
      "id": "TFT15_Garen",
      "name": "가렌",
      "cost": 1,
      "traits": [
        "TFT15_BattleAcademia",
        "TFT15_Bastion"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_garen/hud/tft15_garen_square.png"
    },
    {
      "id": "TFT15_Gnar",
      "name": "나르",
      "cost": 1,
      "traits": [
        "TFT15_Luchador",
        "TFT15_Sniper"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_gnar/hud/tft15_gnar_square.png"
    },
    {
      "id": "TFT15_Naafiri",
      "name": "나피리",
      "cost": 1,
      "traits": [
        "TFT15_SoulFighter",
        "TFT15_Juggernaut"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_naafiri/hud/tft15_naafiri_square.png"
    },
    {
      "id": "TFT15_Rell",
      "name": "렐",
      "cost": 1,
      "traits": [
        "TFT15_StarGuardian",
        "TFT15_Bastion"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_rell/hud/tft15_rell_square.png"
    },
    {
      "id": "TFT15_Lucian",
      "name": "루시안",
      "cost": 1,
      "traits": [
        "TFT15_SentaiRanger",
        "TFT15_Spellslinger"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_lucian/hud/tft15_lucian_square.png"
    },
    {
      "id": "TFT15_Malphite",
      "name": "말파이트",
      "cost": 1,
      "traits": [
        "TFT15_TheCrew",
        "TFT15_Protector"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_malphite/hud/tft15_malphite_square.png"
    },
    {
      "id": "TFT15_Sivir",
      "name": "시비르",
      "cost": 1,
      "traits": [
        "TFT15_TheCrew",
        "TFT15_Sniper"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_sivir/hud/tft15_sivir_square.png"
    },
    {
      "id": "TFT15_Syndra",
      "name": "신드라",
      "cost": 1,
      "traits": [
        "TFT15_GemForce",
        "TFT15_StarGuardian",
        "TFT15_Prodigy"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_syndra/hud/tft15_syndra_square.png"
    },
    {
      "id": "TFT15_Aatrox",
      "name": "아트록스",
      "cost": 1,
      "traits": [
        "TFT15_SentaiRanger",
        "TFT15_Juggernaut",
        "TFT15_Heavyweight"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_aatrox/hud/tft15_aatrox_square.png"
    },
    {
      "id": "TFT15_Ezreal",
      "name": "이즈리얼",
      "cost": 1,
      "traits": [
        "TFT15_BattleAcademia",
        "TFT15_Prodigy"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_ezreal/hud/tft15_ezreal_square.png"
    },
    {
      "id": "TFT15_Zac",
      "name": "자크",
      "cost": 1,
      "traits": [
        "TFT15_Empyrean",
        "TFT15_Heavyweight"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_zac/hud/tft15_zac_square.png"
    },
    {
      "id": "TFT15_Kalista",
      "name": "칼리스타",
      "cost": 1,
      "traits": [
        "TFT15_SoulFighter",
        "TFT15_Destroyer"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_kalista/hud/tft15_kalista_square.png"
    },
    {
      "id": "TFT15_Kennen",
      "name": "케넨",
      "cost": 1,
      "traits": [
        "TFT15_SupremeCells",
        "TFT15_Protector",
        "TFT15_Spellslinger"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_kennen/hud/tft15_kennen_square.png"
    },
    {
      "id": "TFT15_Kayle",
      "name": "케일",
      "cost": 1,
      "traits": [
        "TFT15_Empyrean",
        "TFT15_Duelist"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_kayle/hud/tft15_kayle_square.png"
    },
    {
      "id": "TFT15_Gangplank",
      "name": "갱플랭크",
      "cost": 2,
      "traits": [
        "TFT15_SentaiRanger",
        "TFT15_Duelist"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_gangplank/hud/tft15_gangplank_square.png"
    },
    {
      "id": "TFT15_Rakan",
      "name": "라칸",
      "cost": 2,
      "traits": [
        "TFT15_BattleAcademia",
        "TFT15_Protector"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_rakan/hud/tft15_rakan_square.png"
    },
    {
      "id": "TFT15_Lux",
      "name": "럭스",
      "cost": 2,
      "traits": [
        "TFT15_SoulFighter",
        "TFT15_Spellslinger"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_lux/hud/tft15_lux_square.png"
    },
    {
      "id": "TFT15_DrMundo",
      "name": "문도 박사",
      "cost": 2,
      "traits": [
        "TFT15_Luchador",
        "TFT15_Juggernaut"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_drmundo/hud/tft15_drmundo_square.png"
    },
    {
      "id": "TFT15_Vi",
      "name": "바이",
      "cost": 2,
      "traits": [
        "TFT15_GemForce",
        "TFT15_Juggernaut"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_vi/hud/tft15_vi_square.png"
    },
    {
      "id": "TFT15_Shen",
      "name": "쉔",
      "cost": 2,
      "traits": [
        "TFT15_TheCrew",
        "TFT15_Bastion",
        "TFT15_Edgelord"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_shen/hud/tft15_shen_square.png"
    },
    {
      "id": "TFT15_XinZhao",
      "name": "신 짜오",
      "cost": 2,
      "traits": [
        "TFT15_SoulFighter",
        "TFT15_Bastion"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_xinzhao/hud/tft15_xinzhao_square.png"
    },
    {
      "id": "TFT15_Xayah",
      "name": "자야",
      "cost": 2,
      "traits": [
        "TFT15_StarGuardian",
        "TFT15_Edgelord"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_xayah/hud/tft15_xayah_square.png"
    },
    {
      "id": "TFT15_Janna",
      "name": "잔나",
      "cost": 2,
      "traits": [
        "TFT15_GemForce",
        "TFT15_Protector",
        "TFT15_Strategist"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_janna/hud/tft15_janna_square.png"
    },
    {
      "id": "TFT15_Jhin",
      "name": "진",
      "cost": 2,
      "traits": [
        "TFT15_Empyrean",
        "TFT15_Sniper"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_jhin/hud/tft15_jhin_square.png"
    },
    {
      "id": "TFT15_KaiSa",
      "name": "카이사",
      "cost": 2,
      "traits": [
        "TFT15_SupremeCells",
        "TFT15_Duelist"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_kaisa/hud/tft15_kaisa_square.png"
    },
    {
      "id": "TFT15_Katarina",
      "name": "카타리나",
      "cost": 2,
      "traits": [
        "TFT15_BattleAcademia",
        "TFT15_Destroyer"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_katarina/hud/tft15_katarina_square.png"
    },
    {
      "id": "TFT15_Kobuko",
      "name": "코부코",
      "cost": 2,
      "traits": [
        "TFT15_OldMentor",
        "TFT15_Heavyweight"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_kobuko/hud/tft15_kobuko_square.png"
    },
    {
      "id": "TFT15_Neeko",
      "name": "니코",
      "cost": 3,
      "traits": [
        "TFT15_StarGuardian",
        "TFT15_Protector"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_neeko/hud/tft15_neeko_square.png"
    },
    {
      "id": "TFT15_Darius",
      "name": "다리우스",
      "cost": 3,
      "traits": [
        "TFT15_SupremeCells",
        "TFT15_Heavyweight"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_darius/hud/tft15_darius_square.png"
    },
    {
      "id": "TFT15_Lulu",
      "name": "룰루",
      "cost": 3,
      "traits": [
        "TFT15_MonsterTrainer"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_lulu/hud/tft15_lulu_square.png"
    },
    {
      "id": "TFT15_Malzahar",
      "name": "말자하",
      "cost": 3,
      "traits": [
        "TFT15_Empyrean",
        "TFT15_Prodigy"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_malzahar/hud/tft15_malzahar_square.png"
    },
    {
      "id": "TFT15_Viego",
      "name": "비에고",
      "cost": 3,
      "traits": [
        "TFT15_SoulFighter",
        "TFT15_Duelist",
        "TFT15_Edgelord"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_viego/hud/tft15_viego_square.png"
    },
    {
      "id": "TFT15_Senna",
      "name": "세나",
      "cost": 3,
      "traits": [
        "TFT15_SentaiRanger",
        "TFT15_Destroyer"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_senna/hud/tft15_senna_square.png"
    },
    {
      "id": "TFT15_Swain",
      "name": "스웨인",
      "cost": 3,
      "traits": [
        "TFT15_GemForce",
        "TFT15_Bastion",
        "TFT15_Spellslinger"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_swain/hud/tft15_swain_square.png"
    },
    {
      "id": "TFT15_Ahri",
      "name": "아리",
      "cost": 3,
      "traits": [
        "TFT15_StarGuardian",
        "TFT15_Spellslinger"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_ahri/hud/tft15_ahri_square.png"
    },
    {
      "id": "TFT15_Yasuo",
      "name": "야스오",
      "cost": 3,
      "traits": [
        "TFT15_OldMentor",
        "TFT15_Edgelord"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_yasuo/hud/tft15_yasuo_square.png"
    },
    {
      "id": "TFT15_Udyr",
      "name": "우디르",
      "cost": 3,
      "traits": [
        "TFT15_OldMentor",
        "TFT15_Juggernaut",
        "TFT15_Duelist"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_udyr/hud/tft15_udyr_square.png"
    },
    {
      "id": "TFT15_Jayce",
      "name": "제이스",
      "cost": 3,
      "traits": [
        "TFT15_BattleAcademia",
        "TFT15_Heavyweight"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_jayce/hud/tft15_jayce_square.png"
    },
    {
      "id": "TFT15_Ziggs",
      "name": "직스",
      "cost": 3,
      "traits": [
        "TFT15_TheCrew",
        "TFT15_Strategist"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_ziggs/hud/tft15_ziggs_square.png"
    },
    {
      "id": "TFT15_Caitlyn",
      "name": "케이틀린",
      "cost": 3,
      "traits": [
        "TFT15_BattleAcademia",
        "TFT15_Sniper"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_caitlyn/hud/tft15_caitlyn_square.png"
    },
    {
      "id": "TFT15_Ryze",
      "name": "라이즈",
      "cost": 4,
      "traits": [
        "TFT15_OldMentor",
        "TFT15_Destroyer",
        "TFT15_Strategist"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_ryze/hud/tft15_ryze_square.png"
    },
    {
      "id": "TFT15_Leona",
      "name": "레오나",
      "cost": 4,
      "traits": [
        "TFT15_BattleAcademia",
        "TFT15_Bastion"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_leona/hud/tft15_leona_square.png"
    },
    {
      "id": "TFT15_Volibear",
      "name": "볼리베어",
      "cost": 4,
      "traits": [
        "TFT15_Luchador",
        "TFT15_Edgelord"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_volibear/hud/tft15_volibear_square.png"
    },
    {
      "id": "TFT15_Poppy",
      "name": "뽀삐",
      "cost": 4,
      "traits": [
        "TFT15_StarGuardian",
        "TFT15_Heavyweight"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_poppy/hud/tft15_poppy_square.png"
    },
    {
      "id": "TFT15_Samira",
      "name": "사미라",
      "cost": 4,
      "traits": [
        "TFT15_SoulFighter",
        "TFT15_Edgelord"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_samira/hud/tft15_samira_square.png"
    },
    {
      "id": "TFT15_Sett",
      "name": "세트",
      "cost": 4,
      "traits": [
        "TFT15_SoulFighter",
        "TFT15_Juggernaut"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_sett/hud/tft15_sett_square.png"
    },
    {
      "id": "TFT15_Akali",
      "name": "아칼리",
      "cost": 4,
      "traits": [
        "TFT15_SupremeCells",
        "TFT15_Destroyer"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_akali/hud/tft15_akali_square.png"
    },
    {
      "id": "TFT15_Ashe",
      "name": "애쉬",
      "cost": 4,
      "traits": [
        "TFT15_GemForce",
        "TFT15_Duelist"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_ashe/hud/tft15_ashe_square.png"
    },
    {
      "id": "TFT15_Yuumi",
      "name": "유미",
      "cost": 4,
      "traits": [
        "TFT15_BattleAcademia",
        "TFT15_Prodigy"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_yuumi/hud/tft15_yuumi_square.png"
    },
    {
      "id": "TFT15_JarvanIV",
      "name": "자르반 4세",
      "cost": 4,
      "traits": [
        "TFT15_SentaiRanger",
        "TFT15_Strategist"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_jarvaniv/hud/tft15_jarvaniv_square.png"
    },
    {
      "id": "TFT15_Jinx",
      "name": "징크스",
      "cost": 4,
      "traits": [
        "TFT15_StarGuardian",
        "TFT15_Sniper"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_jinx/hud/tft15_jinx_square.png"
    },
    {
      "id": "TFT15_Karma",
      "name": "카르마",
      "cost": 4,
      "traits": [
        "TFT15_SentaiRanger",
        "TFT15_Spellslinger"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_karma/hud/tft15_karma_square.png"
    },
    {
      "id": "TFT15_KSante",
      "name": "크산테",
      "cost": 4,
      "traits": [
        "TFT15_Empyrean",
        "TFT15_Protector"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_ksante/hud/tft15_ksante_square.png"
    },
    {
      "id": "TFT15_Gwen",
      "name": "그웬",
      "cost": 5,
      "traits": [
        "TFT15_SoulFighter",
        "TFT15_Spellslinger"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_gwen/hud/tft15_gwen_square.png"
    },
    {
      "id": "TFT15_LeeSin",
      "name": "리 신",
      "cost": 5,
      "traits": [
        "TFT15_DragonFist"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_leesin/hud/tft15_leesin_square.png"
    },
    {
      "id": "TFT15_Varus",
      "name": "바루스",
      "cost": 5,
      "traits": [
        "TFT15_Empyrean",
        "TFT15_Sniper"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_varus/hud/tft15_varus_square.png"
    },
    {
      "id": "TFT15_Braum",
      "name": "브라움",
      "cost": 5,
      "traits": [
        "TFT15_ElTigre",
        "TFT15_Luchador",
        "TFT15_Bastion"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_braum/hud/tft15_braum_square.png"
    },
    {
      "id": "TFT15_Seraphine",
      "name": "세라핀",
      "cost": 5,
      "traits": [
        "TFT15_StarGuardian",
        "TFT15_Prodigy"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_seraphine/hud/tft15_seraphine_square.png"
    },
    {
      "id": "TFT15_Yone",
      "name": "요네",
      "cost": 5,
      "traits": [
        "TFT15_SentaiRanger",
        "TFT15_Edgelord"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_yone/hud/tft15_yone_square.png"
    },
    {
      "id": "TFT15_Zyra",
      "name": "자이라",
      "cost": 5,
      "traits": [
        "TFT15_GemForce",
        "TFT15_Rosemother"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_zyra/hud/tft15_zyra_square.png"
    },
    {
      "id": "TFT15_TwistedFate",
      "name": "트위스티드 페이트",
      "cost": 5,
      "traits": [
        "TFT15_Captain",
        "TFT15_TheCrew"
      ],
      "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft15_twistedfate/hud/tft15_twistedfate_square.png"
    }
  ],
  "traits": [
    {
      "id": "TFT15_SentaiRanger",
      "name": "거대 메크",
      "breakpoints": [
        3,
        5,
        7
      ]
    },
    {
      "id": "TFT15_Duelist",
      "name": "결투가",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "TFT15_MonsterTrainer",
      "name": "괴물 트레이너",
      "breakpoints": []
    },
    {
      "id": "TFT15_ElTigre",
      "name": "레슬링 챔피언",
      "breakpoints": []
    },
    {
      "id": "TFT15_Spellslinger",
      "name": "마법사",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "TFT15_OldMentor",
      "name": "멘토",
      "breakpoints": [
        1,
        4
      ]
    },
    {
      "id": "TFT15_StarGuardian",
      "name": "별 수호자",
      "breakpoints": []
    },
    {
      "id": "TFT15_Protector",
      "name": "봉쇄자",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "TFT15_SoulFighter",
      "name": "소울 파이터",
      "breakpoints": [
        2,
        4,
        6,
        8
      ]
    },
    {
      "id": "TFT15_GemForce",
      "name": "수정 갬빗",
      "breakpoints": [
        3,
        5,
        7
      ]
    },
    {
      "id": "TFT15_SupremeCells",
      "name": "슈프림 셀",
      "breakpoints": [
        2,
        3,
        4
      ]
    },
    {
      "id": "TFT15_Prodigy",
      "name": "신동",
      "breakpoints": [
        2,
        3,
        4,
        5
      ]
    },
    {
      "id": "TFT15_Empyrean",
      "name": "악령",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "TFT15_Bastion",
      "name": "요새",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "TFT15_Edgelord",
      "name": "이단아",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "TFT15_Rosemother",
      "name": "장미 어머니",
      "breakpoints": []
    },
    {
      "id": "TFT15_Sniper",
      "name": "저격수",
      "breakpoints": [
        2,
        3,
        4,
        5
      ]
    },
    {
      "id": "TFT15_Juggernaut",
      "name": "전쟁기계",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "TFT15_BattleAcademia",
      "name": "전투사관학교",
      "breakpoints": [
        3,
        5,
        7
      ]
    },
    {
      "id": "TFT15_Strategist",
      "name": "책략가",
      "breakpoints": [
        2,
        3,
        4,
        5
      ]
    },
    {
      "id": "TFT15_Destroyer",
      "name": "처형자",
      "breakpoints": [
        2,
        3,
        4,
        5
      ]
    },
    {
      "id": "TFT15_TheCrew",
      "name": "크루",
      "breakpoints": []
    },
    {
      "id": "TFT15_DragonFist",
      "name": "태세의 대가",
      "breakpoints": []
    },
    {
      "id": "TFT15_Luchador",
      "name": "프로레슬러",
      "breakpoints": [
        2,
        4
      ]
    },
    {
      "id": "TFT15_Captain",
      "name": "해적선장",
      "breakpoints": []
    },
    {
      "id": "TFT15_Heavyweight",
      "name": "헤비급",
      "breakpoints": [
        2,
        4,
        6
      ]
    }
  ],
  "items": [
    {
      "id": "ChainVest",
      "name": "쇠사슬 조끼",
      "kind": "component",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_chainvest.png"
    },
    {
      "id": "RecurveBow",
      "name": "곡궁",
      "kind": "component",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_recurvebow.png"
    },
    {
      "id": "TearOfTheGoddess",
      "name": "여신의 눈물",
      "kind": "component",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_tearofthegoddess.png"
    },
    {
      "id": "NegatronCloak",
      "name": "음전자 망토",
      "kind": "component",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_negatroncloak.png"
    },
    {
      "id": "SparringGloves",
      "name": "연습용 장갑",
      "kind": "component",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_sparringgloves.png"
    },
    {
      "id": "BFSword",
      "name": "B.F. 대검",
      "kind": "component",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_bfsword.png"
    },
    {
      "id": "GiantsBelt",
      "name": "거인의 허리띠",
      "kind": "component",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_giantsbelt.png"
    },
    {
      "id": "NeedlesslyLargeRod",
      "name": "쓸데없이 큰 지팡이",
      "kind": "component",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_needlesslylargerod.png"
    },
    {
      "id": "GuinsoosRageblade",
      "name": "구인수의 격노검",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_guinsoosrageblade.png",
      "recipe": [
        "RecurveBow",
        "NeedlesslyLargeRod"
      ]
    },
    {
      "id": "RunaansHurricane",
      "name": "크라켄의 분노",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_krakenslayer.png",
      "recipe": [
        "RecurveBow",
        "NegatronCloak"
      ]
    },
    {
      "id": "MadredsBloodrazor",
      "name": "거인 학살자",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_madredsbloodrazor.png",
      "recipe": [
        "BFSword",
        "RecurveBow"
      ]
    },
    {
      "id": "FrozenHeart",
      "name": "수호자의 맹세",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_frozenheart.png",
      "recipe": [
        "TearOfTheGoddess",
        "ChainVest"
      ]
    },
    {
      "id": "WarmogsArmor",
      "name": "워모그의 갑옷",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_warmogsarmor.png",
      "recipe": [
        "GiantsBelt",
        "GiantsBelt"
      ]
    },
    {
      "id": "Bloodthirster",
      "name": "피바라기",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_bloodthirster.png",
      "recipe": [
        "BFSword",
        "NegatronCloak"
      ]
    },
    {
      "id": "TitansResolve",
      "name": "거인의 결의",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_titansresolve.png",
      "recipe": [
        "RecurveBow",
        "ChainVest"
      ]
    },
    {
      "id": "SpearOfShojin",
      "name": "쇼진의 창",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_spearofshojin.png",
      "recipe": [
        "BFSword",
        "TearOfTheGoddess"
      ]
    },
    {
      "id": "ThiefsGloves",
      "name": "도적의 장갑",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_thiefsgloves.png",
      "recipe": [
        "SparringGloves",
        "SparringGloves"
      ]
    },
    {
      "id": "GargoyleStoneplate",
      "name": "가고일 돌갑옷",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_gargoylestoneplate.png",
      "recipe": [
        "ChainVest",
        "NegatronCloak"
      ]
    },
    {
      "id": "AdaptiveHelm",
      "name": "적응형 투구",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_adaptivehelm.png",
      "recipe": [
        "TearOfTheGoddess",
        "NegatronCloak"
      ]
    },
    {
      "id": "Redemption",
      "name": "정령의 형상",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_spiritvisagerr.png",
      "recipe": [
        "TearOfTheGoddess",
        "GiantsBelt"
      ]
    },
    {
      "id": "SteraksGage",
      "name": "스테락의 도전",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_steraksgage.png",
      "recipe": [
        "BFSword",
        "GiantsBelt"
      ]
    },
    {
      "id": "IonicSpark",
      "name": "이온 충격기",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_ionicspark.png",
      "recipe": [
        "NeedlesslyLargeRod",
        "NegatronCloak"
      ]
    },
    {
      "id": "RedBuff",
      "name": "태양불꽃 망토",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_rapidfirecannon.png",
      "recipe": [
        "ChainVest",
        "GiantsBelt"
      ]
    },
    {
      "id": "DragonsClaw",
      "name": "용의 발톱",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_dragonsclaw.png",
      "recipe": [
        "NegatronCloak",
        "NegatronCloak"
      ]
    },
    {
      "id": "HextechGunblade",
      "name": "마법공학 총검",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_hextechgunblade.png",
      "recipe": [
        "BFSword",
        "NeedlesslyLargeRod"
      ]
    },
    {
      "id": "NightHarvester",
      "name": "굳건한 심장",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_nightharvester.png",
      "recipe": [
        "ChainVest",
        "SparringGloves"
      ]
    },
    {
      "id": "BrambleVest",
      "name": "덤불 조끼",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_bramblevest.png",
      "recipe": [
        "ChainVest",
        "ChainVest"
      ]
    },
    {
      "id": "SpectralGauntlet",
      "name": "저녁갑주",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_spectralgauntlet.png",
      "recipe": [
        "NegatronCloak",
        "GiantsBelt"
      ]
    },
    {
      "id": "UnstableConcoction",
      "name": "정의의 손길",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_unstableconcoction.png",
      "recipe": [
        "TearOfTheGoddess",
        "SparringGloves"
      ]
    },
    {
      "id": "GuardianAngel",
      "name": "밤의 끝자락",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_guardianangel.png",
      "recipe": [
        "BFSword",
        "ChainVest"
      ]
    },
    {
      "id": "BlueBuff",
      "name": "푸른 파수꾼",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_bluebuff.png",
      "recipe": [
        "TearOfTheGoddess",
        "TearOfTheGoddess"
      ]
    },
    {
      "id": "JeweledGauntlet",
      "name": "보석 건틀릿",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_jeweledgauntlet.png",
      "recipe": [
        "NeedlesslyLargeRod",
        "SparringGloves"
      ]
    },
    {
      "id": "Leviathan",
      "name": "내셔의 이빨",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_leviathan.png",
      "recipe": [
        "RecurveBow",
        "GiantsBelt"
      ]
    },
    {
      "id": "RabadonsDeathcap",
      "name": "라바돈의 죽음모자",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_rabadonsdeathcap.png",
      "recipe": [
        "NeedlesslyLargeRod",
        "NeedlesslyLargeRod"
      ]
    },
    {
      "id": "ArchangelsStaff",
      "name": "대천사의 지팡이",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_archangelsstaff.png",
      "recipe": [
        "NeedlesslyLargeRod",
        "TearOfTheGoddess"
      ]
    },
    {
      "id": "StatikkShiv",
      "name": "공허의 지팡이",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_voidstaff.png",
      "recipe": [
        "RecurveBow",
        "TearOfTheGoddess"
      ]
    },
    {
      "id": "Morellonomicon",
      "name": "모렐로노미콘",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_morellonomicon.png",
      "recipe": [
        "NeedlesslyLargeRod",
        "GiantsBelt"
      ]
    },
    {
      "id": "InfinityEdge",
      "name": "무한의 대검",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_infinityedge.png",
      "recipe": [
        "BFSword",
        "SparringGloves"
      ]
    },
    {
      "id": "7ShimmerscaleGamblersBlade",
      "name": "도박꾼의 칼날",
      "kind": "completed",
      "icon": ""
    },
    {
      "id": "RapidFireCannon",
      "name": "붉은 덩굴정령",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_rapidfirecannon.png",
      "recipe": [
        "RecurveBow",
        "RecurveBow"
      ]
    },
    {
      "id": "PowerGauntlet",
      "name": "타격대의 철퇴",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_powergauntlet.png",
      "recipe": [
        "GiantsBelt",
        "SparringGloves"
      ]
    },
    {
      "id": "Deathblade",
      "name": "죽음의 검",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_deathblade.png",
      "recipe": [
        "BFSword",
        "BFSword"
      ]
    },
    {
      "id": "Quicksilver",
      "name": "수은",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_quicksilver.png",
      "recipe": [
        "NegatronCloak",
        "SparringGloves"
      ]
    },
    {
      "id": "LastWhisper",
      "name": "최후의 속삭임",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_lastwhisper.png",
      "recipe": [
        "RecurveBow",
        "SparringGloves"
      ]
    },
    {
      "id": "Crownguard",
      "name": "크라운가드",
      "kind": "completed",
      "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_crownguard.png",
      "recipe": [
        "NeedlesslyLargeRod",
        "ChainVest"
      ]
    },
    {
      "id": "4OrnnZhonyasParadox",
      "name": "존야의 역설",
      "kind": "completed",
      "icon": ""
    },
    {
      "id": "ForceOfNature",
      "name": "전략가의 왕관",
      "kind": "completed",
      "icon": "",
      "recipe": [
        "Spatula",
        "Spatula"
      ]
    },
    {
      "id": "4OrnnMuramana",
      "name": "마나자네",
      "kind": "completed",
      "icon": ""
    },
    {
      "id": "4OrnnTheCollector",
      "name": "황금 징수의 총",
      "kind": "completed",
      "icon": ""
    }
  ],
  "comps": [
    {
      "id": "s15-tft15yuumi-f70e50f5-15protectoremblemitem",
      "name": "봉쇄자 상징 · 유미",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.09,
      "games": 546,
      "units": [
        "TFT15_Ezreal",
        "TFT15_Garen",
        "TFT15_Katarina",
        "TFT15_Rakan",
        "TFT15_Jayce",
        "TFT15_Leona",
        "TFT15_Ryze",
        "TFT15_Yuumi"
      ],
      "carryId": "TFT15_Yuumi",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "HextechGunblade",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Leona",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15ProtectorEmblemItem",
          "games": 546,
          "avgPlace": 3.09
        }
      ]
    },
    {
      "id": "s15-tft15yuumi-f2c82d55-15sniperemblemitem",
      "name": "저격수 상징 · 유미",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.23,
      "games": 335,
      "units": [
        "TFT15_Ezreal",
        "TFT15_Garen",
        "TFT15_Kobuko",
        "TFT15_Rakan",
        "TFT15_Caitlyn",
        "TFT15_Jayce",
        "TFT15_Leona",
        "TFT15_Yuumi"
      ],
      "carryId": "TFT15_Yuumi",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "HextechGunblade",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Leona",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15SniperEmblemItem",
          "games": 335,
          "avgPlace": 3.23
        }
      ]
    },
    {
      "id": "s15-tft15leesin-8e3c9728",
      "name": "리 신 · 자르반 4세 · 라이즈",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.31,
      "games": 694,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Kobuko",
        "TFT15_Senna",
        "TFT15_Udyr",
        "TFT15_Yasuo",
        "TFT15_JarvanIV",
        "TFT15_Ryze",
        "TFT15_LeeSin"
      ],
      "carryId": "TFT15_LeeSin",
      "threeStar": [],
      "carryItems": [
        "InfinityEdge",
        "UnstableConcoction",
        "SteraksGage"
      ],
      "tankId": "TFT15_Udyr",
      "tankItems": [
        "GargoyleStoneplate",
        "SpectralGauntlet"
      ]
    },
    {
      "id": "s15-tft15zyra-610be1ee-15empyreanemblemitem",
      "name": "악령 상징 · 자이라",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.37,
      "games": 1001,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Kayle",
        "TFT15_Zac",
        "TFT15_Jhin",
        "TFT15_Udyr",
        "TFT15_KSante",
        "TFT15_Varus",
        "TFT15_Zyra"
      ],
      "carryId": "TFT15_Zyra",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "SpearOfShojin",
        "BlueBuff"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ],
      "emblems": [
        {
          "itemId": "15EmpyreanEmblemItem",
          "games": 1001,
          "avgPlace": 3.37
        }
      ]
    },
    {
      "id": "s15-tft15karma-eb12d380-15ringkingsemblemitem",
      "name": "프로레슬러 상징 · 카르마",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.44,
      "games": 589,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Lucian",
        "TFT15_Gangplank",
        "TFT15_Senna",
        "TFT15_JarvanIV",
        "TFT15_Karma",
        "TFT15_Volibear",
        "TFT15_Yone"
      ],
      "carryId": "TFT15_Karma",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "BlueBuff",
        "StatikkShiv"
      ],
      "tankId": "TFT15_Aatrox",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ],
      "emblems": [
        {
          "itemId": "15RingKingsEmblemItem",
          "games": 589,
          "avgPlace": 3.44
        }
      ]
    },
    {
      "id": "s15-tft15samira-52ac2c47-15edgelordemblemitem",
      "name": "이단아 상징 · 사미라",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.5,
      "games": 572,
      "units": [
        "TFT15_Naafiri",
        "TFT15_XinZhao",
        "TFT15_Viego",
        "TFT15_Samira",
        "TFT15_Sett",
        "TFT15_Volibear",
        "TFT15_Braum",
        "TFT15_Gwen"
      ],
      "carryId": "TFT15_Samira",
      "threeStar": [],
      "carryItems": [
        "InfinityEdge",
        "SpearOfShojin",
        "PowerGauntlet"
      ],
      "tankId": "TFT15_Braum",
      "tankItems": [
        "FrozenHeart",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15EdgelordEmblemItem",
          "games": 572,
          "avgPlace": 3.5
        }
      ]
    },
    {
      "id": "s15-tft15twistedfate-866d9d17-15shotcalleremblemitem",
      "name": "책략가 상징 · 트위스티드 페이트",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.56,
      "games": 7738,
      "units": [
        "TFT15_Malphite",
        "TFT15_Sivir",
        "TFT15_Janna",
        "TFT15_Shen",
        "TFT15_Ziggs",
        "TFT15_JarvanIV",
        "TFT15_Ryze",
        "TFT15_TwistedFate"
      ],
      "carryId": "TFT15_TwistedFate",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Shen",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15ShotcallerEmblemItem",
          "games": 7738,
          "avgPlace": 3.56
        }
      ]
    },
    {
      "id": "s15-tft15karma-9ac9acb7-15spellslingeremblemitem",
      "name": "마법사 상징 · 카르마",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.6,
      "games": 1525,
      "units": [
        "TFT15_Lucian",
        "TFT15_Lux",
        "TFT15_Swain",
        "TFT15_JarvanIV",
        "TFT15_Karma",
        "TFT15_Ryze",
        "TFT15_Braum",
        "TFT15_Gwen"
      ],
      "carryId": "TFT15_Karma",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "BlueBuff",
        "StatikkShiv"
      ],
      "tankId": "TFT15_Braum",
      "tankItems": [
        "FrozenHeart",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15SpellslingerEmblemItem",
          "games": 1525,
          "avgPlace": 3.6
        }
      ]
    },
    {
      "id": "s15-tft15samira-b190a46f-15soulfighteremblemitem",
      "name": "소울 파이터 상징 · 사미라",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.61,
      "games": 20331,
      "units": [
        "TFT15_Naafiri",
        "TFT15_Lux",
        "TFT15_XinZhao",
        "TFT15_Viego",
        "TFT15_Samira",
        "TFT15_Sett",
        "TFT15_Volibear",
        "TFT15_Gwen"
      ],
      "carryId": "TFT15_Samira",
      "threeStar": [],
      "carryItems": [
        "InfinityEdge",
        "SpearOfShojin",
        "PowerGauntlet"
      ],
      "tankId": "TFT15_Sett",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15SoulFighterEmblemItem",
          "games": 20331,
          "avgPlace": 3.61
        }
      ]
    },
    {
      "id": "s15-tft15malzahar-daea8172",
      "name": "말자하 · 바루스 · 크산테",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 7,
      "avgPlace": 3.65,
      "games": 23358,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Kayle",
        "TFT15_Zac",
        "TFT15_Jhin",
        "TFT15_Malzahar",
        "TFT15_Udyr",
        "TFT15_KSante",
        "TFT15_Varus"
      ],
      "carryId": "TFT15_Malzahar",
      "threeStar": [
        "TFT15_Aatrox",
        "TFT15_Kayle",
        "TFT15_Zac",
        "TFT15_Jhin",
        "TFT15_Malzahar",
        "TFT15_Udyr"
      ],
      "carryItems": [
        "JeweledGauntlet",
        "BlueBuff",
        "StatikkShiv"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15twistedfate-afa97f24",
      "name": "트위스티드 페이트 · 리 신 · 브라움",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.71,
      "games": 57613,
      "units": [
        "TFT15_Naafiri",
        "TFT15_DrMundo",
        "TFT15_Vi",
        "TFT15_Udyr",
        "TFT15_Sett",
        "TFT15_Braum",
        "TFT15_LeeSin",
        "TFT15_TwistedFate"
      ],
      "carryId": "TFT15_TwistedFate",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Braum",
      "tankItems": [
        "FrozenHeart",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15yuumi-f2c82d55",
      "name": "유미 · 레오나 · 케이틀린",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.71,
      "games": 4029,
      "units": [
        "TFT15_Ezreal",
        "TFT15_Garen",
        "TFT15_Kobuko",
        "TFT15_Rakan",
        "TFT15_Caitlyn",
        "TFT15_Jayce",
        "TFT15_Leona",
        "TFT15_Yuumi"
      ],
      "carryId": "TFT15_Yuumi",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "HextechGunblade",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Leona",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15karma-e5ea2eaa",
      "name": "카르마 · 그웬 · 자르반 4세",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.84,
      "games": 5393,
      "units": [
        "TFT15_Lucian",
        "TFT15_Lux",
        "TFT15_Ahri",
        "TFT15_Swain",
        "TFT15_JarvanIV",
        "TFT15_Karma",
        "TFT15_Ryze",
        "TFT15_Gwen"
      ],
      "carryId": "TFT15_Karma",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "BlueBuff",
        "StatikkShiv"
      ],
      "tankId": "TFT15_Swain",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15twistedfate-8751ad2b-15bastionemblemitem",
      "name": "요새 상징 · 트위스티드 페이트",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.95,
      "games": 1078,
      "units": [
        "TFT15_Rell",
        "TFT15_Shen",
        "TFT15_Swain",
        "TFT15_Leona",
        "TFT15_Braum",
        "TFT15_Seraphine",
        "TFT15_TwistedFate",
        "TFT15_Zyra"
      ],
      "carryId": "TFT15_TwistedFate",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Braum",
      "tankItems": [
        "FrozenHeart",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15BastionEmblemItem",
          "games": 1078,
          "avgPlace": 3.95
        }
      ]
    },
    {
      "id": "s15-tft15yuumi-f70e50f5-15destroyeremblemitem",
      "name": "처형자 상징 · 유미",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.96,
      "games": 3743,
      "units": [
        "TFT15_Ezreal",
        "TFT15_Garen",
        "TFT15_Katarina",
        "TFT15_Rakan",
        "TFT15_Jayce",
        "TFT15_Leona",
        "TFT15_Ryze",
        "TFT15_Yuumi"
      ],
      "carryId": "TFT15_Yuumi",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "HextechGunblade",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Leona",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15DestroyerEmblemItem",
          "games": 3743,
          "avgPlace": 3.96
        }
      ]
    },
    {
      "id": "s15-tft15samira-ace010a4",
      "name": "사미라 · 그웬 · 세트",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.99,
      "games": 51981,
      "units": [
        "TFT15_Kalista",
        "TFT15_Naafiri",
        "TFT15_Lux",
        "TFT15_XinZhao",
        "TFT15_Viego",
        "TFT15_Samira",
        "TFT15_Sett",
        "TFT15_Gwen"
      ],
      "carryId": "TFT15_Samira",
      "threeStar": [],
      "carryItems": [
        "InfinityEdge",
        "SpearOfShojin",
        "PowerGauntlet"
      ],
      "tankId": "TFT15_Sett",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15yuumi-0b9d1aed-15battleacademiaemblemitem",
      "name": "전투사관학교 상징 · 유미",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.99,
      "games": 1819,
      "units": [
        "TFT15_Ezreal",
        "TFT15_Garen",
        "TFT15_Janna",
        "TFT15_Katarina",
        "TFT15_Rakan",
        "TFT15_Leona",
        "TFT15_Ryze",
        "TFT15_Yuumi"
      ],
      "carryId": "TFT15_Yuumi",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "HextechGunblade",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Leona",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15BattleAcademiaEmblemItem",
          "games": 1819,
          "avgPlace": 3.99
        }
      ]
    },
    {
      "id": "s15-tft15twistedfate-edce6c70",
      "name": "트위스티드 페이트 · 세라핀 · 브라움",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.12,
      "games": 9931,
      "units": [
        "TFT15_Rell",
        "TFT15_Shen",
        "TFT15_XinZhao",
        "TFT15_Swain",
        "TFT15_Leona",
        "TFT15_Braum",
        "TFT15_Seraphine",
        "TFT15_TwistedFate"
      ],
      "carryId": "TFT15_TwistedFate",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Braum",
      "tankItems": [
        "FrozenHeart",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15malzahar-bc530d0d-15prodigyemblemitem",
      "name": "신동 상징 · 말자하",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 7,
      "avgPlace": 4.12,
      "games": 7992,
      "units": [
        "TFT15_Ezreal",
        "TFT15_Garen",
        "TFT15_Rakan",
        "TFT15_Malzahar",
        "TFT15_KSante",
        "TFT15_Leona",
        "TFT15_Yuumi",
        "TFT15_Seraphine"
      ],
      "carryId": "TFT15_Malzahar",
      "threeStar": [
        "TFT15_Ezreal",
        "TFT15_Garen",
        "TFT15_Rakan",
        "TFT15_Malzahar"
      ],
      "carryItems": [
        "JeweledGauntlet",
        "BlueBuff",
        "StatikkShiv"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ],
      "emblems": [
        {
          "itemId": "15ProdigyEmblemItem",
          "games": 7992,
          "avgPlace": 4.12
        }
      ]
    },
    {
      "id": "s15-tft15karma-6af03176",
      "name": "카르마 · 요네 · 자르반 4세",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.22,
      "games": 32537,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Lucian",
        "TFT15_Gangplank",
        "TFT15_Senna",
        "TFT15_JarvanIV",
        "TFT15_Karma",
        "TFT15_Ryze",
        "TFT15_Yone"
      ],
      "carryId": "TFT15_Karma",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "BlueBuff",
        "StatikkShiv"
      ],
      "tankId": "TFT15_Aatrox",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15ryze-ea96a5ed",
      "name": "라이즈 · 자르반 4세 · 크산테",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.22,
      "games": 10562,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Janna",
        "TFT15_Kobuko",
        "TFT15_Senna",
        "TFT15_Udyr",
        "TFT15_JarvanIV",
        "TFT15_KSante",
        "TFT15_Ryze"
      ],
      "carryId": "TFT15_Ryze",
      "threeStar": [],
      "carryItems": [
        "StatikkShiv",
        "ArchangelsStaff",
        "Morellonomicon"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15yuumi-f70e50f5",
      "name": "유미 · 레오나 · 라이즈",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.25,
      "games": 45201,
      "units": [
        "TFT15_Ezreal",
        "TFT15_Garen",
        "TFT15_Katarina",
        "TFT15_Rakan",
        "TFT15_Jayce",
        "TFT15_Leona",
        "TFT15_Ryze",
        "TFT15_Yuumi"
      ],
      "carryId": "TFT15_Yuumi",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "HextechGunblade",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Leona",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15twistedfate-866d9d17",
      "name": "트위스티드 페이트 · 자르반 4세 · 라이즈",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.27,
      "games": 43293,
      "units": [
        "TFT15_Malphite",
        "TFT15_Sivir",
        "TFT15_Janna",
        "TFT15_Shen",
        "TFT15_Ziggs",
        "TFT15_JarvanIV",
        "TFT15_Ryze",
        "TFT15_TwistedFate"
      ],
      "carryId": "TFT15_TwistedFate",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Shen",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15malzahar-4f9a3ddb",
      "name": "말자하 · 유미 · 레오나",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 7,
      "avgPlace": 4.3,
      "games": 29542,
      "units": [
        "TFT15_Ezreal",
        "TFT15_Garen",
        "TFT15_Syndra",
        "TFT15_Rakan",
        "TFT15_Malzahar",
        "TFT15_KSante",
        "TFT15_Leona",
        "TFT15_Yuumi"
      ],
      "carryId": "TFT15_Malzahar",
      "threeStar": [
        "TFT15_Ezreal",
        "TFT15_Garen",
        "TFT15_Syndra",
        "TFT15_Rakan",
        "TFT15_Malzahar"
      ],
      "carryItems": [
        "JeweledGauntlet",
        "BlueBuff",
        "StatikkShiv"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15malzahar-7b98c702",
      "name": "말자하 · 세라핀 · 뽀삐",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 7,
      "avgPlace": 4.33,
      "games": 26724,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Zac",
        "TFT15_Kobuko",
        "TFT15_Darius",
        "TFT15_Jayce",
        "TFT15_Malzahar",
        "TFT15_Poppy",
        "TFT15_Seraphine"
      ],
      "carryId": "TFT15_Malzahar",
      "threeStar": [
        "TFT15_Aatrox",
        "TFT15_Zac",
        "TFT15_Kobuko",
        "TFT15_Darius",
        "TFT15_Jayce",
        "TFT15_Malzahar"
      ],
      "carryItems": [
        "JeweledGauntlet",
        "BlueBuff",
        "StatikkShiv"
      ],
      "tankId": "TFT15_Aatrox",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15akali-e74ea089",
      "name": "아칼리 · 크산테 · 다리우스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.34,
      "games": 2727,
      "units": [
        "TFT15_Kennen",
        "TFT15_Malphite",
        "TFT15_Janna",
        "TFT15_Rakan",
        "TFT15_Darius",
        "TFT15_Neeko",
        "TFT15_Akali",
        "TFT15_KSante"
      ],
      "carryId": "TFT15_Akali",
      "threeStar": [],
      "carryItems": [
        "Leviathan",
        "Quicksilver",
        "JeweledGauntlet"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15jinx-49276c4a-15starguardianemblemitem",
      "name": "별 수호자 상징 · 징크스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.43,
      "games": 1907,
      "units": [
        "TFT15_Rell",
        "TFT15_Kobuko",
        "TFT15_Xayah",
        "TFT15_Neeko",
        "TFT15_Jinx",
        "TFT15_KSante",
        "TFT15_Poppy",
        "TFT15_Varus"
      ],
      "carryId": "TFT15_Jinx",
      "threeStar": [],
      "carryItems": [
        "InfinityEdge",
        "SpearOfShojin",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ],
      "emblems": [
        {
          "itemId": "15StarGuardianEmblemItem",
          "games": 1907,
          "avgPlace": 4.43
        }
      ]
    },
    {
      "id": "s15-tft15malzahar-5542ddd3",
      "name": "말자하 · 바루스 · 뽀삐",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 7,
      "avgPlace": 4.44,
      "games": 585,
      "units": [
        "TFT15_Kayle",
        "TFT15_Zac",
        "TFT15_Jhin",
        "TFT15_Malzahar",
        "TFT15_Neeko",
        "TFT15_KSante",
        "TFT15_Poppy",
        "TFT15_Varus"
      ],
      "carryId": "TFT15_Malzahar",
      "threeStar": [
        "TFT15_Kayle",
        "TFT15_Zac",
        "TFT15_Jhin",
        "TFT15_Malzahar",
        "TFT15_Neeko"
      ],
      "carryItems": [
        "JeweledGauntlet",
        "BlueBuff",
        "StatikkShiv"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15jinx-36387969",
      "name": "징크스 · 크산테 · 니코",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.45,
      "games": 1364,
      "units": [
        "TFT15_Gnar",
        "TFT15_Kennen",
        "TFT15_Malphite",
        "TFT15_Sivir",
        "TFT15_Jhin",
        "TFT15_Neeko",
        "TFT15_Jinx",
        "TFT15_KSante"
      ],
      "carryId": "TFT15_Jinx",
      "threeStar": [],
      "carryItems": [
        "InfinityEdge",
        "SpearOfShojin",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15jinx-b030928c",
      "name": "징크스 · 세라핀 · 뽀삐",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.54,
      "games": 10284,
      "units": [
        "TFT15_Rell",
        "TFT15_Syndra",
        "TFT15_Xayah",
        "TFT15_Ahri",
        "TFT15_Neeko",
        "TFT15_Jinx",
        "TFT15_Poppy",
        "TFT15_Seraphine"
      ],
      "carryId": "TFT15_Jinx",
      "threeStar": [],
      "carryItems": [
        "InfinityEdge",
        "SpearOfShojin",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Neeko",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15ryze-2589ce05",
      "name": "라이즈 · 자르반 4세 · 우디르",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.58,
      "games": 1008,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Gangplank",
        "TFT15_Kobuko",
        "TFT15_Senna",
        "TFT15_Udyr",
        "TFT15_Yasuo",
        "TFT15_JarvanIV",
        "TFT15_Ryze"
      ],
      "carryId": "TFT15_Ryze",
      "threeStar": [],
      "carryItems": [
        "StatikkShiv",
        "ArchangelsStaff",
        "Morellonomicon"
      ],
      "tankId": "TFT15_Udyr",
      "tankItems": [
        "GargoyleStoneplate",
        "SpectralGauntlet"
      ]
    },
    {
      "id": "s15-tft15ashe-ee3834f4-15challengeremblemitem",
      "name": "결투가 상징 · 애쉬",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.59,
      "games": 2946,
      "units": [
        "TFT15_Janna",
        "TFT15_Vi",
        "TFT15_Swain",
        "TFT15_Udyr",
        "TFT15_Ashe",
        "TFT15_JarvanIV",
        "TFT15_KSante",
        "TFT15_Zyra"
      ],
      "carryId": "TFT15_Ashe",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "InfinityEdge"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ],
      "emblems": [
        {
          "itemId": "15ChallengerEmblemItem",
          "games": 2946,
          "avgPlace": 4.59
        }
      ]
    },
    {
      "id": "s15-tft15akali-0b5247ff-15supremecellsemblemitem",
      "name": "슈프림 셀 상징 · 아칼리",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.69,
      "games": 3317,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Kennen",
        "TFT15_Darius",
        "TFT15_Senna",
        "TFT15_Akali",
        "TFT15_JarvanIV",
        "TFT15_KSante",
        "TFT15_Ryze"
      ],
      "carryId": "TFT15_Akali",
      "threeStar": [],
      "carryItems": [
        "Leviathan",
        "Quicksilver",
        "JeweledGauntlet"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ],
      "emblems": [
        {
          "itemId": "15SupremeCellsEmblemItem",
          "games": 3317,
          "avgPlace": 4.69
        }
      ]
    },
    {
      "id": "s15-tft15janna-507784e1",
      "name": "잔나 · 크산테 · 니코",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 7,
      "avgPlace": 4.71,
      "games": 3505,
      "units": [
        "TFT15_Kennen",
        "TFT15_Malphite",
        "TFT15_Janna",
        "TFT15_Rakan",
        "TFT15_Xayah",
        "TFT15_Neeko",
        "TFT15_Yasuo",
        "TFT15_KSante"
      ],
      "carryId": "TFT15_Janna",
      "threeStar": [
        "TFT15_Kennen",
        "TFT15_Malphite",
        "TFT15_Janna",
        "TFT15_Rakan",
        "TFT15_Xayah",
        "TFT15_Neeko",
        "TFT15_Yasuo"
      ],
      "carryItems": [
        "JeweledGauntlet",
        "BlueBuff",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15akali-9a907b3a",
      "name": "아칼리 · 뽀삐 · 다리우스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.74,
      "games": 1402,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Zac",
        "TFT15_KaiSa",
        "TFT15_Kobuko",
        "TFT15_Darius",
        "TFT15_Jayce",
        "TFT15_Akali",
        "TFT15_Poppy"
      ],
      "carryId": "TFT15_Akali",
      "threeStar": [],
      "carryItems": [
        "Leviathan",
        "Quicksilver",
        "JeweledGauntlet"
      ],
      "tankId": "TFT15_Aatrox",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15ryze-c8c0c0c6",
      "name": "라이즈 · 자르반 4세 · 볼리베어",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.75,
      "games": 309,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Kobuko",
        "TFT15_Senna",
        "TFT15_Udyr",
        "TFT15_Yasuo",
        "TFT15_JarvanIV",
        "TFT15_Ryze",
        "TFT15_Volibear"
      ],
      "carryId": "TFT15_Ryze",
      "threeStar": [],
      "carryItems": [
        "StatikkShiv",
        "ArchangelsStaff",
        "Morellonomicon"
      ],
      "tankId": "TFT15_Udyr",
      "tankItems": [
        "GargoyleStoneplate",
        "SpectralGauntlet"
      ]
    },
    {
      "id": "s15-tft15akali-0b5247ff",
      "name": "아칼리 · 자르반 4세 · 크산테",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.78,
      "games": 15608,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Kennen",
        "TFT15_Darius",
        "TFT15_Senna",
        "TFT15_Akali",
        "TFT15_JarvanIV",
        "TFT15_KSante",
        "TFT15_Ryze"
      ],
      "carryId": "TFT15_Akali",
      "threeStar": [],
      "carryItems": [
        "Leviathan",
        "Quicksilver",
        "JeweledGauntlet"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15akali-5435dda9",
      "name": "아칼리 · 라이즈 · 다리우스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.9,
      "games": 298,
      "units": [
        "TFT15_Kennen",
        "TFT15_KaiSa",
        "TFT15_Kobuko",
        "TFT15_Darius",
        "TFT15_Udyr",
        "TFT15_Yasuo",
        "TFT15_Akali",
        "TFT15_Ryze"
      ],
      "carryId": "TFT15_Akali",
      "threeStar": [],
      "carryItems": [
        "Leviathan",
        "Quicksilver",
        "JeweledGauntlet"
      ],
      "tankId": "TFT15_Udyr",
      "tankItems": [
        "GargoyleStoneplate",
        "SpectralGauntlet"
      ]
    },
    {
      "id": "s15-tft15zyra-6d53b9c0",
      "name": "자이라 · 브라움 · 바루스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5,
      "games": 1283,
      "units": [
        "TFT15_Gnar",
        "TFT15_Janna",
        "TFT15_Swain",
        "TFT15_JarvanIV",
        "TFT15_KSante",
        "TFT15_Braum",
        "TFT15_Varus",
        "TFT15_Zyra"
      ],
      "carryId": "TFT15_Zyra",
      "threeStar": [],
      "carryItems": [
        "JeweledGauntlet",
        "SpearOfShojin",
        "BlueBuff"
      ],
      "tankId": "TFT15_Braum",
      "tankItems": [
        "FrozenHeart",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15shen-9de983fd",
      "name": "쉔 · 레오나 · 스웨인",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 7,
      "avgPlace": 5.09,
      "games": 2949,
      "units": [
        "TFT15_Garen",
        "TFT15_Rell",
        "TFT15_Shen",
        "TFT15_Xayah",
        "TFT15_XinZhao",
        "TFT15_Swain",
        "TFT15_Yasuo",
        "TFT15_Leona"
      ],
      "carryId": "TFT15_Shen",
      "threeStar": [
        "TFT15_Garen",
        "TFT15_Rell",
        "TFT15_Shen",
        "TFT15_Xayah",
        "TFT15_XinZhao",
        "TFT15_Swain",
        "TFT15_Yasuo"
      ],
      "carryItems": [
        "ThiefsGloves",
        "GargoyleStoneplate",
        "RedBuff"
      ],
      "tankId": "TFT15_Leona",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15ryze-80d3b10d",
      "name": "라이즈 · 크산테 · 니코",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.22,
      "games": 1478,
      "units": [
        "TFT15_Kennen",
        "TFT15_Malphite",
        "TFT15_Janna",
        "TFT15_Rakan",
        "TFT15_Ahri",
        "TFT15_Neeko",
        "TFT15_KSante",
        "TFT15_Ryze"
      ],
      "carryId": "TFT15_Ryze",
      "threeStar": [],
      "carryItems": [
        "StatikkShiv",
        "ArchangelsStaff",
        "Morellonomicon"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15twistedfate-cd7255be-15juggernautemblemitem",
      "name": "전쟁기계 상징 · 트위스티드 페이트",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.23,
      "games": 716,
      "units": [
        "TFT15_Naafiri",
        "TFT15_DrMundo",
        "TFT15_Vi",
        "TFT15_Udyr",
        "TFT15_Sett",
        "TFT15_Braum",
        "TFT15_TwistedFate",
        "TFT15_Zyra"
      ],
      "carryId": "TFT15_TwistedFate",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Braum",
      "tankItems": [
        "FrozenHeart",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15JuggernautEmblemItem",
          "games": 716,
          "avgPlace": 5.23
        }
      ]
    },
    {
      "id": "s15-tft15ashe-ee3834f4",
      "name": "애쉬 · 자이라 · 자르반 4세",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.29,
      "games": 29059,
      "units": [
        "TFT15_Janna",
        "TFT15_Vi",
        "TFT15_Swain",
        "TFT15_Udyr",
        "TFT15_Ashe",
        "TFT15_JarvanIV",
        "TFT15_KSante",
        "TFT15_Zyra"
      ],
      "carryId": "TFT15_Ashe",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "InfinityEdge"
      ],
      "tankId": "TFT15_KSante",
      "tankItems": [
        "WarmogsArmor",
        "GargoyleStoneplate"
      ]
    },
    {
      "id": "s15-tft15volibear-a2061042",
      "name": "볼리베어 · 세트 · 우디르",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.39,
      "games": 2467,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Gnar",
        "TFT15_Naafiri",
        "TFT15_DrMundo",
        "TFT15_Vi",
        "TFT15_Udyr",
        "TFT15_Sett",
        "TFT15_Volibear"
      ],
      "carryId": "TFT15_Volibear",
      "threeStar": [],
      "carryItems": [
        "Bloodthirster",
        "SteraksGage",
        "TitansResolve"
      ],
      "tankId": "TFT15_Sett",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15ashe-ce33c1d2",
      "name": "애쉬 · 자르반 4세 · 비에고",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.42,
      "games": 2434,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Kayle",
        "TFT15_Gangplank",
        "TFT15_KaiSa",
        "TFT15_Udyr",
        "TFT15_Viego",
        "TFT15_Ashe",
        "TFT15_JarvanIV"
      ],
      "carryId": "TFT15_Ashe",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "InfinityEdge"
      ],
      "tankId": "TFT15_Udyr",
      "tankItems": [
        "GargoyleStoneplate",
        "SpectralGauntlet"
      ]
    },
    {
      "id": "s15-tft15twistedfate-658c1530",
      "name": "트위스티드 페이트 · 세라핀 · 브라움",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.99,
      "games": 306,
      "units": [
        "TFT15_Garen",
        "TFT15_Rell",
        "TFT15_Shen",
        "TFT15_XinZhao",
        "TFT15_Swain",
        "TFT15_Braum",
        "TFT15_Seraphine",
        "TFT15_TwistedFate"
      ],
      "carryId": "TFT15_TwistedFate",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "MadredsBloodrazor"
      ],
      "tankId": "TFT15_Braum",
      "tankItems": [
        "FrozenHeart",
        "WarmogsArmor"
      ]
    },
    {
      "id": "s15-tft15ashe-1a18e96f-15crystalroseemblemitem",
      "name": "수정 갬빗 상징 · 애쉬",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 6.2,
      "games": 66,
      "units": [
        "TFT15_Syndra",
        "TFT15_Janna",
        "TFT15_Vi",
        "TFT15_Swain",
        "TFT15_Udyr",
        "TFT15_Ashe",
        "TFT15_Leona",
        "TFT15_Zyra"
      ],
      "carryId": "TFT15_Ashe",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "InfinityEdge"
      ],
      "tankId": "TFT15_Leona",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "15CrystalRoseEmblemItem",
          "games": 66,
          "avgPlace": 6.2
        }
      ]
    },
    {
      "id": "s15-tft15ashe-f0845cad",
      "name": "애쉬 · 자이라 · 세트",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 6.33,
      "games": 498,
      "units": [
        "TFT15_Aatrox",
        "TFT15_Naafiri",
        "TFT15_DrMundo",
        "TFT15_Vi",
        "TFT15_Udyr",
        "TFT15_Ashe",
        "TFT15_Sett",
        "TFT15_Zyra"
      ],
      "carryId": "TFT15_Ashe",
      "threeStar": [],
      "carryItems": [
        "GuinsoosRageblade",
        "RunaansHurricane",
        "InfinityEdge"
      ],
      "tankId": "TFT15_Sett",
      "tankItems": [
        "GargoyleStoneplate",
        "WarmogsArmor"
      ]
    }
  ],
  "emblems": [
    {
      "id": "15ChallengerEmblemItem",
      "name": "결투가 상징",
      "icon": "",
      "games": 2946,
      "avgPlace": 4.59,
      "compId": "s15-tft15ashe-ee3834f4-15challengeremblemitem"
    },
    {
      "id": "15SpellslingerEmblemItem",
      "name": "마법사 상징",
      "icon": "",
      "games": 1525,
      "avgPlace": 3.6,
      "compId": "s15-tft15karma-9ac9acb7-15spellslingeremblemitem"
    },
    {
      "id": "15StarGuardianEmblemItem",
      "name": "별 수호자 상징",
      "icon": "",
      "games": 1907,
      "avgPlace": 4.43,
      "compId": "s15-tft15jinx-49276c4a-15starguardianemblemitem"
    },
    {
      "id": "15ProtectorEmblemItem",
      "name": "봉쇄자 상징",
      "icon": "",
      "games": 546,
      "avgPlace": 3.09,
      "compId": "s15-tft15yuumi-f70e50f5-15protectoremblemitem"
    },
    {
      "id": "15SoulFighterEmblemItem",
      "name": "소울 파이터 상징",
      "icon": "",
      "games": 20331,
      "avgPlace": 3.61,
      "compId": "s15-tft15samira-b190a46f-15soulfighteremblemitem"
    },
    {
      "id": "15CrystalRoseEmblemItem",
      "name": "수정 갬빗 상징",
      "icon": "",
      "games": 66,
      "avgPlace": 6.2,
      "compId": "s15-tft15ashe-1a18e96f-15crystalroseemblemitem"
    },
    {
      "id": "15SupremeCellsEmblemItem",
      "name": "슈프림 셀 상징",
      "icon": "",
      "games": 3317,
      "avgPlace": 4.69,
      "compId": "s15-tft15akali-0b5247ff-15supremecellsemblemitem"
    },
    {
      "id": "15ProdigyEmblemItem",
      "name": "신동 상징",
      "icon": "",
      "games": 7992,
      "avgPlace": 4.12,
      "compId": "s15-tft15malzahar-bc530d0d-15prodigyemblemitem"
    },
    {
      "id": "15EmpyreanEmblemItem",
      "name": "악령 상징",
      "icon": "",
      "games": 1001,
      "avgPlace": 3.37,
      "compId": "s15-tft15zyra-610be1ee-15empyreanemblemitem"
    },
    {
      "id": "15BastionEmblemItem",
      "name": "요새 상징",
      "icon": "",
      "games": 1078,
      "avgPlace": 3.95,
      "compId": "s15-tft15twistedfate-8751ad2b-15bastionemblemitem"
    },
    {
      "id": "15EdgelordEmblemItem",
      "name": "이단아 상징",
      "icon": "",
      "games": 572,
      "avgPlace": 3.5,
      "compId": "s15-tft15samira-52ac2c47-15edgelordemblemitem"
    },
    {
      "id": "15SniperEmblemItem",
      "name": "저격수 상징",
      "icon": "",
      "games": 335,
      "avgPlace": 3.23,
      "compId": "s15-tft15yuumi-f2c82d55-15sniperemblemitem"
    },
    {
      "id": "15JuggernautEmblemItem",
      "name": "전쟁기계 상징",
      "icon": "",
      "games": 716,
      "avgPlace": 5.23,
      "compId": "s15-tft15twistedfate-cd7255be-15juggernautemblemitem"
    },
    {
      "id": "15BattleAcademiaEmblemItem",
      "name": "전투사관학교 상징",
      "icon": "",
      "games": 1819,
      "avgPlace": 3.99,
      "compId": "s15-tft15yuumi-0b9d1aed-15battleacademiaemblemitem"
    },
    {
      "id": "15ShotcallerEmblemItem",
      "name": "책략가 상징",
      "icon": "",
      "games": 7738,
      "avgPlace": 3.56,
      "compId": "s15-tft15twistedfate-866d9d17-15shotcalleremblemitem"
    },
    {
      "id": "15DestroyerEmblemItem",
      "name": "처형자 상징",
      "icon": "",
      "games": 3743,
      "avgPlace": 3.96,
      "compId": "s15-tft15yuumi-f70e50f5-15destroyeremblemitem"
    },
    {
      "id": "15RingKingsEmblemItem",
      "name": "프로레슬러 상징",
      "icon": "",
      "games": 589,
      "avgPlace": 3.44,
      "compId": "s15-tft15karma-eb12d380-15ringkingsemblemitem"
    },
    {
      "id": "15HeavyweightEmblemItem",
      "name": "헤비급 상징",
      "icon": "",
      "games": 30062,
      "avgPlace": 4.09
    }
  ],
  "emblemHolders": {
    "15ChallengerEmblemItem": [
      {
        "unitId": "TFT15_Zyra",
        "count": 23973,
        "place": 3.31
      },
      {
        "unitId": "TFT15_Janna",
        "count": 10768,
        "place": 3.51
      },
      {
        "unitId": "TFT15_TwistedFate",
        "count": 10050,
        "place": 2.97
      },
      {
        "unitId": "TFT15_Braum",
        "count": 6189,
        "place": 3.1
      },
      {
        "unitId": "TFT15_LeeSin",
        "count": 4248,
        "place": 3.39
      },
      {
        "unitId": "TFT15_Vi",
        "count": 2299,
        "place": 3.22
      },
      {
        "unitId": "TFT15_JarvanIV",
        "count": 1836,
        "place": 3.63
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 1772,
        "place": 4.46
      },
      {
        "unitId": "TFT15_KSante",
        "count": 1533,
        "place": 3.89
      },
      {
        "unitId": "TFT15_Swain",
        "count": 970,
        "place": 3.16
      },
      {
        "unitId": "TFT15_Varus",
        "count": 968,
        "place": 3.36
      },
      {
        "unitId": "TFT15_Yone",
        "count": 882,
        "place": 3.59
      },
      {
        "unitId": "TFT15_Volibear",
        "count": 871,
        "place": 4.05
      },
      {
        "unitId": "TFT15_Gwen",
        "count": 734,
        "place": 3.54
      },
      {
        "unitId": "TFT15_Ryze",
        "count": 621,
        "place": 3.49
      },
      {
        "unitId": "TFT15_Sett",
        "count": 613,
        "place": 4.46
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 464,
        "place": 5.34
      },
      {
        "unitId": "TFT15_Senna",
        "count": 428,
        "place": 3.86
      },
      {
        "unitId": "TFT15_Samira",
        "count": 407,
        "place": 4.09
      },
      {
        "unitId": "TFT15_Akali",
        "count": 219,
        "place": 4.25
      },
      {
        "unitId": "TFT15_Naafiri",
        "count": 193,
        "place": 4.53
      },
      {
        "unitId": "TFT15_Jhin",
        "count": 118,
        "place": 4.66
      },
      {
        "unitId": "TFT15_Lucian",
        "count": 116,
        "place": 4.51
      },
      {
        "unitId": "TFT15_Lux",
        "count": 112,
        "place": 3.72
      },
      {
        "unitId": "TFT15_Kalista",
        "count": 77,
        "place": 3.94
      },
      {
        "unitId": "TFT15_Gnar",
        "count": 76,
        "place": 4.96
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 51,
        "place": 4.22
      }
    ],
    "15SpellslingerEmblemItem": [
      {
        "unitId": "TFT15_Ryze",
        "count": 3267,
        "place": 4.11
      },
      {
        "unitId": "TFT15_Zyra",
        "count": 1958,
        "place": 3.69
      },
      {
        "unitId": "TFT15_JarvanIV",
        "count": 1251,
        "place": 4.75
      },
      {
        "unitId": "TFT15_Seraphine",
        "count": 710,
        "place": 4.36
      },
      {
        "unitId": "TFT15_Janna",
        "count": 665,
        "place": 4.28
      },
      {
        "unitId": "TFT15_Senna",
        "count": 551,
        "place": 4.33
      },
      {
        "unitId": "TFT15_Viego",
        "count": 469,
        "place": 4.26
      },
      {
        "unitId": "TFT15_Neeko",
        "count": 328,
        "place": 4.8
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 314,
        "place": 4.82
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 285,
        "place": 4.56
      },
      {
        "unitId": "TFT15_Akali",
        "count": 208,
        "place": 4.27
      },
      {
        "unitId": "TFT15_XinZhao",
        "count": 177,
        "place": 4.75
      },
      {
        "unitId": "TFT15_Rell",
        "count": 161,
        "place": 5.26
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 59,
        "place": 4.69
      },
      {
        "unitId": "TFT15_Kalista",
        "count": 48,
        "place": 4.52
      }
    ],
    "15StarGuardianEmblemItem": [
      {
        "unitId": "TFT15_KSante",
        "count": 10764,
        "place": 4.45
      },
      {
        "unitId": "TFT15_Kobuko",
        "count": 4868,
        "place": 4.53
      },
      {
        "unitId": "TFT15_Braum",
        "count": 4433,
        "place": 3.81
      },
      {
        "unitId": "TFT15_Varus",
        "count": 3838,
        "place": 4.21
      },
      {
        "unitId": "TFT15_Swain",
        "count": 2669,
        "place": 4.6
      },
      {
        "unitId": "TFT15_Volibear",
        "count": 1189,
        "place": 4.44
      },
      {
        "unitId": "TFT15_Leona",
        "count": 1019,
        "place": 4.35
      },
      {
        "unitId": "TFT15_Zyra",
        "count": 1009,
        "place": 3.87
      },
      {
        "unitId": "TFT15_Malzahar",
        "count": 576,
        "place": 4.36
      },
      {
        "unitId": "TFT15_Janna",
        "count": 452,
        "place": 4.27
      },
      {
        "unitId": "TFT15_Yuumi",
        "count": 378,
        "place": 4.48
      },
      {
        "unitId": "TFT15_Shen",
        "count": 355,
        "place": 4.88
      },
      {
        "unitId": "TFT15_Rakan",
        "count": 315,
        "place": 4.33
      },
      {
        "unitId": "TFT15_XinZhao",
        "count": 232,
        "place": 4.63
      },
      {
        "unitId": "TFT15_Kennen",
        "count": 200,
        "place": 5.03
      },
      {
        "unitId": "TFT15_Garen",
        "count": 174,
        "place": 4.54
      },
      {
        "unitId": "TFT15_Zac",
        "count": 148,
        "place": 4.01
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 137,
        "place": 4.36
      },
      {
        "unitId": "TFT15_Lux",
        "count": 106,
        "place": 4.21
      },
      {
        "unitId": "TFT15_Gnar",
        "count": 96,
        "place": 4.36
      },
      {
        "unitId": "TFT15_Jhin",
        "count": 90,
        "place": 5.44
      }
    ],
    "15ProtectorEmblemItem": [
      {
        "unitId": "TFT15_JarvanIV",
        "count": 1787,
        "place": 3.71
      },
      {
        "unitId": "TFT15_Poppy",
        "count": 975,
        "place": 4.09
      },
      {
        "unitId": "TFT15_Leona",
        "count": 929,
        "place": 3.33
      },
      {
        "unitId": "TFT15_Swain",
        "count": 831,
        "place": 4.12
      },
      {
        "unitId": "TFT15_Udyr",
        "count": 721,
        "place": 3.94
      },
      {
        "unitId": "TFT15_Shen",
        "count": 704,
        "place": 3.97
      },
      {
        "unitId": "TFT15_Kobuko",
        "count": 376,
        "place": 3.99
      },
      {
        "unitId": "TFT15_Garen",
        "count": 366,
        "place": 3.6
      },
      {
        "unitId": "TFT15_Vi",
        "count": 322,
        "place": 3.77
      },
      {
        "unitId": "TFT15_Rell",
        "count": 272,
        "place": 4.39
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 231,
        "place": 4.34
      },
      {
        "unitId": "TFT15_Akali",
        "count": 227,
        "place": 4.06
      },
      {
        "unitId": "TFT15_Yasuo",
        "count": 210,
        "place": 4.59
      },
      {
        "unitId": "TFT15_Zac",
        "count": 200,
        "place": 3.84
      }
    ],
    "15SoulFighterEmblemItem": [
      {
        "unitId": "TFT15_Volibear",
        "count": 23232,
        "place": 3.93
      },
      {
        "unitId": "TFT15_Braum",
        "count": 6455,
        "place": 3.47
      },
      {
        "unitId": "TFT15_LeeSin",
        "count": 4895,
        "place": 3.39
      },
      {
        "unitId": "TFT15_Yone",
        "count": 4445,
        "place": 3.47
      },
      {
        "unitId": "TFT15_Udyr",
        "count": 3406,
        "place": 3.95
      },
      {
        "unitId": "TFT15_Shen",
        "count": 921,
        "place": 4.52
      },
      {
        "unitId": "TFT15_Yasuo",
        "count": 748,
        "place": 4.31
      },
      {
        "unitId": "TFT15_Swain",
        "count": 599,
        "place": 4.46
      },
      {
        "unitId": "TFT15_DrMundo",
        "count": 233,
        "place": 4.64
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 182,
        "place": 4.53
      },
      {
        "unitId": "TFT15_Rell",
        "count": 86,
        "place": 4.66
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 52,
        "place": 4.21
      }
    ],
    "15CrystalRoseEmblemItem": [
      {
        "unitId": "TFT15_Braum",
        "count": 17784,
        "place": 4.15
      },
      {
        "unitId": "TFT15_JarvanIV",
        "count": 17147,
        "place": 4.86
      },
      {
        "unitId": "TFT15_KSante",
        "count": 16894,
        "place": 5.02
      },
      {
        "unitId": "TFT15_Udyr",
        "count": 15796,
        "place": 5.21
      },
      {
        "unitId": "TFT15_LeeSin",
        "count": 11840,
        "place": 4.24
      },
      {
        "unitId": "TFT15_Sett",
        "count": 3319,
        "place": 5.17
      },
      {
        "unitId": "TFT15_TwistedFate",
        "count": 2193,
        "place": 4.61
      },
      {
        "unitId": "TFT15_Leona",
        "count": 1545,
        "place": 5.8
      },
      {
        "unitId": "TFT15_DrMundo",
        "count": 975,
        "place": 4.98
      },
      {
        "unitId": "TFT15_Rell",
        "count": 739,
        "place": 6.17
      },
      {
        "unitId": "TFT15_Ryze",
        "count": 549,
        "place": 4.55
      },
      {
        "unitId": "TFT15_Naafiri",
        "count": 381,
        "place": 5.06
      },
      {
        "unitId": "TFT15_Neeko",
        "count": 373,
        "place": 5.7
      },
      {
        "unitId": "TFT15_Shen",
        "count": 372,
        "place": 5.07
      },
      {
        "unitId": "TFT15_Varus",
        "count": 321,
        "place": 4.62
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 317,
        "place": 5.45
      },
      {
        "unitId": "TFT15_XinZhao",
        "count": 291,
        "place": 4.92
      },
      {
        "unitId": "TFT15_Garen",
        "count": 181,
        "place": 5.24
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 59,
        "place": 5.05
      }
    ],
    "15SupremeCellsEmblemItem": [
      {
        "unitId": "TFT15_Ryze",
        "count": 5892,
        "place": 3.98
      },
      {
        "unitId": "TFT15_LeeSin",
        "count": 2390,
        "place": 3.46
      },
      {
        "unitId": "TFT15_Jayce",
        "count": 1539,
        "place": 3.83
      },
      {
        "unitId": "TFT15_Udyr",
        "count": 1319,
        "place": 4.94
      },
      {
        "unitId": "TFT15_KSante",
        "count": 943,
        "place": 4.45
      },
      {
        "unitId": "TFT15_Malzahar",
        "count": 798,
        "place": 4.16
      },
      {
        "unitId": "TFT15_Senna",
        "count": 681,
        "place": 4.22
      },
      {
        "unitId": "TFT15_Poppy",
        "count": 624,
        "place": 3.95
      },
      {
        "unitId": "TFT15_Kobuko",
        "count": 497,
        "place": 4.04
      },
      {
        "unitId": "TFT15_Janna",
        "count": 466,
        "place": 4.41
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 427,
        "place": 4.63
      },
      {
        "unitId": "TFT15_Karma",
        "count": 211,
        "place": 4.05
      },
      {
        "unitId": "TFT15_Yasuo",
        "count": 168,
        "place": 4.6
      },
      {
        "unitId": "TFT15_Zac",
        "count": 155,
        "place": 4
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 146,
        "place": 4.4
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 79,
        "place": 4.22
      },
      {
        "unitId": "TFT15_Lux",
        "count": 76,
        "place": 4.47
      },
      {
        "unitId": "TFT15_Kalista",
        "count": 42,
        "place": 4.55
      }
    ],
    "15ProdigyEmblemItem": [
      {
        "unitId": "TFT15_Leona",
        "count": 4255,
        "place": 4.39
      },
      {
        "unitId": "TFT15_Zyra",
        "count": 3132,
        "place": 3.6
      },
      {
        "unitId": "TFT15_KSante",
        "count": 2840,
        "place": 4.31
      },
      {
        "unitId": "TFT15_Rakan",
        "count": 1872,
        "place": 4.37
      },
      {
        "unitId": "TFT15_Garen",
        "count": 1416,
        "place": 4.43
      },
      {
        "unitId": "TFT15_Neeko",
        "count": 1274,
        "place": 3.52
      },
      {
        "unitId": "TFT15_Poppy",
        "count": 1233,
        "place": 3.98
      },
      {
        "unitId": "TFT15_Jayce",
        "count": 1011,
        "place": 4.2
      },
      {
        "unitId": "TFT15_Varus",
        "count": 775,
        "place": 3.58
      },
      {
        "unitId": "TFT15_Janna",
        "count": 763,
        "place": 4.36
      },
      {
        "unitId": "TFT15_Ryze",
        "count": 694,
        "place": 3.5
      },
      {
        "unitId": "TFT15_Kobuko",
        "count": 560,
        "place": 3.99
      },
      {
        "unitId": "TFT15_Ahri",
        "count": 493,
        "place": 4.23
      },
      {
        "unitId": "TFT15_Caitlyn",
        "count": 492,
        "place": 4.35
      },
      {
        "unitId": "TFT15_Swain",
        "count": 478,
        "place": 4.61
      },
      {
        "unitId": "TFT15_Jinx",
        "count": 338,
        "place": 4.58
      },
      {
        "unitId": "TFT15_Zac",
        "count": 231,
        "place": 4.4
      },
      {
        "unitId": "TFT15_Katarina",
        "count": 183,
        "place": 4.51
      },
      {
        "unitId": "TFT15_Rell",
        "count": 168,
        "place": 5.02
      },
      {
        "unitId": "TFT15_Lux",
        "count": 115,
        "place": 4.03
      },
      {
        "unitId": "TFT15_Kalista",
        "count": 31,
        "place": 4.06
      }
    ],
    "15EmpyreanEmblemItem": [
      {
        "unitId": "TFT15_Udyr",
        "count": 4172,
        "place": 5.14
      },
      {
        "unitId": "TFT15_Poppy",
        "count": 2312,
        "place": 4.61
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 2146,
        "place": 5.32
      },
      {
        "unitId": "TFT15_Jinx",
        "count": 1095,
        "place": 4.46
      },
      {
        "unitId": "TFT15_Zyra",
        "count": 1034,
        "place": 3.58
      },
      {
        "unitId": "TFT15_Neeko",
        "count": 958,
        "place": 4.58
      },
      {
        "unitId": "TFT15_Darius",
        "count": 870,
        "place": 4.6
      },
      {
        "unitId": "TFT15_Kobuko",
        "count": 855,
        "place": 5.11
      },
      {
        "unitId": "TFT15_Seraphine",
        "count": 686,
        "place": 3.99
      },
      {
        "unitId": "TFT15_Sett",
        "count": 585,
        "place": 4.14
      },
      {
        "unitId": "TFT15_Jayce",
        "count": 523,
        "place": 4.11
      },
      {
        "unitId": "TFT15_Vi",
        "count": 309,
        "place": 4.36
      },
      {
        "unitId": "TFT15_Ryze",
        "count": 308,
        "place": 3.92
      },
      {
        "unitId": "TFT15_DrMundo",
        "count": 233,
        "place": 5.18
      },
      {
        "unitId": "TFT15_Rakan",
        "count": 181,
        "place": 4.56
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 160,
        "place": 4.59
      },
      {
        "unitId": "TFT15_Naafiri",
        "count": 157,
        "place": 4.55
      },
      {
        "unitId": "TFT15_Kennen",
        "count": 125,
        "place": 4.1
      },
      {
        "unitId": "TFT15_Rell",
        "count": 111,
        "place": 4.73
      },
      {
        "unitId": "TFT15_Gnar",
        "count": 90,
        "place": 4.69
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 71,
        "place": 4.2
      }
    ],
    "15BastionEmblemItem": [
      {
        "unitId": "TFT15_Yasuo",
        "count": 5231,
        "place": 4.31
      },
      {
        "unitId": "TFT15_Seraphine",
        "count": 3244,
        "place": 4.78
      },
      {
        "unitId": "TFT15_Volibear",
        "count": 3225,
        "place": 4.14
      },
      {
        "unitId": "TFT15_KSante",
        "count": 2067,
        "place": 4.41
      },
      {
        "unitId": "TFT15_Sett",
        "count": 1850,
        "place": 3.67
      },
      {
        "unitId": "TFT15_JarvanIV",
        "count": 1755,
        "place": 3.99
      },
      {
        "unitId": "TFT15_Gwen",
        "count": 1738,
        "place": 4.67
      },
      {
        "unitId": "TFT15_Yone",
        "count": 1587,
        "place": 4.09
      },
      {
        "unitId": "TFT15_Zyra",
        "count": 1415,
        "place": 4.29
      },
      {
        "unitId": "TFT15_TwistedFate",
        "count": 1253,
        "place": 4.58
      },
      {
        "unitId": "TFT15_Poppy",
        "count": 1209,
        "place": 4.58
      },
      {
        "unitId": "TFT15_Udyr",
        "count": 1116,
        "place": 3.87
      },
      {
        "unitId": "TFT15_Rakan",
        "count": 847,
        "place": 4.22
      },
      {
        "unitId": "TFT15_Vi",
        "count": 823,
        "place": 4.48
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 714,
        "place": 5.26
      },
      {
        "unitId": "TFT15_Malphite",
        "count": 553,
        "place": 4.57
      },
      {
        "unitId": "TFT15_Neeko",
        "count": 484,
        "place": 4.52
      },
      {
        "unitId": "TFT15_Yuumi",
        "count": 404,
        "place": 4.86
      },
      {
        "unitId": "TFT15_DrMundo",
        "count": 363,
        "place": 4.2
      },
      {
        "unitId": "TFT15_Kobuko",
        "count": 240,
        "place": 4.26
      },
      {
        "unitId": "TFT15_Naafiri",
        "count": 236,
        "place": 3.69
      },
      {
        "unitId": "TFT15_Xayah",
        "count": 233,
        "place": 5.34
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 184,
        "place": 4.64
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 147,
        "place": 5.12
      },
      {
        "unitId": "TFT15_Gnar",
        "count": 133,
        "place": 4.68
      },
      {
        "unitId": "TFT15_Kennen",
        "count": 109,
        "place": 5.17
      },
      {
        "unitId": "TFT15_Jhin",
        "count": 85,
        "place": 4.41
      },
      {
        "unitId": "TFT15_Caitlyn",
        "count": 81,
        "place": 4.95
      }
    ],
    "15EdgelordEmblemItem": [
      {
        "unitId": "TFT15_Braum",
        "count": 3627,
        "place": 3.65
      },
      {
        "unitId": "TFT15_Gwen",
        "count": 2110,
        "place": 4.02
      },
      {
        "unitId": "TFT15_XinZhao",
        "count": 1165,
        "place": 4.63
      },
      {
        "unitId": "TFT15_Sett",
        "count": 899,
        "place": 4.64
      },
      {
        "unitId": "TFT15_Naafiri",
        "count": 791,
        "place": 4.4
      },
      {
        "unitId": "TFT15_Senna",
        "count": 769,
        "place": 3.76
      },
      {
        "unitId": "TFT15_Kalista",
        "count": 365,
        "place": 4.77
      },
      {
        "unitId": "TFT15_Jinx",
        "count": 359,
        "place": 4.52
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 350,
        "place": 4.33
      },
      {
        "unitId": "TFT15_Gangplank",
        "count": 346,
        "place": 4.47
      },
      {
        "unitId": "TFT15_DrMundo",
        "count": 265,
        "place": 5.44
      },
      {
        "unitId": "TFT15_Lux",
        "count": 229,
        "place": 4.35
      },
      {
        "unitId": "TFT15_Gnar",
        "count": 172,
        "place": 5.42
      },
      {
        "unitId": "TFT15_Sivir",
        "count": 169,
        "place": 4.46
      },
      {
        "unitId": "TFT15_Rell",
        "count": 165,
        "place": 5.35
      },
      {
        "unitId": "TFT15_Lucian",
        "count": 106,
        "place": 4.66
      }
    ],
    "15SniperEmblemItem": [
      {
        "unitId": "TFT15_Seraphine",
        "count": 1425,
        "place": 3.71
      },
      {
        "unitId": "TFT15_Volibear",
        "count": 1366,
        "place": 4.11
      },
      {
        "unitId": "TFT15_TwistedFate",
        "count": 1011,
        "place": 3.79
      },
      {
        "unitId": "TFT15_Xayah",
        "count": 576,
        "place": 4.3
      },
      {
        "unitId": "TFT15_Yuumi",
        "count": 522,
        "place": 3.64
      },
      {
        "unitId": "TFT15_Gwen",
        "count": 521,
        "place": 3.75
      },
      {
        "unitId": "TFT15_Janna",
        "count": 473,
        "place": 4.31
      },
      {
        "unitId": "TFT15_Kayle",
        "count": 355,
        "place": 3.85
      },
      {
        "unitId": "TFT15_Ziggs",
        "count": 350,
        "place": 4.2
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 239,
        "place": 4.79
      },
      {
        "unitId": "TFT15_Ahri",
        "count": 226,
        "place": 4.31
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 171,
        "place": 3.75
      },
      {
        "unitId": "TFT15_Kalista",
        "count": 28,
        "place": 4.79
      }
    ],
    "15JuggernautEmblemItem": [
      {
        "unitId": "TFT15_Braum",
        "count": 15327,
        "place": 3.91
      },
      {
        "unitId": "TFT15_Swain",
        "count": 2678,
        "place": 4.85
      },
      {
        "unitId": "TFT15_Volibear",
        "count": 2418,
        "place": 4.74
      },
      {
        "unitId": "TFT15_KSante",
        "count": 1955,
        "place": 4.39
      },
      {
        "unitId": "TFT15_Zac",
        "count": 1671,
        "place": 4.6
      },
      {
        "unitId": "TFT15_JarvanIV",
        "count": 1667,
        "place": 4.11
      },
      {
        "unitId": "TFT15_Zyra",
        "count": 1105,
        "place": 5.1
      },
      {
        "unitId": "TFT15_Yone",
        "count": 1007,
        "place": 4.13
      },
      {
        "unitId": "TFT15_Gwen",
        "count": 876,
        "place": 4.28
      },
      {
        "unitId": "TFT15_XinZhao",
        "count": 710,
        "place": 3.91
      },
      {
        "unitId": "TFT15_Viego",
        "count": 599,
        "place": 4.33
      },
      {
        "unitId": "TFT15_Poppy",
        "count": 547,
        "place": 4.78
      },
      {
        "unitId": "TFT15_Gnar",
        "count": 460,
        "place": 5.92
      },
      {
        "unitId": "TFT15_Leona",
        "count": 379,
        "place": 4.5
      },
      {
        "unitId": "TFT15_Janna",
        "count": 323,
        "place": 4.56
      },
      {
        "unitId": "TFT15_Ashe",
        "count": 312,
        "place": 5.84
      },
      {
        "unitId": "TFT15_Gangplank",
        "count": 260,
        "place": 4.45
      },
      {
        "unitId": "TFT15_Kobuko",
        "count": 233,
        "place": 4.63
      },
      {
        "unitId": "TFT15_Jhin",
        "count": 135,
        "place": 6.09
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 103,
        "place": 4.86
      },
      {
        "unitId": "TFT15_Rell",
        "count": 102,
        "place": 5.28
      },
      {
        "unitId": "TFT15_Lucian",
        "count": 74,
        "place": 4.69
      }
    ],
    "15BattleAcademiaEmblemItem": [
      {
        "unitId": "TFT15_Ryze",
        "count": 5148,
        "place": 4.07
      },
      {
        "unitId": "TFT15_Seraphine",
        "count": 2757,
        "place": 3.54
      },
      {
        "unitId": "TFT15_Malzahar",
        "count": 2022,
        "place": 4.45
      },
      {
        "unitId": "TFT15_KSante",
        "count": 1968,
        "place": 4.09
      },
      {
        "unitId": "TFT15_Kobuko",
        "count": 1590,
        "place": 4.38
      },
      {
        "unitId": "TFT15_Akali",
        "count": 969,
        "place": 4.2
      },
      {
        "unitId": "TFT15_Poppy",
        "count": 584,
        "place": 3.87
      },
      {
        "unitId": "TFT15_Varus",
        "count": 489,
        "place": 3.78
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 398,
        "place": 4.8
      },
      {
        "unitId": "TFT15_Janna",
        "count": 383,
        "place": 4.29
      },
      {
        "unitId": "TFT15_Jinx",
        "count": 332,
        "place": 4.18
      },
      {
        "unitId": "TFT15_Rell",
        "count": 241,
        "place": 5.26
      },
      {
        "unitId": "TFT15_Kalista",
        "count": 239,
        "place": 6.22
      },
      {
        "unitId": "TFT15_Senna",
        "count": 238,
        "place": 4.99
      },
      {
        "unitId": "TFT15_XinZhao",
        "count": 206,
        "place": 4.53
      },
      {
        "unitId": "TFT15_Jhin",
        "count": 58,
        "place": 4.91
      }
    ],
    "15ShotcallerEmblemItem": [
      {
        "unitId": "TFT15_Swain",
        "count": 14797,
        "place": 3.25
      },
      {
        "unitId": "TFT15_Braum",
        "count": 11032,
        "place": 2.75
      },
      {
        "unitId": "TFT15_Udyr",
        "count": 10940,
        "place": 3.36
      },
      {
        "unitId": "TFT15_KSante",
        "count": 8369,
        "place": 3.46
      },
      {
        "unitId": "TFT15_Vi",
        "count": 7617,
        "place": 2.84
      },
      {
        "unitId": "TFT15_Zyra",
        "count": 6617,
        "place": 2.99
      },
      {
        "unitId": "TFT15_Shen",
        "count": 5575,
        "place": 4.12
      },
      {
        "unitId": "TFT15_LeeSin",
        "count": 4680,
        "place": 2.86
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 2735,
        "place": 3.4
      },
      {
        "unitId": "TFT15_Sivir",
        "count": 2471,
        "place": 4.36
      },
      {
        "unitId": "TFT15_TwistedFate",
        "count": 2252,
        "place": 3.05
      },
      {
        "unitId": "TFT15_Malphite",
        "count": 2037,
        "place": 4.35
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 1780,
        "place": 3.98
      },
      {
        "unitId": "TFT15_Sett",
        "count": 1382,
        "place": 3.34
      },
      {
        "unitId": "TFT15_Yone",
        "count": 1125,
        "place": 3.38
      },
      {
        "unitId": "TFT15_Senna",
        "count": 1110,
        "place": 3.79
      },
      {
        "unitId": "TFT15_Leona",
        "count": 1009,
        "place": 3.82
      },
      {
        "unitId": "TFT15_Gangplank",
        "count": 936,
        "place": 3.79
      },
      {
        "unitId": "TFT15_Kobuko",
        "count": 933,
        "place": 4.18
      },
      {
        "unitId": "TFT15_Ashe",
        "count": 588,
        "place": 3.19
      },
      {
        "unitId": "TFT15_Rakan",
        "count": 482,
        "place": 4.2
      },
      {
        "unitId": "TFT15_Neeko",
        "count": 473,
        "place": 4.37
      },
      {
        "unitId": "TFT15_Lucian",
        "count": 428,
        "place": 3.79
      },
      {
        "unitId": "TFT15_Kennen",
        "count": 397,
        "place": 3.96
      },
      {
        "unitId": "TFT15_DrMundo",
        "count": 376,
        "place": 3.26
      },
      {
        "unitId": "TFT15_Karma",
        "count": 320,
        "place": 3.73
      },
      {
        "unitId": "TFT15_Garen",
        "count": 257,
        "place": 3.87
      },
      {
        "unitId": "TFT15_XinZhao",
        "count": 248,
        "place": 4.19
      },
      {
        "unitId": "TFT15_Yasuo",
        "count": 241,
        "place": 4.5
      },
      {
        "unitId": "TFT15_Rell",
        "count": 228,
        "place": 4.55
      },
      {
        "unitId": "TFT15_Gnar",
        "count": 184,
        "place": 4.23
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 178,
        "place": 3.27
      },
      {
        "unitId": "TFT15_Naafiri",
        "count": 176,
        "place": 3.61
      },
      {
        "unitId": "TFT15_Lux",
        "count": 155,
        "place": 3.83
      },
      {
        "unitId": "TFT15_Ahri",
        "count": 107,
        "place": 4.07
      },
      {
        "unitId": "TFT15_Jhin",
        "count": 60,
        "place": 4.88
      }
    ],
    "15DestroyerEmblemItem": [
      {
        "unitId": "TFT15_Yuumi",
        "count": 3866,
        "place": 3.69
      },
      {
        "unitId": "TFT15_Darius",
        "count": 3185,
        "place": 4.09
      },
      {
        "unitId": "TFT15_Yone",
        "count": 1212,
        "place": 3.55
      },
      {
        "unitId": "TFT15_Karma",
        "count": 1066,
        "place": 3.99
      },
      {
        "unitId": "TFT15_Janna",
        "count": 718,
        "place": 4.17
      },
      {
        "unitId": "TFT15_Jayce",
        "count": 690,
        "place": 3.98
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 593,
        "place": 4.26
      },
      {
        "unitId": "TFT15_KaiSa",
        "count": 498,
        "place": 4.33
      },
      {
        "unitId": "TFT15_Lucian",
        "count": 478,
        "place": 3.92
      },
      {
        "unitId": "TFT15_Yasuo",
        "count": 467,
        "place": 4.36
      },
      {
        "unitId": "TFT15_Caitlyn",
        "count": 374,
        "place": 4.21
      },
      {
        "unitId": "TFT15_Samira",
        "count": 349,
        "place": 3.82
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 343,
        "place": 4.16
      },
      {
        "unitId": "TFT15_Gangplank",
        "count": 326,
        "place": 4.37
      },
      {
        "unitId": "TFT15_Kennen",
        "count": 171,
        "place": 4.57
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 144,
        "place": 4.56
      },
      {
        "unitId": "TFT15_Sivir",
        "count": 126,
        "place": 4.04
      },
      {
        "unitId": "TFT15_Lux",
        "count": 101,
        "place": 3.93
      }
    ],
    "15RingKingsEmblemItem": [
      {
        "unitId": "TFT15_LeeSin",
        "count": 4240,
        "place": 3.5
      },
      {
        "unitId": "TFT15_Sett",
        "count": 2040,
        "place": 3.97
      },
      {
        "unitId": "TFT15_Yone",
        "count": 1651,
        "place": 3.78
      },
      {
        "unitId": "TFT15_Udyr",
        "count": 1606,
        "place": 4.02
      },
      {
        "unitId": "TFT15_JarvanIV",
        "count": 1285,
        "place": 3.28
      },
      {
        "unitId": "TFT15_Swain",
        "count": 1041,
        "place": 3.46
      },
      {
        "unitId": "TFT15_Vi",
        "count": 850,
        "place": 3.84
      },
      {
        "unitId": "TFT15_Leona",
        "count": 830,
        "place": 3.61
      },
      {
        "unitId": "TFT15_Samira",
        "count": 725,
        "place": 4.5
      },
      {
        "unitId": "TFT15_Poppy",
        "count": 647,
        "place": 4.15
      },
      {
        "unitId": "TFT15_Gwen",
        "count": 628,
        "place": 3.59
      },
      {
        "unitId": "TFT15_Viego",
        "count": 586,
        "place": 3.99
      },
      {
        "unitId": "TFT15_XinZhao",
        "count": 491,
        "place": 3.62
      },
      {
        "unitId": "TFT15_Shen",
        "count": 472,
        "place": 3.94
      },
      {
        "unitId": "TFT15_Yasuo",
        "count": 444,
        "place": 4.62
      },
      {
        "unitId": "TFT15_Naafiri",
        "count": 389,
        "place": 4.29
      },
      {
        "unitId": "TFT15_Jinx",
        "count": 318,
        "place": 4.4
      },
      {
        "unitId": "TFT15_Aatrox",
        "count": 295,
        "place": 4.48
      },
      {
        "unitId": "TFT15_Kobuko",
        "count": 255,
        "place": 4.25
      },
      {
        "unitId": "TFT15_Rell",
        "count": 181,
        "place": 4.27
      },
      {
        "unitId": "TFT15_Neeko",
        "count": 175,
        "place": 4.05
      },
      {
        "unitId": "TFT15_Xayah",
        "count": 105,
        "place": 4.18
      }
    ],
    "15HeavyweightEmblemItem": [
      {
        "unitId": "TFT15_KSante",
        "count": 2787,
        "place": 4.09
      },
      {
        "unitId": "TFT15_Akali",
        "count": 1895,
        "place": 4.17
      },
      {
        "unitId": "TFT15_Malzahar",
        "count": 1738,
        "place": 4.75
      },
      {
        "unitId": "TFT15_Seraphine",
        "count": 1269,
        "place": 3.75
      },
      {
        "unitId": "TFT15_JarvanIV",
        "count": 979,
        "place": 3.75
      },
      {
        "unitId": "TFT15_Udyr",
        "count": 824,
        "place": 4.3
      },
      {
        "unitId": "TFT15_Leona",
        "count": 700,
        "place": 3.6
      },
      {
        "unitId": "TFT15_Syndra",
        "count": 591,
        "place": 4.77
      },
      {
        "unitId": "TFT15_Yuumi",
        "count": 566,
        "place": 4.28
      },
      {
        "unitId": "TFT15_Sett",
        "count": 553,
        "place": 3.85
      },
      {
        "unitId": "TFT15_Neeko",
        "count": 550,
        "place": 4.32
      },
      {
        "unitId": "TFT15_Kennen",
        "count": 411,
        "place": 4.57
      },
      {
        "unitId": "TFT15_Garen",
        "count": 351,
        "place": 3.93
      },
      {
        "unitId": "TFT15_Senna",
        "count": 301,
        "place": 3.83
      },
      {
        "unitId": "TFT15_DrMundo",
        "count": 300,
        "place": 4.58
      },
      {
        "unitId": "TFT15_Rakan",
        "count": 298,
        "place": 3.63
      },
      {
        "unitId": "TFT15_Vi",
        "count": 290,
        "place": 4.28
      },
      {
        "unitId": "TFT15_KaiSa",
        "count": 236,
        "place": 5.03
      },
      {
        "unitId": "TFT15_Gangplank",
        "count": 179,
        "place": 3.69
      },
      {
        "unitId": "TFT15_Rell",
        "count": 171,
        "place": 4.4
      },
      {
        "unitId": "TFT15_XinZhao",
        "count": 145,
        "place": 4.37
      },
      {
        "unitId": "TFT15_Ezreal",
        "count": 119,
        "place": 4.78
      },
      {
        "unitId": "TFT15_Jhin",
        "count": 76,
        "place": 5.18
      }
    ]
  },
  "holders": {
    "s15-tft15yuumi-f70e50f5-15protectoremblemitem": [
      {
        "championId": "TFT15_Janna",
        "traitShare": 2,
        "worstRank": 11,
        "minCount": 5492,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Janna",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 28282,
            "place": 4.37,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 5492,
            "place": 4.7,
            "rank": 11
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 14019,
            "place": 4.36,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Ziggs",
        "traitShare": 1,
        "worstRank": 8,
        "minCount": 15014,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ziggs",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 57734,
            "place": 4.59,
            "rank": 2
          },
          {
            "itemId": "HextechGunblade",
            "count": 15014,
            "place": 4.54,
            "rank": 8
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 39820,
            "place": 4.46,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Malzahar",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 10759,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Malzahar",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 105588,
            "place": 4.32,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 10759,
            "place": 3.07,
            "rank": 10
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 33103,
            "place": 3.3,
            "rank": 5
          }
        ]
      }
    ],
    "s15-tft15yuumi-f2c82d55-15sniperemblemitem": [
      {
        "championId": "TFT15_Janna",
        "traitShare": 1,
        "worstRank": 11,
        "minCount": 5492,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Janna",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 28282,
            "place": 4.37,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 5492,
            "place": 4.7,
            "rank": 11
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 14019,
            "place": 4.36,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Malzahar",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 10759,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Malzahar",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 105588,
            "place": 4.32,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 10759,
            "place": 3.07,
            "rank": 10
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 33103,
            "place": 3.3,
            "rank": 5
          }
        ]
      }
    ],
    "s15-tft15leesin-8e3c9728": [
      {
        "championId": "TFT15_Darius",
        "traitShare": 1,
        "worstRank": 5,
        "minCount": 27298,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Darius",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 43592,
            "place": 4.29,
            "rank": 4
          },
          {
            "itemId": "UnstableConcoction",
            "count": 27298,
            "place": 4.37,
            "rank": 5
          },
          {
            "itemId": "SteraksGage",
            "count": 64838,
            "place": 4.17,
            "rank": 2
          }
        ]
      },
      {
        "championId": "TFT15_Jayce",
        "traitShare": 1,
        "worstRank": 8,
        "minCount": 6353,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Jayce",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 6353,
            "place": 3.8,
            "rank": 8
          },
          {
            "itemId": "UnstableConcoction",
            "count": 7808,
            "place": 3.79,
            "rank": 7
          },
          {
            "itemId": "SteraksGage",
            "count": 18081,
            "place": 3.82,
            "rank": 2
          }
        ]
      },
      {
        "championId": "TFT15_Vi",
        "traitShare": 1,
        "worstRank": 6,
        "minCount": 4319,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Vi",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 5427,
            "place": 4.43,
            "rank": 3
          },
          {
            "itemId": "UnstableConcoction",
            "count": 4993,
            "place": 5.19,
            "rank": 4
          },
          {
            "itemId": "SteraksGage",
            "count": 4319,
            "place": 4.78,
            "rank": 6
          }
        ]
      }
    ],
    "s15-tft15zyra-610be1ee-15empyreanemblemitem": [
      {
        "championId": "TFT15_Janna",
        "traitShare": 2,
        "worstRank": 5,
        "minCount": 11689,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Janna",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 28282,
            "place": 4.37,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 11689,
            "place": 5.44,
            "rank": 5
          },
          {
            "itemId": "BlueBuff",
            "count": 22125,
            "place": 4.37,
            "rank": 2
          }
        ]
      },
      {
        "championId": "TFT15_Malzahar",
        "traitShare": 1,
        "worstRank": 12,
        "minCount": 9063,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Malzahar",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 105588,
            "place": 4.32,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 9063,
            "place": 3.1,
            "rank": 12
          },
          {
            "itemId": "BlueBuff",
            "count": 97599,
            "place": 4.32,
            "rank": 2
          }
        ]
      }
    ],
    "s15-tft15karma-eb12d380-15ringkingsemblemitem": [
      {
        "championId": "TFT15_Ahri",
        "traitShare": 1,
        "worstRank": 7,
        "minCount": 2463,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ahri",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 10654,
            "place": 5.01,
            "rank": 1
          },
          {
            "itemId": "BlueBuff",
            "count": 7502,
            "place": 4.97,
            "rank": 2
          },
          {
            "itemId": "StatikkShiv",
            "count": 2463,
            "place": 4.33,
            "rank": 7
          }
        ]
      },
      {
        "championId": "TFT15_Janna",
        "traitShare": 1,
        "worstRank": 8,
        "minCount": 7696,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Janna",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 28282,
            "place": 4.37,
            "rank": 1
          },
          {
            "itemId": "BlueBuff",
            "count": 22125,
            "place": 4.37,
            "rank": 2
          },
          {
            "itemId": "StatikkShiv",
            "count": 7696,
            "place": 3.87,
            "rank": 8
          }
        ]
      },
      {
        "championId": "TFT15_Lux",
        "traitShare": 1,
        "worstRank": 7,
        "minCount": 2872,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Lux",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 6425,
            "place": 4.41,
            "rank": 3
          },
          {
            "itemId": "BlueBuff",
            "count": 2872,
            "place": 3.94,
            "rank": 7
          },
          {
            "itemId": "StatikkShiv",
            "count": 8121,
            "place": 4.46,
            "rank": 2
          }
        ]
      }
    ],
    "s15-tft15samira-52ac2c47-15edgelordemblemitem": [
      {
        "championId": "TFT15_KaiSa",
        "traitShare": 1,
        "worstRank": 6,
        "minCount": 8939,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_KaiSa",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 38770,
            "place": 4.42,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 14457,
            "place": 4.54,
            "rank": 3
          },
          {
            "itemId": "PowerGauntlet",
            "count": 8939,
            "place": 4.52,
            "rank": 6
          }
        ]
      }
    ],
    "s15-tft15twistedfate-866d9d17-15shotcalleremblemitem": [
      {
        "championId": "TFT15_Xayah",
        "traitShare": 1,
        "worstRank": 3,
        "minCount": 4858,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Xayah",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 10268,
            "place": 4.54,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 7973,
            "place": 4.42,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 4858,
            "place": 4.5,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Gnar",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 2387,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Gnar",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 8339,
            "place": 6.59,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 4045,
            "place": 6.66,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 2387,
            "place": 6.68,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Senna",
        "traitShare": 2,
        "worstRank": 12,
        "minCount": 1938,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Senna",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 3243,
            "place": 3.89,
            "rank": 8
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1938,
            "place": 3.75,
            "rank": 12
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 5312,
            "place": 3.62,
            "rank": 6
          }
        ]
      }
    ],
    "s15-tft15karma-9ac9acb7-15spellslingeremblemitem": [
      {
        "championId": "TFT15_Ahri",
        "traitShare": 1,
        "worstRank": 7,
        "minCount": 2463,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ahri",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 10654,
            "place": 5.01,
            "rank": 1
          },
          {
            "itemId": "BlueBuff",
            "count": 7502,
            "place": 4.97,
            "rank": 2
          },
          {
            "itemId": "StatikkShiv",
            "count": 2463,
            "place": 4.33,
            "rank": 7
          }
        ]
      },
      {
        "championId": "TFT15_Janna",
        "traitShare": 2,
        "worstRank": 8,
        "minCount": 7696,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Janna",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 28282,
            "place": 4.37,
            "rank": 1
          },
          {
            "itemId": "BlueBuff",
            "count": 22125,
            "place": 4.37,
            "rank": 2
          },
          {
            "itemId": "StatikkShiv",
            "count": 7696,
            "place": 3.87,
            "rank": 8
          }
        ]
      }
    ],
    "s15-tft15samira-b190a46f-15soulfighteremblemitem": [
      {
        "championId": "TFT15_KaiSa",
        "traitShare": 1,
        "worstRank": 6,
        "minCount": 8939,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_KaiSa",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 38770,
            "place": 4.42,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 14457,
            "place": 4.54,
            "rank": 3
          },
          {
            "itemId": "PowerGauntlet",
            "count": 8939,
            "place": 4.52,
            "rank": 6
          }
        ]
      }
    ],
    "s15-tft15twistedfate-afa97f24": [
      {
        "championId": "TFT15_Gnar",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 2387,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Gnar",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 8339,
            "place": 6.59,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 4045,
            "place": 6.66,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 2387,
            "place": 6.68,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_KaiSa",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 1584,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_KaiSa",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 7130,
            "place": 4.57,
            "rank": 7
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1584,
            "place": 4.54,
            "rank": 10
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 9670,
            "place": 4.39,
            "rank": 5
          }
        ]
      },
      {
        "championId": "TFT15_Sivir",
        "traitShare": 1,
        "worstRank": 6,
        "minCount": 9077,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Sivir",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 23520,
            "place": 5.23,
            "rank": 3
          },
          {
            "itemId": "RunaansHurricane",
            "count": 9077,
            "place": 4.8,
            "rank": 6
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 17586,
            "place": 4.87,
            "rank": 4
          }
        ]
      }
    ],
    "s15-tft15yuumi-f2c82d55": [
      {
        "championId": "TFT15_Janna",
        "traitShare": 1,
        "worstRank": 11,
        "minCount": 5492,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Janna",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 28282,
            "place": 4.37,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 5492,
            "place": 4.7,
            "rank": 11
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 14019,
            "place": 4.36,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Malzahar",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 10759,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Malzahar",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 105588,
            "place": 4.32,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 10759,
            "place": 3.07,
            "rank": 10
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 33103,
            "place": 3.3,
            "rank": 5
          }
        ]
      }
    ],
    "s15-tft15karma-e5ea2eaa": [
      {
        "championId": "TFT15_Janna",
        "traitShare": 2,
        "worstRank": 8,
        "minCount": 7696,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Janna",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 28282,
            "place": 4.37,
            "rank": 1
          },
          {
            "itemId": "BlueBuff",
            "count": 22125,
            "place": 4.37,
            "rank": 2
          },
          {
            "itemId": "StatikkShiv",
            "count": 7696,
            "place": 3.87,
            "rank": 8
          }
        ]
      }
    ],
    "s15-tft15twistedfate-8751ad2b-15bastionemblemitem": [
      {
        "championId": "TFT15_Xayah",
        "traitShare": 2,
        "worstRank": 3,
        "minCount": 4858,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Xayah",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 10268,
            "place": 4.54,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 7973,
            "place": 4.42,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 4858,
            "place": 4.5,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Gnar",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 2387,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Gnar",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 8339,
            "place": 6.59,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 4045,
            "place": 6.66,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 2387,
            "place": 6.68,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Sivir",
        "traitShare": 1,
        "worstRank": 6,
        "minCount": 9077,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Sivir",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 23520,
            "place": 5.23,
            "rank": 3
          },
          {
            "itemId": "RunaansHurricane",
            "count": 9077,
            "place": 4.8,
            "rank": 6
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 17586,
            "place": 4.87,
            "rank": 4
          }
        ]
      }
    ],
    "s15-tft15yuumi-f70e50f5-15destroyeremblemitem": [
      {
        "championId": "TFT15_Janna",
        "traitShare": 2,
        "worstRank": 11,
        "minCount": 5492,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Janna",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 28282,
            "place": 4.37,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 5492,
            "place": 4.7,
            "rank": 11
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 14019,
            "place": 4.36,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Ziggs",
        "traitShare": 1,
        "worstRank": 8,
        "minCount": 15014,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ziggs",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 57734,
            "place": 4.59,
            "rank": 2
          },
          {
            "itemId": "HextechGunblade",
            "count": 15014,
            "place": 4.54,
            "rank": 8
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 39820,
            "place": 4.46,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Malzahar",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 10759,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Malzahar",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 105588,
            "place": 4.32,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 10759,
            "place": 3.07,
            "rank": 10
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 33103,
            "place": 3.3,
            "rank": 5
          }
        ]
      }
    ],
    "s15-tft15samira-ace010a4": [
      {
        "championId": "TFT15_Senna",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 3049,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Senna",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 7417,
            "place": 3.73,
            "rank": 2
          },
          {
            "itemId": "SpearOfShojin",
            "count": 5595,
            "place": 3.48,
            "rank": 4
          },
          {
            "itemId": "PowerGauntlet",
            "count": 3049,
            "place": 3.33,
            "rank": 10
          }
        ]
      },
      {
        "championId": "TFT15_KaiSa",
        "traitShare": 1,
        "worstRank": 6,
        "minCount": 8939,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_KaiSa",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 38770,
            "place": 4.42,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 14457,
            "place": 4.54,
            "rank": 3
          },
          {
            "itemId": "PowerGauntlet",
            "count": 8939,
            "place": 4.52,
            "rank": 6
          }
        ]
      }
    ],
    "s15-tft15yuumi-0b9d1aed-15battleacademiaemblemitem": [
      {
        "championId": "TFT15_Ziggs",
        "traitShare": 1,
        "worstRank": 8,
        "minCount": 15014,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ziggs",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 57734,
            "place": 4.59,
            "rank": 2
          },
          {
            "itemId": "HextechGunblade",
            "count": 15014,
            "place": 4.54,
            "rank": 8
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 39820,
            "place": 4.46,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Malzahar",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 10759,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Malzahar",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 105588,
            "place": 4.32,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 10759,
            "place": 3.07,
            "rank": 10
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 33103,
            "place": 3.3,
            "rank": 5
          }
        ]
      }
    ],
    "s15-tft15twistedfate-edce6c70": [
      {
        "championId": "TFT15_Xayah",
        "traitShare": 2,
        "worstRank": 3,
        "minCount": 4858,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Xayah",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 10268,
            "place": 4.54,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 7973,
            "place": 4.42,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 4858,
            "place": 4.5,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Gnar",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 2387,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Gnar",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 8339,
            "place": 6.59,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 4045,
            "place": 6.66,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 2387,
            "place": 6.68,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Sivir",
        "traitShare": 1,
        "worstRank": 6,
        "minCount": 9077,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Sivir",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 23520,
            "place": 5.23,
            "rank": 3
          },
          {
            "itemId": "RunaansHurricane",
            "count": 9077,
            "place": 4.8,
            "rank": 6
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 17586,
            "place": 4.87,
            "rank": 4
          }
        ]
      }
    ],
    "s15-tft15karma-6af03176": [
      {
        "championId": "TFT15_Ahri",
        "traitShare": 1,
        "worstRank": 7,
        "minCount": 2463,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ahri",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 10654,
            "place": 5.01,
            "rank": 1
          },
          {
            "itemId": "BlueBuff",
            "count": 7502,
            "place": 4.97,
            "rank": 2
          },
          {
            "itemId": "StatikkShiv",
            "count": 2463,
            "place": 4.33,
            "rank": 7
          }
        ]
      },
      {
        "championId": "TFT15_Janna",
        "traitShare": 1,
        "worstRank": 8,
        "minCount": 7696,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Janna",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 28282,
            "place": 4.37,
            "rank": 1
          },
          {
            "itemId": "BlueBuff",
            "count": 22125,
            "place": 4.37,
            "rank": 2
          },
          {
            "itemId": "StatikkShiv",
            "count": 7696,
            "place": 3.87,
            "rank": 8
          }
        ]
      },
      {
        "championId": "TFT15_Lux",
        "traitShare": 1,
        "worstRank": 7,
        "minCount": 2872,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Lux",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 6425,
            "place": 4.41,
            "rank": 3
          },
          {
            "itemId": "BlueBuff",
            "count": 2872,
            "place": 3.94,
            "rank": 7
          },
          {
            "itemId": "StatikkShiv",
            "count": 8121,
            "place": 4.46,
            "rank": 2
          }
        ]
      }
    ],
    "s15-tft15ryze-ea96a5ed": [
      {
        "championId": "TFT15_Ziggs",
        "traitShare": 1,
        "worstRank": 11,
        "minCount": 6593,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ziggs",
        "items": [
          {
            "itemId": "StatikkShiv",
            "count": 44566,
            "place": 4.49,
            "rank": 3
          },
          {
            "itemId": "ArchangelsStaff",
            "count": 24280,
            "place": 4.45,
            "rank": 5
          },
          {
            "itemId": "Morellonomicon",
            "count": 6593,
            "place": 4.55,
            "rank": 11
          }
        ]
      },
      {
        "championId": "TFT15_Malzahar",
        "traitShare": 1,
        "worstRank": 9,
        "minCount": 12591,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Malzahar",
        "items": [
          {
            "itemId": "StatikkShiv",
            "count": 56784,
            "place": 4.12,
            "rank": 3
          },
          {
            "itemId": "ArchangelsStaff",
            "count": 12591,
            "place": 4.34,
            "rank": 9
          },
          {
            "itemId": "Morellonomicon",
            "count": 31635,
            "place": 4,
            "rank": 6
          }
        ]
      }
    ],
    "s15-tft15yuumi-f70e50f5": [
      {
        "championId": "TFT15_Janna",
        "traitShare": 2,
        "worstRank": 11,
        "minCount": 5492,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Janna",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 28282,
            "place": 4.37,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 5492,
            "place": 4.7,
            "rank": 11
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 14019,
            "place": 4.36,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Ziggs",
        "traitShare": 1,
        "worstRank": 8,
        "minCount": 15014,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ziggs",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 57734,
            "place": 4.59,
            "rank": 2
          },
          {
            "itemId": "HextechGunblade",
            "count": 15014,
            "place": 4.54,
            "rank": 8
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 39820,
            "place": 4.46,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Malzahar",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 10759,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Malzahar",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 105588,
            "place": 4.32,
            "rank": 1
          },
          {
            "itemId": "HextechGunblade",
            "count": 10759,
            "place": 3.07,
            "rank": 10
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 33103,
            "place": 3.3,
            "rank": 5
          }
        ]
      }
    ],
    "s15-tft15twistedfate-866d9d17": [
      {
        "championId": "TFT15_Xayah",
        "traitShare": 1,
        "worstRank": 3,
        "minCount": 4858,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Xayah",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 10268,
            "place": 4.54,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 7973,
            "place": 4.42,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 4858,
            "place": 4.5,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Gnar",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 2387,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Gnar",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 8339,
            "place": 6.59,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 4045,
            "place": 6.66,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 2387,
            "place": 6.68,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Senna",
        "traitShare": 2,
        "worstRank": 12,
        "minCount": 1938,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Senna",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 3243,
            "place": 3.89,
            "rank": 8
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1938,
            "place": 3.75,
            "rank": 12
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 5312,
            "place": 3.62,
            "rank": 6
          }
        ]
      }
    ],
    "s15-tft15jinx-49276c4a-15starguardianemblemitem": [
      {
        "championId": "TFT15_Caitlyn",
        "traitShare": 1,
        "worstRank": 7,
        "minCount": 6304,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Caitlyn",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 30342,
            "place": 4.29,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 16156,
            "place": 4.3,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 6304,
            "place": 4.25,
            "rank": 7
          }
        ]
      },
      {
        "championId": "TFT15_Jhin",
        "traitShare": 2,
        "worstRank": 6,
        "minCount": 1388,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Jhin",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 5895,
            "place": 5.96,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 1388,
            "place": 6.07,
            "rank": 6
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 1915,
            "place": 4.43,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Sivir",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 17586,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Sivir",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 49605,
            "place": 4.92,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 27806,
            "place": 4.77,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 17586,
            "place": 4.87,
            "rank": 4
          }
        ]
      }
    ],
    "s15-tft15jinx-36387969": [
      {
        "championId": "TFT15_KaiSa",
        "traitShare": 1,
        "worstRank": 5,
        "minCount": 9670,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_KaiSa",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 38770,
            "place": 4.42,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 14457,
            "place": 4.54,
            "rank": 3
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 9670,
            "place": 4.39,
            "rank": 5
          }
        ]
      },
      {
        "championId": "TFT15_Caitlyn",
        "traitShare": 1,
        "worstRank": 7,
        "minCount": 6304,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Caitlyn",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 30342,
            "place": 4.29,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 16156,
            "place": 4.3,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 6304,
            "place": 4.25,
            "rank": 7
          }
        ]
      }
    ],
    "s15-tft15jinx-b030928c": [
      {
        "championId": "TFT15_Caitlyn",
        "traitShare": 1,
        "worstRank": 7,
        "minCount": 6304,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Caitlyn",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 30342,
            "place": 4.29,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 16156,
            "place": 4.3,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 6304,
            "place": 4.25,
            "rank": 7
          }
        ]
      },
      {
        "championId": "TFT15_Jhin",
        "traitShare": 1,
        "worstRank": 6,
        "minCount": 1388,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Jhin",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 5895,
            "place": 5.96,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 1388,
            "place": 6.07,
            "rank": 6
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 1915,
            "place": 4.43,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Sivir",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 17586,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Sivir",
        "items": [
          {
            "itemId": "InfinityEdge",
            "count": 49605,
            "place": 4.92,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 27806,
            "place": 4.77,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 17586,
            "place": 4.87,
            "rank": 4
          }
        ]
      }
    ],
    "s15-tft15ryze-2589ce05": [
      {
        "championId": "TFT15_Ziggs",
        "traitShare": 1,
        "worstRank": 11,
        "minCount": 6593,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ziggs",
        "items": [
          {
            "itemId": "StatikkShiv",
            "count": 44566,
            "place": 4.49,
            "rank": 3
          },
          {
            "itemId": "ArchangelsStaff",
            "count": 24280,
            "place": 4.45,
            "rank": 5
          },
          {
            "itemId": "Morellonomicon",
            "count": 6593,
            "place": 4.55,
            "rank": 11
          }
        ]
      }
    ],
    "s15-tft15ashe-ee3834f4-15challengeremblemitem": [
      {
        "championId": "TFT15_Senna",
        "traitShare": 1,
        "worstRank": 12,
        "minCount": 1938,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Senna",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 3243,
            "place": 3.89,
            "rank": 8
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1938,
            "place": 3.75,
            "rank": 12
          },
          {
            "itemId": "InfinityEdge",
            "count": 7417,
            "place": 3.73,
            "rank": 2
          }
        ]
      },
      {
        "championId": "TFT15_KaiSa",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 1584,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_KaiSa",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 7130,
            "place": 4.57,
            "rank": 7
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1584,
            "place": 4.54,
            "rank": 10
          },
          {
            "itemId": "InfinityEdge",
            "count": 38770,
            "place": 4.42,
            "rank": 1
          }
        ]
      },
      {
        "championId": "TFT15_Gangplank",
        "traitShare": 2,
        "worstRank": 12,
        "minCount": 833,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Gangplank",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 2643,
            "place": 4.63,
            "rank": 5
          },
          {
            "itemId": "RunaansHurricane",
            "count": 2335,
            "place": 4.55,
            "rank": 8
          },
          {
            "itemId": "InfinityEdge",
            "count": 833,
            "place": 4.65,
            "rank": 12
          }
        ]
      }
    ],
    "s15-tft15ryze-c8c0c0c6": [
      {
        "championId": "TFT15_Ziggs",
        "traitShare": 1,
        "worstRank": 11,
        "minCount": 6593,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ziggs",
        "items": [
          {
            "itemId": "StatikkShiv",
            "count": 44566,
            "place": 4.49,
            "rank": 3
          },
          {
            "itemId": "ArchangelsStaff",
            "count": 24280,
            "place": 4.45,
            "rank": 5
          },
          {
            "itemId": "Morellonomicon",
            "count": 6593,
            "place": 4.55,
            "rank": 11
          }
        ]
      }
    ],
    "s15-tft15zyra-6d53b9c0": [
      {
        "championId": "TFT15_Ahri",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 4060,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ahri",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 10654,
            "place": 5.01,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 4060,
            "place": 4.67,
            "rank": 4
          },
          {
            "itemId": "BlueBuff",
            "count": 7502,
            "place": 4.97,
            "rank": 2
          }
        ]
      },
      {
        "championId": "TFT15_Malzahar",
        "traitShare": 1,
        "worstRank": 12,
        "minCount": 9063,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Malzahar",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 105588,
            "place": 4.32,
            "rank": 1
          },
          {
            "itemId": "SpearOfShojin",
            "count": 9063,
            "place": 3.1,
            "rank": 12
          },
          {
            "itemId": "BlueBuff",
            "count": 97599,
            "place": 4.32,
            "rank": 2
          }
        ]
      },
      {
        "championId": "TFT15_Lux",
        "traitShare": 1,
        "worstRank": 7,
        "minCount": 2872,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Lux",
        "items": [
          {
            "itemId": "JeweledGauntlet",
            "count": 6425,
            "place": 4.41,
            "rank": 3
          },
          {
            "itemId": "SpearOfShojin",
            "count": 2898,
            "place": 3.75,
            "rank": 6
          },
          {
            "itemId": "BlueBuff",
            "count": 2872,
            "place": 3.94,
            "rank": 7
          }
        ]
      }
    ],
    "s15-tft15ryze-80d3b10d": [
      {
        "championId": "TFT15_Ziggs",
        "traitShare": 2,
        "worstRank": 11,
        "minCount": 6593,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Ziggs",
        "items": [
          {
            "itemId": "StatikkShiv",
            "count": 44566,
            "place": 4.49,
            "rank": 3
          },
          {
            "itemId": "ArchangelsStaff",
            "count": 24280,
            "place": 4.45,
            "rank": 5
          },
          {
            "itemId": "Morellonomicon",
            "count": 6593,
            "place": 4.55,
            "rank": 11
          }
        ]
      },
      {
        "championId": "TFT15_Malzahar",
        "traitShare": 1,
        "worstRank": 9,
        "minCount": 12591,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Malzahar",
        "items": [
          {
            "itemId": "StatikkShiv",
            "count": 56784,
            "place": 4.12,
            "rank": 3
          },
          {
            "itemId": "ArchangelsStaff",
            "count": 12591,
            "place": 4.34,
            "rank": 9
          },
          {
            "itemId": "Morellonomicon",
            "count": 31635,
            "place": 4,
            "rank": 6
          }
        ]
      }
    ],
    "s15-tft15twistedfate-cd7255be-15juggernautemblemitem": [
      {
        "championId": "TFT15_Gnar",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 2387,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Gnar",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 8339,
            "place": 6.59,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 4045,
            "place": 6.66,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 2387,
            "place": 6.68,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_KaiSa",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 1584,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_KaiSa",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 7130,
            "place": 4.57,
            "rank": 7
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1584,
            "place": 4.54,
            "rank": 10
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 9670,
            "place": 4.39,
            "rank": 5
          }
        ]
      },
      {
        "championId": "TFT15_Sivir",
        "traitShare": 1,
        "worstRank": 6,
        "minCount": 9077,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Sivir",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 23520,
            "place": 5.23,
            "rank": 3
          },
          {
            "itemId": "RunaansHurricane",
            "count": 9077,
            "place": 4.8,
            "rank": 6
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 17586,
            "place": 4.87,
            "rank": 4
          }
        ]
      }
    ],
    "s15-tft15ashe-ee3834f4": [
      {
        "championId": "TFT15_Senna",
        "traitShare": 1,
        "worstRank": 12,
        "minCount": 1938,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Senna",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 3243,
            "place": 3.89,
            "rank": 8
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1938,
            "place": 3.75,
            "rank": 12
          },
          {
            "itemId": "InfinityEdge",
            "count": 7417,
            "place": 3.73,
            "rank": 2
          }
        ]
      },
      {
        "championId": "TFT15_KaiSa",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 1584,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_KaiSa",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 7130,
            "place": 4.57,
            "rank": 7
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1584,
            "place": 4.54,
            "rank": 10
          },
          {
            "itemId": "InfinityEdge",
            "count": 38770,
            "place": 4.42,
            "rank": 1
          }
        ]
      },
      {
        "championId": "TFT15_Gangplank",
        "traitShare": 2,
        "worstRank": 12,
        "minCount": 833,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Gangplank",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 2643,
            "place": 4.63,
            "rank": 5
          },
          {
            "itemId": "RunaansHurricane",
            "count": 2335,
            "place": 4.55,
            "rank": 8
          },
          {
            "itemId": "InfinityEdge",
            "count": 833,
            "place": 4.65,
            "rank": 12
          }
        ]
      }
    ],
    "s15-tft15volibear-a2061042": [
      {
        "championId": "TFT15_Darius",
        "traitShare": 1,
        "worstRank": 3,
        "minCount": 62102,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Darius",
        "items": [
          {
            "itemId": "Bloodthirster",
            "count": 72871,
            "place": 4.26,
            "rank": 1
          },
          {
            "itemId": "SteraksGage",
            "count": 64838,
            "place": 4.17,
            "rank": 2
          },
          {
            "itemId": "TitansResolve",
            "count": 62102,
            "place": 4.29,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Yasuo",
        "traitShare": 2,
        "worstRank": 9,
        "minCount": 2811,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Yasuo",
        "items": [
          {
            "itemId": "Bloodthirster",
            "count": 5466,
            "place": 4.2,
            "rank": 5
          },
          {
            "itemId": "SteraksGage",
            "count": 2811,
            "place": 4.12,
            "rank": 9
          },
          {
            "itemId": "TitansResolve",
            "count": 3057,
            "place": 4.31,
            "rank": 8
          }
        ]
      },
      {
        "championId": "TFT15_Jayce",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 16773,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Jayce",
        "items": [
          {
            "itemId": "Bloodthirster",
            "count": 17780,
            "place": 4.16,
            "rank": 3
          },
          {
            "itemId": "SteraksGage",
            "count": 18081,
            "place": 3.82,
            "rank": 2
          },
          {
            "itemId": "TitansResolve",
            "count": 16773,
            "place": 4.29,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Gangplank",
        "traitShare": 2,
        "worstRank": 9,
        "minCount": 2206,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Gangplank",
        "items": [
          {
            "itemId": "Bloodthirster",
            "count": 3959,
            "place": 5.52,
            "rank": 4
          },
          {
            "itemId": "SteraksGage",
            "count": 2390,
            "place": 4.86,
            "rank": 7
          },
          {
            "itemId": "TitansResolve",
            "count": 2206,
            "place": 5.29,
            "rank": 9
          }
        ]
      }
    ],
    "s15-tft15ashe-ce33c1d2": [
      {
        "championId": "TFT15_Xayah",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 4336,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Xayah",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 10268,
            "place": 4.54,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 7973,
            "place": 4.42,
            "rank": 2
          },
          {
            "itemId": "InfinityEdge",
            "count": 4336,
            "place": 4.66,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Senna",
        "traitShare": 1,
        "worstRank": 12,
        "minCount": 1938,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Senna",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 3243,
            "place": 3.89,
            "rank": 8
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1938,
            "place": 3.75,
            "rank": 12
          },
          {
            "itemId": "InfinityEdge",
            "count": 7417,
            "place": 3.73,
            "rank": 2
          }
        ]
      }
    ],
    "s15-tft15twistedfate-658c1530": [
      {
        "championId": "TFT15_Xayah",
        "traitShare": 2,
        "worstRank": 3,
        "minCount": 4858,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Xayah",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 10268,
            "place": 4.54,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 7973,
            "place": 4.42,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 4858,
            "place": 4.5,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Gnar",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 2387,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Gnar",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 8339,
            "place": 6.59,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 4045,
            "place": 6.66,
            "rank": 2
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 2387,
            "place": 6.68,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_Sivir",
        "traitShare": 1,
        "worstRank": 6,
        "minCount": 9077,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Sivir",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 23520,
            "place": 5.23,
            "rank": 3
          },
          {
            "itemId": "RunaansHurricane",
            "count": 9077,
            "place": 4.8,
            "rank": 6
          },
          {
            "itemId": "MadredsBloodrazor",
            "count": 17586,
            "place": 4.87,
            "rank": 4
          }
        ]
      }
    ],
    "s15-tft15ashe-1a18e96f-15crystalroseemblemitem": [
      {
        "championId": "TFT15_Xayah",
        "traitShare": 1,
        "worstRank": 4,
        "minCount": 4336,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Xayah",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 10268,
            "place": 4.54,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 7973,
            "place": 4.42,
            "rank": 2
          },
          {
            "itemId": "InfinityEdge",
            "count": 4336,
            "place": 4.66,
            "rank": 4
          }
        ]
      },
      {
        "championId": "TFT15_KaiSa",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 1584,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_KaiSa",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 7130,
            "place": 4.57,
            "rank": 7
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1584,
            "place": 4.54,
            "rank": 10
          },
          {
            "itemId": "InfinityEdge",
            "count": 38770,
            "place": 4.42,
            "rank": 1
          }
        ]
      },
      {
        "championId": "TFT15_Gangplank",
        "traitShare": 1,
        "worstRank": 12,
        "minCount": 833,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Gangplank",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 2643,
            "place": 4.63,
            "rank": 5
          },
          {
            "itemId": "RunaansHurricane",
            "count": 2335,
            "place": 4.55,
            "rank": 8
          },
          {
            "itemId": "InfinityEdge",
            "count": 833,
            "place": 4.65,
            "rank": 12
          }
        ]
      }
    ],
    "s15-tft15ashe-f0845cad": [
      {
        "championId": "TFT15_Gnar",
        "traitShare": 1,
        "worstRank": 3,
        "minCount": 2557,
        "cost": 1,
        "page": "https://tactics.tools/units/TFT15_Gnar",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 8339,
            "place": 6.59,
            "rank": 1
          },
          {
            "itemId": "RunaansHurricane",
            "count": 4045,
            "place": 6.66,
            "rank": 2
          },
          {
            "itemId": "InfinityEdge",
            "count": 2557,
            "place": 6.69,
            "rank": 3
          }
        ]
      },
      {
        "championId": "TFT15_Senna",
        "traitShare": 1,
        "worstRank": 12,
        "minCount": 1938,
        "cost": 3,
        "page": "https://tactics.tools/units/TFT15_Senna",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 3243,
            "place": 3.89,
            "rank": 8
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1938,
            "place": 3.75,
            "rank": 12
          },
          {
            "itemId": "InfinityEdge",
            "count": 7417,
            "place": 3.73,
            "rank": 2
          }
        ]
      },
      {
        "championId": "TFT15_KaiSa",
        "traitShare": 1,
        "worstRank": 10,
        "minCount": 1584,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_KaiSa",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 7130,
            "place": 4.57,
            "rank": 7
          },
          {
            "itemId": "RunaansHurricane",
            "count": 1584,
            "place": 4.54,
            "rank": 10
          },
          {
            "itemId": "InfinityEdge",
            "count": 38770,
            "place": 4.42,
            "rank": 1
          }
        ]
      },
      {
        "championId": "TFT15_Gangplank",
        "traitShare": 2,
        "worstRank": 12,
        "minCount": 833,
        "cost": 2,
        "page": "https://tactics.tools/units/TFT15_Gangplank",
        "items": [
          {
            "itemId": "GuinsoosRageblade",
            "count": 2643,
            "place": 4.63,
            "rank": 5
          },
          {
            "itemId": "RunaansHurricane",
            "count": 2335,
            "place": 4.55,
            "rank": 8
          },
          {
            "itemId": "InfinityEdge",
            "count": 833,
            "place": 4.65,
            "rank": 12
          }
        ]
      }
    ]
  },
  "traitSide": {
    "TFT15_Juggernaut": "tank",
    "TFT15_Bastion": "tank",
    "TFT15_Sniper": "damage",
    "TFT15_Destroyer": "damage",
    "TFT15_SupremeCells": "damage",
    "TFT15_Protector": "tank",
    "TFT15_Strategist": "damage",
    "TFT15_Edgelord": "damage"
  },
  "itemSide": {
    "RabadonsDeathcap": "damage",
    "InfinityEdge": "damage",
    "FrozenHeart": "tank",
    "GuinsoosRageblade": "damage",
    "DragonsClaw": "tank",
    "PowerGauntlet": "damage",
    "GargoyleStoneplate": "tank",
    "BrambleVest": "tank",
    "MadredsBloodrazor": "damage",
    "RedBuff": "damage",
    "UnstableConcoction": "damage",
    "RunaansHurricane": "damage",
    "ArchangelsStaff": "damage",
    "SpectralGauntlet": "tank",
    "Leviathan": "damage",
    "Morellonomicon": "damage",
    "RapidFireCannon": "damage",
    "BlueBuff": "damage",
    "JeweledGauntlet": "damage",
    "NightHarvester": "tank",
    "Quicksilver": "damage",
    "Deathblade": "damage",
    "WarmogsArmor": "tank"
  },
  "unitItems": {
    "TFT15_Seraphine": [
      {
        "itemId": "JeweledGauntlet",
        "count": 67799,
        "place": 4.35,
        "rank": 1
      },
      {
        "itemId": "Leviathan",
        "count": 46667,
        "place": 4.23,
        "rank": 2
      },
      {
        "itemId": "BlueBuff",
        "count": 30173,
        "place": 4.3,
        "rank": 3
      },
      {
        "itemId": "SpearOfShojin",
        "count": 28267,
        "place": 4.31,
        "rank": 4
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 16648,
        "place": 4.09,
        "rank": 5
      },
      {
        "itemId": "AdaptiveHelm",
        "count": 11083,
        "place": 3.71,
        "rank": 6
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 9200,
        "place": 3.98,
        "rank": 7
      },
      {
        "itemId": "ThiefsGloves",
        "count": 8497,
        "place": 3.64,
        "rank": 8
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 8488,
        "place": 3.72,
        "rank": 9
      },
      {
        "itemId": "StatikkShiv",
        "count": 7398,
        "place": 3.79,
        "rank": 10
      },
      {
        "itemId": "Morellonomicon",
        "count": 6526,
        "place": 3.89,
        "rank": 11
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 5610,
        "place": 4,
        "rank": 12
      }
    ],
    "TFT15_TwistedFate": [
      {
        "itemId": "GuinsoosRageblade",
        "count": 209697,
        "place": 3.99,
        "rank": 1
      },
      {
        "itemId": "RunaansHurricane",
        "count": 129767,
        "place": 3.87,
        "rank": 2
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 80949,
        "place": 3.79,
        "rank": 3
      },
      {
        "itemId": "InfinityEdge",
        "count": 49828,
        "place": 4.27,
        "rank": 4
      },
      {
        "itemId": "HextechGunblade",
        "count": 29541,
        "place": 3.77,
        "rank": 5
      },
      {
        "itemId": "7ShimmerscaleGamblersBlade",
        "count": 19572,
        "place": 4.04,
        "rank": 6
      },
      {
        "itemId": "RapidFireCannon",
        "count": 11525,
        "place": 3.84,
        "rank": 7
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 9501,
        "place": 4.07,
        "rank": 8
      },
      {
        "itemId": "15ChallengerEmblemItem",
        "count": 8977,
        "place": 3.19,
        "rank": 9
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 8732,
        "place": 3.38,
        "rank": 10
      },
      {
        "itemId": "PowerGauntlet",
        "count": 8691,
        "place": 3.8,
        "rank": 11
      },
      {
        "itemId": "Deathblade",
        "count": 6591,
        "place": 3.96,
        "rank": 12
      }
    ],
    "TFT15_Leona": [
      {
        "itemId": "GargoyleStoneplate",
        "count": 70703,
        "place": 4.23,
        "rank": 1
      },
      {
        "itemId": "WarmogsArmor",
        "count": 55858,
        "place": 4.22,
        "rank": 2
      },
      {
        "itemId": "Redemption",
        "count": 38917,
        "place": 4.12,
        "rank": 3
      },
      {
        "itemId": "DragonsClaw",
        "count": 23305,
        "place": 4.22,
        "rank": 4
      },
      {
        "itemId": "NightHarvester",
        "count": 22360,
        "place": 4.13,
        "rank": 5
      },
      {
        "itemId": "BrambleVest",
        "count": 21454,
        "place": 4.17,
        "rank": 6
      },
      {
        "itemId": "RedBuff",
        "count": 16040,
        "place": 4.4,
        "rank": 7
      },
      {
        "itemId": "FrozenHeart",
        "count": 13226,
        "place": 4.45,
        "rank": 8
      },
      {
        "itemId": "ThiefsGloves",
        "count": 10399,
        "place": 3.77,
        "rank": 9
      },
      {
        "itemId": "IonicSpark",
        "count": 9143,
        "place": 3.51,
        "rank": 10
      },
      {
        "itemId": "Crownguard",
        "count": 7709,
        "place": 3.99,
        "rank": 11
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 7374,
        "place": 3.99,
        "rank": 12
      }
    ],
    "TFT15_Swain": [
      {
        "itemId": "GargoyleStoneplate",
        "count": 70859,
        "place": 5.1,
        "rank": 1
      },
      {
        "itemId": "WarmogsArmor",
        "count": 67102,
        "place": 4.87,
        "rank": 2
      },
      {
        "itemId": "Redemption",
        "count": 60149,
        "place": 4.92,
        "rank": 3
      },
      {
        "itemId": "RedBuff",
        "count": 49778,
        "place": 4.89,
        "rank": 4
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 36665,
        "place": 4.7,
        "rank": 5
      },
      {
        "itemId": "ThiefsGloves",
        "count": 31987,
        "place": 4.61,
        "rank": 6
      },
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 27406,
        "place": 3.71,
        "rank": 7
      },
      {
        "itemId": "BrambleVest",
        "count": 26172,
        "place": 4.69,
        "rank": 8
      },
      {
        "itemId": "FrozenHeart",
        "count": 24303,
        "place": 5.13,
        "rank": 9
      },
      {
        "itemId": "NightHarvester",
        "count": 24292,
        "place": 4.66,
        "rank": 10
      },
      {
        "itemId": "DragonsClaw",
        "count": 21765,
        "place": 4.7,
        "rank": 11
      },
      {
        "itemId": "15ShotcallerEmblemItem",
        "count": 17163,
        "place": 3.65,
        "rank": 12
      }
    ],
    "TFT15_Xayah": [
      {
        "itemId": "GuinsoosRageblade",
        "count": 10268,
        "place": 4.54,
        "rank": 1
      },
      {
        "itemId": "RunaansHurricane",
        "count": 7973,
        "place": 4.42,
        "rank": 2
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 4858,
        "place": 4.5,
        "rank": 3
      },
      {
        "itemId": "InfinityEdge",
        "count": 4336,
        "place": 4.66,
        "rank": 4
      },
      {
        "itemId": "LastWhisper",
        "count": 4297,
        "place": 4.33,
        "rank": 5
      },
      {
        "itemId": "RapidFireCannon",
        "count": 3603,
        "place": 4.21,
        "rank": 6
      },
      {
        "itemId": "Morellonomicon",
        "count": 2059,
        "place": 4.24,
        "rank": 7
      },
      {
        "itemId": "Deathblade",
        "count": 1611,
        "place": 4.5,
        "rank": 8
      },
      {
        "itemId": "HextechGunblade",
        "count": 960,
        "place": 4.56,
        "rank": 9
      },
      {
        "itemId": "15SniperEmblemItem",
        "count": 713,
        "place": 4.45,
        "rank": 10
      },
      {
        "itemId": "PowerGauntlet",
        "count": 667,
        "place": 4.23,
        "rank": 11
      },
      {
        "itemId": "ThiefsGloves",
        "count": 547,
        "place": 4.6,
        "rank": 12
      }
    ],
    "TFT15_Braum": [
      {
        "itemId": "SteraksGage",
        "count": 40662,
        "place": 3.61,
        "rank": 1
      },
      {
        "itemId": "FrozenHeart",
        "count": 40531,
        "place": 3.07,
        "rank": 2
      },
      {
        "itemId": "Bloodthirster",
        "count": 36886,
        "place": 3.79,
        "rank": 3
      },
      {
        "itemId": "ThiefsGloves",
        "count": 35697,
        "place": 3.38,
        "rank": 4
      },
      {
        "itemId": "15CrystalRoseEmblemItem",
        "count": 23573,
        "place": 4.7,
        "rank": 5
      },
      {
        "itemId": "UnstableConcoction",
        "count": 23036,
        "place": 3.92,
        "rank": 6
      },
      {
        "itemId": "GuardianAngel",
        "count": 19764,
        "place": 3.54,
        "rank": 7
      },
      {
        "itemId": "TitansResolve",
        "count": 14894,
        "place": 3.65,
        "rank": 8
      },
      {
        "itemId": "15JuggernautEmblemItem",
        "count": 13706,
        "place": 3.82,
        "rank": 9
      },
      {
        "itemId": "BlueBuff",
        "count": 11964,
        "place": 3.55,
        "rank": 10
      },
      {
        "itemId": "WarmogsArmor",
        "count": 11285,
        "place": 3.75,
        "rank": 11
      },
      {
        "itemId": "15SoulFighterEmblemItem",
        "count": 11080,
        "place": 3.51,
        "rank": 12
      }
    ],
    "TFT15_Zyra": [
      {
        "itemId": "JeweledGauntlet",
        "count": 83539,
        "place": 4.21,
        "rank": 1
      },
      {
        "itemId": "SpearOfShojin",
        "count": 76947,
        "place": 4.28,
        "rank": 2
      },
      {
        "itemId": "BlueBuff",
        "count": 48569,
        "place": 4.19,
        "rank": 3
      },
      {
        "itemId": "4OrnnMuramana",
        "count": 43805,
        "place": 3.28,
        "rank": 4
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 34911,
        "place": 3.93,
        "rank": 5
      },
      {
        "itemId": "Morellonomicon",
        "count": 32818,
        "place": 4.03,
        "rank": 6
      },
      {
        "itemId": "15ChallengerEmblemItem",
        "count": 28699,
        "place": 3.75,
        "rank": 7
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 28388,
        "place": 4.01,
        "rank": 8
      },
      {
        "itemId": "StatikkShiv",
        "count": 27423,
        "place": 3.75,
        "rank": 9
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 26877,
        "place": 4.16,
        "rank": 10
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 25461,
        "place": 3.96,
        "rank": 11
      },
      {
        "itemId": "HextechGunblade",
        "count": 24641,
        "place": 4.03,
        "rank": 12
      }
    ],
    "TFT15_Jinx": [
      {
        "itemId": "InfinityEdge",
        "count": 134701,
        "place": 4.47,
        "rank": 1
      },
      {
        "itemId": "SpearOfShojin",
        "count": 99477,
        "place": 4.48,
        "rank": 2
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 72594,
        "place": 4.36,
        "rank": 3
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 50844,
        "place": 4.6,
        "rank": 4
      },
      {
        "itemId": "RunaansHurricane",
        "count": 40220,
        "place": 4.41,
        "rank": 5
      },
      {
        "itemId": "LastWhisper",
        "count": 15206,
        "place": 4.56,
        "rank": 6
      },
      {
        "itemId": "PowerGauntlet",
        "count": 15041,
        "place": 4.47,
        "rank": 7
      },
      {
        "itemId": "Deathblade",
        "count": 11849,
        "place": 4.44,
        "rank": 8
      },
      {
        "itemId": "BlueBuff",
        "count": 11387,
        "place": 4.61,
        "rank": 9
      },
      {
        "itemId": "RapidFireCannon",
        "count": 7891,
        "place": 4.44,
        "rank": 10
      },
      {
        "itemId": "5InfinityEdgeRadiant",
        "count": 4132,
        "place": 4.46,
        "rank": 11
      },
      {
        "itemId": "5SpearOfShojinRadiant",
        "count": 4092,
        "place": 4.35,
        "rank": 12
      }
    ],
    "TFT15_Varus": [
      {
        "itemId": "InfinityEdge",
        "count": 29076,
        "place": 3.32,
        "rank": 1
      },
      {
        "itemId": "SpearOfShojin",
        "count": 21422,
        "place": 3.96,
        "rank": 2
      },
      {
        "itemId": "BlueBuff",
        "count": 16838,
        "place": 4,
        "rank": 3
      },
      {
        "itemId": "LastWhisper",
        "count": 13740,
        "place": 3.88,
        "rank": 4
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 12847,
        "place": 3.86,
        "rank": 5
      },
      {
        "itemId": "RapidFireCannon",
        "count": 10334,
        "place": 3.8,
        "rank": 6
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 9320,
        "place": 4.2,
        "rank": 7
      },
      {
        "itemId": "Deathblade",
        "count": 8902,
        "place": 3.68,
        "rank": 8
      },
      {
        "itemId": "PowerGauntlet",
        "count": 8841,
        "place": 3.13,
        "rank": 9
      },
      {
        "itemId": "15StarGuardianEmblemItem",
        "count": 6245,
        "place": 4.24,
        "rank": 10
      },
      {
        "itemId": "RunaansHurricane",
        "count": 4309,
        "place": 3.86,
        "rank": 11
      },
      {
        "itemId": "Morellonomicon",
        "count": 3626,
        "place": 4,
        "rank": 12
      }
    ],
    "TFT15_Shen": [
      {
        "itemId": "ThiefsGloves",
        "count": 31467,
        "place": 4.53,
        "rank": 1
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 27171,
        "place": 4.19,
        "rank": 2
      },
      {
        "itemId": "RedBuff",
        "count": 27002,
        "place": 4.23,
        "rank": 3
      },
      {
        "itemId": "WarmogsArmor",
        "count": 23797,
        "place": 4.33,
        "rank": 4
      },
      {
        "itemId": "Redemption",
        "count": 19602,
        "place": 4.16,
        "rank": 5
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 16034,
        "place": 4.65,
        "rank": 6
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 11913,
        "place": 4.47,
        "rank": 7
      },
      {
        "itemId": "DragonsClaw",
        "count": 11818,
        "place": 4.05,
        "rank": 8
      },
      {
        "itemId": "HextechGunblade",
        "count": 11382,
        "place": 4.57,
        "rank": 9
      },
      {
        "itemId": "NightHarvester",
        "count": 11235,
        "place": 3.95,
        "rank": 10
      },
      {
        "itemId": "15ShotcallerEmblemItem",
        "count": 10457,
        "place": 4.12,
        "rank": 11
      },
      {
        "itemId": "BrambleVest",
        "count": 10143,
        "place": 3.84,
        "rank": 12
      }
    ],
    "TFT15_Syndra": [
      {
        "itemId": "15ShotcallerEmblemItem",
        "count": 2395,
        "place": 4.23,
        "rank": 1
      },
      {
        "itemId": "15ChallengerEmblemItem",
        "count": 1732,
        "place": 5.37,
        "rank": 2
      },
      {
        "itemId": "15HeavyweightEmblemItem",
        "count": 994,
        "place": 4.76,
        "rank": 3
      },
      {
        "itemId": "4OrnnMuramana",
        "count": 968,
        "place": 5.83,
        "rank": 4
      },
      {
        "itemId": "15BastionEmblemItem",
        "count": 559,
        "place": 4.72,
        "rank": 5
      },
      {
        "itemId": "15BattleAcademiaEmblemItem",
        "count": 315,
        "place": 4.67,
        "rank": 6
      },
      {
        "itemId": "JeweledGauntlet",
        "count": 217,
        "place": 7.14,
        "rank": 7
      },
      {
        "itemId": "StatikkShiv",
        "count": 201,
        "place": 4.7,
        "rank": 8
      },
      {
        "itemId": "Leviathan",
        "count": 145,
        "place": 7.24,
        "rank": 9
      },
      {
        "itemId": "7ShimmerscaleGamblersBlade",
        "count": 128,
        "place": 3.9,
        "rank": 10
      },
      {
        "itemId": "BlueBuff",
        "count": 102,
        "place": 7.06,
        "rank": 11
      }
    ],
    "TFT15_Rell": [
      {
        "itemId": "ThiefsGloves",
        "count": 3136,
        "place": 4.23,
        "rank": 1
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 1159,
        "place": 5.65,
        "rank": 2
      },
      {
        "itemId": "15CrystalRoseEmblemItem",
        "count": 488,
        "place": 7.09,
        "rank": 3
      },
      {
        "itemId": "RedBuff",
        "count": 343,
        "place": 4.92,
        "rank": 4
      },
      {
        "itemId": "WarmogsArmor",
        "count": 327,
        "place": 5,
        "rank": 5
      },
      {
        "itemId": "Redemption",
        "count": 304,
        "place": 5.06,
        "rank": 6
      },
      {
        "itemId": "IonicSpark",
        "count": 198,
        "place": 4.67,
        "rank": 7
      }
    ],
    "TFT15_XinZhao": [
      {
        "itemId": "ThiefsGloves",
        "count": 9703,
        "place": 3.72,
        "rank": 1
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 8653,
        "place": 3.91,
        "rank": 2
      },
      {
        "itemId": "RedBuff",
        "count": 8042,
        "place": 3.72,
        "rank": 3
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 7882,
        "place": 3.66,
        "rank": 4
      },
      {
        "itemId": "Redemption",
        "count": 7554,
        "place": 4.62,
        "rank": 5
      },
      {
        "itemId": "WarmogsArmor",
        "count": 6940,
        "place": 3.77,
        "rank": 6
      },
      {
        "itemId": "DragonsClaw",
        "count": 4125,
        "place": 3.7,
        "rank": 7
      },
      {
        "itemId": "BrambleVest",
        "count": 4123,
        "place": 3.59,
        "rank": 8
      },
      {
        "itemId": "FrozenHeart",
        "count": 3744,
        "place": 3.61,
        "rank": 9
      },
      {
        "itemId": "NightHarvester",
        "count": 3427,
        "place": 3.42,
        "rank": 10
      },
      {
        "itemId": "IonicSpark",
        "count": 3242,
        "place": 3.52,
        "rank": 11
      },
      {
        "itemId": "AdaptiveHelm",
        "count": 1117,
        "place": 4.83,
        "rank": 12
      }
    ],
    "TFT15_Gwen": [
      {
        "itemId": "JeweledGauntlet",
        "count": 67319,
        "place": 3.66,
        "rank": 1
      },
      {
        "itemId": "StatikkShiv",
        "count": 65727,
        "place": 3.59,
        "rank": 2
      },
      {
        "itemId": "Morellonomicon",
        "count": 58564,
        "place": 3.54,
        "rank": 3
      },
      {
        "itemId": "GuardianAngel",
        "count": 51029,
        "place": 3.61,
        "rank": 4
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 42740,
        "place": 3.63,
        "rank": 5
      },
      {
        "itemId": "RapidFireCannon",
        "count": 40489,
        "place": 3.44,
        "rank": 6
      },
      {
        "itemId": "UnstableConcoction",
        "count": 22575,
        "place": 3.64,
        "rank": 7
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 17291,
        "place": 3.46,
        "rank": 8
      },
      {
        "itemId": "BlueBuff",
        "count": 16286,
        "place": 3.55,
        "rank": 9
      },
      {
        "itemId": "Leviathan",
        "count": 15179,
        "place": 3.5,
        "rank": 10
      },
      {
        "itemId": "Bloodthirster",
        "count": 11745,
        "place": 3.67,
        "rank": 11
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 11007,
        "place": 3.88,
        "rank": 12
      }
    ],
    "TFT15_Ahri": [
      {
        "itemId": "JeweledGauntlet",
        "count": 10654,
        "place": 5.01,
        "rank": 1
      },
      {
        "itemId": "BlueBuff",
        "count": 7502,
        "place": 4.97,
        "rank": 2
      },
      {
        "itemId": "Leviathan",
        "count": 4356,
        "place": 4.98,
        "rank": 3
      },
      {
        "itemId": "SpearOfShojin",
        "count": 4060,
        "place": 4.67,
        "rank": 4
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 3560,
        "place": 4.95,
        "rank": 5
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 3389,
        "place": 4.97,
        "rank": 6
      },
      {
        "itemId": "StatikkShiv",
        "count": 2463,
        "place": 4.33,
        "rank": 7
      },
      {
        "itemId": "AdaptiveHelm",
        "count": 1330,
        "place": 4.8,
        "rank": 8
      },
      {
        "itemId": "PowerGauntlet",
        "count": 1250,
        "place": 5.1,
        "rank": 9
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 1125,
        "place": 4.97,
        "rank": 10
      },
      {
        "itemId": "HextechGunblade",
        "count": 1029,
        "place": 4.73,
        "rank": 11
      },
      {
        "itemId": "Morellonomicon",
        "count": 585,
        "place": 5.21,
        "rank": 12
      }
    ],
    "TFT15_Gnar": [
      {
        "itemId": "GuinsoosRageblade",
        "count": 8339,
        "place": 6.59,
        "rank": 1
      },
      {
        "itemId": "RunaansHurricane",
        "count": 4045,
        "place": 6.66,
        "rank": 2
      },
      {
        "itemId": "InfinityEdge",
        "count": 2557,
        "place": 6.69,
        "rank": 3
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 2387,
        "place": 6.68,
        "rank": 4
      },
      {
        "itemId": "7ShimmerscaleGamblersBlade",
        "count": 940,
        "place": 6.91,
        "rank": 5
      },
      {
        "itemId": "RapidFireCannon",
        "count": 873,
        "place": 5.47,
        "rank": 6
      },
      {
        "itemId": "HextechGunblade",
        "count": 785,
        "place": 6.26,
        "rank": 7
      },
      {
        "itemId": "LastWhisper",
        "count": 742,
        "place": 4.89,
        "rank": 8
      },
      {
        "itemId": "15JuggernautEmblemItem",
        "count": 462,
        "place": 6.04,
        "rank": 9
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 423,
        "place": 7.1,
        "rank": 10
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 172,
        "place": 6.73,
        "rank": 11
      },
      {
        "itemId": "15ShotcallerEmblemItem",
        "count": 169,
        "place": 4.16,
        "rank": 12
      }
    ],
    "TFT15_Garen": [
      {
        "itemId": "Bloodthirster",
        "count": 14496,
        "place": 3.8,
        "rank": 1
      },
      {
        "itemId": "TitansResolve",
        "count": 14231,
        "place": 3.8,
        "rank": 2
      },
      {
        "itemId": "SpearOfShojin",
        "count": 12690,
        "place": 3.77,
        "rank": 3
      },
      {
        "itemId": "ThiefsGloves",
        "count": 5150,
        "place": 3.95,
        "rank": 4
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 3692,
        "place": 3.81,
        "rank": 5
      },
      {
        "itemId": "WarmogsArmor",
        "count": 2904,
        "place": 3.76,
        "rank": 6
      },
      {
        "itemId": "AdaptiveHelm",
        "count": 2777,
        "place": 4.26,
        "rank": 7
      },
      {
        "itemId": "Redemption",
        "count": 2226,
        "place": 3.69,
        "rank": 8
      },
      {
        "itemId": "SteraksGage",
        "count": 2165,
        "place": 4.11,
        "rank": 9
      },
      {
        "itemId": "IonicSpark",
        "count": 1839,
        "place": 3.93,
        "rank": 10
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 1796,
        "place": 3.99,
        "rank": 11
      },
      {
        "itemId": "RedBuff",
        "count": 1789,
        "place": 3.79,
        "rank": 12
      }
    ],
    "TFT15_Volibear": [
      {
        "itemId": "15SoulFighterEmblemItem",
        "count": 41857,
        "place": 3.9,
        "rank": 1
      },
      {
        "itemId": "Bloodthirster",
        "count": 39350,
        "place": 3.96,
        "rank": 2
      },
      {
        "itemId": "SteraksGage",
        "count": 33364,
        "place": 3.85,
        "rank": 3
      },
      {
        "itemId": "TitansResolve",
        "count": 19063,
        "place": 4,
        "rank": 4
      },
      {
        "itemId": "UnstableConcoction",
        "count": 18139,
        "place": 3.97,
        "rank": 5
      },
      {
        "itemId": "RunaansHurricane",
        "count": 16623,
        "place": 3.89,
        "rank": 6
      },
      {
        "itemId": "GuardianAngel",
        "count": 15248,
        "place": 3.87,
        "rank": 7
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 14560,
        "place": 4.24,
        "rank": 8
      },
      {
        "itemId": "InfinityEdge",
        "count": 14387,
        "place": 3.92,
        "rank": 9
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 13452,
        "place": 3.8,
        "rank": 10
      },
      {
        "itemId": "ThiefsGloves",
        "count": 10627,
        "place": 3.78,
        "rank": 11
      },
      {
        "itemId": "Quicksilver",
        "count": 5457,
        "place": 3.8,
        "rank": 12
      }
    ],
    "TFT15_Akali": [
      {
        "itemId": "Leviathan",
        "count": 81856,
        "place": 4.18,
        "rank": 1
      },
      {
        "itemId": "Quicksilver",
        "count": 74700,
        "place": 4.16,
        "rank": 2
      },
      {
        "itemId": "5LeviathanRadiant",
        "count": 8917,
        "place": 3.85,
        "rank": 3
      },
      {
        "itemId": "Artifact_Dawncore",
        "count": 3830,
        "place": 3.59,
        "rank": 4
      },
      {
        "itemId": "JeweledGauntlet",
        "count": 3458,
        "place": 3.87,
        "rank": 5
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 3085,
        "place": 4.15,
        "rank": 6
      },
      {
        "itemId": "ThiefsGloves",
        "count": 3029,
        "place": 3.77,
        "rank": 7
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 3008,
        "place": 4.03,
        "rank": 8
      },
      {
        "itemId": "UnstableConcoction",
        "count": 2935,
        "place": 3.66,
        "rank": 9
      },
      {
        "itemId": "GuardianAngel",
        "count": 2867,
        "place": 4.59,
        "rank": 10
      },
      {
        "itemId": "RapidFireCannon",
        "count": 2698,
        "place": 3.8,
        "rank": 11
      },
      {
        "itemId": "SpearOfShojin",
        "count": 2426,
        "place": 4.34,
        "rank": 12
      }
    ],
    "TFT15_JarvanIV": [
      {
        "itemId": "FrozenHeart",
        "count": 113664,
        "place": 4.43,
        "rank": 1
      },
      {
        "itemId": "RedBuff",
        "count": 54421,
        "place": 3.73,
        "rank": 2
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 53530,
        "place": 4.01,
        "rank": 3
      },
      {
        "itemId": "WarmogsArmor",
        "count": 50769,
        "place": 3.87,
        "rank": 4
      },
      {
        "itemId": "Redemption",
        "count": 30968,
        "place": 4.31,
        "rank": 5
      },
      {
        "itemId": "ThiefsGloves",
        "count": 28526,
        "place": 4.57,
        "rank": 6
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 25816,
        "place": 3.7,
        "rank": 7
      },
      {
        "itemId": "15CrystalRoseEmblemItem",
        "count": 25479,
        "place": 5.36,
        "rank": 8
      },
      {
        "itemId": "DragonsClaw",
        "count": 20118,
        "place": 3.88,
        "rank": 9
      },
      {
        "itemId": "IonicSpark",
        "count": 18291,
        "place": 3.76,
        "rank": 10
      },
      {
        "itemId": "AdaptiveHelm",
        "count": 17403,
        "place": 4.05,
        "rank": 11
      },
      {
        "itemId": "BrambleVest",
        "count": 15763,
        "place": 3.78,
        "rank": 12
      }
    ],
    "TFT15_Ryze": [
      {
        "itemId": "StatikkShiv",
        "count": 27829,
        "place": 3.87,
        "rank": 1
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 23298,
        "place": 4.05,
        "rank": 2
      },
      {
        "itemId": "Morellonomicon",
        "count": 23000,
        "place": 3.89,
        "rank": 3
      },
      {
        "itemId": "JeweledGauntlet",
        "count": 20320,
        "place": 4.08,
        "rank": 4
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 17173,
        "place": 4.03,
        "rank": 5
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 11993,
        "place": 3.96,
        "rank": 6
      },
      {
        "itemId": "SpearOfShojin",
        "count": 11521,
        "place": 4.17,
        "rank": 7
      },
      {
        "itemId": "HextechGunblade",
        "count": 9641,
        "place": 4.08,
        "rank": 8
      },
      {
        "itemId": "15SupremeCellsEmblemItem",
        "count": 9454,
        "place": 4.03,
        "rank": 9
      },
      {
        "itemId": "ThiefsGloves",
        "count": 9177,
        "place": 3.6,
        "rank": 10
      },
      {
        "itemId": "15BattleAcademiaEmblemItem",
        "count": 8285,
        "place": 4.04,
        "rank": 11
      },
      {
        "itemId": "BlueBuff",
        "count": 8108,
        "place": 4.02,
        "rank": 12
      }
    ],
    "TFT15_KSante": [
      {
        "itemId": "WarmogsArmor",
        "count": 69195,
        "place": 4.57,
        "rank": 1
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 67401,
        "place": 4.8,
        "rank": 2
      },
      {
        "itemId": "RedBuff",
        "count": 56739,
        "place": 4.59,
        "rank": 3
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 55537,
        "place": 4.45,
        "rank": 4
      },
      {
        "itemId": "Redemption",
        "count": 54820,
        "place": 4.73,
        "rank": 5
      },
      {
        "itemId": "BrambleVest",
        "count": 29063,
        "place": 4.47,
        "rank": 6
      },
      {
        "itemId": "NightHarvester",
        "count": 28976,
        "place": 4.52,
        "rank": 7
      },
      {
        "itemId": "FrozenHeart",
        "count": 25513,
        "place": 5.2,
        "rank": 8
      },
      {
        "itemId": "15CrystalRoseEmblemItem",
        "count": 25191,
        "place": 5.48,
        "rank": 9
      },
      {
        "itemId": "ThiefsGloves",
        "count": 22359,
        "place": 4.78,
        "rank": 10
      },
      {
        "itemId": "DragonsClaw",
        "count": 20789,
        "place": 4.51,
        "rank": 11
      },
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12
      }
    ],
    "TFT15_LeeSin": [
      {
        "itemId": "InfinityEdge",
        "count": 130356,
        "place": 3.76,
        "rank": 1
      },
      {
        "itemId": "UnstableConcoction",
        "count": 111827,
        "place": 3.83,
        "rank": 2
      },
      {
        "itemId": "SteraksGage",
        "count": 105577,
        "place": 3.68,
        "rank": 3
      },
      {
        "itemId": "Bloodthirster",
        "count": 73360,
        "place": 3.78,
        "rank": 4
      },
      {
        "itemId": "GuardianAngel",
        "count": 41349,
        "place": 3.69,
        "rank": 5
      },
      {
        "itemId": "TitansResolve",
        "count": 33334,
        "place": 3.8,
        "rank": 6
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 15107,
        "place": 3.47,
        "rank": 7
      },
      {
        "itemId": "15CrystalRoseEmblemItem",
        "count": 14848,
        "place": 4.86,
        "rank": 8
      },
      {
        "itemId": "PowerGauntlet",
        "count": 13886,
        "place": 3.62,
        "rank": 9
      },
      {
        "itemId": "ThiefsGloves",
        "count": 12757,
        "place": 4.13,
        "rank": 10
      },
      {
        "itemId": "Quicksilver",
        "count": 9868,
        "place": 3.64,
        "rank": 11
      },
      {
        "itemId": "4OrnnMuramana",
        "count": 8115,
        "place": 2.97,
        "rank": 12
      }
    ],
    "TFT15_Darius": [
      {
        "itemId": "Bloodthirster",
        "count": 72871,
        "place": 4.26,
        "rank": 1
      },
      {
        "itemId": "SteraksGage",
        "count": 64838,
        "place": 4.17,
        "rank": 2
      },
      {
        "itemId": "TitansResolve",
        "count": 62102,
        "place": 4.29,
        "rank": 3
      },
      {
        "itemId": "InfinityEdge",
        "count": 43592,
        "place": 4.29,
        "rank": 4
      },
      {
        "itemId": "UnstableConcoction",
        "count": 27298,
        "place": 4.37,
        "rank": 5
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 16201,
        "place": 4.21,
        "rank": 6
      },
      {
        "itemId": "GuardianAngel",
        "count": 11055,
        "place": 4.11,
        "rank": 7
      },
      {
        "itemId": "ThiefsGloves",
        "count": 6731,
        "place": 3.86,
        "rank": 8
      },
      {
        "itemId": "PowerGauntlet",
        "count": 5601,
        "place": 4.12,
        "rank": 9
      },
      {
        "itemId": "15DestroyerEmblemItem",
        "count": 4844,
        "place": 4.16,
        "rank": 10
      },
      {
        "itemId": "Quicksilver",
        "count": 4068,
        "place": 4.21,
        "rank": 11
      },
      {
        "itemId": "Deathblade",
        "count": 3873,
        "place": 3.94,
        "rank": 12
      }
    ],
    "TFT15_Senna": [
      {
        "itemId": "ThiefsGloves",
        "count": 11682,
        "place": 4.03,
        "rank": 1
      },
      {
        "itemId": "InfinityEdge",
        "count": 7417,
        "place": 3.73,
        "rank": 2
      },
      {
        "itemId": "RapidFireCannon",
        "count": 7304,
        "place": 3.59,
        "rank": 3
      },
      {
        "itemId": "SpearOfShojin",
        "count": 5595,
        "place": 3.48,
        "rank": 4
      },
      {
        "itemId": "LastWhisper",
        "count": 5347,
        "place": 3.42,
        "rank": 5
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 5312,
        "place": 3.62,
        "rank": 6
      },
      {
        "itemId": "Deathblade",
        "count": 4140,
        "place": 3.56,
        "rank": 7
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 3243,
        "place": 3.89,
        "rank": 8
      },
      {
        "itemId": "Morellonomicon",
        "count": 3190,
        "place": 3.64,
        "rank": 9
      },
      {
        "itemId": "PowerGauntlet",
        "count": 3049,
        "place": 3.33,
        "rank": 10
      },
      {
        "itemId": "StatikkShiv",
        "count": 2231,
        "place": 3.82,
        "rank": 11
      },
      {
        "itemId": "RunaansHurricane",
        "count": 1938,
        "place": 3.75,
        "rank": 12
      }
    ],
    "TFT15_KaiSa": [
      {
        "itemId": "InfinityEdge",
        "count": 38770,
        "place": 4.42,
        "rank": 1
      },
      {
        "itemId": "BlueBuff",
        "count": 19318,
        "place": 4.47,
        "rank": 2
      },
      {
        "itemId": "SpearOfShojin",
        "count": 14457,
        "place": 4.54,
        "rank": 3
      },
      {
        "itemId": "LastWhisper",
        "count": 13298,
        "place": 4.3,
        "rank": 4
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 9670,
        "place": 4.39,
        "rank": 5
      },
      {
        "itemId": "PowerGauntlet",
        "count": 8939,
        "place": 4.52,
        "rank": 6
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 7130,
        "place": 4.57,
        "rank": 7
      },
      {
        "itemId": "Deathblade",
        "count": 4749,
        "place": 4.56,
        "rank": 8
      },
      {
        "itemId": "5InfinityEdgeRadiant",
        "count": 1795,
        "place": 4.12,
        "rank": 9
      },
      {
        "itemId": "RunaansHurricane",
        "count": 1584,
        "place": 4.54,
        "rank": 10
      },
      {
        "itemId": "5BlueBuffRadiant",
        "count": 1464,
        "place": 4.12,
        "rank": 11
      },
      {
        "itemId": "RapidFireCannon",
        "count": 1337,
        "place": 4.23,
        "rank": 12
      }
    ],
    "TFT15_Kennen": [
      {
        "itemId": "GuinsoosRageblade",
        "count": 6579,
        "place": 4.3,
        "rank": 1
      },
      {
        "itemId": "JeweledGauntlet",
        "count": 6386,
        "place": 4.23,
        "rank": 2
      },
      {
        "itemId": "Leviathan",
        "count": 3640,
        "place": 4.34,
        "rank": 3
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 1153,
        "place": 4.12,
        "rank": 4
      },
      {
        "itemId": "SpearOfShojin",
        "count": 908,
        "place": 4.36,
        "rank": 5
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 828,
        "place": 4.41,
        "rank": 6
      },
      {
        "itemId": "ThiefsGloves",
        "count": 589,
        "place": 4.09,
        "rank": 7
      },
      {
        "itemId": "PowerGauntlet",
        "count": 589,
        "place": 4.46,
        "rank": 8
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 532,
        "place": 3.57,
        "rank": 9
      },
      {
        "itemId": "HextechGunblade",
        "count": 389,
        "place": 4.57,
        "rank": 10
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 302,
        "place": 4.2,
        "rank": 11
      },
      {
        "itemId": "StatikkShiv",
        "count": 250,
        "place": 4.53,
        "rank": 12
      }
    ],
    "TFT15_Karma": [
      {
        "itemId": "JeweledGauntlet",
        "count": 128082,
        "place": 3.98,
        "rank": 1
      },
      {
        "itemId": "BlueBuff",
        "count": 98620,
        "place": 3.94,
        "rank": 2
      },
      {
        "itemId": "StatikkShiv",
        "count": 65656,
        "place": 3.89,
        "rank": 3
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 30954,
        "place": 3.95,
        "rank": 4
      },
      {
        "itemId": "SpearOfShojin",
        "count": 28635,
        "place": 4.01,
        "rank": 5
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 27540,
        "place": 3.96,
        "rank": 6
      },
      {
        "itemId": "Leviathan",
        "count": 20698,
        "place": 4.02,
        "rank": 7
      },
      {
        "itemId": "Morellonomicon",
        "count": 17542,
        "place": 4.05,
        "rank": 8
      },
      {
        "itemId": "PowerGauntlet",
        "count": 15943,
        "place": 4.05,
        "rank": 9
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 7902,
        "place": 3.99,
        "rank": 10
      },
      {
        "itemId": "AdaptiveHelm",
        "count": 5797,
        "place": 3.92,
        "rank": 11
      },
      {
        "itemId": "RapidFireCannon",
        "count": 5684,
        "place": 4.07,
        "rank": 12
      }
    ],
    "TFT15_Aatrox": [
      {
        "itemId": "ThiefsGloves",
        "count": 7088,
        "place": 4.04,
        "rank": 1
      },
      {
        "itemId": "WarmogsArmor",
        "count": 7071,
        "place": 4.02,
        "rank": 2
      },
      {
        "itemId": "IonicSpark",
        "count": 6187,
        "place": 3.8,
        "rank": 3
      },
      {
        "itemId": "RedBuff",
        "count": 5130,
        "place": 3.92,
        "rank": 4
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 4512,
        "place": 4.06,
        "rank": 5
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 3543,
        "place": 3.65,
        "rank": 6
      },
      {
        "itemId": "15EmpyreanEmblemItem",
        "count": 3029,
        "place": 5.66,
        "rank": 7
      },
      {
        "itemId": "SteraksGage",
        "count": 2349,
        "place": 4.21,
        "rank": 8
      },
      {
        "itemId": "DragonsClaw",
        "count": 2255,
        "place": 3.81,
        "rank": 9
      },
      {
        "itemId": "Redemption",
        "count": 2232,
        "place": 3.62,
        "rank": 10
      },
      {
        "itemId": "BrambleVest",
        "count": 2091,
        "place": 3.61,
        "rank": 11
      },
      {
        "itemId": "15ShotcallerEmblemItem",
        "count": 1733,
        "place": 3.84,
        "rank": 12
      }
    ],
    "TFT15_Yone": [
      {
        "itemId": "Bloodthirster",
        "count": 62106,
        "place": 3.64,
        "rank": 1
      },
      {
        "itemId": "GuardianAngel",
        "count": 45165,
        "place": 3.52,
        "rank": 2
      },
      {
        "itemId": "SteraksGage",
        "count": 32437,
        "place": 3.62,
        "rank": 3
      },
      {
        "itemId": "TitansResolve",
        "count": 32272,
        "place": 3.66,
        "rank": 4
      },
      {
        "itemId": "UnstableConcoction",
        "count": 19682,
        "place": 3.55,
        "rank": 5
      },
      {
        "itemId": "InfinityEdge",
        "count": 18684,
        "place": 3.7,
        "rank": 6
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 18268,
        "place": 3.4,
        "rank": 7
      },
      {
        "itemId": "ThiefsGloves",
        "count": 12790,
        "place": 3.47,
        "rank": 8
      },
      {
        "itemId": "Quicksilver",
        "count": 10759,
        "place": 3.49,
        "rank": 9
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 9088,
        "place": 3.86,
        "rank": 10
      },
      {
        "itemId": "RunaansHurricane",
        "count": 8888,
        "place": 3.57,
        "rank": 11
      },
      {
        "itemId": "15SoulFighterEmblemItem",
        "count": 7846,
        "place": 3.49,
        "rank": 12
      }
    ],
    "TFT15_Neeko": [
      {
        "itemId": "ThiefsGloves",
        "count": 13957,
        "place": 4.25,
        "rank": 1
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 11976,
        "place": 3.21,
        "rank": 2
      },
      {
        "itemId": "WarmogsArmor",
        "count": 9579,
        "place": 3.02,
        "rank": 3
      },
      {
        "itemId": "Redemption",
        "count": 8409,
        "place": 2.94,
        "rank": 4
      },
      {
        "itemId": "RedBuff",
        "count": 7527,
        "place": 4.15,
        "rank": 5
      },
      {
        "itemId": "NightHarvester",
        "count": 6819,
        "place": 2.81,
        "rank": 6
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 6265,
        "place": 4.19,
        "rank": 7
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 5376,
        "place": 5.32,
        "rank": 8
      },
      {
        "itemId": "DragonsClaw",
        "count": 5282,
        "place": 2.95,
        "rank": 9
      },
      {
        "itemId": "TitansResolve",
        "count": 5128,
        "place": 5.26,
        "rank": 10
      },
      {
        "itemId": "Crownguard",
        "count": 4940,
        "place": 2.65,
        "rank": 11
      },
      {
        "itemId": "GuardianAngel",
        "count": 4748,
        "place": 5.17,
        "rank": 12
      }
    ],
    "TFT15_Janna": [
      {
        "itemId": "JeweledGauntlet",
        "count": 28282,
        "place": 4.37,
        "rank": 1
      },
      {
        "itemId": "BlueBuff",
        "count": 22125,
        "place": 4.37,
        "rank": 2
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 14019,
        "place": 4.36,
        "rank": 3
      },
      {
        "itemId": "15ChallengerEmblemItem",
        "count": 11728,
        "place": 4.05,
        "rank": 4
      },
      {
        "itemId": "SpearOfShojin",
        "count": 11689,
        "place": 5.44,
        "rank": 5
      },
      {
        "itemId": "Leviathan",
        "count": 10398,
        "place": 4.41,
        "rank": 6
      },
      {
        "itemId": "Morellonomicon",
        "count": 9323,
        "place": 4.6,
        "rank": 7
      },
      {
        "itemId": "StatikkShiv",
        "count": 7696,
        "place": 3.87,
        "rank": 8
      },
      {
        "itemId": "RapidFireCannon",
        "count": 7584,
        "place": 4.54,
        "rank": 9
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 6681,
        "place": 4.77,
        "rank": 10
      },
      {
        "itemId": "HextechGunblade",
        "count": 5492,
        "place": 4.7,
        "rank": 11
      },
      {
        "itemId": "ForceOfNature",
        "count": 5485,
        "place": 4.19,
        "rank": 12
      }
    ],
    "TFT15_Yasuo": [
      {
        "itemId": "InfinityEdge",
        "count": 13217,
        "place": 4.33,
        "rank": 1
      },
      {
        "itemId": "UnstableConcoction",
        "count": 6952,
        "place": 4.27,
        "rank": 2
      },
      {
        "itemId": "15BastionEmblemItem",
        "count": 6035,
        "place": 4.27,
        "rank": 3
      },
      {
        "itemId": "GuardianAngel",
        "count": 5542,
        "place": 4.24,
        "rank": 4
      },
      {
        "itemId": "Bloodthirster",
        "count": 5466,
        "place": 4.2,
        "rank": 5
      },
      {
        "itemId": "PowerGauntlet",
        "count": 3642,
        "place": 4.36,
        "rank": 6
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 3242,
        "place": 4.06,
        "rank": 7
      },
      {
        "itemId": "TitansResolve",
        "count": 3057,
        "place": 4.31,
        "rank": 8
      },
      {
        "itemId": "SteraksGage",
        "count": 2811,
        "place": 4.12,
        "rank": 9
      },
      {
        "itemId": "Quicksilver",
        "count": 1496,
        "place": 4.23,
        "rank": 10
      },
      {
        "itemId": "LastWhisper",
        "count": 1160,
        "place": 4.38,
        "rank": 11
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 1128,
        "place": 4.6,
        "rank": 12
      }
    ],
    "TFT15_Samira": [
      {
        "itemId": "InfinityEdge",
        "count": 219711,
        "place": 3.93,
        "rank": 1
      },
      {
        "itemId": "SpearOfShojin",
        "count": 172274,
        "place": 3.95,
        "rank": 2
      },
      {
        "itemId": "PowerGauntlet",
        "count": 83447,
        "place": 3.91,
        "rank": 3
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 70807,
        "place": 3.86,
        "rank": 4
      },
      {
        "itemId": "LastWhisper",
        "count": 67901,
        "place": 3.9,
        "rank": 5
      },
      {
        "itemId": "BlueBuff",
        "count": 42625,
        "place": 3.92,
        "rank": 6
      },
      {
        "itemId": "Deathblade",
        "count": 27806,
        "place": 3.79,
        "rank": 7
      },
      {
        "itemId": "RapidFireCannon",
        "count": 13758,
        "place": 4.08,
        "rank": 8
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 12070,
        "place": 4.31,
        "rank": 9
      },
      {
        "itemId": "UnstableConcoction",
        "count": 10672,
        "place": 3.93,
        "rank": 10
      },
      {
        "itemId": "RunaansHurricane",
        "count": 8359,
        "place": 3.93,
        "rank": 11
      },
      {
        "itemId": "5InfinityEdgeRadiant",
        "count": 8256,
        "place": 4,
        "rank": 12
      }
    ],
    "TFT15_Udyr": [
      {
        "itemId": "ThiefsGloves",
        "count": 25880,
        "place": 4.57,
        "rank": 1
      },
      {
        "itemId": "15CrystalRoseEmblemItem",
        "count": 21501,
        "place": 5.67,
        "rank": 2
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 10727,
        "place": 4.84,
        "rank": 3
      },
      {
        "itemId": "15ShotcallerEmblemItem",
        "count": 10439,
        "place": 3.67,
        "rank": 4
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 10020,
        "place": 4.5,
        "rank": 5
      },
      {
        "itemId": "WarmogsArmor",
        "count": 9829,
        "place": 4.63,
        "rank": 6
      },
      {
        "itemId": "RedBuff",
        "count": 9475,
        "place": 4.73,
        "rank": 7
      },
      {
        "itemId": "Redemption",
        "count": 8350,
        "place": 4.61,
        "rank": 8
      },
      {
        "itemId": "15EmpyreanEmblemItem",
        "count": 5810,
        "place": 5.52,
        "rank": 9
      },
      {
        "itemId": "SteraksGage",
        "count": 5751,
        "place": 4.82,
        "rank": 10
      },
      {
        "itemId": "FrozenHeart",
        "count": 5544,
        "place": 4.86,
        "rank": 11
      },
      {
        "itemId": "BrambleVest",
        "count": 5420,
        "place": 4.31,
        "rank": 12
      }
    ],
    "TFT15_Viego": [
      {
        "itemId": "GuinsoosRageblade",
        "count": 29654,
        "place": 3.65,
        "rank": 1
      },
      {
        "itemId": "JeweledGauntlet",
        "count": 26184,
        "place": 3.69,
        "rank": 2
      },
      {
        "itemId": "GuardianAngel",
        "count": 26093,
        "place": 3.58,
        "rank": 3
      },
      {
        "itemId": "ThiefsGloves",
        "count": 19519,
        "place": 3.77,
        "rank": 4
      },
      {
        "itemId": "UnstableConcoction",
        "count": 11841,
        "place": 3.74,
        "rank": 5
      },
      {
        "itemId": "Bloodthirster",
        "count": 5781,
        "place": 3.81,
        "rank": 6
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 4288,
        "place": 4.11,
        "rank": 7
      },
      {
        "itemId": "TitansResolve",
        "count": 3891,
        "place": 3.77,
        "rank": 8
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 3541,
        "place": 3.63,
        "rank": 9
      },
      {
        "itemId": "Artifact_RapidFirecannon",
        "count": 1857,
        "place": 3.53,
        "rank": 10
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 1645,
        "place": 3.43,
        "rank": 11
      },
      {
        "itemId": "Artifact_WitsEnd",
        "count": 1265,
        "place": 3.1,
        "rank": 12
      }
    ],
    "TFT15_Katarina": [
      {
        "itemId": "GuardianAngel",
        "count": 93925,
        "place": 4.24,
        "rank": 1
      },
      {
        "itemId": "Leviathan",
        "count": 89975,
        "place": 4.24,
        "rank": 2
      },
      {
        "itemId": "UnstableConcoction",
        "count": 89500,
        "place": 4.28,
        "rank": 3
      },
      {
        "itemId": "5HandOfJusticeRadiant",
        "count": 9892,
        "place": 3.6,
        "rank": 4
      },
      {
        "itemId": "JeweledGauntlet",
        "count": 4636,
        "place": 4.34,
        "rank": 5
      },
      {
        "itemId": "PowerGauntlet",
        "count": 3855,
        "place": 4.08,
        "rank": 6
      },
      {
        "itemId": "5LeviathanRadiant",
        "count": 2651,
        "place": 3.97,
        "rank": 7
      },
      {
        "itemId": "4OrnnZhonyasParadox",
        "count": 2554,
        "place": 3.59,
        "rank": 8
      },
      {
        "itemId": "Artifact_Dawncore",
        "count": 2180,
        "place": 3.92,
        "rank": 9
      },
      {
        "itemId": "Artifact_SeekersArmguard",
        "count": 1544,
        "place": 3.77,
        "rank": 10
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 1499,
        "place": 4.21,
        "rank": 11
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 1301,
        "place": 4.05,
        "rank": 12
      }
    ],
    "TFT15_Rakan": [
      {
        "itemId": "GargoyleStoneplate",
        "count": 56333,
        "place": 4.13,
        "rank": 1
      },
      {
        "itemId": "IonicSpark",
        "count": 51011,
        "place": 4.15,
        "rank": 2
      },
      {
        "itemId": "Redemption",
        "count": 31686,
        "place": 4.04,
        "rank": 3
      },
      {
        "itemId": "WarmogsArmor",
        "count": 28582,
        "place": 4.14,
        "rank": 4
      },
      {
        "itemId": "RedBuff",
        "count": 13578,
        "place": 4.13,
        "rank": 5
      },
      {
        "itemId": "NightHarvester",
        "count": 13108,
        "place": 3.96,
        "rank": 6
      },
      {
        "itemId": "DragonsClaw",
        "count": 12594,
        "place": 4.17,
        "rank": 7
      },
      {
        "itemId": "BrambleVest",
        "count": 8393,
        "place": 3.8,
        "rank": 8
      },
      {
        "itemId": "FrozenHeart",
        "count": 7361,
        "place": 3.84,
        "rank": 9
      },
      {
        "itemId": "ThiefsGloves",
        "count": 6568,
        "place": 3.94,
        "rank": 10
      },
      {
        "itemId": "Crownguard",
        "count": 5629,
        "place": 3.89,
        "rank": 11
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 5191,
        "place": 4.68,
        "rank": 12
      }
    ],
    "TFT15_Yuumi": [
      {
        "itemId": "JeweledGauntlet",
        "count": 97358,
        "place": 4.28,
        "rank": 1
      },
      {
        "itemId": "HextechGunblade",
        "count": 71568,
        "place": 4.25,
        "rank": 2
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 42330,
        "place": 4.22,
        "rank": 3
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 34376,
        "place": 4.21,
        "rank": 4
      },
      {
        "itemId": "Morellonomicon",
        "count": 25575,
        "place": 3.8,
        "rank": 5
      },
      {
        "itemId": "StatikkShiv",
        "count": 22448,
        "place": 3.82,
        "rank": 6
      },
      {
        "itemId": "BlueBuff",
        "count": 21162,
        "place": 3.82,
        "rank": 7
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 16399,
        "place": 4.26,
        "rank": 8
      },
      {
        "itemId": "RapidFireCannon",
        "count": 13587,
        "place": 3.85,
        "rank": 9
      },
      {
        "itemId": "PowerGauntlet",
        "count": 13243,
        "place": 4.19,
        "rank": 10
      },
      {
        "itemId": "SpearOfShojin",
        "count": 9281,
        "place": 3.92,
        "rank": 11
      },
      {
        "itemId": "Leviathan",
        "count": 8639,
        "place": 3.75,
        "rank": 12
      }
    ],
    "TFT15_Jayce": [
      {
        "itemId": "ThiefsGloves",
        "count": 18335,
        "place": 3.97,
        "rank": 1
      },
      {
        "itemId": "SteraksGage",
        "count": 18081,
        "place": 3.82,
        "rank": 2
      },
      {
        "itemId": "Bloodthirster",
        "count": 17780,
        "place": 4.16,
        "rank": 3
      },
      {
        "itemId": "TitansResolve",
        "count": 16773,
        "place": 4.29,
        "rank": 4
      },
      {
        "itemId": "WarmogsArmor",
        "count": 13421,
        "place": 4.03,
        "rank": 5
      },
      {
        "itemId": "Deathblade",
        "count": 9151,
        "place": 3.8,
        "rank": 6
      },
      {
        "itemId": "UnstableConcoction",
        "count": 7808,
        "place": 3.79,
        "rank": 7
      },
      {
        "itemId": "InfinityEdge",
        "count": 6353,
        "place": 3.8,
        "rank": 8
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 5117,
        "place": 3.72,
        "rank": 9
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 4438,
        "place": 4.35,
        "rank": 10
      },
      {
        "itemId": "GuardianAngel",
        "count": 3824,
        "place": 3.72,
        "rank": 11
      },
      {
        "itemId": "Redemption",
        "count": 3442,
        "place": 3.79,
        "rank": 12
      }
    ],
    "TFT15_Caitlyn": [
      {
        "itemId": "InfinityEdge",
        "count": 30342,
        "place": 4.29,
        "rank": 1
      },
      {
        "itemId": "SpearOfShojin",
        "count": 16156,
        "place": 4.3,
        "rank": 2
      },
      {
        "itemId": "BlueBuff",
        "count": 14194,
        "place": 4.31,
        "rank": 3
      },
      {
        "itemId": "Deathblade",
        "count": 10564,
        "place": 4.18,
        "rank": 4
      },
      {
        "itemId": "LastWhisper",
        "count": 7215,
        "place": 4.27,
        "rank": 5
      },
      {
        "itemId": "PowerGauntlet",
        "count": 6664,
        "place": 4.25,
        "rank": 6
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 6304,
        "place": 4.25,
        "rank": 7
      },
      {
        "itemId": "RapidFireCannon",
        "count": 1939,
        "place": 4.35,
        "rank": 8
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 1910,
        "place": 4.67,
        "rank": 9
      },
      {
        "itemId": "Leviathan",
        "count": 1338,
        "place": 4.43,
        "rank": 10
      },
      {
        "itemId": "4OrnnTheCollector",
        "count": 1203,
        "place": 4.4,
        "rank": 11
      },
      {
        "itemId": "5InfinityEdgeRadiant",
        "count": 1077,
        "place": 4.27,
        "rank": 12
      }
    ],
    "TFT15_Ezreal": [
      {
        "itemId": "JeweledGauntlet",
        "count": 1950,
        "place": 4.22,
        "rank": 1
      },
      {
        "itemId": "SpearOfShojin",
        "count": 1764,
        "place": 3.62,
        "rank": 2
      },
      {
        "itemId": "Leviathan",
        "count": 1369,
        "place": 3.66,
        "rank": 3
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 1329,
        "place": 4.63,
        "rank": 4
      },
      {
        "itemId": "StatikkShiv",
        "count": 1172,
        "place": 5.13,
        "rank": 5
      },
      {
        "itemId": "ThiefsGloves",
        "count": 1148,
        "place": 3.76,
        "rank": 6
      },
      {
        "itemId": "BlueBuff",
        "count": 1014,
        "place": 3.88,
        "rank": 7
      },
      {
        "itemId": "15DestroyerEmblemItem",
        "count": 809,
        "place": 4.29,
        "rank": 8
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 707,
        "place": 3.7,
        "rank": 9
      },
      {
        "itemId": "HextechGunblade",
        "count": 668,
        "place": 3.93,
        "rank": 10
      },
      {
        "itemId": "Morellonomicon",
        "count": 519,
        "place": 4.1,
        "rank": 11
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 490,
        "place": 4.18,
        "rank": 12
      }
    ],
    "TFT15_Kalista": [
      {
        "itemId": "15EdgelordEmblemItem",
        "count": 557,
        "place": 4.51,
        "rank": 1
      },
      {
        "itemId": "15BattleAcademiaEmblemItem",
        "count": 331,
        "place": 6.39,
        "rank": 2
      }
    ],
    "TFT15_Malphite": [
      {
        "itemId": "GargoyleStoneplate",
        "count": 103126,
        "place": 4.67,
        "rank": 1
      },
      {
        "itemId": "WarmogsArmor",
        "count": 74050,
        "place": 4.67,
        "rank": 2
      },
      {
        "itemId": "Redemption",
        "count": 66635,
        "place": 4.65,
        "rank": 3
      },
      {
        "itemId": "BrambleVest",
        "count": 35122,
        "place": 4.36,
        "rank": 4
      },
      {
        "itemId": "RedBuff",
        "count": 24814,
        "place": 4.68,
        "rank": 5
      },
      {
        "itemId": "DragonsClaw",
        "count": 22796,
        "place": 4.73,
        "rank": 6
      },
      {
        "itemId": "NightHarvester",
        "count": 17366,
        "place": 4.63,
        "rank": 7
      },
      {
        "itemId": "Bloodthirster",
        "count": 10131,
        "place": 4.36,
        "rank": 8
      },
      {
        "itemId": "TitansResolve",
        "count": 8242,
        "place": 4.36,
        "rank": 9
      },
      {
        "itemId": "FrozenHeart",
        "count": 7755,
        "place": 4.88,
        "rank": 10
      },
      {
        "itemId": "SpearOfShojin",
        "count": 5914,
        "place": 4.2,
        "rank": 11
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 5640,
        "place": 4.82,
        "rank": 12
      }
    ],
    "TFT15_Poppy": [
      {
        "itemId": "GargoyleStoneplate",
        "count": 84463,
        "place": 4.48,
        "rank": 1
      },
      {
        "itemId": "WarmogsArmor",
        "count": 63826,
        "place": 4.39,
        "rank": 2
      },
      {
        "itemId": "Redemption",
        "count": 43864,
        "place": 4.39,
        "rank": 3
      },
      {
        "itemId": "RedBuff",
        "count": 35873,
        "place": 4.44,
        "rank": 4
      },
      {
        "itemId": "FrozenHeart",
        "count": 35669,
        "place": 4.39,
        "rank": 5
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 31242,
        "place": 4.38,
        "rank": 6
      },
      {
        "itemId": "Crownguard",
        "count": 29265,
        "place": 4.43,
        "rank": 7
      },
      {
        "itemId": "SteraksGage",
        "count": 24304,
        "place": 4.24,
        "rank": 8
      },
      {
        "itemId": "BrambleVest",
        "count": 24303,
        "place": 4.28,
        "rank": 9
      },
      {
        "itemId": "DragonsClaw",
        "count": 22679,
        "place": 4.5,
        "rank": 10
      },
      {
        "itemId": "NightHarvester",
        "count": 21635,
        "place": 4.29,
        "rank": 11
      },
      {
        "itemId": "ThiefsGloves",
        "count": 8399,
        "place": 3.92,
        "rank": 12
      }
    ],
    "TFT15_Jhin": [
      {
        "itemId": "InfinityEdge",
        "count": 5895,
        "place": 5.96,
        "rank": 1
      },
      {
        "itemId": "Deathblade",
        "count": 1927,
        "place": 4.43,
        "rank": 2
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 1915,
        "place": 4.43,
        "rank": 3
      },
      {
        "itemId": "LastWhisper",
        "count": 1638,
        "place": 5.04,
        "rank": 4
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 1633,
        "place": 5.24,
        "rank": 5
      },
      {
        "itemId": "SpearOfShojin",
        "count": 1388,
        "place": 6.07,
        "rank": 6
      },
      {
        "itemId": "PowerGauntlet",
        "count": 480,
        "place": 4.5,
        "rank": 7
      },
      {
        "itemId": "15JuggernautEmblemItem",
        "count": 105,
        "place": 6.52,
        "rank": 8
      },
      {
        "itemId": "7ShimmerscaleGamblersBlade",
        "count": 104,
        "place": 4.28,
        "rank": 9
      }
    ],
    "TFT15_Vi": [
      {
        "itemId": "ThiefsGloves",
        "count": 17407,
        "place": 4.32,
        "rank": 1
      },
      {
        "itemId": "15ShotcallerEmblemItem",
        "count": 7592,
        "place": 3.29,
        "rank": 2
      },
      {
        "itemId": "InfinityEdge",
        "count": 5427,
        "place": 4.43,
        "rank": 3
      },
      {
        "itemId": "UnstableConcoction",
        "count": 4993,
        "place": 5.19,
        "rank": 4
      },
      {
        "itemId": "GuardianAngel",
        "count": 4512,
        "place": 4.4,
        "rank": 5
      },
      {
        "itemId": "SteraksGage",
        "count": 4319,
        "place": 4.78,
        "rank": 6
      },
      {
        "itemId": "WarmogsArmor",
        "count": 4106,
        "place": 4.1,
        "rank": 7
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 3996,
        "place": 4.38,
        "rank": 8
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 3912,
        "place": 4.74,
        "rank": 9
      },
      {
        "itemId": "Redemption",
        "count": 3720,
        "place": 4.82,
        "rank": 10
      },
      {
        "itemId": "RedBuff",
        "count": 3574,
        "place": 4.76,
        "rank": 11
      },
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 2053,
        "place": 3.07,
        "rank": 12
      }
    ],
    "TFT15_Ashe": [
      {
        "itemId": "GuinsoosRageblade",
        "count": 310555,
        "place": 5.09,
        "rank": 1
      },
      {
        "itemId": "RunaansHurricane",
        "count": 274418,
        "place": 4.91,
        "rank": 2
      },
      {
        "itemId": "InfinityEdge",
        "count": 149015,
        "place": 5.25,
        "rank": 3
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 76557,
        "place": 4.98,
        "rank": 4
      },
      {
        "itemId": "HextechGunblade",
        "count": 36271,
        "place": 5.15,
        "rank": 5
      },
      {
        "itemId": "Deathblade",
        "count": 20505,
        "place": 5.07,
        "rank": 6
      },
      {
        "itemId": "5RunaansHurricaneRadiant",
        "count": 13291,
        "place": 4.64,
        "rank": 7
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 12514,
        "place": 4.57,
        "rank": 8
      },
      {
        "itemId": "LastWhisper",
        "count": 12478,
        "place": 5.18,
        "rank": 9
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 11591,
        "place": 5.19,
        "rank": 10
      },
      {
        "itemId": "GuardianAngel",
        "count": 11551,
        "place": 4.84,
        "rank": 11
      },
      {
        "itemId": "RapidFireCannon",
        "count": 8798,
        "place": 5.22,
        "rank": 12
      }
    ],
    "TFT15_Kobuko": [
      {
        "itemId": "WarmogsArmor",
        "count": 16127,
        "place": 4.28,
        "rank": 1
      },
      {
        "itemId": "SteraksGage",
        "count": 14549,
        "place": 4.26,
        "rank": 2
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 14004,
        "place": 4.49,
        "rank": 3
      },
      {
        "itemId": "FrozenHeart",
        "count": 9779,
        "place": 4.35,
        "rank": 4
      },
      {
        "itemId": "15StarGuardianEmblemItem",
        "count": 7817,
        "place": 4.62,
        "rank": 5
      },
      {
        "itemId": "ThiefsGloves",
        "count": 7191,
        "place": 3.9,
        "rank": 6
      },
      {
        "itemId": "Redemption",
        "count": 6347,
        "place": 4.08,
        "rank": 7
      },
      {
        "itemId": "DragonsClaw",
        "count": 4679,
        "place": 4.18,
        "rank": 8
      },
      {
        "itemId": "BrambleVest",
        "count": 4419,
        "place": 4.04,
        "rank": 9
      },
      {
        "itemId": "NightHarvester",
        "count": 3797,
        "place": 4.35,
        "rank": 10
      },
      {
        "itemId": "Crownguard",
        "count": 3042,
        "place": 4.42,
        "rank": 11
      },
      {
        "itemId": "RedBuff",
        "count": 2887,
        "place": 4.32,
        "rank": 12
      }
    ],
    "TFT15_Ziggs": [
      {
        "itemId": "GuinsoosRageblade",
        "count": 108702,
        "place": 4.63,
        "rank": 1
      },
      {
        "itemId": "JeweledGauntlet",
        "count": 57734,
        "place": 4.59,
        "rank": 2
      },
      {
        "itemId": "StatikkShiv",
        "count": 44566,
        "place": 4.49,
        "rank": 3
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 39820,
        "place": 4.46,
        "rank": 4
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 24280,
        "place": 4.45,
        "rank": 5
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 22217,
        "place": 4.34,
        "rank": 6
      },
      {
        "itemId": "SpearOfShojin",
        "count": 15971,
        "place": 4.77,
        "rank": 7
      },
      {
        "itemId": "HextechGunblade",
        "count": 15014,
        "place": 4.54,
        "rank": 8
      },
      {
        "itemId": "Leviathan",
        "count": 11800,
        "place": 4.42,
        "rank": 9
      },
      {
        "itemId": "RapidFireCannon",
        "count": 9320,
        "place": 4.51,
        "rank": 10
      },
      {
        "itemId": "Morellonomicon",
        "count": 6593,
        "place": 4.55,
        "rank": 11
      },
      {
        "itemId": "PowerGauntlet",
        "count": 5875,
        "place": 4.35,
        "rank": 12
      }
    ],
    "TFT15_Sivir": [
      {
        "itemId": "InfinityEdge",
        "count": 49605,
        "place": 4.92,
        "rank": 1
      },
      {
        "itemId": "SpearOfShojin",
        "count": 27806,
        "place": 4.77,
        "rank": 2
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 23520,
        "place": 5.23,
        "rank": 3
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 17586,
        "place": 4.87,
        "rank": 4
      },
      {
        "itemId": "Deathblade",
        "count": 12721,
        "place": 4.55,
        "rank": 5
      },
      {
        "itemId": "RunaansHurricane",
        "count": 9077,
        "place": 4.8,
        "rank": 6
      },
      {
        "itemId": "LastWhisper",
        "count": 8167,
        "place": 4.5,
        "rank": 7
      },
      {
        "itemId": "PowerGauntlet",
        "count": 7674,
        "place": 4.46,
        "rank": 8
      },
      {
        "itemId": "ThiefsGloves",
        "count": 7179,
        "place": 4.4,
        "rank": 9
      },
      {
        "itemId": "RapidFireCannon",
        "count": 5599,
        "place": 4.71,
        "rank": 10
      },
      {
        "itemId": "15ShotcallerEmblemItem",
        "count": 4727,
        "place": 4.44,
        "rank": 11
      },
      {
        "itemId": "BlueBuff",
        "count": 4585,
        "place": 4.64,
        "rank": 12
      }
    ],
    "TFT15_Sett": [
      {
        "itemId": "GargoyleStoneplate",
        "count": 178839,
        "place": 3.94,
        "rank": 1
      },
      {
        "itemId": "WarmogsArmor",
        "count": 124198,
        "place": 3.85,
        "rank": 2
      },
      {
        "itemId": "Redemption",
        "count": 97817,
        "place": 4,
        "rank": 3
      },
      {
        "itemId": "RedBuff",
        "count": 56216,
        "place": 3.86,
        "rank": 4
      },
      {
        "itemId": "DragonsClaw",
        "count": 50453,
        "place": 3.85,
        "rank": 5
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 50132,
        "place": 3.84,
        "rank": 6
      },
      {
        "itemId": "BrambleVest",
        "count": 49844,
        "place": 3.78,
        "rank": 7
      },
      {
        "itemId": "FrozenHeart",
        "count": 34330,
        "place": 4.2,
        "rank": 8
      },
      {
        "itemId": "NightHarvester",
        "count": 31935,
        "place": 3.68,
        "rank": 9
      },
      {
        "itemId": "Crownguard",
        "count": 14790,
        "place": 4.06,
        "rank": 10
      },
      {
        "itemId": "SteraksGage",
        "count": 12033,
        "place": 3.77,
        "rank": 11
      },
      {
        "itemId": "AdaptiveHelm",
        "count": 9883,
        "place": 3.98,
        "rank": 12
      }
    ],
    "TFT15_Kayle": [
      {
        "itemId": "JeweledGauntlet",
        "count": 68462,
        "place": 4.39,
        "rank": 1
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 62987,
        "place": 4.32,
        "rank": 2
      },
      {
        "itemId": "RapidFireCannon",
        "count": 44990,
        "place": 4.36,
        "rank": 3
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 38056,
        "place": 4.39,
        "rank": 4
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 14214,
        "place": 4.31,
        "rank": 5
      },
      {
        "itemId": "HextechGunblade",
        "count": 4914,
        "place": 4.78,
        "rank": 6
      },
      {
        "itemId": "PowerGauntlet",
        "count": 4277,
        "place": 4.55,
        "rank": 7
      },
      {
        "itemId": "5GiantSlayerRadiant",
        "count": 2716,
        "place": 3.96,
        "rank": 8
      },
      {
        "itemId": "7ShimmerscaleGamblersBlade",
        "count": 2675,
        "place": 4.07,
        "rank": 9
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 2621,
        "place": 3.97,
        "rank": 10
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 2184,
        "place": 3.81,
        "rank": 11
      },
      {
        "itemId": "Quicksilver",
        "count": 1753,
        "place": 4.58,
        "rank": 12
      }
    ],
    "TFT15_Gangplank": [
      {
        "itemId": "ThiefsGloves",
        "count": 7426,
        "place": 3.95,
        "rank": 1
      },
      {
        "itemId": "SpearOfShojin",
        "count": 6697,
        "place": 4.69,
        "rank": 2
      },
      {
        "itemId": "HextechGunblade",
        "count": 4520,
        "place": 4.59,
        "rank": 3
      },
      {
        "itemId": "Bloodthirster",
        "count": 3959,
        "place": 5.52,
        "rank": 4
      },
      {
        "itemId": "GuinsoosRageblade",
        "count": 2643,
        "place": 4.63,
        "rank": 5
      },
      {
        "itemId": "GuardianAngel",
        "count": 2470,
        "place": 5.42,
        "rank": 6
      },
      {
        "itemId": "SteraksGage",
        "count": 2390,
        "place": 4.86,
        "rank": 7
      },
      {
        "itemId": "RunaansHurricane",
        "count": 2335,
        "place": 4.55,
        "rank": 8
      },
      {
        "itemId": "TitansResolve",
        "count": 2206,
        "place": 5.29,
        "rank": 9
      },
      {
        "itemId": "15ShotcallerEmblemItem",
        "count": 1342,
        "place": 3.72,
        "rank": 10
      },
      {
        "itemId": "Artifact_RapidFirecannon",
        "count": 1244,
        "place": 3.73,
        "rank": 11
      },
      {
        "itemId": "InfinityEdge",
        "count": 833,
        "place": 4.65,
        "rank": 12
      }
    ],
    "TFT15_DrMundo": [
      {
        "itemId": "GuinsoosRageblade",
        "count": 15036,
        "place": 4.78,
        "rank": 1
      },
      {
        "itemId": "InfinityEdge",
        "count": 14154,
        "place": 4.77,
        "rank": 2
      },
      {
        "itemId": "PowerGauntlet",
        "count": 7669,
        "place": 4.5,
        "rank": 3
      },
      {
        "itemId": "ThiefsGloves",
        "count": 7585,
        "place": 3.92,
        "rank": 4
      },
      {
        "itemId": "GargoyleStoneplate",
        "count": 6667,
        "place": 4.96,
        "rank": 5
      },
      {
        "itemId": "WarmogsArmor",
        "count": 6434,
        "place": 4.65,
        "rank": 6
      },
      {
        "itemId": "Redemption",
        "count": 6051,
        "place": 5.66,
        "rank": 7
      },
      {
        "itemId": "SpectralGauntlet",
        "count": 3771,
        "place": 5.12,
        "rank": 8
      },
      {
        "itemId": "RedBuff",
        "count": 3742,
        "place": 5.28,
        "rank": 9
      },
      {
        "itemId": "BrambleVest",
        "count": 2980,
        "place": 4.32,
        "rank": 10
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 2838,
        "place": 4.72,
        "rank": 11
      },
      {
        "itemId": "FrozenHeart",
        "count": 2710,
        "place": 4.83,
        "rank": 12
      }
    ],
    "TFT15_Malzahar": [
      {
        "itemId": "JeweledGauntlet",
        "count": 105588,
        "place": 4.32,
        "rank": 1
      },
      {
        "itemId": "BlueBuff",
        "count": 97599,
        "place": 4.32,
        "rank": 2
      },
      {
        "itemId": "StatikkShiv",
        "count": 56784,
        "place": 4.12,
        "rank": 3
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 55517,
        "place": 4.28,
        "rank": 4
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 33103,
        "place": 3.3,
        "rank": 5
      },
      {
        "itemId": "Morellonomicon",
        "count": 31635,
        "place": 4,
        "rank": 6
      },
      {
        "itemId": "RapidFireCannon",
        "count": 20399,
        "place": 4.14,
        "rank": 7
      },
      {
        "itemId": "Leviathan",
        "count": 19695,
        "place": 4.25,
        "rank": 8
      },
      {
        "itemId": "ArchangelsStaff",
        "count": 12591,
        "place": 4.34,
        "rank": 9
      },
      {
        "itemId": "HextechGunblade",
        "count": 10759,
        "place": 3.07,
        "rank": 10
      },
      {
        "itemId": "AdaptiveHelm",
        "count": 10082,
        "place": 4.11,
        "rank": 11
      },
      {
        "itemId": "SpearOfShojin",
        "count": 9063,
        "place": 3.1,
        "rank": 12
      }
    ],
    "TFT15_Zac": [
      {
        "itemId": "GargoyleStoneplate",
        "count": 47541,
        "place": 4.52,
        "rank": 1
      },
      {
        "itemId": "Redemption",
        "count": 39977,
        "place": 4.54,
        "rank": 2
      },
      {
        "itemId": "WarmogsArmor",
        "count": 33650,
        "place": 4.49,
        "rank": 3
      },
      {
        "itemId": "DragonsClaw",
        "count": 10518,
        "place": 4.56,
        "rank": 4
      },
      {
        "itemId": "BrambleVest",
        "count": 9517,
        "place": 4.34,
        "rank": 5
      },
      {
        "itemId": "RedBuff",
        "count": 7942,
        "place": 4.56,
        "rank": 6
      },
      {
        "itemId": "NightHarvester",
        "count": 7208,
        "place": 4.43,
        "rank": 7
      },
      {
        "itemId": "FrozenHeart",
        "count": 5939,
        "place": 4.54,
        "rank": 8
      },
      {
        "itemId": "JeweledGauntlet",
        "count": 3473,
        "place": 4.14,
        "rank": 9
      },
      {
        "itemId": "AdaptiveHelm",
        "count": 3366,
        "place": 4.72,
        "rank": 10
      },
      {
        "itemId": "Bloodthirster",
        "count": 3079,
        "place": 4.53,
        "rank": 11
      },
      {
        "itemId": "Crownguard",
        "count": 2768,
        "place": 4.21,
        "rank": 12
      }
    ],
    "TFT15_Lux": [
      {
        "itemId": "Morellonomicon",
        "count": 8449,
        "place": 4.46,
        "rank": 1
      },
      {
        "itemId": "StatikkShiv",
        "count": 8121,
        "place": 4.46,
        "rank": 2
      },
      {
        "itemId": "JeweledGauntlet",
        "count": 6425,
        "place": 4.41,
        "rank": 3
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 5396,
        "place": 4.53,
        "rank": 4
      },
      {
        "itemId": "RapidFireCannon",
        "count": 4958,
        "place": 4.27,
        "rank": 5
      },
      {
        "itemId": "SpearOfShojin",
        "count": 2898,
        "place": 3.75,
        "rank": 6
      },
      {
        "itemId": "BlueBuff",
        "count": 2872,
        "place": 3.94,
        "rank": 7
      },
      {
        "itemId": "ThiefsGloves",
        "count": 449,
        "place": 3.83,
        "rank": 8
      },
      {
        "itemId": "MadredsBloodrazor",
        "count": 406,
        "place": 4.25,
        "rank": 9
      },
      {
        "itemId": "15EdgelordEmblemItem",
        "count": 306,
        "place": 4.21,
        "rank": 10
      }
    ],
    "TFT15_Lucian": [
      {
        "itemId": "ThiefsGloves",
        "count": 3819,
        "place": 4.33,
        "rank": 1
      },
      {
        "itemId": "JeweledGauntlet",
        "count": 3515,
        "place": 3.78,
        "rank": 2
      },
      {
        "itemId": "RabadonsDeathcap",
        "count": 2796,
        "place": 4.2,
        "rank": 3
      },
      {
        "itemId": "StatikkShiv",
        "count": 1903,
        "place": 4.16,
        "rank": 4
      },
      {
        "itemId": "BlueBuff",
        "count": 1742,
        "place": 3.69,
        "rank": 5
      },
      {
        "itemId": "15ShotcallerEmblemItem",
        "count": 543,
        "place": 3.83,
        "rank": 6
      },
      {
        "itemId": "15DestroyerEmblemItem",
        "count": 369,
        "place": 3.91,
        "rank": 7
      }
    ],
    "TFT15_Naafiri": [
      {
        "itemId": "ThiefsGloves",
        "count": 4327,
        "place": 3.72,
        "rank": 1
      },
      {
        "itemId": "15EdgelordEmblemItem",
        "count": 1135,
        "place": 4.33,
        "rank": 2
      },
      {
        "itemId": "UnstableConcoction",
        "count": 775,
        "place": 6.82,
        "rank": 3
      },
      {
        "itemId": "SteraksGage",
        "count": 689,
        "place": 6.66,
        "rank": 4
      },
      {
        "itemId": "InfinityEdge",
        "count": 632,
        "place": 6.93,
        "rank": 5
      }
    ]
  },
  "artifacts": {
    "s15-tft15zyra-610be1ee-15empyreanemblemitem": [
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15samira-52ac2c47-15edgelordemblemitem": [
      {
        "itemId": "5InfinityEdgeRadiant",
        "count": 8256,
        "place": 4,
        "rank": 12,
        "name": "찬란한 무한의 대검",
        "icon": "",
        "unitId": "TFT15_Samira"
      }
    ],
    "s15-tft15twistedfate-866d9d17-15shotcalleremblemitem": [
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 9501,
        "place": 4.07,
        "rank": 8,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 8732,
        "place": 3.38,
        "rank": 10,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      }
    ],
    "s15-tft15samira-b190a46f-15soulfighteremblemitem": [
      {
        "itemId": "5InfinityEdgeRadiant",
        "count": 8256,
        "place": 4,
        "rank": 12,
        "name": "찬란한 무한의 대검",
        "icon": "",
        "unitId": "TFT15_Samira"
      }
    ],
    "s15-tft15malzahar-daea8172": [
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15twistedfate-afa97f24": [
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 9501,
        "place": 4.07,
        "rank": 8,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 8732,
        "place": 3.38,
        "rank": 10,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      }
    ],
    "s15-tft15karma-e5ea2eaa": [
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 27406,
        "place": 3.71,
        "rank": 7,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_Swain"
      }
    ],
    "s15-tft15twistedfate-8751ad2b-15bastionemblemitem": [
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 9501,
        "place": 4.07,
        "rank": 8,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 8732,
        "place": 3.38,
        "rank": 10,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      }
    ],
    "s15-tft15samira-ace010a4": [
      {
        "itemId": "5InfinityEdgeRadiant",
        "count": 8256,
        "place": 4,
        "rank": 12,
        "name": "찬란한 무한의 대검",
        "icon": "",
        "unitId": "TFT15_Samira"
      }
    ],
    "s15-tft15twistedfate-edce6c70": [
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 9501,
        "place": 4.07,
        "rank": 8,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 8732,
        "place": 3.38,
        "rank": 10,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      }
    ],
    "s15-tft15malzahar-bc530d0d-15prodigyemblemitem": [
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15ryze-ea96a5ed": [
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15twistedfate-866d9d17": [
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 9501,
        "place": 4.07,
        "rank": 8,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 8732,
        "place": 3.38,
        "rank": 10,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      }
    ],
    "s15-tft15malzahar-4f9a3ddb": [
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15akali-e74ea089": [
      {
        "itemId": "5LeviathanRadiant",
        "count": 8917,
        "place": 3.85,
        "rank": 3,
        "name": "찬란한 내셔의 이빨",
        "icon": "",
        "unitId": "TFT15_Akali"
      },
      {
        "itemId": "Artifact_Dawncore",
        "count": 3830,
        "place": 3.59,
        "rank": 4,
        "name": "새벽심장",
        "icon": "",
        "unitId": "TFT15_Akali"
      },
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15jinx-49276c4a-15starguardianemblemitem": [
      {
        "itemId": "5InfinityEdgeRadiant",
        "count": 4132,
        "place": 4.46,
        "rank": 11,
        "name": "찬란한 무한의 대검",
        "icon": "",
        "unitId": "TFT15_Jinx"
      },
      {
        "itemId": "5SpearOfShojinRadiant",
        "count": 4092,
        "place": 4.35,
        "rank": 12,
        "name": "찬란한 쇼진의 창",
        "icon": "",
        "unitId": "TFT15_Jinx"
      },
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15malzahar-5542ddd3": [
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15jinx-36387969": [
      {
        "itemId": "5InfinityEdgeRadiant",
        "count": 4132,
        "place": 4.46,
        "rank": 11,
        "name": "찬란한 무한의 대검",
        "icon": "",
        "unitId": "TFT15_Jinx"
      },
      {
        "itemId": "5SpearOfShojinRadiant",
        "count": 4092,
        "place": 4.35,
        "rank": 12,
        "name": "찬란한 쇼진의 창",
        "icon": "",
        "unitId": "TFT15_Jinx"
      },
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15jinx-b030928c": [
      {
        "itemId": "5InfinityEdgeRadiant",
        "count": 4132,
        "place": 4.46,
        "rank": 11,
        "name": "찬란한 무한의 대검",
        "icon": "",
        "unitId": "TFT15_Jinx"
      },
      {
        "itemId": "5SpearOfShojinRadiant",
        "count": 4092,
        "place": 4.35,
        "rank": 12,
        "name": "찬란한 쇼진의 창",
        "icon": "",
        "unitId": "TFT15_Jinx"
      }
    ],
    "s15-tft15ashe-ee3834f4-15challengeremblemitem": [
      {
        "itemId": "5RunaansHurricaneRadiant",
        "count": 13291,
        "place": 4.64,
        "rank": 7,
        "name": "찬란한 크라켄의 분노",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 12514,
        "place": 4.57,
        "rank": 8,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 11591,
        "place": 5.19,
        "rank": 10,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15akali-0b5247ff-15supremecellsemblemitem": [
      {
        "itemId": "5LeviathanRadiant",
        "count": 8917,
        "place": 3.85,
        "rank": 3,
        "name": "찬란한 내셔의 이빨",
        "icon": "",
        "unitId": "TFT15_Akali"
      },
      {
        "itemId": "Artifact_Dawncore",
        "count": 3830,
        "place": 3.59,
        "rank": 4,
        "name": "새벽심장",
        "icon": "",
        "unitId": "TFT15_Akali"
      },
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15janna-507784e1": [
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15akali-9a907b3a": [
      {
        "itemId": "5LeviathanRadiant",
        "count": 8917,
        "place": 3.85,
        "rank": 3,
        "name": "찬란한 내셔의 이빨",
        "icon": "",
        "unitId": "TFT15_Akali"
      },
      {
        "itemId": "Artifact_Dawncore",
        "count": 3830,
        "place": 3.59,
        "rank": 4,
        "name": "새벽심장",
        "icon": "",
        "unitId": "TFT15_Akali"
      }
    ],
    "s15-tft15akali-0b5247ff": [
      {
        "itemId": "5LeviathanRadiant",
        "count": 8917,
        "place": 3.85,
        "rank": 3,
        "name": "찬란한 내셔의 이빨",
        "icon": "",
        "unitId": "TFT15_Akali"
      },
      {
        "itemId": "Artifact_Dawncore",
        "count": 3830,
        "place": 3.59,
        "rank": 4,
        "name": "새벽심장",
        "icon": "",
        "unitId": "TFT15_Akali"
      },
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15akali-5435dda9": [
      {
        "itemId": "5LeviathanRadiant",
        "count": 8917,
        "place": 3.85,
        "rank": 3,
        "name": "찬란한 내셔의 이빨",
        "icon": "",
        "unitId": "TFT15_Akali"
      },
      {
        "itemId": "Artifact_Dawncore",
        "count": 3830,
        "place": 3.59,
        "rank": 4,
        "name": "새벽심장",
        "icon": "",
        "unitId": "TFT15_Akali"
      }
    ],
    "s15-tft15ryze-80d3b10d": [
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15twistedfate-cd7255be-15juggernautemblemitem": [
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 9501,
        "place": 4.07,
        "rank": 8,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 8732,
        "place": 3.38,
        "rank": 10,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      }
    ],
    "s15-tft15ashe-ee3834f4": [
      {
        "itemId": "5RunaansHurricaneRadiant",
        "count": 13291,
        "place": 4.64,
        "rank": 7,
        "name": "찬란한 크라켄의 분노",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 12514,
        "place": 4.57,
        "rank": 8,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 11591,
        "place": 5.19,
        "rank": 10,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "Artifact_TheIndomitable",
        "count": 19597,
        "place": 3.64,
        "rank": 12,
        "name": "불굴",
        "icon": "",
        "unitId": "TFT15_KSante"
      }
    ],
    "s15-tft15ashe-ce33c1d2": [
      {
        "itemId": "5RunaansHurricaneRadiant",
        "count": 13291,
        "place": 4.64,
        "rank": 7,
        "name": "찬란한 크라켄의 분노",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 12514,
        "place": 4.57,
        "rank": 8,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 11591,
        "place": 5.19,
        "rank": 10,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_Ashe"
      }
    ],
    "s15-tft15twistedfate-658c1530": [
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 9501,
        "place": 4.07,
        "rank": 8,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 8732,
        "place": 3.38,
        "rank": 10,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_TwistedFate"
      }
    ],
    "s15-tft15ashe-1a18e96f-15crystalroseemblemitem": [
      {
        "itemId": "5RunaansHurricaneRadiant",
        "count": 13291,
        "place": 4.64,
        "rank": 7,
        "name": "찬란한 크라켄의 분노",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 12514,
        "place": 4.57,
        "rank": 8,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 11591,
        "place": 5.19,
        "rank": 10,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_Ashe"
      }
    ],
    "s15-tft15ashe-f0845cad": [
      {
        "itemId": "5RunaansHurricaneRadiant",
        "count": 13291,
        "place": 4.64,
        "rank": 7,
        "name": "찬란한 크라켄의 분노",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "Artifact_NavoriFlickerblades",
        "count": 12514,
        "place": 4.57,
        "rank": 8,
        "name": "명멸검",
        "icon": "",
        "unitId": "TFT15_Ashe"
      },
      {
        "itemId": "5GuinsoosRagebladeRadiant",
        "count": 11591,
        "place": 5.19,
        "rank": 10,
        "name": "찬란한 구인수의 격노검",
        "icon": "",
        "unitId": "TFT15_Ashe"
      }
    ]
  }
} as unknown as SeasonGuide;
