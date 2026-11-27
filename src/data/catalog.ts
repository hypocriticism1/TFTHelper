import type { Champion, ItemDef, TraitDef } from "./types.ts";

/** Set 18 unit and item icons from Community Dragon (ko_KR), read 2026-11-28 KST. */
export const CHAMPIONS: readonly Champion[] = [
  {
    "id": "DA_18_Rakan",
    "name": "라칸",
    "cost": 1,
    "traits": [
      "DA_18_Fae",
      "DA_Juggernaut18",
      "DA_18_Vanguard"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_rakan/tft18_rakan_square.png"
  },
  {
    "id": "DA_18_Leona",
    "name": "레오나",
    "cost": 1,
    "traits": [
      "DA_18_Solar",
      "DA_18_Defender"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_leona/tft18_leona_square.png"
  },
  {
    "id": "DA_18_RekSai",
    "name": "렉사이",
    "cost": 1,
    "traits": [
      "DA_18_Blackthorn",
      "DA_18_Brawler"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_reksai/tft18_reksai_square.png"
  },
  {
    "id": "DA_18_Varus",
    "name": "바루스",
    "cost": 1,
    "traits": [
      "DA_18_Inferno",
      "DA_18_Rapidfire"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_varus/tft18_varus_square.png"
  },
  {
    "id": "DA_18_Veigar",
    "name": "베이가",
    "cost": 1,
    "traits": [
      "DA_18_Blackthorn",
      "DA_18_Sprykin",
      "DA_18_Spellweaver"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_veigar/tft18_veigar_square.png"
  },
  {
    "id": "DA_Cinderling18",
    "name": "불타는 묘목",
    "cost": 1,
    "traits": [
      "DA_Riftbeast18",
      "DA_18_Hunter"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_cinderling/tft18_cinderling_square.png"
  },
  {
    "id": "DA_18_Akali_AD",
    "name": "아칼리",
    "cost": 1,
    "traits": [
      "DA_18_Inferno",
      "DA_18_Adaptor",
      "DA_18_Slayer"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_akali/tft18_akali_square.png"
  },
  {
    "id": "DA_18_Ornn",
    "name": "오른",
    "cost": 1,
    "traits": [
      "DA_18_Elderwood",
      "DA_18_Defender"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_ornn/tft18_ornn_square.png"
  },
  {
    "id": "DA_18_Yorick",
    "name": "요릭",
    "cost": 1,
    "traits": [
      "DA_18_Blossom",
      "DA_Juggernaut18",
      "DA_18_Summoner"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_yorick/tft18_yorick_square.png"
  },
  {
    "id": "DA_18_Xayah",
    "name": "자야",
    "cost": 1,
    "traits": [
      "DA_18_Elderwood",
      "DA_18_Fae",
      "DA_18_Rapidfire"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_xayah/tft18_xayah_square.png"
  },
  {
    "id": "DA_18_Sentry",
    "name": "조약돌",
    "cost": 1,
    "traits": [
      "DA_Riftbeast18",
      "DA_18_Invoker"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_sentry/tft18_sentry_square.png"
  },
  {
    "id": "DA_Karma18",
    "name": "카르마",
    "cost": 1,
    "traits": [
      "DA_18_Blossom",
      "DA_18_Spellweaver"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_karma/tft18_karma_square.png"
  },
  {
    "id": "DA_18_Camille",
    "name": "카밀",
    "cost": 1,
    "traits": [
      "DA_18_Coven",
      "DA_18_Slayer"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_camille/tft18_camille_square.png"
  },
  {
    "id": "DA_18_Kobuko",
    "name": "코부코",
    "cost": 1,
    "traits": [
      "DA_18_Sprykin",
      "DA_18_Brawler"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_kobuko/tft18_kobuko_square.png"
  },
  {
    "id": "DA_18_LeBlanc",
    "name": "르블랑",
    "cost": 2,
    "traits": [
      "DA_18_Elderwood",
      "DA_18_Spellweaver"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_leblanc/tft18_leblanc_square.png"
  },
  {
    "id": "DA_Scuttlecrab18",
    "name": "바위 게",
    "cost": 2,
    "traits": [
      "DA_Riftbeast18",
      "DA_Juggernaut18"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_scuttlecrab/tft18_scuttlecrab_square.png"
  },
  {
    "id": "DA_18_Sejuani",
    "name": "세주아니",
    "cost": 2,
    "traits": [
      "DA_18_Solar",
      "DA_Juggernaut18"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_sejuani/tft18_sejuani_square.png"
  },
  {
    "id": "DA_18_Shen",
    "name": "쉔",
    "cost": 2,
    "traits": [
      "DA_18_Inferno",
      "DA_18_Defender"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_shen/tft18_shen_square.png"
  },
  {
    "id": "DA_Gromp18_AP",
    "name": "심술두꺼비",
    "cost": 2,
    "traits": [
      "DA_Riftbeast18",
      "DA_18_Adaptor"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_gromp/tft18_gromp_square.png"
  },
  {
    "id": "DA_18_Alistar",
    "name": "알리스타",
    "cost": 2,
    "traits": [
      "DA_18_Elderwood",
      "DA_18_Brawler"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_alistar/tft18_alistar_square.png"
  },
  {
    "id": "DA_Murkwolf18",
    "name": "어스름늑대",
    "cost": 2,
    "traits": [
      "DA_Riftbeast18",
      "DA_18_Slayer"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_murkwolf/tft18_murkwolf_square.png"
  },
  {
    "id": "DA_18_Elise",
    "name": "엘리스",
    "cost": 2,
    "traits": [
      "DA_18_Coven",
      "DA_18_Vanguard"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_elise/tft18_elise_square.png"
  },
  {
    "id": "DA_18_Warwick",
    "name": "워윅",
    "cost": 2,
    "traits": [
      "DA_18_Blackthorn",
      "DA_18_Slayer"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_warwick/tft18_warwick_square.png"
  },
  {
    "id": "DA_18_Yunara",
    "name": "유나라",
    "cost": 2,
    "traits": [
      "DA_18_Blossom",
      "DA_18_Executioner"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_yunara/tft18_yunara_square.png"
  },
  {
    "id": "DA_18_Caitlyn",
    "name": "케이틀린",
    "cost": 2,
    "traits": [
      "DA_18_Coven",
      "DA_18_Hunter"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_caitlyn/tft18_caitlyn_square.png"
  },
  {
    "id": "DA_18_Kayle",
    "name": "케일",
    "cost": 2,
    "traits": [
      "DA_18_Solar",
      "DA_18_Rapidfire"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_kayle/tft18_kayle_square.png"
  },
  {
    "id": "DA_18_Teemo",
    "name": "티모",
    "cost": 2,
    "traits": [
      "DA_18_Sprykin",
      "DA_18_Invoker"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_teemo/tft18_teemo_square.png"
  },
  {
    "id": "DA_18_Diana",
    "name": "다이애나",
    "cost": 3,
    "traits": [
      "DA_18_Lunar",
      "DA_18_Slayer",
      "DA_18_Vanguard"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_diana/tft18_diana_square.png"
  },
  {
    "id": "DA_Krug18",
    "name": "돌거북",
    "cost": 3,
    "traits": [
      "DA_Riftbeast18",
      "DA_18_Brawler"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_krug/tft18_krug_square.png"
  },
  {
    "id": "DA_18_Rammus",
    "name": "람머스",
    "cost": 3,
    "traits": [
      "DA_18_Sprykin",
      "DA_18_Defender"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_rammus/tft18_rammus_square.png"
  },
  {
    "id": "DA_18_Rengar",
    "name": "렝가",
    "cost": 3,
    "traits": [
      "DA_18_Rival"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_rengar/tft18_rengar_square.png"
  },
  {
    "id": "DA_18_MasterYi_AD",
    "name": "마스터 이",
    "cost": 3,
    "traits": [
      "DA_18_Blossom",
      "DA_18_Adaptor"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_masteryi/tft18_masteryi_square.png"
  },
  {
    "id": "DA_Vi18",
    "name": "바이",
    "cost": 3,
    "traits": [
      "DA_Primal18",
      "DA_Juggernaut18"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_vi/tft18_vi_square.png"
  },
  {
    "id": "DA_18_Azir",
    "name": "아지르",
    "cost": 3,
    "traits": [
      "DA_18_Blackthorn",
      "DA_18_Executioner",
      "DA_18_Summoner"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_azir/tft18_azir_square.png"
  },
  {
    "id": "DA_CrimsonRaptor18",
    "name": "어미 부리",
    "cost": 3,
    "traits": [
      "DA_Riftbeast18",
      "DA_18_Summoner",
      "DA_18_Rapidfire"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_raptor/tft18_crimsonraptor_teamplanner_splash.png"
  },
  {
    "id": "DA_18_Cassiopeia",
    "name": "카시오페아",
    "cost": 3,
    "traits": [
      "DA_18_Coven",
      "DA_18_Spellweaver"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_cassiopeia/tft18_cassiopeia_square.png"
  },
  {
    "id": "DA_18_KhaZix",
    "name": "카직스",
    "cost": 3,
    "traits": [
      "DA_18_Rival"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_khazix/tft18_khazix_square.png"
  },
  {
    "id": "DA_KogMaw18_AD",
    "name": "코그모",
    "cost": 3,
    "traits": [
      "DA_18_Caustic",
      "DA_18_Adaptor",
      "DA_18_Invoker"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_kogmaw/tft18_kogmaw_square.png"
  },
  {
    "id": "DA_18_Tristana",
    "name": "트리스타나",
    "cost": 3,
    "traits": [
      "DA_18_Fae",
      "DA_18_Sprykin",
      "DA_18_Hunter"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_tristana/tft18_tristana_square.png"
  },
  {
    "id": "DA_Fiddlesticks18",
    "name": "피들스틱",
    "cost": 3,
    "traits": [
      "DA_FloraFatalis18",
      "DA_18_Defender",
      "DA_18_Spellweaver"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_fiddlesticks/tft18_fiddlesticks_square.png"
  },
  {
    "id": "DA_18_Hecarim",
    "name": "헤카림",
    "cost": 3,
    "traits": [
      "DA_18_Elderwood",
      "DA_18_Vanguard"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_hecarim/tft18_hecarim_square.png"
  },
  {
    "id": "DA_Nidalee18_AP",
    "name": "니달리",
    "cost": 4,
    "traits": [
      "DA_Primal18",
      "DA_18_Adaptor"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_nidalee/tft18_nidalee_square.png"
  },
  {
    "id": "DA_Brambleback18",
    "name": "덩굴정령",
    "cost": 4,
    "traits": [
      "DA_Riftbeast18",
      "DA_18_Slayer"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_brambleback/tft18_brambleback_square.png"
  },
  {
    "id": "DA_18_Lillia",
    "name": "릴리아",
    "cost": 4,
    "traits": [
      "DA_18_Fae",
      "DA_18_Defender"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lillia/tft18_lillia_square.png"
  },
  {
    "id": "DA_18_Malphite",
    "name": "말파이트",
    "cost": 4,
    "traits": [
      "DA_18_Blackthorn",
      "DA_18_Battlemage"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_malphite/tft18_malphite_square.png"
  },
  {
    "id": "DA_18_Morgana",
    "name": "모르가나",
    "cost": 4,
    "traits": [
      "DA_18_Coven",
      "DA_18_Invoker"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_morgana/tft18_morgana_square.png"
  },
  {
    "id": "DA_18_Sett",
    "name": "세트",
    "cost": 4,
    "traits": [
      "DA_18_Blossom",
      "DA_18_Brawler"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_sett/tft18_sett_square.png"
  },
  {
    "id": "DA_18_Soraka",
    "name": "소라카",
    "cost": 4,
    "traits": [
      "DA_FloraFatalis18",
      "DA_18_Executioner"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_soraka/tft18_soraka_square.png"
  },
  {
    "id": "DA_18_Sivir",
    "name": "시비르",
    "cost": 4,
    "traits": [
      "DA_Primal18",
      "DA_18_Hunter"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_sivir/tft18_sivir_square.png"
  },
  {
    "id": "DA_18_Ahri",
    "name": "아리",
    "cost": 4,
    "traits": [
      "DA_18_Blossom",
      "DA_18_Spellweaver"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_ahri/tft18_ahri_square.png"
  },
  {
    "id": "DA_Amumu18",
    "name": "아무무",
    "cost": 4,
    "traits": [
      "DA_18_Inferno",
      "DA_Juggernaut18"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_amumu/tft18_amumu_square.png"
  },
  {
    "id": "DA_18_Aphelios",
    "name": "아펠리오스",
    "cost": 4,
    "traits": [
      "DA_18_Lunar",
      "DA_18_Rapidfire"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_aphelios/tft18_aphelios_square.png"
  },
  {
    "id": "DA_18_Ezreal",
    "name": "이즈리얼",
    "cost": 4,
    "traits": [
      "DA_18_Elderwood",
      "DA_18_Executioner"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_ezreal/tft18_ezreal_square.png"
  },
  {
    "id": "DA_18_Zyra",
    "name": "자이라",
    "cost": 4,
    "traits": [
      "DA_18_ZyraUniqueTrait",
      "DA_18_Summoner"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_zyra/tft18_zyra_square.png"
  },
  {
    "id": "DA_Sentinel18",
    "name": "파수꾼",
    "cost": 4,
    "traits": [
      "DA_Riftbeast18",
      "DA_18_Vanguard",
      "DA_18_Invoker"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_sentinel/tft18_sentinel_square.png"
  },
  {
    "id": "DA_18_GnarSmall",
    "name": "나르",
    "cost": 5,
    "traits": [
      "DA_18_Elderwood",
      "DA_18_Sprykin",
      "DA_18_Brawler"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_gnar/tft18_gnar_square.png"
  },
  {
    "id": "DA_Draven18",
    "name": "드레이븐",
    "cost": 5,
    "traits": [
      "DA_DravenUniqueTrait18"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_draven/tft18_draven_square.png"
  },
  {
    "id": "DA_Lux18_Base",
    "name": "럭스",
    "cost": 5,
    "traits": [
      "DA_18_LuxUniqueTrait"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lux/tft18_lux_square.png"
  },
  {
    "id": "DA_Lux18_Blossom",
    "name": "럭스 (개화)",
    "cost": 5,
    "traits": [
      "DA_18_Blossom",
      "DA_18_LuxUniqueTrait"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lux/tft18_lux_blossom_square.png"
  },
  {
    "id": "DA_Lux18_Blackthorn",
    "name": "럭스 (검은 가시)",
    "cost": 5,
    "traits": [
      "DA_18_Blackthorn",
      "DA_18_LuxUniqueTrait"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lux/tft18_lux_blackthorn_square.png"
  },
  {
    "id": "DA_18_Lux_Elderwood",
    "name": "럭스 (나무정령)",
    "cost": 5,
    "traits": [
      "DA_18_Elderwood",
      "DA_18_LuxUniqueTrait"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lux/tft18_lux_elderwood_square.png"
  },
  {
    "id": "DA_18_Lux_Moonbeam",
    "name": "럭스 (달빛)",
    "cost": 5,
    "traits": [
      "DA_18_Lunar",
      "DA_18_LuxUniqueTrait"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lux/tft18_lux_moonbeam_square.png"
  },
  {
    "id": "DA_18_Lux_Coven",
    "name": "럭스 (악의 여단)",
    "cost": 5,
    "traits": [
      "DA_18_Coven",
      "DA_18_LuxUniqueTrait"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lux/tft18_lux_coven_square.png"
  },
  {
    "id": "DA_18_Lux_Fae",
    "name": "럭스 (요정)",
    "cost": 5,
    "traits": [
      "DA_18_Fae",
      "DA_18_LuxUniqueTrait"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lux/tft18_lux_fae_square.png"
  },
  {
    "id": "DA_18_Lux_Primal",
    "name": "럭스 (원시)",
    "cost": 5,
    "traits": [
      "DA_Primal18",
      "DA_18_LuxUniqueTrait"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lux/tft18_lux_primal_square.png"
  },
  {
    "id": "DA_18_Lux_Inferno",
    "name": "럭스 (지옥불)",
    "cost": 5,
    "traits": [
      "DA_18_Inferno",
      "DA_18_LuxUniqueTrait"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lux/tft18_lux_inferno_square.png"
  },
  {
    "id": "DA_18_Lux_Sunbeam",
    "name": "럭스 (햇빛)",
    "cost": 5,
    "traits": [
      "DA_18_Solar",
      "DA_18_LuxUniqueTrait"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_lux/tft18_lux_sunbeam_square.png"
  },
  {
    "id": "DA_18_Maokai",
    "name": "마오카이",
    "cost": 5,
    "traits": [
      "DA_18_Maokai_UniqueTrait",
      "DA_Juggernaut18"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_maokai/tft18_maokai_square.png"
  },
  {
    "id": "DA_18_Ivern",
    "name": "아이번",
    "cost": 5,
    "traits": [
      "DA_18_Greenfather"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_ivern/hud/tft18_ivern_square.png"
  },
  {
    "id": "DA_18_Alune",
    "name": "알룬",
    "cost": 5,
    "traits": [
      "DA_AluneUniqueTrait18",
      "DA_18_Lunar",
      "DA_18_Spellweaver"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_alune/hud/tft18_alune_square.png"
  },
  {
    "id": "DA_18_Ashe",
    "name": "애쉬",
    "cost": 5,
    "traits": [
      "DA_18_Blossom",
      "DA_18_Hunter"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_ashe/tft18_ashe_square.png"
  },
  {
    "id": "DA_18_ElderDragon",
    "name": "장로 드래곤",
    "cost": 5,
    "traits": [
      "DA_18_ApexPredator",
      "DA_Riftbeast18"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_elderdragon/hud/tft18_elderdragon_square.png"
  },
  {
    "id": "DA_18_Kennen",
    "name": "케넨",
    "cost": 5,
    "traits": [
      "DA_18_Inferno",
      "DA_18_Executioner"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_kennen/tft18_kennen_square.png"
  },
  {
    "id": "DA_Taric18",
    "name": "타릭",
    "cost": 5,
    "traits": [
      "DA_Emerald18",
      "DA_18_Vanguard"
    ],
    "icon": "https://raw.communitydragon.org/latest/game/assets/characters/tft18_taric/tft18_taric_square.png"
  }
];

export const TRAITS: readonly TraitDef[] = [
  {
    "id": "DA_18_ZyraUniqueTrait",
    "name": "가시의 여인",
    "breakpoints": [
      1
    ]
  },
  {
    "id": "DA_18_Blossom",
    "name": "개화",
    "breakpoints": [
      3,
      5,
      7,
      9,
      11
    ]
  },
  {
    "id": "DA_18_Battlemage",
    "name": "거석",
    "breakpoints": [
      1
    ]
  },
  {
    "id": "DA_18_Blackthorn",
    "name": "검은 가시",
    "breakpoints": [
      2,
      4,
      6
    ]
  },
  {
    "id": "DA_18_Rival",
    "name": "경쟁자",
    "breakpoints": [
      1,
      2
    ]
  },
  {
    "id": "DA_18_Maokai_UniqueTrait",
    "name": "고목",
    "breakpoints": [
      1
    ]
  },
  {
    "id": "DA_18_Invoker",
    "name": "기원자",
    "breakpoints": [
      2,
      3,
      4,
      5
    ]
  },
  {
    "id": "DA_18_Elderwood",
    "name": "나무정령",
    "breakpoints": [
      3,
      5,
      7,
      9,
      11
    ]
  },
  {
    "id": "DA_18_Sprykin",
    "name": "날렵이",
    "breakpoints": [
      3,
      5,
      7
    ]
  },
  {
    "id": "DA_18_Lunar",
    "name": "달빛",
    "breakpoints": [
      2,
      3,
      4,
      5
    ]
  },
  {
    "id": "DA_18_Caustic",
    "name": "부식",
    "breakpoints": [
      1
    ]
  },
  {
    "id": "DA_18_Hunter",
    "name": "사냥꾼",
    "breakpoints": [
      2,
      3,
      4,
      5
    ]
  },
  {
    "id": "DA_18_Vanguard",
    "name": "선봉대",
    "breakpoints": [
      2,
      4,
      6
    ]
  },
  {
    "id": "DA_18_Summoner",
    "name": "소환사",
    "breakpoints": [
      2,
      3
    ]
  },
  {
    "id": "DA_18_Rapidfire",
    "name": "속사포",
    "breakpoints": [
      2,
      3,
      4,
      5
    ]
  },
  {
    "id": "DA_18_Brawler",
    "name": "싸움꾼",
    "breakpoints": [
      2,
      4,
      6
    ]
  },
  {
    "id": "DA_18_Coven",
    "name": "악의 여단",
    "breakpoints": [
      3,
      4,
      5,
      7
    ]
  },
  {
    "id": "DA_18_Slayer",
    "name": "약탈자",
    "breakpoints": [
      2,
      4,
      6
    ]
  },
  {
    "id": "DA_18_Defender",
    "name": "엄호대",
    "breakpoints": [
      2,
      4,
      6
    ]
  },
  {
    "id": "DA_Emerald18",
    "name": "에메랄드 성위",
    "breakpoints": [
      1
    ]
  },
  {
    "id": "DA_18_Fae",
    "name": "요정",
    "breakpoints": [
      2,
      4
    ]
  },
  {
    "id": "DA_Primal18",
    "name": "원시",
    "breakpoints": [
      2,
      4
    ]
  },
  {
    "id": "DA_18_Greenfather",
    "name": "자연의 아버지",
    "breakpoints": [
      1
    ]
  },
  {
    "id": "DA_18_Adaptor",
    "name": "적응가",
    "breakpoints": [
      2,
      3,
      4
    ]
  },
  {
    "id": "DA_Juggernaut18",
    "name": "전쟁기계",
    "breakpoints": [
      2,
      4,
      6
    ]
  },
  {
    "id": "DA_AluneUniqueTrait18",
    "name": "조율",
    "breakpoints": [
      1
    ]
  },
  {
    "id": "DA_18_Spellweaver",
    "name": "주문술사",
    "breakpoints": [
      2,
      4,
      6
    ]
  },
  {
    "id": "DA_18_Inferno",
    "name": "지옥불",
    "breakpoints": [
      2,
      3,
      5,
      7
    ]
  },
  {
    "id": "DA_18_Executioner",
    "name": "처형자",
    "breakpoints": [
      2,
      3,
      4
    ]
  },
  {
    "id": "DA_18_ApexPredator",
    "name": "최상위 포식자",
    "breakpoints": [
      1
    ]
  },
  {
    "id": "DA_FloraFatalis18",
    "name": "치명적인 꽃",
    "breakpoints": [
      1,
      2
    ]
  },
  {
    "id": "DA_18_Solar",
    "name": "햇빛",
    "breakpoints": [
      3
    ]
  },
  {
    "id": "DA_DravenUniqueTrait18",
    "name": "현상금 추적자",
    "breakpoints": [
      1
    ]
  },
  {
    "id": "DA_Riftbeast18",
    "name": "협곡야수",
    "breakpoints": [
      3,
      5,
      7,
      10
    ]
  },
  {
    "id": "DA_18_LuxUniqueTrait",
    "name": "화신",
    "breakpoints": [
      1
    ]
  }
];

export const ITEMS: readonly ItemDef[] = [
  {
    "id": "DA_Component_BFSword",
    "name": "B.F. 대검",
    "kind": "component",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_bfsword.png"
  },
  {
    "id": "DA_Component_RecurveBow",
    "name": "곡궁",
    "kind": "component",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_recurvebow.png"
  },
  {
    "id": "DA_Component_NeedlesslyLargeRod",
    "name": "쓸데없이 큰 지팡이",
    "kind": "component",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_needlesslylargerod.png"
  },
  {
    "id": "DA_Component_TearOfTheGoddess",
    "name": "여신의 눈물",
    "kind": "component",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_tearofthegoddess.png"
  },
  {
    "id": "DA_Component_ChainVest",
    "name": "쇠사슬 조끼",
    "kind": "component",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_chainvest.png"
  },
  {
    "id": "DA_Component_NegatronCloak",
    "name": "음전자 망토",
    "kind": "component",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_negatroncloak.png"
  },
  {
    "id": "DA_Component_GiantsBelt",
    "name": "거인의 허리띠",
    "kind": "component",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_giantsbelt.png"
  },
  {
    "id": "DA_Component_SparringGloves",
    "name": "연습용 장갑",
    "kind": "component",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_sparringgloves.png"
  },
  {
    "id": "DA_GargoyleStoneplate",
    "name": "가고일 돌갑옷",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_gargoylestoneplate.png",
    "recipe": [
      "DA_Component_ChainVest",
      "DA_Component_NegatronCloak"
    ]
  },
  {
    "id": "DA_GiantSlayer",
    "name": "거인 학살자",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_madredsbloodrazor.png",
    "recipe": [
      "DA_Component_RecurveBow",
      "DA_Component_BFSword"
    ]
  },
  {
    "id": "DA_TitansResolve",
    "name": "거인의 결의",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_titansresolve.png",
    "recipe": [
      "DA_Component_RecurveBow",
      "DA_Component_ChainVest"
    ]
  },
  {
    "id": "DA_VoidStaff",
    "name": "공허의 지팡이",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_voidstaff.png",
    "recipe": [
      "DA_Component_RecurveBow",
      "DA_Component_TearOfTheGoddess"
    ]
  },
  {
    "id": "DA_GuinsoosRageblade",
    "name": "구인수의 격노검",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_guinsoosrageblade.png",
    "recipe": [
      "DA_Component_RecurveBow",
      "DA_Component_NeedlesslyLargeRod"
    ]
  },
  {
    "id": "DA_SteadfastHeart",
    "name": "굳건한 심장",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_nightharvester.png",
    "recipe": [
      "DA_Component_ChainVest",
      "DA_Component_SparringGloves"
    ]
  },
  {
    "id": "DA_NashorsTooth",
    "name": "내셔의 이빨",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_leviathan.png",
    "recipe": [
      "DA_Component_RecurveBow",
      "DA_Component_GiantsBelt"
    ]
  },
  {
    "id": "DA_ArchangelsStaff",
    "name": "대천사의 지팡이",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_archangelsstaff.png",
    "recipe": [
      "DA_Component_NeedlesslyLargeRod",
      "DA_Component_TearOfTheGoddess"
    ]
  },
  {
    "id": "DA_BrambleVest",
    "name": "덤불 조끼",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_bramblevest.png",
    "recipe": [
      "DA_Component_ChainVest",
      "DA_Component_ChainVest"
    ]
  },
  {
    "id": "DA_ThiefsGloves",
    "name": "도적의 장갑",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_thiefsgloves.png",
    "recipe": [
      "DA_Component_SparringGloves",
      "DA_Component_SparringGloves"
    ]
  },
  {
    "id": "DA_RabadonsDeathcap",
    "name": "라바돈의 죽음모자",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_rabadonsdeathcap.png",
    "recipe": [
      "DA_Component_NeedlesslyLargeRod",
      "DA_Component_NeedlesslyLargeRod"
    ]
  },
  {
    "id": "DA_HextechGunblade",
    "name": "마법공학 총검",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_hextechgunblade.png",
    "recipe": [
      "DA_Component_BFSword",
      "DA_Component_NeedlesslyLargeRod"
    ]
  },
  {
    "id": "DA_Morellonomicon",
    "name": "모렐로노미콘",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_morellonomicon.png",
    "recipe": [
      "DA_Component_GiantsBelt",
      "DA_Component_NeedlesslyLargeRod"
    ]
  },
  {
    "id": "DA_InfinityEdge",
    "name": "무한의 대검",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_infinityedge.png",
    "recipe": [
      "DA_Component_BFSword",
      "DA_Component_SparringGloves"
    ]
  },
  {
    "id": "DA_EdgeOfNight",
    "name": "밤의 끝자락",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_guardianangel.png",
    "recipe": [
      "DA_Component_BFSword",
      "DA_Component_ChainVest"
    ]
  },
  {
    "id": "DA_JeweledGauntlet",
    "name": "보석 건틀릿",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_jeweledgauntlet.png",
    "recipe": [
      "DA_Component_SparringGloves",
      "DA_Component_NeedlesslyLargeRod"
    ]
  },
  {
    "id": "DA_RedBuff",
    "name": "붉은 덩굴정령",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_rapidfirecannon.png",
    "recipe": [
      "DA_Component_RecurveBow",
      "DA_Component_RecurveBow"
    ]
  },
  {
    "id": "DA_SpearOfShojin",
    "name": "쇼진의 창",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_spearofshojin.png",
    "recipe": [
      "DA_Component_TearOfTheGoddess",
      "DA_Component_BFSword"
    ]
  },
  {
    "id": "DA_Quicksilver",
    "name": "수은",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_quicksilver.png",
    "recipe": [
      "DA_Component_NegatronCloak",
      "DA_Component_SparringGloves"
    ]
  },
  {
    "id": "DA_ProtectorsVow",
    "name": "수호자의 맹세",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_frozenheart.png",
    "recipe": [
      "DA_Component_ChainVest",
      "DA_Component_TearOfTheGoddess"
    ]
  },
  {
    "id": "DA_SteraksGage",
    "name": "스테락의 도전",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_steraksgage.png",
    "recipe": [
      "DA_Component_BFSword",
      "DA_Component_GiantsBelt"
    ]
  },
  {
    "id": "DA_DragonsClaw",
    "name": "용의 발톱",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_dragonsclaw.png",
    "recipe": [
      "DA_Component_NegatronCloak",
      "DA_Component_NegatronCloak"
    ]
  },
  {
    "id": "DA_WarmogsArmor",
    "name": "워모그의 갑옷",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_warmogsarmor.png",
    "recipe": [
      "DA_Component_GiantsBelt",
      "DA_Component_GiantsBelt"
    ]
  },
  {
    "id": "DA_IonicSpark",
    "name": "이온 충격기",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_ionicspark.png",
    "recipe": [
      "DA_Component_NeedlesslyLargeRod",
      "DA_Component_NegatronCloak"
    ]
  },
  {
    "id": "DA_Evenshroud",
    "name": "저녁갑주",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_spectralgauntlet.png",
    "recipe": [
      "DA_Component_NegatronCloak",
      "DA_Component_GiantsBelt"
    ]
  },
  {
    "id": "DA_AdaptiveHelm",
    "name": "적응형 투구",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_adaptivehelm.png",
    "recipe": [
      "DA_Component_TearOfTheGoddess",
      "DA_Component_NegatronCloak"
    ]
  },
  {
    "id": "DA_SpiritVisage",
    "name": "정령의 형상",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_spiritvisagerr.png",
    "recipe": [
      "DA_Component_GiantsBelt",
      "DA_Component_TearOfTheGoddess"
    ]
  },
  {
    "id": "DA_HandOfJustice",
    "name": "정의의 손길",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_unstableconcoction.png",
    "recipe": [
      "DA_Component_TearOfTheGoddess",
      "DA_Component_SparringGloves"
    ]
  },
  {
    "id": "DA_Deathblade",
    "name": "죽음의 검",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_deathblade.png",
    "recipe": [
      "DA_Component_BFSword",
      "DA_Component_BFSword"
    ]
  },
  {
    "id": "DA_LastWhisper",
    "name": "최후의 속삭임",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_lastwhisper.png",
    "recipe": [
      "DA_Component_RecurveBow",
      "DA_Component_SparringGloves"
    ]
  },
  {
    "id": "DA_Crownguard",
    "name": "크라운가드",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_crownguard.png",
    "recipe": [
      "DA_Component_NeedlesslyLargeRod",
      "DA_Component_ChainVest"
    ]
  },
  {
    "id": "DA_KrakensFury",
    "name": "크라켄의 분노",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_krakenslayer.png",
    "recipe": [
      "DA_Component_RecurveBow",
      "DA_Component_NegatronCloak"
    ]
  },
  {
    "id": "DA_StrikersFlail",
    "name": "타격대의 철퇴",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_powergauntlet.png",
    "recipe": [
      "DA_Component_GiantsBelt",
      "DA_Component_SparringGloves"
    ]
  },
  {
    "id": "DA_SunfireCape",
    "name": "태양불꽃 망토",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_redbuff.png",
    "recipe": [
      "DA_Component_ChainVest",
      "DA_Component_GiantsBelt"
    ]
  },
  {
    "id": "DA_BlueBuff",
    "name": "푸른 파수꾼",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_bluebuff.png",
    "recipe": [
      "DA_Component_TearOfTheGoddess",
      "DA_Component_TearOfTheGoddess"
    ]
  },
  {
    "id": "DA_Bloodthirster",
    "name": "피바라기",
    "kind": "completed",
    "icon": "https://raw.communitydragon.org/latest/game/assets/maps/tft/icons/items/hexcore/tft_item_bloodthirster.png",
    "recipe": [
      "DA_Component_BFSword",
      "DA_Component_NegatronCloak"
    ]
  }
];

export const CHAMPION_BY_ID: ReadonlyMap<string, Champion> = new Map(CHAMPIONS.map((champion) => [champion.id, champion]));
export const TRAIT_BY_ID: ReadonlyMap<string, TraitDef> = new Map(TRAITS.map((trait) => [trait.id, trait]));
export const ITEM_BY_ID: ReadonlyMap<string, ItemDef> = new Map(ITEMS.map((item) => [item.id, item]));

export function champion(id: string): Champion {
  const found = CHAMPION_BY_ID.get(id);
  if (!found) throw new Error(`unknown champion ${id}`);
  return found;
}

export function traitOf(id: string): TraitDef {
  const found = TRAIT_BY_ID.get(id);
  if (!found) throw new Error(`unknown trait ${id}`);
  return found;
}

export function itemOf(id: string): ItemDef {
  const found = ITEM_BY_ID.get(id);
  if (!found) throw new Error(`unknown item ${id}`);
  return found;
}
