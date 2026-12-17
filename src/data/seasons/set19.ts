import type { SeasonGuide } from "../guide.ts";

/**
 * Set 19 patch 19.1 baseline read 2026-12-03 KST (feed https://api.tft.tools/team-compositions/1/16240, Diamond+ rank group 1),
 * extended 2026-12-17 KST with Patch 19.2 top meta 8-unit boards (https://api.tft.tools/team-compositions/1/16250, >=150 games)
 * and the four 7-gold tier-5 unlock finishers (DA_BaronNashor19, DA_Rakan19, DA_Smeech19, DA_Sona19; cost: 5, shopGold: 7).
 * Boards and game counts: https://tactics.tools/team-compositions
 * An 8-unit row is stored when that row has at least 200 games (150+ games for Lv9-capped Patch 19.2 fast-8/9 clusters).
 * The most-played Emblem-tab row for a trait emblem is stored even under 200 games.
 * Names and trait text: https://ap.tft.tools/static/s19/ko.js
 * Unit costs, traits, item recipes: https://ap.tft.tools/static/s19/data.js
 * and the set-19 roster in https://tactics.tools/team-compositions (app chunk).
 * Unit items: https://d3.tft.tools/stats2/unit/1100/{id}/16240/1
 * Emblem holders: https://d3.tft.tools/stats2/item/1100/{id}/16240/1
 * Also opened:
 * https://seemeta.com/en/tft/set-19/stats
 * https://mobalytics.gg/tft/set19/team-comps
 * https://www.pivottft.com/comps/
 * https://tactics.tools/info/cheat-sheet
 * A trait or item side is set only when the Korean text grants damage stats or tank stats, not both.
 */
export const SET19: SeasonGuide = {
  "id": "19",
  "source": {
    "name": "tactics.tools",
    "url": "https://tactics.tools/team-compositions",
    "compFeed": "https://api.tft.tools/team-compositions/1/16240",
    "names": "https://ap.tft.tools/static/s19/ko.js",
    "roster": "https://tactics.tools/team-compositions",
    "itemFeed": "https://d3.tft.tools/stats2/item/1100/{id}/16240/1",
    "readOn": "2026-12-03",
    "zone": "KST",
    "patch": "19.1",
    "setLabel": "세트 19",
    "setNumber": 19
  },
  "champions": [
    {
      "id": "DA_Gnar19",
      "name": "나르",
      "cost": 1,
      "traits": [
        "DA_Pentakill19",
        "DA_Trickshot19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_gnar19.jpg"
    },
    {
      "id": "DA_Neeko19",
      "name": "니코",
      "cost": 1,
      "traits": [
        "DA_KDA19",
        "DA_Encore19",
        "DA_Prodigy19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_neeko19.jpg"
    },
    {
      "id": "DA_Lillia19",
      "name": "릴리아",
      "cost": 1,
      "traits": [
        "DA_KDA19",
        "DA_Bodyguard19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_lillia19.jpg"
    },
    {
      "id": "DA_Varus19",
      "name": "바루스",
      "cost": 1,
      "traits": [
        "DA_DemonVision19",
        "DA_Encore19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_varus19.jpg"
    },
    {
      "id": "DA_Sett19",
      "name": "세트",
      "cost": 1,
      "traits": [
        "DA_Heartsteel19",
        "DA_Frontman19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_sett19.jpg"
    },
    {
      "id": "DA_Elise19",
      "name": "엘리스",
      "cost": 1,
      "traits": [
        "DA_IonicSpark19",
        "DA_Frontman19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_elise19.jpg"
    },
    {
      "id": "DA_Olaf19",
      "name": "올라프",
      "cost": 1,
      "traits": [
        "DA_Pentakill19",
        "DA_DemonVision19",
        "DA_Juggernaut19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_olaf19.jpg"
    },
    {
      "id": "DA_Yunara19",
      "name": "유나라",
      "cost": 1,
      "traits": [
        "DA_IonicSpark19",
        "DA_Swiftstriker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_yunara19.jpg"
    },
    {
      "id": "DA_Zoe19",
      "name": "조이",
      "cost": 1,
      "traits": [
        "DA_OceanSong19",
        "DA_Arcanist19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_zoe19.jpg"
    },
    {
      "id": "DA_Ziggs19",
      "name": "직스",
      "cost": 1,
      "traits": [
        "DA_GlitterBomb19",
        "DA_Arcanist19",
        "DA_Swiftstriker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_ziggs19.jpg"
    },
    {
      "id": "DA_Katarina19",
      "name": "카타리나",
      "cost": 1,
      "traits": [
        "DA_Virtuosos19",
        "DA_Mosher19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_katarina19.jpg"
    },
    {
      "id": "DA_Kennen19",
      "name": "케넨",
      "cost": 1,
      "traits": [
        "DA_TrueDamage19",
        "DA_Bodyguard19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_kennen19.jpg"
    },
    {
      "id": "DA_Kayn19",
      "name": "케인",
      "cost": 1,
      "traits": [
        "DA_Heartsteel19",
        "DA_Mosher19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_kayn19.jpg"
    },
    {
      "id": "DA_Kobuko19",
      "name": "코부코",
      "cost": 1,
      "traits": [
        "DA_GlitterBomb19",
        "DA_Frontman19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_kobuko19.jpg"
    },
    {
      "id": "DA_Taric19",
      "name": "타릭",
      "cost": 1,
      "traits": [
        "DA_OceanSong19",
        "DA_Juggernaut19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_taric19.jpg"
    },
    {
      "id": "DA_Gragas19",
      "name": "그라가스",
      "cost": 2,
      "traits": [
        "DA_KDA19",
        "DA_Juggernaut19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_gragas19.jpg"
    },
    {
      "id": "DA_Nasus19",
      "name": "나서스",
      "cost": 2,
      "traits": [
        "DA_Virtuosos19",
        "DA_Bodyguard19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_nasus19.jpg"
    },
    {
      "id": "DA_Lux19",
      "name": "럭스",
      "cost": 2,
      "traits": [
        "DA_IonicSpark19",
        "DA_Prodigy19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_lux19.jpg"
    },
    {
      "id": "DA_RenataGlasc19",
      "name": "레나타 글라스크",
      "cost": 2,
      "traits": [
        "DA_Virtuosos19",
        "DA_Choreographer19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_renataglasc19.jpg"
    },
    {
      "id": "DA_Renekton19",
      "name": "레넥톤",
      "cost": 2,
      "traits": [
        "DA_OceanSong19",
        "DA_Frontman19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_renekton19.jpg"
    },
    {
      "id": "DA_Lucian19",
      "name": "루시안",
      "cost": 2,
      "traits": [
        "DA_Jazz19",
        "DA_Hitmaker19",
        "DA_Encore19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_lucian19.jpg"
    },
    {
      "id": "DA_Lulu19",
      "name": "룰루",
      "cost": 2,
      "traits": [
        "DA_GlitterBomb19",
        "DA_Choreographer19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_lulu19.jpg"
    },
    {
      "id": "DA_Samira19",
      "name": "사미라",
      "cost": 2,
      "traits": [
        "DA_Virtuosos19",
        "DA_Renegade19",
        "DA_Trickshot19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_samira19.jpg"
    },
    {
      "id": "DA_Seraphine19_Indie",
      "name": "세라핀",
      "cost": 2,
      "traits": [
        "DA_Seraphine19_IndieTrait"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_seraphine19_indie.jpg"
    },
    {
      "id": "DA_Annie19",
      "name": "애니",
      "cost": 2,
      "traits": [
        "DA_IonicSpark19",
        "DA_Arcanist19",
        "DA_Juggernaut19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_annie19.jpg"
    },
    {
      "id": "DA_Ashe19",
      "name": "애쉬",
      "cost": 2,
      "traits": [
        "DA_OceanSong19",
        "DA_Swiftstriker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_ashe19.jpg"
    },
    {
      "id": "DA_Ezreal19",
      "name": "이즈리얼",
      "cost": 2,
      "traits": [
        "DA_Heartsteel19",
        "DA_Encore19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_ezreal19.jpg"
    },
    {
      "id": "DA_Illaoi19",
      "name": "일라오이",
      "cost": 2,
      "traits": [
        "DA_Illbeats19",
        "DA_Frontman19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_illaoi19.jpg"
    },
    {
      "id": "DA_Jax19",
      "name": "잭스",
      "cost": 2,
      "traits": [
        "DA_EDM19",
        "DA_Bodyguard19",
        "DA_Swiftstriker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_jax19.jpg"
    },
    {
      "id": "DA_Camille19",
      "name": "카밀",
      "cost": 2,
      "traits": [
        "DA_DemonVision19",
        "DA_Mosher19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_camille19.jpg"
    },
    {
      "id": "DA_Karthus19",
      "name": "카서스",
      "cost": 2,
      "traits": [
        "DA_Pentakill19",
        "DA_Arcanist19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_karthus19.jpg"
    },
    {
      "id": "DA_Qiyana19",
      "name": "키아나",
      "cost": 2,
      "traits": [
        "DA_TrueDamage19",
        "DA_Renegade19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_qiyana19.jpg"
    },
    {
      "id": "DA_Tristana19",
      "name": "트리스타나",
      "cost": 2,
      "traits": [
        "DA_GlitterBomb19",
        "DA_Hitmaker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_tristana19.jpg"
    },
    {
      "id": "DA_Galio19",
      "name": "갈리오",
      "cost": 3,
      "traits": [
        "DA_Jazz19",
        "DA_Frontman19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_galio19.jpg"
    },
    {
      "id": "DA_Draven19",
      "name": "드레이븐",
      "cost": 3,
      "traits": [
        "DA_Illbeats19",
        "DA_Trickshot19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_draven19.jpg"
    },
    {
      "id": "DA_Malzahar19",
      "name": "말자하",
      "cost": 3,
      "traits": [
        "DA_Malzahar19_UniqueTrait",
        "DA_Prodigy19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_malzahar19.jpg"
    },
    {
      "id": "DA_Bard19",
      "name": "바드",
      "cost": 3,
      "traits": [
        "DA_Jazz19",
        "DA_Swiftstriker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_bard19.jpg"
    },
    {
      "id": "DA_Braum19",
      "name": "브라움",
      "cost": 3,
      "traits": [
        "DA_Illbeats19",
        "DA_Juggernaut19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_braum19.jpg"
    },
    {
      "id": "DA_Briar19",
      "name": "브라이어",
      "cost": 3,
      "traits": [
        "DA_IonicSpark19",
        "DA_Mosher19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_briar19.jpg"
    },
    {
      "id": "DA_Viego19",
      "name": "비에고",
      "cost": 3,
      "traits": [
        "DA_Pentakill19",
        "DA_Choreographer19",
        "DA_Mosher19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_viego19.jpg"
    },
    {
      "id": "DA_Senna19",
      "name": "세나",
      "cost": 3,
      "traits": [
        "DA_TrueDamage19",
        "DA_Hitmaker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_senna19.jpg"
    },
    {
      "id": "DA_Swain19",
      "name": "스웨인",
      "cost": 3,
      "traits": [
        "DA_DemonVision19",
        "DA_Arcanist19",
        "DA_Frontman19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_swain19.jpg"
    },
    {
      "id": "DA_Syndra19",
      "name": "신드라",
      "cost": 3,
      "traits": [
        "DA_OceanSong19",
        "DA_Choreographer19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_syndra19.jpg"
    },
    {
      "id": "DA_Amumu19",
      "name": "아무무",
      "cost": 3,
      "traits": [
        "DA_Amumu19_UniqueTrait"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_amumu19.jpg"
    },
    {
      "id": "DA_Ekko19",
      "name": "에코",
      "cost": 3,
      "traits": [
        "DA_TrueDamage19",
        "DA_Juggernaut19",
        "DA_Prodigy19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_ekko19.jpg"
    },
    {
      "id": "DA_Evelynn19",
      "name": "이블린",
      "cost": 3,
      "traits": [
        "DA_KDA19",
        "DA_Renegade19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_evelynn19.jpg"
    },
    {
      "id": "DA_KaiSa19",
      "name": "카이사",
      "cost": 3,
      "traits": [
        "DA_KDA19",
        "DA_Trickshot19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_kaisa19.jpg"
    },
    {
      "id": "DA_KSante19",
      "name": "크산테",
      "cost": 3,
      "traits": [
        "DA_Heartsteel19",
        "DA_Bodyguard19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_ksante19.jpg"
    },
    {
      "id": "DA_Tibbers19",
      "name": "티버",
      "cost": 3,
      "traits": [
        "DA_IonicSpark19",
        "DA_Bodyguard19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_tibbers19.jpg"
    },
    {
      "id": "DA_Garen19",
      "name": "가렌",
      "cost": 4,
      "traits": [
        "DA_Garen19_UniqueTrait",
        "DA_Choreographer19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_garen19.jpg"
    },
    {
      "id": "DA_Graves19",
      "name": "그레이브즈",
      "cost": 4,
      "traits": [
        "DA_OceanSong19",
        "DA_Renegade19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_graves19.jpg"
    },
    {
      "id": "DA_Leona19",
      "name": "레오나",
      "cost": 4,
      "traits": [
        "DA_KDA19",
        "DA_Bodyguard19",
        "DA_Manager19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_leona19.jpg"
    },
    {
      "id": "DA_Locke19",
      "name": "로크",
      "cost": 4,
      "traits": [
        "DA_DemonVision19",
        "DA_Swiftstriker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_locke19.jpg"
    },
    {
      "id": "DA_Mel19",
      "name": "멜",
      "cost": 4,
      "traits": [
        "DA_RnB19",
        "DA_Arcanist19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_mel19.jpg"
    },
    {
      "id": "DA_Vayne19",
      "name": "베인",
      "cost": 4,
      "traits": [
        "DA_DemonVision19",
        "DA_Trickshot19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_vayne19.jpg"
    },
    {
      "id": "DA_Shyvana19",
      "name": "쉬바나",
      "cost": 4,
      "traits": [
        "DA_IonicSpark19",
        "DA_Frontman19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_shyvana19.jpg"
    },
    {
      "id": "DA_Thresh19",
      "name": "쓰레쉬",
      "cost": 4,
      "traits": [
        "DA_Virtuosos19",
        "DA_Frontman19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_thresh19.jpg"
    },
    {
      "id": "DA_19_Ahri",
      "name": "아리",
      "cost": 4,
      "traits": [
        "DA_KDA19",
        "DA_Choreographer19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_19_ahri.jpg"
    },
    {
      "id": "DA_Alune19",
      "name": "알룬",
      "cost": 4,
      "traits": [
        "DA_Heartsteel19",
        "DA_Manager19",
        "DA_Prodigy19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_alune19.jpg"
    },
    {
      "id": "DA_Alistar19",
      "name": "알리스타",
      "cost": 4,
      "traits": [
        "DA_Alistar19_UniqueTrait"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_alistar19.jpg"
    },
    {
      "id": "DA_Yasuo19",
      "name": "야스오",
      "cost": 4,
      "traits": [
        "DA_TrueDamage19",
        "DA_Mosher19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_yasuo19.jpg"
    },
    {
      "id": "DA_Wukong19",
      "name": "오공",
      "cost": 4,
      "traits": [
        "DA_Heavenscale19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_wukong19.jpg"
    },
    {
      "id": "DA_Aurora19",
      "name": "오로라",
      "cost": 4,
      "traits": [
        "DA_IonicSpark19",
        "DA_Renegade19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_aurora19.jpg"
    },
    {
      "id": "DA_Yone19",
      "name": "요네",
      "cost": 4,
      "traits": [
        "DA_Heartsteel19",
        "DA_Mosher19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_yone19.jpg"
    },
    {
      "id": "DA_Yorick19",
      "name": "요릭",
      "cost": 4,
      "traits": [
        "DA_Pentakill19",
        "DA_Juggernaut19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_yorick19.jpg"
    },
    {
      "id": "DA_Yuumi19",
      "name": "유미",
      "cost": 4,
      "traits": [
        "DA_Illbeats19",
        "DA_Encore19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_yuumi19.jpg"
    },
    {
      "id": "DA_Xayah19",
      "name": "자야",
      "cost": 4,
      "traits": [
        "DA_Heavenscale19",
        "DA_Hitmaker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_xayah19.jpg"
    },
    {
      "id": "DA_Zac19",
      "name": "자크",
      "cost": 4,
      "traits": [
        "DA_OceanSong19",
        "DA_Juggernaut19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_zac19.jpg"
    },
    {
      "id": "DA_Jhin19",
      "name": "진",
      "cost": 4,
      "traits": [
        "DA_Virtuosos19",
        "DA_Encore19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_jhin19.jpg"
    },
    {
      "id": "DA_Jinx19",
      "name": "징크스",
      "cost": 4,
      "traits": [
        "DA_IonicSpark19",
        "DA_Hitmaker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_jinx19.jpg"
    },
    {
      "id": "DA_Kayle19",
      "name": "케일",
      "cost": 4,
      "traits": [
        "DA_Pentakill19",
        "DA_Swiftstriker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_kayle19.jpg"
    },
    {
      "id": "DA_Gwen19",
      "name": "그웬",
      "cost": 5,
      "traits": [
        "DA_IonicSpark19",
        "DA_Gwen19_UniqueTrait"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_gwen19.jpg"
    },
    {
      "id": "DA_Nunu19",
      "name": "누누와 윌럼프",
      "cost": 5,
      "traits": [
        "DA_Nunu19_UniqueTrait",
        "DA_Frontman19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_nunu19.jpg"
    },
    {
      "id": "DA_Nidalee19",
      "name": "니달리",
      "cost": 5,
      "traits": [
        "DA_Nidalee19_UniqueTrait",
        "DA_Choreographer19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_nidalee19.jpg"
    },
    {
      "id": "DA_Rell19",
      "name": "렐",
      "cost": 5,
      "traits": [
        "DA_RnB19",
        "DA_Rell19_UniqueTrait"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_rell19.jpg"
    },
    {
      "id": "DA_LeeSin19",
      "name": "리 신",
      "cost": 5,
      "traits": [
        "DA_Heavenscale19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_leesin19.jpg"
    },
    {
      "id": "DA_Mordekaiser19",
      "name": "모데카이저",
      "cost": 5,
      "traits": [
        "DA_Pentakill19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_mordekaiser19.jpg"
    },
    {
      "id": "DA_DrMundo19",
      "name": "문도 박사",
      "cost": 5,
      "traits": [
        "DA_DrMundo19_UniqueTrait",
        "DA_Manager19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_drmundo19.jpg"
    },
    {
      "id": "DA_MissFortune19",
      "name": "미스 포츈",
      "cost": 5,
      "traits": [
        "DA_MissFortune19_UniqueTrait",
        "DA_Hitmaker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_missfortune19.jpg"
    },
    {
      "id": "DA_Vi19",
      "name": "바이",
      "cost": 5,
      "traits": [
        "DA_EDM19",
        "DA_Juggernaut19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_vi19.jpg"
    },
    {
      "id": "DA_Vladimir19",
      "name": "블라디미르",
      "cost": 5,
      "traits": [
        "DA_Virtuosos19",
        "DA_Arcanist19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_vladimir19.jpg"
    },
    {
      "id": "DA_AkaliKDA19",
      "name": "아칼리",
      "cost": 5,
      "traits": [
        "DA_KDA19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_akalikda19.jpg"
    },
    {
      "id": "DA_Akali_TrueDamage19",
      "name": "아칼리",
      "cost": 5,
      "traits": [
        "DA_TrueDamage19",
        "DA_Akali_TrueDamage19_UniqueTrait"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_akali_truedamage19.jpg"
    },
    {
      "id": "DA_Aphelios19",
      "name": "아펠리오스",
      "cost": 5,
      "traits": [
        "DA_Heartsteel19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_aphelios19.jpg"
    },
    {
      "id": "DA_Janna19",
      "name": "잔나",
      "cost": 5,
      "traits": [
        "DA_Heavenscale19",
        "DA_Janna19_UniqueTrait",
        "DA_Prodigy19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_janna19.jpg"
    },
    {
      "id": "DA_Zeri19",
      "name": "제리",
      "cost": 5,
      "traits": [
        "DA_Zeri19_UniqueTrait",
        "DA_Swiftstriker19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_zeri19.jpg"
    },
    {
      "id": "DA_Taliyah19",
      "name": "탈리야",
      "cost": 5,
      "traits": [
        "DA_OceanSong19",
        "DA_Encore19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_taliyah19.jpg"
    },
    {
      "id": "DA_TwistedFate19",
      "name": "트위스티드 페이트",
      "cost": 5,
      "traits": [
        "DA_TwistedFate19_UniqueTrait",
        "DA_Trickshot19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_twistedfate19.jpg"
    },
    {
      "id": "DA_Teemo19",
      "name": "티모",
      "cost": 5,
      "traits": [
        "DA_GlitterBomb19",
        "DA_Teemo19_UniqueTrait"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_teemo19.jpg"
    },
    {
      "id": "DA_Pyke19",
      "name": "파이크",
      "cost": 5,
      "traits": [
        "DA_DemonVision19",
        "DA_Renegade19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_pyke19.jpg"
    },
    {
      "id": "DA_BaronNashor19",
      "name": "내셔 남작",
      "cost": 5,
      "shopGold": 7,
      "traits": [
        "DA_BaronNashor19_UniqueTrait"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_baronnashor19.jpg"
    },
    {
      "id": "DA_Rakan19",
      "name": "라칸",
      "cost": 5,
      "shopGold": 7,
      "traits": [
        "DA_Rakan19_UniqueTrait",
        "DA_Choreographer19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_rakan19.jpg"
    },
    {
      "id": "DA_Smeech19",
      "name": "스미치",
      "cost": 5,
      "shopGold": 7,
      "traits": [
        "DA_Jazz19",
        "DA_Mosher19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_smeech19.jpg"
    },
    {
      "id": "DA_Sona19",
      "name": "소나",
      "cost": 5,
      "shopGold": 7,
      "traits": [
        "DA_Sona19_UniqueTrait",
        "DA_Collab19"
      ],
      "icon": "https://ap.tft.tools/img/s99/face/da_sona19.jpg"
    }
  ],
  "traits": [
    {
      "id": "DA_Akali_TrueDamage19_UniqueTrait",
      "name": "프리스타일",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Alistar19_UniqueTrait",
      "name": "컨트리",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Amumu19_UniqueTrait",
      "name": "이모코어",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Arcanist19",
      "name": "비전 마법사",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "DA_Bodyguard19",
      "name": "경호대",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "DA_Choreographer19",
      "name": "안무가",
      "breakpoints": [
        2,
        3,
        4,
        5
      ]
    },
    {
      "id": "DA_DemonVision19",
      "name": "락",
      "breakpoints": [
        3,
        4,
        5,
        7
      ]
    },
    {
      "id": "DA_DrMundo19_UniqueTrait",
      "name": "음반계 거물",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_EDM19",
      "name": "EDM",
      "breakpoints": [
        2
      ]
    },
    {
      "id": "DA_Encore19",
      "name": "앙코르",
      "breakpoints": [
        2,
        4
      ]
    },
    {
      "id": "DA_Frontman19",
      "name": "프론트맨",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "DA_Garen19_UniqueTrait",
      "name": "신스웨이브",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_GlitterBomb19",
      "name": "하이퍼팝",
      "breakpoints": [
        2,
        3,
        4,
        5
      ]
    },
    {
      "id": "DA_Gwen19_UniqueTrait",
      "name": "선율의 심장",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Heartsteel19",
      "name": "HEARTSTEEL",
      "breakpoints": [
        1,
        3,
        5,
        7
      ]
    },
    {
      "id": "DA_Heavenscale19",
      "name": "고풍",
      "breakpoints": [
        2,
        3,
        4
      ]
    },
    {
      "id": "DA_Hitmaker19",
      "name": "스타 제조기",
      "breakpoints": [
        2,
        4
      ]
    },
    {
      "id": "DA_Illbeats19",
      "name": "일류 비트",
      "breakpoints": [
        2,
        3,
        4
      ]
    },
    {
      "id": "DA_IonicSpark19",
      "name": "Ionic Spark",
      "breakpoints": [
        3,
        5,
        7,
        10
      ]
    },
    {
      "id": "DA_Janna19_UniqueTrait",
      "name": "바람의 축복",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Jazz19",
      "name": "재즈",
      "breakpoints": [
        2,
        3,
        4
      ]
    },
    {
      "id": "DA_Juggernaut19",
      "name": "전쟁기계",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "DA_KDA19",
      "name": "K/DA",
      "breakpoints": [
        3,
        5,
        7,
        10,
        13,
        15,
        21
      ]
    },
    {
      "id": "DA_Malzahar19_UniqueTrait",
      "name": "작곡가",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Manager19",
      "name": "매니저",
      "breakpoints": [
        2,
        3,
        4
      ]
    },
    {
      "id": "DA_MissFortune19_UniqueTrait",
      "name": "8비트",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Mosher19",
      "name": "학살자",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "DA_Nidalee19_UniqueTrait",
      "name": "마리아치",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Nunu19_UniqueTrait",
      "name": "디스코",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_OceanSong19",
      "name": "비치 팝",
      "breakpoints": [
        3,
        5,
        7
      ]
    },
    {
      "id": "DA_Pentakill19",
      "name": "펜타킬",
      "breakpoints": [
        3,
        5,
        7
      ]
    },
    {
      "id": "DA_Prodigy19",
      "name": "신동",
      "breakpoints": [
        2,
        3,
        4,
        5
      ]
    },
    {
      "id": "DA_Rell19_UniqueTrait",
      "name": "비트의 대가",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Renegade19",
      "name": "무법자",
      "breakpoints": [
        2,
        3,
        4,
        5
      ]
    },
    {
      "id": "DA_RnB19",
      "name": "R&B",
      "breakpoints": [
        1,
        2
      ]
    },
    {
      "id": "DA_Seraphine19_IndieTrait",
      "name": "인디",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Swiftstriker19",
      "name": "신속타격대",
      "breakpoints": [
        2,
        3,
        4,
        5
      ]
    },
    {
      "id": "DA_Teemo19_UniqueTrait",
      "name": "바람잡이",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Trickshot19",
      "name": "재주꾼",
      "breakpoints": [
        2,
        3,
        4
      ]
    },
    {
      "id": "DA_TrueDamage19",
      "name": "True Damage",
      "breakpoints": [
        3,
        5
      ]
    },
    {
      "id": "DA_TwistedFate19_UniqueTrait",
      "name": "탱고",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Virtuosos19",
      "name": "클래식",
      "breakpoints": [
        2,
        4,
        6
      ]
    },
    {
      "id": "DA_Zeri19_UniqueTrait",
      "name": "고스족",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_BaronNashor19_UniqueTrait",
      "name": "원 몬스터 밴드",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Rakan19_UniqueTrait",
      "name": "보이 밴드",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Sona19_UniqueTrait",
      "name": "프로듀서",
      "breakpoints": [
        1
      ]
    },
    {
      "id": "DA_Collab19",
      "name": "콜라보",
      "breakpoints": [
        3,
        5
      ]
    }
  ],
  "items": [
    {
      "id": "DA_Component_BFSword",
      "name": "B.F. 대검",
      "kind": "component",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Component_BFSword.png"
    },
    {
      "id": "DA_Component_GiantsBelt",
      "name": "거인의 허리띠",
      "kind": "component",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Component_GiantsBelt.png"
    },
    {
      "id": "DA_Component_RecurveBow",
      "name": "곡궁",
      "kind": "component",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Component_RecurveBow.png"
    },
    {
      "id": "DA_Component_Spatula",
      "name": "뒤집개",
      "kind": "component",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Component_Spatula.png"
    },
    {
      "id": "DA_Component_ChainVest",
      "name": "쇠사슬 조끼",
      "kind": "component",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Component_ChainVest.png"
    },
    {
      "id": "DA_Component_NeedlesslyLargeRod",
      "name": "쓸데없이 큰 지팡이",
      "kind": "component",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Component_NeedlesslyLargeRod.png"
    },
    {
      "id": "DA_Component_TearOfTheGoddess",
      "name": "여신의 눈물",
      "kind": "component",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Component_TearOfTheGoddess.png"
    },
    {
      "id": "DA_Component_SparringGloves",
      "name": "연습용 장갑",
      "kind": "component",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Component_SparringGloves.png"
    },
    {
      "id": "DA_Component_NegatronCloak",
      "name": "음전자 망토",
      "kind": "component",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Component_NegatronCloak.png"
    },
    {
      "id": "DA_Component_FryingPan",
      "name": "프라이팬",
      "kind": "component",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Component_FryingPan.png"
    },
    {
      "id": "DA_Heartsteel19_Emblem",
      "name": "HEARTSTEEL 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Heartsteel19_Emblem.png",
      "recipe": [
        "DA_Component_Spatula",
        "DA_Component_ChainVest"
      ]
    },
    {
      "id": "DA_IonicSpark19_Emblem",
      "name": "Ionic Spark 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_IonicSpark19_Emblem.png",
      "recipe": [
        "DA_Component_Spatula",
        "DA_Component_NegatronCloak"
      ]
    },
    {
      "id": "DA_KDA19_Emblem",
      "name": "K/DA 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_KDA19_Emblem.png",
      "recipe": [
        "DA_Component_Spatula",
        "DA_Component_NeedlesslyLargeRod"
      ]
    },
    {
      "id": "DA_TrueDamage19_Emblem",
      "name": "True Damage 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_TrueDamage19_Emblem.png"
    },
    {
      "id": "DA_GargoyleStoneplate",
      "name": "가고일 돌갑옷",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_GargoyleStoneplate.png",
      "recipe": [
        "DA_Component_ChainVest",
        "DA_Component_NegatronCloak"
      ]
    },
    {
      "id": "DA_GiantSlayer",
      "name": "거인 학살자",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_GiantSlayer.png",
      "recipe": [
        "DA_Component_RecurveBow",
        "DA_Component_BFSword"
      ]
    },
    {
      "id": "DA_TitansResolve",
      "name": "거인의 결의",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_TitansResolve.png",
      "recipe": [
        "DA_Component_RecurveBow",
        "DA_Component_ChainVest"
      ]
    },
    {
      "id": "DA_Bodyguard19_Emblem",
      "name": "경호대 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Bodyguard19_Emblem.png",
      "recipe": [
        "DA_Component_FryingPan",
        "DA_Component_ChainVest"
      ]
    },
    {
      "id": "DA_VoidStaff",
      "name": "공허의 지팡이",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_VoidStaff.png",
      "recipe": [
        "DA_Component_RecurveBow",
        "DA_Component_TearOfTheGoddess"
      ]
    },
    {
      "id": "DA_GuinsoosRageblade",
      "name": "구인수의 격노검",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_GuinsoosRageblade.png",
      "recipe": [
        "DA_Component_RecurveBow",
        "DA_Component_NeedlesslyLargeRod"
      ]
    },
    {
      "id": "DA_SteadfastHeart",
      "name": "굳건한 심장",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_SteadfastHeart.png",
      "recipe": [
        "DA_Component_ChainVest",
        "DA_Component_SparringGloves"
      ]
    },
    {
      "id": "DA_NashorsTooth",
      "name": "내셔의 이빨",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_NashorsTooth.png",
      "recipe": [
        "DA_Component_RecurveBow",
        "DA_Component_GiantsBelt"
      ]
    },
    {
      "id": "DA_ArchangelsStaff",
      "name": "대천사의 지팡이",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_ArchangelsStaff.png",
      "recipe": [
        "DA_Component_NeedlesslyLargeRod",
        "DA_Component_TearOfTheGoddess"
      ]
    },
    {
      "id": "DA_BrambleVest",
      "name": "덤불 조끼",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_BrambleVest.png",
      "recipe": [
        "DA_Component_ChainVest",
        "DA_Component_ChainVest"
      ]
    },
    {
      "id": "DA_ThiefsGloves",
      "name": "도적의 장갑",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_ThiefsGloves.png",
      "recipe": [
        "DA_Component_SparringGloves",
        "DA_Component_SparringGloves"
      ]
    },
    {
      "id": "DA_RabadonsDeathcap",
      "name": "라바돈의 죽음모자",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_RabadonsDeathcap.png",
      "recipe": [
        "DA_Component_NeedlesslyLargeRod",
        "DA_Component_NeedlesslyLargeRod"
      ]
    },
    {
      "id": "DA_DemonVision19_Emblem",
      "name": "락 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_DemonVision19_Emblem.png",
      "recipe": [
        "DA_Component_Spatula",
        "DA_Component_SparringGloves"
      ]
    },
    {
      "id": "DA_HextechGunblade",
      "name": "마법공학 총검",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_HextechGunblade.png",
      "recipe": [
        "DA_Component_BFSword",
        "DA_Component_NeedlesslyLargeRod"
      ]
    },
    {
      "id": "DA_Manager19_Emblem",
      "name": "매니저 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Manager19_Emblem.png"
    },
    {
      "id": "DA_Morellonomicon",
      "name": "모렐로노미콘",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Morellonomicon.png",
      "recipe": [
        "DA_Component_GiantsBelt",
        "DA_Component_NeedlesslyLargeRod"
      ]
    },
    {
      "id": "DA_Renegade19_Emblem",
      "name": "무법자 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Renegade19_Emblem.png",
      "recipe": [
        "DA_Component_FryingPan",
        "DA_Component_SparringGloves"
      ]
    },
    {
      "id": "DA_InfinityEdge",
      "name": "무한의 대검",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_InfinityEdge.png",
      "recipe": [
        "DA_Component_BFSword",
        "DA_Component_SparringGloves"
      ]
    },
    {
      "id": "DA_EdgeOfNight",
      "name": "밤의 끝자락",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_EdgeOfNight.png",
      "recipe": [
        "DA_Component_BFSword",
        "DA_Component_ChainVest"
      ]
    },
    {
      "id": "DA_JeweledGauntlet",
      "name": "보석 건틀릿",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_JeweledGauntlet.png",
      "recipe": [
        "DA_Component_SparringGloves",
        "DA_Component_NeedlesslyLargeRod"
      ]
    },
    {
      "id": "DA_RedBuff",
      "name": "붉은 덩굴정령",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_RedBuff.png",
      "recipe": [
        "DA_Component_RecurveBow",
        "DA_Component_RecurveBow"
      ]
    },
    {
      "id": "DA_Arcanist19_Emblem",
      "name": "비전 마법사 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Arcanist19_Emblem.png",
      "recipe": [
        "DA_Component_FryingPan",
        "DA_Component_NeedlesslyLargeRod"
      ]
    },
    {
      "id": "DA_Oceansong19_Emblem",
      "name": "비치 팝 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Oceansong19_Emblem.png",
      "recipe": [
        "DA_Component_Spatula",
        "DA_Component_TearOfTheGoddess"
      ]
    },
    {
      "id": "DA_SpearOfShojin",
      "name": "쇼진의 창",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_SpearOfShojin.png",
      "recipe": [
        "DA_Component_TearOfTheGoddess",
        "DA_Component_BFSword"
      ]
    },
    {
      "id": "DA_Quicksilver",
      "name": "수은",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Quicksilver.png",
      "recipe": [
        "DA_Component_NegatronCloak",
        "DA_Component_SparringGloves"
      ]
    },
    {
      "id": "DA_ProtectorsVow",
      "name": "수호자의 맹세",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_ProtectorsVow.png",
      "recipe": [
        "DA_Component_ChainVest",
        "DA_Component_TearOfTheGoddess"
      ]
    },
    {
      "id": "DA_Hitmaker19_Emblem",
      "name": "스타 제조기 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Hitmaker19_Emblem.png",
      "recipe": [
        "DA_Component_FryingPan",
        "DA_Component_BFSword"
      ]
    },
    {
      "id": "DA_SteraksGage",
      "name": "스테락의 도전",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_SteraksGage.png",
      "recipe": [
        "DA_Component_BFSword",
        "DA_Component_GiantsBelt"
      ]
    },
    {
      "id": "DA_Swiftstriker19_Emblem",
      "name": "신속타격대 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Swiftstriker19_Emblem.png",
      "recipe": [
        "DA_Component_FryingPan",
        "DA_Component_RecurveBow"
      ]
    },
    {
      "id": "DA_Choreographer19_Emblem",
      "name": "안무가 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Choreographer19_Emblem.png"
    },
    {
      "id": "DA_DragonsClaw",
      "name": "용의 발톱",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_DragonsClaw.png",
      "recipe": [
        "DA_Component_NegatronCloak",
        "DA_Component_NegatronCloak"
      ]
    },
    {
      "id": "DA_WarmogsArmor",
      "name": "워모그의 갑옷",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_WarmogsArmor.png",
      "recipe": [
        "DA_Component_GiantsBelt",
        "DA_Component_GiantsBelt"
      ]
    },
    {
      "id": "DA_IonicSpark",
      "name": "이온 충격기",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_IonicSpark.png",
      "recipe": [
        "DA_Component_NeedlesslyLargeRod",
        "DA_Component_NegatronCloak"
      ]
    },
    {
      "id": "DA_IllBeats19_Emblem",
      "name": "일류 비트 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_IllBeats19_Emblem.png",
      "recipe": [
        "DA_Component_Spatula",
        "DA_Component_GiantsBelt"
      ]
    },
    {
      "id": "DA_Jazz19_Emblem",
      "name": "재즈 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Jazz19_Emblem.png"
    },
    {
      "id": "DA_Evenshroud",
      "name": "저녁갑주",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Evenshroud.png",
      "recipe": [
        "DA_Component_NegatronCloak",
        "DA_Component_GiantsBelt"
      ]
    },
    {
      "id": "DA_AdaptiveHelm",
      "name": "적응형 투구",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_AdaptiveHelm.png",
      "recipe": [
        "DA_Component_TearOfTheGoddess",
        "DA_Component_NegatronCloak"
      ]
    },
    {
      "id": "DA_Juggernaut19_Emblem",
      "name": "전쟁기계 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Juggernaut19_Emblem.png"
    },
    {
      "id": "DA_SpiritVisage",
      "name": "정령의 형상",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_SpiritVisage.png",
      "recipe": [
        "DA_Component_GiantsBelt",
        "DA_Component_TearOfTheGoddess"
      ]
    },
    {
      "id": "DA_HandOfJustice",
      "name": "정의의 손길",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_HandOfJustice.png",
      "recipe": [
        "DA_Component_TearOfTheGoddess",
        "DA_Component_SparringGloves"
      ]
    },
    {
      "id": "DA_Deathblade",
      "name": "죽음의 검",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Deathblade.png",
      "recipe": [
        "DA_Component_BFSword",
        "DA_Component_BFSword"
      ]
    },
    {
      "id": "DA_LastWhisper",
      "name": "최후의 속삭임",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_LastWhisper.png",
      "recipe": [
        "DA_Component_RecurveBow",
        "DA_Component_SparringGloves"
      ]
    },
    {
      "id": "DA_Crownguard",
      "name": "크라운가드",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Crownguard.png",
      "recipe": [
        "DA_Component_NeedlesslyLargeRod",
        "DA_Component_ChainVest"
      ]
    },
    {
      "id": "DA_KrakensFury",
      "name": "크라켄의 분노",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_KrakensFury.png",
      "recipe": [
        "DA_Component_RecurveBow",
        "DA_Component_NegatronCloak"
      ]
    },
    {
      "id": "DA_Virtuosos19_Emblem",
      "name": "클래식 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Virtuosos19_Emblem.png",
      "recipe": [
        "DA_Component_Spatula",
        "DA_Component_RecurveBow"
      ]
    },
    {
      "id": "DA_StrikersFlail",
      "name": "타격대의 철퇴",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_StrikersFlail.png",
      "recipe": [
        "DA_Component_GiantsBelt",
        "DA_Component_SparringGloves"
      ]
    },
    {
      "id": "DA_SunfireCape",
      "name": "태양불꽃 망토",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_SunfireCape.png",
      "recipe": [
        "DA_Component_ChainVest",
        "DA_Component_GiantsBelt"
      ]
    },
    {
      "id": "DA_Pentakill19_Emblem",
      "name": "펜타킬 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Pentakill19_Emblem.png",
      "recipe": [
        "DA_Component_Spatula",
        "DA_Component_BFSword"
      ]
    },
    {
      "id": "DA_BlueBuff",
      "name": "푸른 파수꾼",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_BlueBuff.png",
      "recipe": [
        "DA_Component_TearOfTheGoddess",
        "DA_Component_TearOfTheGoddess"
      ]
    },
    {
      "id": "DA_Frontman19_Emblem",
      "name": "프론트맨 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Frontman19_Emblem.png",
      "recipe": [
        "DA_Component_FryingPan",
        "DA_Component_GiantsBelt"
      ]
    },
    {
      "id": "DA_Bloodthirster",
      "name": "피바라기",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Bloodthirster.png",
      "recipe": [
        "DA_Component_BFSword",
        "DA_Component_NegatronCloak"
      ]
    },
    {
      "id": "DA_GlitterBomb19_Emblem",
      "name": "하이퍼팝 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_GlitterBomb19_Emblem.png"
    },
    {
      "id": "DA_Mosher19_Emblem",
      "name": "학살자 상징",
      "kind": "completed",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Mosher19_Emblem.png",
      "recipe": [
        "DA_Component_FryingPan",
        "DA_Component_NegatronCloak"
      ]
    }
  ],
  "comps": [
    {
      "id": "s19-hyperpop-ziggs",
      "name": "하이퍼팝 · 직스",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 5,
      "avgPlace": 4.46,
      "games": 281,
      "units": [
        "DA_Kobuko19",
        "DA_Ziggs19",
        "DA_Lulu19",
        "DA_Seraphine19_Indie",
        "DA_Tristana19",
        "DA_Swain19",
        "DA_Garen19",
        "DA_Teemo19"
      ],
      "carryId": "DA_Ziggs19",
      "threeStar": [
        "DA_Ziggs19",
        "DA_Kobuko19",
        "DA_Lulu19",
        "DA_Tristana19"
      ],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_JeweledGauntlet",
        "DA_StrikersFlail"
      ],
      "tankId": "DA_Kobuko19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ]
    },
    {
      "id": "s19-da-mel19-254",
      "name": "락 · 멜",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.72,
      "games": 254,
      "units": [
        "DA_Bard19",
        "DA_Galio19",
        "DA_Swain19",
        "DA_Alistar19",
        "DA_Aurora19",
        "DA_Locke19",
        "DA_Mel19",
        "DA_Pyke19"
      ],
      "carryId": "DA_Mel19",
      "threeStar": [],
      "carryItems": [
        "DA_VoidStaff",
        "DA_Morellonomicon",
        "DA_SpearOfShojin"
      ],
      "tankId": "DA_Galio19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SunfireCape"
      ]
    },
    {
      "id": "s19-da-19-ahri-271",
      "name": "K/DA · 아리",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.14,
      "games": 271,
      "units": [
        "DA_Bard19",
        "DA_Galio19",
        "DA_KSante19",
        "DA_Swain19",
        "DA_19_Ahri",
        "DA_Garen19",
        "DA_Leona19",
        "DA_Mel19"
      ],
      "carryId": "DA_19_Ahri",
      "threeStar": [],
      "carryItems": [
        "DA_JeweledGauntlet",
        "DA_SpearOfShojin",
        "DA_RabadonsDeathcap"
      ],
      "tankId": "DA_Leona19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_WarmogsArmor"
      ]
    },
    {
      "id": "s19-classical-jhin",
      "name": "클래식 · 진",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.39,
      "games": 838,
      "units": [
        "DA_Lucian19",
        "DA_Nasus19",
        "DA_Galio19",
        "DA_KSante19",
        "DA_Jhin19",
        "DA_Mel19",
        "DA_Thresh19",
        "DA_Vladimir19"
      ],
      "carryId": "DA_Jhin19",
      "threeStar": [],
      "carryItems": [
        "DA_InfinityEdge",
        "DA_LastWhisper",
        "DA_Deathblade"
      ],
      "tankId": "DA_Thresh19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ]
    },
    {
      "id": "s19-da-jinx19-1115",
      "name": "Ionic Spark · 징크스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.41,
      "games": 1115,
      "units": [
        "DA_Annie19",
        "DA_Lucian19",
        "DA_Braum19",
        "DA_Galio19",
        "DA_Jinx19",
        "DA_Mel19",
        "DA_Shyvana19",
        "DA_Yuumi19"
      ],
      "carryId": "DA_Jinx19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Shyvana19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ]
    },
    {
      "id": "s19-choreographer-ahri",
      "name": "안무가 · 아리",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.47,
      "games": 447,
      "units": [
        "DA_Galio19",
        "DA_KSante19",
        "DA_Swain19",
        "DA_Viego19",
        "DA_19_Ahri",
        "DA_Garen19",
        "DA_Leona19",
        "DA_Mel19"
      ],
      "carryId": "DA_19_Ahri",
      "threeStar": [],
      "carryItems": [
        "DA_JeweledGauntlet",
        "DA_SpearOfShojin",
        "DA_RabadonsDeathcap"
      ],
      "tankId": "DA_Leona19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_WarmogsArmor"
      ]
    },
    {
      "id": "s19-bodyguard-jax",
      "name": "경호대 · 잭스 · 세라핀",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 6,
      "avgPlace": 4.01,
      "games": 1138,
      "units": [
        "DA_Kennen19",
        "DA_Lillia19",
        "DA_Jax19",
        "DA_Nasus19",
        "DA_Seraphine19_Indie",
        "DA_KSante19",
        "DA_Leona19",
        "DA_Vi19"
      ],
      "carryId": "DA_Jax19",
      "threeStar": [
        "DA_Jax19",
        "DA_Seraphine19_Indie",
        "DA_Nasus19"
      ],
      "carryItems": [
        "DA_TitansResolve",
        "DA_SpearOfShojin",
        "DA_Bloodthirster"
      ],
      "tankId": "DA_Nasus19",
      "tankItems": [
        "DA_SpiritVisage",
        "DA_WarmogsArmor"
      ]
    },
    {
      "id": "s19-renegade-qiyana",
      "name": "무법자 · 키아나 · 이블린",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 6,
      "avgPlace": 3.92,
      "games": 1321,
      "units": [
        "DA_Kennen19",
        "DA_Gragas19",
        "DA_Qiyana19",
        "DA_Ekko19",
        "DA_Evelynn19",
        "DA_KSante19",
        "DA_Aurora19",
        "DA_Graves19"
      ],
      "carryId": "DA_Qiyana19",
      "threeStar": [
        "DA_Qiyana19",
        "DA_Gragas19",
        "DA_Evelynn19",
        "DA_Ekko19"
      ],
      "carryItems": [
        "DA_EdgeOfNight",
        "DA_HandOfJustice",
        "DA_Deathblade"
      ],
      "tankId": "DA_Gragas19",
      "tankItems": [
        "DA_Evenshroud",
        "DA_GargoyleStoneplate"
      ]
    },
    {
      "id": "s19-oceansong-ashe",
      "name": "비치 팝 · 애쉬 · 애니",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 6,
      "avgPlace": 4.31,
      "games": 656,
      "units": [
        "DA_Taric19",
        "DA_Ziggs19",
        "DA_Annie19",
        "DA_Ashe19",
        "DA_Lulu19",
        "DA_Syndra19",
        "DA_Yorick19",
        "DA_Zac19"
      ],
      "carryId": "DA_Ashe19",
      "threeStar": [
        "DA_Ashe19",
        "DA_Annie19",
        "DA_Lulu19"
      ],
      "carryItems": [
        "DA_InfinityEdge",
        "DA_LastWhisper",
        "DA_Deathblade"
      ],
      "tankId": "DA_Annie19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ]
    },
    {
      "id": "s19-illbeats-draven",
      "name": "일류 비트 · 드레이븐",
      "pattern": "reroll",
      "targetLevel": 8,
      "spikeLevel": 7,
      "avgPlace": 3.41,
      "games": 536,
      "units": [
        "DA_Olaf19",
        "DA_Illaoi19",
        "DA_Braum19",
        "DA_Draven19",
        "DA_KaiSa19",
        "DA_Swain19",
        "DA_Vayne19",
        "DA_TwistedFate19"
      ],
      "carryId": "DA_Draven19",
      "threeStar": [
        "DA_Draven19",
        "DA_KaiSa19",
        "DA_Braum19"
      ],
      "carryItems": [
        "DA_InfinityEdge",
        "DA_SpearOfShojin",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Braum19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ]
    },
    {
      "id": "s19-juggernaut-vayne",
      "name": "전쟁기계 · 베인 · 자크",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.52,
      "games": 2833,
      "units": [
        "DA_Gnar19",
        "DA_Olaf19",
        "DA_Taric19",
        "DA_Graves19",
        "DA_Vayne19",
        "DA_Yorick19",
        "DA_Zac19",
        "DA_Pyke19"
      ],
      "carryId": "DA_Vayne19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_KrakensFury",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Zac19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ]
    },
    {
      "id": "s19-swiftstriker-kayle",
      "name": "신속타격대 · 케일 · 멜",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.6,
      "games": 2694,
      "units": [
        "DA_Olaf19",
        "DA_Bard19",
        "DA_Galio19",
        "DA_Swain19",
        "DA_Kayle19",
        "DA_Locke19",
        "DA_Mel19",
        "DA_Yorick19"
      ],
      "carryId": "DA_Kayle19",
      "threeStar": [],
      "carryItems": [
        "DA_JeweledGauntlet",
        "DA_GuinsoosRageblade",
        "DA_StrikersFlail"
      ],
      "tankId": "DA_Yorick19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ]
    },
    {
      "id": "s19-heavenscale-xayah",
      "name": "고풍 · 자야 · 오공",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.31,
      "games": 172,
      "units": [
        "DA_KSante19",
        "DA_Alune19",
        "DA_Leona19",
        "DA_Wukong19",
        "DA_Xayah19",
        "DA_Janna19",
        "DA_LeeSin19",
        "DA_MissFortune19"
      ],
      "carryId": "DA_Xayah19",
      "threeStar": [],
      "carryItems": [
        "DA_InfinityEdge",
        "DA_SpearOfShojin",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Wukong19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ]
    },
    {
      "id": "s19-jazz-ahri",
      "name": "재즈 · 아리 · 유미",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.09,
      "games": 2539,
      "units": [
        "DA_Illaoi19",
        "DA_Lucian19",
        "DA_Galio19",
        "DA_KSante19",
        "DA_19_Ahri",
        "DA_Garen19",
        "DA_Leona19",
        "DA_Yuumi19"
      ],
      "carryId": "DA_19_Ahri",
      "threeStar": [],
      "carryItems": [
        "DA_JeweledGauntlet",
        "DA_SpearOfShojin",
        "DA_StrikersFlail"
      ],
      "tankId": "DA_Garen19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ]
    },
    {
      "id": "s19-pentakill-mordekaiser",
      "name": "펜타킬 · 모데카이저 · 멜",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.48,
      "games": 152,
      "units": [
        "DA_Olaf19",
        "DA_Karthus19",
        "DA_Viego19",
        "DA_Garen19",
        "DA_Mel19",
        "DA_Yorick19",
        "DA_Mordekaiser19",
        "DA_Nidalee19"
      ],
      "carryId": "DA_Mordekaiser19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_EdgeOfNight",
        "DA_Bloodthirster"
      ],
      "tankId": "DA_Yorick19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ]
    },
    {
      "id": "s19-emblem-da-hitmaker19-emblem",
      "name": "클래식 · 멜",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.43,
      "games": 166,
      "units": [
        "DA_Lucian19",
        "DA_Nasus19",
        "DA_Galio19",
        "DA_KSante19",
        "DA_Jhin19",
        "DA_Mel19",
        "DA_Thresh19",
        "DA_Vladimir19"
      ],
      "carryId": "DA_Mel19",
      "threeStar": [],
      "carryItems": [
        "DA_VoidStaff",
        "DA_Morellonomicon",
        "DA_SpearOfShojin"
      ],
      "tankId": "DA_Thresh19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_Hitmaker19_Emblem",
          "games": 166,
          "avgPlace": 3.43
        }
      ]
    },
    {
      "id": "s19-emblem-da-mosher19-emblem",
      "name": "클래식 · 멜",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 2.75,
      "games": 127,
      "units": [
        "DA_Lucian19",
        "DA_Nasus19",
        "DA_Galio19",
        "DA_KSante19",
        "DA_Jhin19",
        "DA_Mel19",
        "DA_Thresh19",
        "DA_Vladimir19"
      ],
      "carryId": "DA_Mel19",
      "threeStar": [],
      "carryItems": [
        "DA_VoidStaff",
        "DA_Morellonomicon",
        "DA_SpearOfShojin"
      ],
      "tankId": "DA_Thresh19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_Mosher19_Emblem",
          "games": 127,
          "avgPlace": 2.75
        }
      ]
    },
    {
      "id": "s19-emblem-da-pentakill19-emblem",
      "name": "펜타킬 · 케일",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.17,
      "games": 71,
      "units": [
        "DA_Olaf19",
        "DA_Karthus19",
        "DA_Swain19",
        "DA_Viego19",
        "DA_Kayle19",
        "DA_Locke19",
        "DA_Yorick19",
        "DA_Mordekaiser19"
      ],
      "carryId": "DA_Kayle19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_JeweledGauntlet",
        "DA_VoidStaff"
      ],
      "tankId": "DA_Yorick19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_Pentakill19_Emblem",
          "games": 71,
          "avgPlace": 5.17
        }
      ]
    },
    {
      "id": "s19-emblem-da-heartsteel19-emblem",
      "name": "Ionic Spark · 징크스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.37,
      "games": 62,
      "units": [
        "DA_Annie19",
        "DA_Lucian19",
        "DA_Braum19",
        "DA_Galio19",
        "DA_Jinx19",
        "DA_Mel19",
        "DA_Shyvana19",
        "DA_Yuumi19"
      ],
      "carryId": "DA_Jinx19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Shyvana19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_Heartsteel19_Emblem",
          "games": 62,
          "avgPlace": 3.37
        }
      ]
    },
    {
      "id": "s19-emblem-da-oceansong19-emblem",
      "name": "비치 팝 · 유미",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.33,
      "games": 50,
      "units": [
        "DA_Taric19",
        "DA_Illaoi19",
        "DA_Renekton19",
        "DA_Syndra19",
        "DA_Graves19",
        "DA_Yuumi19",
        "DA_Zac19",
        "DA_Taliyah19"
      ],
      "carryId": "DA_Yuumi19",
      "threeStar": [],
      "carryItems": [
        "DA_JeweledGauntlet",
        "DA_Morellonomicon",
        "DA_SpearOfShojin"
      ],
      "tankId": "DA_Zac19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "DA_Oceansong19_Emblem",
          "games": 50,
          "avgPlace": 4.33
        }
      ]
    },
    {
      "id": "s19-emblem-da-illbeats19-emblem",
      "name": "Ionic Spark · 징크스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.35,
      "games": 43,
      "units": [
        "DA_Annie19",
        "DA_Lucian19",
        "DA_Braum19",
        "DA_Galio19",
        "DA_Jinx19",
        "DA_Mel19",
        "DA_Shyvana19",
        "DA_Yuumi19"
      ],
      "carryId": "DA_Jinx19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Shyvana19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_IllBeats19_Emblem",
          "games": 43,
          "avgPlace": 5.35
        }
      ]
    },
    {
      "id": "s19-emblem-da-renegade19-emblem",
      "name": "락 · 멜",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.2,
      "games": 40,
      "units": [
        "DA_Bard19",
        "DA_Galio19",
        "DA_Swain19",
        "DA_Alistar19",
        "DA_Aurora19",
        "DA_Locke19",
        "DA_Mel19",
        "DA_Pyke19"
      ],
      "carryId": "DA_Mel19",
      "threeStar": [],
      "carryItems": [
        "DA_VoidStaff",
        "DA_Morellonomicon",
        "DA_SpearOfShojin"
      ],
      "tankId": "DA_Galio19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SunfireCape"
      ],
      "emblems": [
        {
          "itemId": "DA_Renegade19_Emblem",
          "games": 40,
          "avgPlace": 4.2
        }
      ]
    },
    {
      "id": "s19-emblem-da-jazz19-emblem",
      "name": "Ionic Spark · 징크스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.78,
      "games": 35,
      "units": [
        "DA_Annie19",
        "DA_Lucian19",
        "DA_Braum19",
        "DA_Galio19",
        "DA_Jinx19",
        "DA_Mel19",
        "DA_Shyvana19",
        "DA_Yuumi19"
      ],
      "carryId": "DA_Jinx19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Shyvana19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_Jazz19_Emblem",
          "games": 35,
          "avgPlace": 4.78
        }
      ]
    },
    {
      "id": "s19-emblem-da-virtuosos19-emblem",
      "name": "클래식 · 멜",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.78,
      "games": 33,
      "units": [
        "DA_Lucian19",
        "DA_Nasus19",
        "DA_Galio19",
        "DA_KSante19",
        "DA_Jhin19",
        "DA_Mel19",
        "DA_Thresh19",
        "DA_Vladimir19"
      ],
      "carryId": "DA_Mel19",
      "threeStar": [],
      "carryItems": [
        "DA_VoidStaff",
        "DA_Morellonomicon",
        "DA_SpearOfShojin"
      ],
      "tankId": "DA_Thresh19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_Virtuosos19_Emblem",
          "games": 33,
          "avgPlace": 5.78
        }
      ]
    },
    {
      "id": "s19-emblem-da-choreographer19-emblem",
      "name": "Ionic Spark · 징크스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.13,
      "games": 26,
      "units": [
        "DA_Annie19",
        "DA_Lucian19",
        "DA_Braum19",
        "DA_Galio19",
        "DA_Jinx19",
        "DA_Mel19",
        "DA_Shyvana19",
        "DA_Yuumi19"
      ],
      "carryId": "DA_Jinx19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Shyvana19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_Choreographer19_Emblem",
          "games": 26,
          "avgPlace": 3.13
        }
      ]
    },
    {
      "id": "s19-emblem-da-demonvision19-emblem",
      "name": "락 · 베인",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.22,
      "games": 23,
      "units": [
        "DA_Gnar19",
        "DA_Olaf19",
        "DA_Camille19",
        "DA_Swain19",
        "DA_Locke19",
        "DA_Vayne19",
        "DA_Yorick19",
        "DA_Pyke19"
      ],
      "carryId": "DA_Vayne19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_KrakensFury"
      ],
      "tankId": "DA_Yorick19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_DemonVision19_Emblem",
          "games": 23,
          "avgPlace": 4.22
        }
      ]
    },
    {
      "id": "s19-emblem-da-kda19-emblem",
      "name": "Ionic Spark · 징크스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.14,
      "games": 23,
      "units": [
        "DA_Annie19",
        "DA_Lucian19",
        "DA_Braum19",
        "DA_Galio19",
        "DA_Jinx19",
        "DA_Mel19",
        "DA_Shyvana19",
        "DA_Yuumi19"
      ],
      "carryId": "DA_Jinx19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Shyvana19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_KDA19_Emblem",
          "games": 23,
          "avgPlace": 3.14
        }
      ]
    },
    {
      "id": "s19-emblem-da-arcanist19-emblem",
      "name": "Ionic Spark · 징크스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.86,
      "games": 17,
      "units": [
        "DA_Annie19",
        "DA_Lucian19",
        "DA_Braum19",
        "DA_Galio19",
        "DA_Jinx19",
        "DA_Mel19",
        "DA_Shyvana19",
        "DA_Yuumi19"
      ],
      "carryId": "DA_Jinx19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Shyvana19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_Arcanist19_Emblem",
          "games": 17,
          "avgPlace": 3.86
        }
      ]
    },
    {
      "id": "s19-emblem-da-swiftstriker19-emblem",
      "name": "하이퍼팝 · 세라핀",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 2.86,
      "games": 13,
      "units": [
        "DA_Kobuko19",
        "DA_Ziggs19",
        "DA_Lulu19",
        "DA_Seraphine19_Indie",
        "DA_Tristana19",
        "DA_Swain19",
        "DA_Garen19",
        "DA_Teemo19"
      ],
      "carryId": "DA_Seraphine19_Indie",
      "threeStar": [],
      "carryItems": [
        "DA_VoidStaff",
        "DA_SpearOfShojin",
        "DA_Morellonomicon"
      ],
      "tankId": "DA_Garen19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "DA_Swiftstriker19_Emblem",
          "games": 13,
          "avgPlace": 2.86
        }
      ]
    },
    {
      "id": "s19-emblem-da-manager19-emblem",
      "name": "Ionic Spark · 징크스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 2.93,
      "games": 13,
      "units": [
        "DA_Annie19",
        "DA_Lucian19",
        "DA_Braum19",
        "DA_Galio19",
        "DA_Jinx19",
        "DA_Mel19",
        "DA_Shyvana19",
        "DA_Yuumi19"
      ],
      "carryId": "DA_Jinx19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Shyvana19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_Manager19_Emblem",
          "games": 13,
          "avgPlace": 2.93
        }
      ]
    },
    {
      "id": "s19-emblem-da-frontman19-emblem",
      "name": "하이퍼팝 · 세라핀",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.01,
      "games": 9,
      "units": [
        "DA_Kobuko19",
        "DA_Ziggs19",
        "DA_Lulu19",
        "DA_Seraphine19_Indie",
        "DA_Tristana19",
        "DA_Swain19",
        "DA_Nunu19",
        "DA_Teemo19"
      ],
      "carryId": "DA_Seraphine19_Indie",
      "threeStar": [],
      "carryItems": [
        "DA_VoidStaff",
        "DA_SpearOfShojin",
        "DA_Morellonomicon"
      ],
      "tankId": "DA_Kobuko19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_Frontman19_Emblem",
          "games": 9,
          "avgPlace": 3.01
        }
      ]
    },
    {
      "id": "s19-emblem-da-juggernaut19-emblem",
      "name": "전쟁기계 · 베인",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 3.56,
      "games": 5,
      "units": [
        "DA_Olaf19",
        "DA_Braum19",
        "DA_Draven19",
        "DA_Vayne19",
        "DA_Yorick19",
        "DA_Zac19",
        "DA_Pyke19",
        "DA_TwistedFate19"
      ],
      "carryId": "DA_Vayne19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_KrakensFury"
      ],
      "tankId": "DA_Zac19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "DA_Juggernaut19_Emblem",
          "games": 5,
          "avgPlace": 3.56
        }
      ]
    },
    {
      "id": "s19-emblem-da-bodyguard19-emblem",
      "name": "경호대 · 아리",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 5.05,
      "games": 4,
      "units": [
        "DA_Jax19",
        "DA_Nasus19",
        "DA_RenataGlasc19",
        "DA_KSante19",
        "DA_Tibbers19",
        "DA_19_Ahri",
        "DA_Garen19",
        "DA_Leona19"
      ],
      "carryId": "DA_19_Ahri",
      "threeStar": [],
      "carryItems": [
        "DA_JeweledGauntlet",
        "DA_SpearOfShojin",
        "DA_RabadonsDeathcap"
      ],
      "tankId": "DA_Leona19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_WarmogsArmor"
      ],
      "emblems": [
        {
          "itemId": "DA_Bodyguard19_Emblem",
          "games": 4,
          "avgPlace": 5.05
        }
      ]
    },
    {
      "id": "s19-emblem-da-ionicspark19-emblem",
      "name": "Ionic Spark · 징크스",
      "pattern": "item-holder",
      "targetLevel": 8,
      "spikeLevel": 8,
      "avgPlace": 4.0,
      "games": 1,
      "units": [
        "DA_Elise19",
        "DA_Annie19",
        "DA_Swain19",
        "DA_Aurora19",
        "DA_Jinx19",
        "DA_Shyvana19",
        "DA_Gwen19",
        "DA_Nunu19"
      ],
      "carryId": "DA_Jinx19",
      "threeStar": [],
      "carryItems": [
        "DA_GuinsoosRageblade",
        "DA_InfinityEdge",
        "DA_LastWhisper"
      ],
      "tankId": "DA_Shyvana19",
      "tankItems": [
        "DA_GargoyleStoneplate",
        "DA_SpiritVisage"
      ],
      "emblems": [
        {
          "itemId": "DA_IonicSpark19_Emblem",
          "games": 1,
          "avgPlace": 4.0
        }
      ]
    }
  ],
  "emblems": [
    {
      "id": "DA_Heartsteel19_Emblem",
      "name": "HEARTSTEEL 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Heartsteel19_Emblem.png",
      "games": 817,
      "avgPlace": 3.93,
      "compId": "s19-emblem-da-heartsteel19-emblem"
    },
    {
      "id": "DA_IonicSpark19_Emblem",
      "name": "Ionic Spark 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_IonicSpark19_Emblem.png",
      "games": 718,
      "avgPlace": 4.1,
      "compId": "s19-emblem-da-ionicspark19-emblem"
    },
    {
      "id": "DA_KDA19_Emblem",
      "name": "K/DA 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_KDA19_Emblem.png",
      "games": 1612,
      "avgPlace": 3.79,
      "compId": "s19-emblem-da-kda19-emblem"
    },
    {
      "id": "DA_TrueDamage19_Emblem",
      "name": "True Damage 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_TrueDamage19_Emblem.png",
      "games": 533,
      "avgPlace": 4.2
    },
    {
      "id": "DA_Bodyguard19_Emblem",
      "name": "경호대 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Bodyguard19_Emblem.png",
      "games": 832,
      "avgPlace": 3.79,
      "compId": "s19-emblem-da-bodyguard19-emblem"
    },
    {
      "id": "DA_DemonVision19_Emblem",
      "name": "락 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_DemonVision19_Emblem.png",
      "games": 1121,
      "avgPlace": 3.53,
      "compId": "s19-emblem-da-demonvision19-emblem"
    },
    {
      "id": "DA_Manager19_Emblem",
      "name": "매니저 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Manager19_Emblem.png",
      "games": 1152,
      "avgPlace": 3.56,
      "compId": "s19-emblem-da-manager19-emblem"
    },
    {
      "id": "DA_Renegade19_Emblem",
      "name": "무법자 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Renegade19_Emblem.png",
      "games": 1028,
      "avgPlace": 3.96,
      "compId": "s19-emblem-da-renegade19-emblem"
    },
    {
      "id": "DA_Arcanist19_Emblem",
      "name": "비전 마법사 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Arcanist19_Emblem.png",
      "games": 731,
      "avgPlace": 4.05,
      "compId": "s19-emblem-da-arcanist19-emblem"
    },
    {
      "id": "DA_Oceansong19_Emblem",
      "name": "비치 팝 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Oceansong19_Emblem.png",
      "games": 999,
      "avgPlace": 4.04,
      "compId": "s19-emblem-da-oceansong19-emblem"
    },
    {
      "id": "DA_Hitmaker19_Emblem",
      "name": "스타 제조기 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Hitmaker19_Emblem.png",
      "games": 1204,
      "avgPlace": 3.66,
      "compId": "s19-emblem-da-hitmaker19-emblem"
    },
    {
      "id": "DA_Swiftstriker19_Emblem",
      "name": "신속타격대 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Swiftstriker19_Emblem.png",
      "games": 1130,
      "avgPlace": 3.56,
      "compId": "s19-emblem-da-swiftstriker19-emblem"
    },
    {
      "id": "DA_Choreographer19_Emblem",
      "name": "안무가 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Choreographer19_Emblem.png",
      "games": 877,
      "avgPlace": 3.49,
      "compId": "s19-emblem-da-choreographer19-emblem"
    },
    {
      "id": "DA_IllBeats19_Emblem",
      "name": "일류 비트 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_IllBeats19_Emblem.png",
      "games": 810,
      "avgPlace": 3.97,
      "compId": "s19-emblem-da-illbeats19-emblem"
    },
    {
      "id": "DA_Jazz19_Emblem",
      "name": "재즈 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Jazz19_Emblem.png",
      "games": 706,
      "avgPlace": 4.23,
      "compId": "s19-emblem-da-jazz19-emblem"
    },
    {
      "id": "DA_Juggernaut19_Emblem",
      "name": "전쟁기계 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Juggernaut19_Emblem.png",
      "games": 925,
      "avgPlace": 3.47,
      "compId": "s19-emblem-da-juggernaut19-emblem"
    },
    {
      "id": "DA_Virtuosos19_Emblem",
      "name": "클래식 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Virtuosos19_Emblem.png",
      "games": 889,
      "avgPlace": 4.04,
      "compId": "s19-emblem-da-virtuosos19-emblem"
    },
    {
      "id": "DA_Pentakill19_Emblem",
      "name": "펜타킬 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Pentakill19_Emblem.png",
      "games": 875,
      "avgPlace": 3.74,
      "compId": "s19-emblem-da-pentakill19-emblem"
    },
    {
      "id": "DA_Frontman19_Emblem",
      "name": "프론트맨 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Frontman19_Emblem.png",
      "games": 931,
      "avgPlace": 3.87,
      "compId": "s19-emblem-da-frontman19-emblem"
    },
    {
      "id": "DA_GlitterBomb19_Emblem",
      "name": "하이퍼팝 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_GlitterBomb19_Emblem.png",
      "games": 2,
      "avgPlace": 4.0
    },
    {
      "id": "DA_Mosher19_Emblem",
      "name": "학살자 상징",
      "icon": "https://ap.tft.tools/img/items_s14/DA_Mosher19_Emblem.png",
      "games": 1994,
      "avgPlace": 3.13,
      "compId": "s19-emblem-da-mosher19-emblem"
    }
  ],
  "emblemHolders": {
    "DA_DemonVision19_Emblem": [
      {
        "unitId": "DA_TwistedFate19",
        "count": 97,
        "place": 3.73
      },
      {
        "unitId": "DA_Mel19",
        "count": 65,
        "place": 3.52
      },
      {
        "unitId": "DA_Yorick19",
        "count": 60,
        "place": 4.53
      },
      {
        "unitId": "DA_Galio19",
        "count": 58,
        "place": 2.98
      },
      {
        "unitId": "DA_Gnar19",
        "count": 47,
        "place": 5.15
      },
      {
        "unitId": "DA_Garen19",
        "count": 36,
        "place": 2.56
      },
      {
        "unitId": "DA_Vi19",
        "count": 36,
        "place": 2.86
      },
      {
        "unitId": "DA_KSante19",
        "count": 32,
        "place": 3.03
      },
      {
        "unitId": "DA_Nunu19",
        "count": 31,
        "place": 3.0
      },
      {
        "unitId": "DA_Samira19",
        "count": 31,
        "place": 4.84
      },
      {
        "unitId": "DA_Graves19",
        "count": 30,
        "place": 4.8
      },
      {
        "unitId": "DA_Leona19",
        "count": 28,
        "place": 2.75
      },
      {
        "unitId": "DA_Viego19",
        "count": 28,
        "place": 3.68
      },
      {
        "unitId": "DA_Kayle19",
        "count": 25,
        "place": 5.52
      },
      {
        "unitId": "DA_Aurora19",
        "count": 20,
        "place": 5.25
      },
      {
        "unitId": "DA_Braum19",
        "count": 17,
        "place": 3.06
      },
      {
        "unitId": "DA_Zeri19",
        "count": 17,
        "place": 3.76
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 16,
        "place": 3.13
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 16,
        "place": 4.13
      },
      {
        "unitId": "DA_Draven19",
        "count": 16,
        "place": 4.25
      }
    ],
    "DA_GlitterBomb19_Emblem": [
      {
        "unitId": "DA_Rell19",
        "count": 1,
        "place": 2.0
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 1,
        "place": 6.0
      }
    ],
    "DA_Hitmaker19_Emblem": [
      {
        "unitId": "DA_Jhin19",
        "count": 296,
        "place": 3.96
      },
      {
        "unitId": "DA_Vi19",
        "count": 52,
        "place": 2.9
      },
      {
        "unitId": "DA_Zeri19",
        "count": 52,
        "place": 4.13
      },
      {
        "unitId": "DA_Mel19",
        "count": 40,
        "place": 3.95
      },
      {
        "unitId": "DA_Yasuo19",
        "count": 27,
        "place": 5.96
      },
      {
        "unitId": "DA_LeeSin19",
        "count": 26,
        "place": 4.08
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 26,
        "place": 5.15
      },
      {
        "unitId": "DA_Yone19",
        "count": 24,
        "place": 5.63
      },
      {
        "unitId": "DA_Galio19",
        "count": 23,
        "place": 3.13
      },
      {
        "unitId": "DA_Graves19",
        "count": 22,
        "place": 4.77
      },
      {
        "unitId": "DA_Pyke19",
        "count": 17,
        "place": 4.0
      },
      {
        "unitId": "DA_Viego19",
        "count": 16,
        "place": 4.0
      },
      {
        "unitId": "DA_KSante19",
        "count": 15,
        "place": 5.13
      },
      {
        "unitId": "DA_Aphelios19",
        "count": 12,
        "place": 4.0
      },
      {
        "unitId": "DA_Ezreal19",
        "count": 12,
        "place": 5.25
      },
      {
        "unitId": "DA_Garen19",
        "count": 10,
        "place": 2.5
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 10,
        "place": 3.5
      },
      {
        "unitId": "DA_Bard19",
        "count": 9,
        "place": 4.0
      },
      {
        "unitId": "DA_Vayne19",
        "count": 9,
        "place": 4.56
      },
      {
        "unitId": "DA_Shyvana19",
        "count": 9,
        "place": 6.44
      }
    ],
    "DA_IonicSpark19_Emblem": [
      {
        "unitId": "DA_MissFortune19",
        "count": 65,
        "place": 4.11
      },
      {
        "unitId": "DA_Mel19",
        "count": 55,
        "place": 3.73
      },
      {
        "unitId": "DA_Leona19",
        "count": 51,
        "place": 4.71
      },
      {
        "unitId": "DA_Galio19",
        "count": 45,
        "place": 4.22
      },
      {
        "unitId": "DA_Nunu19",
        "count": 39,
        "place": 3.82
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 31,
        "place": 4.77
      },
      {
        "unitId": "DA_Xayah19",
        "count": 27,
        "place": 4.78
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 25,
        "place": 4.52
      },
      {
        "unitId": "DA_Vi19",
        "count": 23,
        "place": 3.0
      },
      {
        "unitId": "DA_Swain19",
        "count": 22,
        "place": 4.64
      },
      {
        "unitId": "DA_KSante19",
        "count": 21,
        "place": 4.24
      },
      {
        "unitId": "DA_Braum19",
        "count": 21,
        "place": 5.62
      },
      {
        "unitId": "DA_Graves19",
        "count": 19,
        "place": 4.58
      },
      {
        "unitId": "DA_Rell19",
        "count": 18,
        "place": 3.22
      },
      {
        "unitId": "DA_Pyke19",
        "count": 17,
        "place": 4.0
      },
      {
        "unitId": "DA_Garen19",
        "count": 15,
        "place": 3.53
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 13,
        "place": 3.62
      },
      {
        "unitId": "DA_Locke19",
        "count": 12,
        "place": 5.0
      },
      {
        "unitId": "DA_Yorick19",
        "count": 11,
        "place": 4.73
      },
      {
        "unitId": "DA_Lucian19",
        "count": 10,
        "place": 4.5
      }
    ],
    "DA_Oceansong19_Emblem": [
      {
        "unitId": "DA_Yuumi19",
        "count": 327,
        "place": 4.18
      },
      {
        "unitId": "DA_Pyke19",
        "count": 182,
        "place": 4.4
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 56,
        "place": 4.43
      },
      {
        "unitId": "DA_Aurora19",
        "count": 42,
        "place": 4.86
      },
      {
        "unitId": "DA_Mel19",
        "count": 37,
        "place": 3.59
      },
      {
        "unitId": "DA_Galio19",
        "count": 31,
        "place": 3.52
      },
      {
        "unitId": "DA_Nunu19",
        "count": 30,
        "place": 3.47
      },
      {
        "unitId": "DA_Swain19",
        "count": 22,
        "place": 3.86
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 20,
        "place": 2.95
      },
      {
        "unitId": "DA_Leona19",
        "count": 18,
        "place": 3.67
      },
      {
        "unitId": "DA_Garen19",
        "count": 18,
        "place": 3.78
      },
      {
        "unitId": "DA_Braum19",
        "count": 18,
        "place": 3.89
      },
      {
        "unitId": "DA_Vi19",
        "count": 16,
        "place": 3.38
      },
      {
        "unitId": "DA_Bard19",
        "count": 14,
        "place": 3.43
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 14,
        "place": 4.0
      },
      {
        "unitId": "DA_Rell19",
        "count": 12,
        "place": 3.17
      },
      {
        "unitId": "DA_Locke19",
        "count": 11,
        "place": 5.09
      },
      {
        "unitId": "DA_Illaoi19",
        "count": 11,
        "place": 5.18
      },
      {
        "unitId": "DA_Lucian19",
        "count": 10,
        "place": 3.2
      },
      {
        "unitId": "DA_Yorick19",
        "count": 10,
        "place": 3.7
      }
    ],
    "DA_Manager19_Emblem": [
      {
        "unitId": "DA_Mel19",
        "count": 133,
        "place": 3.21
      },
      {
        "unitId": "DA_Garen19",
        "count": 95,
        "place": 2.67
      },
      {
        "unitId": "DA_Galio19",
        "count": 82,
        "place": 3.82
      },
      {
        "unitId": "DA_Nunu19",
        "count": 69,
        "place": 3.14
      },
      {
        "unitId": "DA_KSante19",
        "count": 56,
        "place": 3.75
      },
      {
        "unitId": "DA_Vi19",
        "count": 50,
        "place": 3.72
      },
      {
        "unitId": "DA_Swain19",
        "count": 49,
        "place": 3.8
      },
      {
        "unitId": "DA_19_Ahri",
        "count": 48,
        "place": 4.4
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 34,
        "place": 3.53
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 32,
        "place": 3.38
      },
      {
        "unitId": "DA_Braum19",
        "count": 26,
        "place": 2.85
      },
      {
        "unitId": "DA_Rell19",
        "count": 25,
        "place": 3.12
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 22,
        "place": 2.91
      },
      {
        "unitId": "DA_Bard19",
        "count": 18,
        "place": 3.56
      },
      {
        "unitId": "DA_Ekko19",
        "count": 15,
        "place": 3.93
      },
      {
        "unitId": "DA_Malzahar19",
        "count": 14,
        "place": 3.93
      },
      {
        "unitId": "DA_Yone19",
        "count": 12,
        "place": 3.58
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 12,
        "place": 3.92
      },
      {
        "unitId": "DA_Gragas19",
        "count": 11,
        "place": 3.91
      },
      {
        "unitId": "DA_Shyvana19",
        "count": 10,
        "place": 4.8
      }
    ],
    "DA_Arcanist19_Emblem": [
      {
        "unitId": "DA_19_Ahri",
        "count": 113,
        "place": 4.96
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 65,
        "place": 4.06
      },
      {
        "unitId": "DA_Nunu19",
        "count": 52,
        "place": 2.79
      },
      {
        "unitId": "DA_Aurora19",
        "count": 34,
        "place": 5.03
      },
      {
        "unitId": "DA_Taliyah19",
        "count": 31,
        "place": 4.1
      },
      {
        "unitId": "DA_Locke19",
        "count": 29,
        "place": 4.76
      },
      {
        "unitId": "DA_Bard19",
        "count": 25,
        "place": 3.84
      },
      {
        "unitId": "DA_Galio19",
        "count": 23,
        "place": 3.74
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 21,
        "place": 3.0
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 21,
        "place": 4.1
      },
      {
        "unitId": "DA_Teemo19",
        "count": 20,
        "place": 2.55
      },
      {
        "unitId": "DA_Alune19",
        "count": 18,
        "place": 5.0
      },
      {
        "unitId": "DA_Gwen19",
        "count": 15,
        "place": 3.6
      },
      {
        "unitId": "DA_Seraphine19_Indie",
        "count": 14,
        "place": 4.71
      },
      {
        "unitId": "DA_Vi19",
        "count": 13,
        "place": 4.0
      },
      {
        "unitId": "DA_Lulu19",
        "count": 12,
        "place": 3.17
      },
      {
        "unitId": "DA_Rell19",
        "count": 12,
        "place": 4.58
      },
      {
        "unitId": "DA_Garen19",
        "count": 12,
        "place": 4.67
      },
      {
        "unitId": "DA_Lucian19",
        "count": 12,
        "place": 5.42
      },
      {
        "unitId": "DA_Leona19",
        "count": 11,
        "place": 4.36
      }
    ],
    "DA_Juggernaut19_Emblem": [
      {
        "unitId": "DA_DrMundo19",
        "count": 106,
        "place": 2.73
      },
      {
        "unitId": "DA_Leona19",
        "count": 68,
        "place": 3.35
      },
      {
        "unitId": "DA_Pyke19",
        "count": 63,
        "place": 3.84
      },
      {
        "unitId": "DA_Nunu19",
        "count": 57,
        "place": 2.75
      },
      {
        "unitId": "DA_Shyvana19",
        "count": 54,
        "place": 4.04
      },
      {
        "unitId": "DA_Graves19",
        "count": 49,
        "place": 3.65
      },
      {
        "unitId": "DA_Galio19",
        "count": 47,
        "place": 3.68
      },
      {
        "unitId": "DA_Rell19",
        "count": 35,
        "place": 3.34
      },
      {
        "unitId": "DA_Swain19",
        "count": 33,
        "place": 3.94
      },
      {
        "unitId": "DA_Garen19",
        "count": 29,
        "place": 4.66
      },
      {
        "unitId": "DA_KSante19",
        "count": 26,
        "place": 3.35
      },
      {
        "unitId": "DA_Mordekaiser19",
        "count": 19,
        "place": 4.37
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 13,
        "place": 3.31
      },
      {
        "unitId": "DA_Renekton19",
        "count": 13,
        "place": 4.15
      },
      {
        "unitId": "DA_Yone19",
        "count": 12,
        "place": 3.67
      },
      {
        "unitId": "DA_Lillia19",
        "count": 12,
        "place": 4.08
      },
      {
        "unitId": "DA_Locke19",
        "count": 12,
        "place": 5.0
      },
      {
        "unitId": "DA_Thresh19",
        "count": 12,
        "place": 5.75
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 10,
        "place": 3.6
      },
      {
        "unitId": "DA_Draven19",
        "count": 9,
        "place": 4.44
      }
    ],
    "DA_Choreographer19_Emblem": [
      {
        "unitId": "DA_Mel19",
        "count": 126,
        "place": 3.94
      },
      {
        "unitId": "DA_Leona19",
        "count": 92,
        "place": 3.99
      },
      {
        "unitId": "DA_Nunu19",
        "count": 66,
        "place": 2.56
      },
      {
        "unitId": "DA_Swain19",
        "count": 37,
        "place": 3.22
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 35,
        "place": 3.34
      },
      {
        "unitId": "DA_Galio19",
        "count": 33,
        "place": 3.15
      },
      {
        "unitId": "DA_KSante19",
        "count": 30,
        "place": 3.53
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 25,
        "place": 3.88
      },
      {
        "unitId": "DA_Braum19",
        "count": 21,
        "place": 3.43
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 21,
        "place": 3.43
      },
      {
        "unitId": "DA_Rell19",
        "count": 20,
        "place": 3.15
      },
      {
        "unitId": "DA_Alune19",
        "count": 19,
        "place": 4.37
      },
      {
        "unitId": "DA_Pyke19",
        "count": 18,
        "place": 3.0
      },
      {
        "unitId": "DA_Vi19",
        "count": 12,
        "place": 2.33
      },
      {
        "unitId": "DA_Taliyah19",
        "count": 11,
        "place": 3.36
      },
      {
        "unitId": "DA_Zac19",
        "count": 11,
        "place": 5.55
      },
      {
        "unitId": "DA_Mordekaiser19",
        "count": 10,
        "place": 3.9
      },
      {
        "unitId": "DA_Shyvana19",
        "count": 10,
        "place": 5.2
      },
      {
        "unitId": "DA_Yone19",
        "count": 9,
        "place": 3.0
      },
      {
        "unitId": "DA_Bard19",
        "count": 8,
        "place": 3.5
      }
    ],
    "DA_Frontman19_Emblem": [
      {
        "unitId": "DA_DrMundo19",
        "count": 104,
        "place": 2.95
      },
      {
        "unitId": "DA_Leona19",
        "count": 84,
        "place": 3.51
      },
      {
        "unitId": "DA_Garen19",
        "count": 69,
        "place": 3.48
      },
      {
        "unitId": "DA_Braum19",
        "count": 62,
        "place": 4.94
      },
      {
        "unitId": "DA_KSante19",
        "count": 57,
        "place": 4.21
      },
      {
        "unitId": "DA_Yorick19",
        "count": 51,
        "place": 4.25
      },
      {
        "unitId": "DA_Rell19",
        "count": 44,
        "place": 3.02
      },
      {
        "unitId": "DA_Vi19",
        "count": 41,
        "place": 3.8
      },
      {
        "unitId": "DA_Zac19",
        "count": 35,
        "place": 4.03
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 35,
        "place": 5.26
      },
      {
        "unitId": "DA_Annie19",
        "count": 28,
        "place": 5.57
      },
      {
        "unitId": "DA_Nasus19",
        "count": 21,
        "place": 5.33
      },
      {
        "unitId": "DA_Pyke19",
        "count": 20,
        "place": 3.4
      },
      {
        "unitId": "DA_Locke19",
        "count": 11,
        "place": 3.27
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 11,
        "place": 3.36
      },
      {
        "unitId": "DA_Taric19",
        "count": 11,
        "place": 3.82
      },
      {
        "unitId": "DA_Alistar19",
        "count": 11,
        "place": 4.45
      },
      {
        "unitId": "DA_Lulu19",
        "count": 10,
        "place": 3.2
      },
      {
        "unitId": "DA_Wukong19",
        "count": 10,
        "place": 3.5
      },
      {
        "unitId": "DA_Graves19",
        "count": 10,
        "place": 3.8
      }
    ],
    "DA_IllBeats19_Emblem": [
      {
        "unitId": "DA_KaiSa19",
        "count": 67,
        "place": 4.07
      },
      {
        "unitId": "DA_Galio19",
        "count": 62,
        "place": 4.31
      },
      {
        "unitId": "DA_Mel19",
        "count": 47,
        "place": 4.17
      },
      {
        "unitId": "DA_Viego19",
        "count": 43,
        "place": 4.53
      },
      {
        "unitId": "DA_Shyvana19",
        "count": 39,
        "place": 4.97
      },
      {
        "unitId": "DA_Vi19",
        "count": 35,
        "place": 2.69
      },
      {
        "unitId": "DA_Leona19",
        "count": 29,
        "place": 3.69
      },
      {
        "unitId": "DA_Pyke19",
        "count": 27,
        "place": 3.41
      },
      {
        "unitId": "DA_Taliyah19",
        "count": 24,
        "place": 4.29
      },
      {
        "unitId": "DA_Yorick19",
        "count": 22,
        "place": 3.86
      },
      {
        "unitId": "DA_Garen19",
        "count": 18,
        "place": 2.94
      },
      {
        "unitId": "DA_Vayne19",
        "count": 18,
        "place": 4.44
      },
      {
        "unitId": "DA_Swain19",
        "count": 18,
        "place": 4.5
      },
      {
        "unitId": "DA_Nunu19",
        "count": 16,
        "place": 2.63
      },
      {
        "unitId": "DA_Zac19",
        "count": 16,
        "place": 4.31
      },
      {
        "unitId": "DA_Jinx19",
        "count": 15,
        "place": 5.53
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 14,
        "place": 3.0
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 14,
        "place": 3.57
      },
      {
        "unitId": "DA_KSante19",
        "count": 14,
        "place": 4.29
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 13,
        "place": 2.77
      }
    ],
    "DA_Mosher19_Emblem": [
      {
        "unitId": "DA_Vi19",
        "count": 258,
        "place": 2.76
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 245,
        "place": 2.58
      },
      {
        "unitId": "DA_Mel19",
        "count": 177,
        "place": 2.71
      },
      {
        "unitId": "DA_Jhin19",
        "count": 121,
        "place": 3.2
      },
      {
        "unitId": "DA_Garen19",
        "count": 97,
        "place": 3.38
      },
      {
        "unitId": "DA_Zeri19",
        "count": 79,
        "place": 3.33
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 74,
        "place": 2.61
      },
      {
        "unitId": "DA_Nunu19",
        "count": 71,
        "place": 3.1
      },
      {
        "unitId": "DA_Jinx19",
        "count": 58,
        "place": 3.36
      },
      {
        "unitId": "DA_Lucian19",
        "count": 58,
        "place": 3.41
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 56,
        "place": 3.45
      },
      {
        "unitId": "DA_Pyke19",
        "count": 49,
        "place": 4.27
      },
      {
        "unitId": "DA_MissFortune19",
        "count": 42,
        "place": 2.83
      },
      {
        "unitId": "DA_KSante19",
        "count": 40,
        "place": 3.68
      },
      {
        "unitId": "DA_Aphelios19",
        "count": 39,
        "place": 3.59
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 31,
        "place": 2.61
      },
      {
        "unitId": "DA_Galio19",
        "count": 30,
        "place": 3.13
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 29,
        "place": 3.31
      },
      {
        "unitId": "DA_Leona19",
        "count": 27,
        "place": 2.74
      },
      {
        "unitId": "DA_19_Ahri",
        "count": 26,
        "place": 2.85
      }
    ],
    "DA_Jazz19_Emblem": [
      {
        "unitId": "DA_Mel19",
        "count": 79,
        "place": 4.25
      },
      {
        "unitId": "DA_KSante19",
        "count": 56,
        "place": 4.11
      },
      {
        "unitId": "DA_Braum19",
        "count": 52,
        "place": 4.81
      },
      {
        "unitId": "DA_Leona19",
        "count": 39,
        "place": 3.03
      },
      {
        "unitId": "DA_Swain19",
        "count": 39,
        "place": 4.67
      },
      {
        "unitId": "DA_Vi19",
        "count": 36,
        "place": 3.19
      },
      {
        "unitId": "DA_Garen19",
        "count": 36,
        "place": 3.58
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 35,
        "place": 4.83
      },
      {
        "unitId": "DA_Nunu19",
        "count": 27,
        "place": 3.67
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 25,
        "place": 4.28
      },
      {
        "unitId": "DA_Annie19",
        "count": 24,
        "place": 4.21
      },
      {
        "unitId": "DA_Rell19",
        "count": 16,
        "place": 4.0
      },
      {
        "unitId": "DA_Jinx19",
        "count": 14,
        "place": 5.71
      },
      {
        "unitId": "DA_Pyke19",
        "count": 12,
        "place": 3.67
      },
      {
        "unitId": "DA_Nasus19",
        "count": 12,
        "place": 4.5
      },
      {
        "unitId": "DA_MissFortune19",
        "count": 12,
        "place": 4.92
      },
      {
        "unitId": "DA_Viego19",
        "count": 11,
        "place": 3.18
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 11,
        "place": 4.45
      },
      {
        "unitId": "DA_Jax19",
        "count": 11,
        "place": 4.91
      },
      {
        "unitId": "DA_Shyvana19",
        "count": 11,
        "place": 5.82
      }
    ],
    "DA_Pentakill19_Emblem": [
      {
        "unitId": "DA_Locke19",
        "count": 178,
        "place": 4.87
      },
      {
        "unitId": "DA_Garen19",
        "count": 40,
        "place": 3.18
      },
      {
        "unitId": "DA_Swain19",
        "count": 36,
        "place": 4.67
      },
      {
        "unitId": "DA_Pyke19",
        "count": 35,
        "place": 4.37
      },
      {
        "unitId": "DA_Galio19",
        "count": 34,
        "place": 3.24
      },
      {
        "unitId": "DA_Mel19",
        "count": 29,
        "place": 2.38
      },
      {
        "unitId": "DA_Vayne19",
        "count": 29,
        "place": 4.76
      },
      {
        "unitId": "DA_Nunu19",
        "count": 28,
        "place": 2.68
      },
      {
        "unitId": "DA_Vi19",
        "count": 25,
        "place": 3.32
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 25,
        "place": 3.56
      },
      {
        "unitId": "DA_Braum19",
        "count": 21,
        "place": 3.52
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 20,
        "place": 3.55
      },
      {
        "unitId": "DA_Zeri19",
        "count": 20,
        "place": 4.25
      },
      {
        "unitId": "DA_Leona19",
        "count": 18,
        "place": 2.44
      },
      {
        "unitId": "DA_KSante19",
        "count": 15,
        "place": 2.4
      },
      {
        "unitId": "DA_Yone19",
        "count": 15,
        "place": 3.73
      },
      {
        "unitId": "DA_Bard19",
        "count": 12,
        "place": 3.92
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 12,
        "place": 4.17
      },
      {
        "unitId": "DA_Lucian19",
        "count": 11,
        "place": 3.73
      },
      {
        "unitId": "DA_Rell19",
        "count": 11,
        "place": 4.45
      }
    ],
    "DA_KDA19_Emblem": [
      {
        "unitId": "DA_Seraphine19_Indie",
        "count": 530,
        "place": 3.9
      },
      {
        "unitId": "DA_Mel19",
        "count": 124,
        "place": 3.8
      },
      {
        "unitId": "DA_Nunu19",
        "count": 88,
        "place": 2.92
      },
      {
        "unitId": "DA_Garen19",
        "count": 83,
        "place": 4.42
      },
      {
        "unitId": "DA_Ekko19",
        "count": 83,
        "place": 4.48
      },
      {
        "unitId": "DA_Vi19",
        "count": 68,
        "place": 2.97
      },
      {
        "unitId": "DA_Galio19",
        "count": 51,
        "place": 3.41
      },
      {
        "unitId": "DA_Alune19",
        "count": 38,
        "place": 4.82
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 35,
        "place": 3.63
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 30,
        "place": 3.7
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 27,
        "place": 3.26
      },
      {
        "unitId": "DA_KSante19",
        "count": 27,
        "place": 3.7
      },
      {
        "unitId": "DA_Swain19",
        "count": 26,
        "place": 4.46
      },
      {
        "unitId": "DA_Bard19",
        "count": 22,
        "place": 3.32
      },
      {
        "unitId": "DA_Rell19",
        "count": 21,
        "place": 2.05
      },
      {
        "unitId": "DA_Braum19",
        "count": 21,
        "place": 3.76
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 21,
        "place": 4.48
      },
      {
        "unitId": "DA_Yone19",
        "count": 20,
        "place": 3.35
      },
      {
        "unitId": "DA_Zeri19",
        "count": 14,
        "place": 2.36
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 13,
        "place": 4.92
      }
    ],
    "DA_Virtuosos19_Emblem": [
      {
        "unitId": "DA_Mel19",
        "count": 240,
        "place": 4.56
      },
      {
        "unitId": "DA_Galio19",
        "count": 60,
        "place": 4.62
      },
      {
        "unitId": "DA_Lucian19",
        "count": 48,
        "place": 5.31
      },
      {
        "unitId": "DA_KSante19",
        "count": 39,
        "place": 5.56
      },
      {
        "unitId": "DA_Nunu19",
        "count": 30,
        "place": 2.37
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 30,
        "place": 3.6
      },
      {
        "unitId": "DA_Leona19",
        "count": 25,
        "place": 3.64
      },
      {
        "unitId": "DA_Vi19",
        "count": 20,
        "place": 3.35
      },
      {
        "unitId": "DA_MissFortune19",
        "count": 20,
        "place": 4.0
      },
      {
        "unitId": "DA_Braum19",
        "count": 18,
        "place": 3.17
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 17,
        "place": 3.71
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 17,
        "place": 4.12
      },
      {
        "unitId": "DA_Bard19",
        "count": 16,
        "place": 3.25
      },
      {
        "unitId": "DA_Rell19",
        "count": 12,
        "place": 4.08
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 11,
        "place": 3.64
      },
      {
        "unitId": "DA_Jinx19",
        "count": 11,
        "place": 4.09
      },
      {
        "unitId": "DA_Zeri19",
        "count": 11,
        "place": 4.45
      },
      {
        "unitId": "DA_Garen19",
        "count": 10,
        "place": 3.5
      },
      {
        "unitId": "DA_Taliyah19",
        "count": 10,
        "place": 3.9
      },
      {
        "unitId": "DA_Shyvana19",
        "count": 10,
        "place": 4.6
      }
    ],
    "DA_Bodyguard19_Emblem": [
      {
        "unitId": "DA_Garen19",
        "count": 97,
        "place": 4.14
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 70,
        "place": 3.3
      },
      {
        "unitId": "DA_Galio19",
        "count": 65,
        "place": 3.57
      },
      {
        "unitId": "DA_Rell19",
        "count": 44,
        "place": 2.91
      },
      {
        "unitId": "DA_Vi19",
        "count": 42,
        "place": 3.02
      },
      {
        "unitId": "DA_Thresh19",
        "count": 41,
        "place": 4.95
      },
      {
        "unitId": "DA_Shyvana19",
        "count": 40,
        "place": 4.68
      },
      {
        "unitId": "DA_Braum19",
        "count": 38,
        "place": 3.63
      },
      {
        "unitId": "DA_Nunu19",
        "count": 33,
        "place": 3.18
      },
      {
        "unitId": "DA_Swain19",
        "count": 29,
        "place": 4.21
      },
      {
        "unitId": "DA_RenataGlasc19",
        "count": 28,
        "place": 5.18
      },
      {
        "unitId": "DA_Gragas19",
        "count": 22,
        "place": 3.73
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 20,
        "place": 4.8
      },
      {
        "unitId": "DA_Yorick19",
        "count": 17,
        "place": 3.47
      },
      {
        "unitId": "DA_Ekko19",
        "count": 14,
        "place": 4.36
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 13,
        "place": 3.23
      },
      {
        "unitId": "DA_Annie19",
        "count": 10,
        "place": 4.6
      },
      {
        "unitId": "DA_Pyke19",
        "count": 9,
        "place": 3.0
      },
      {
        "unitId": "DA_Wukong19",
        "count": 9,
        "place": 3.33
      },
      {
        "unitId": "DA_Locke19",
        "count": 8,
        "place": 4.13
      }
    ],
    "DA_Renegade19_Emblem": [
      {
        "unitId": "DA_Locke19",
        "count": 145,
        "place": 4.31
      },
      {
        "unitId": "DA_Taliyah19",
        "count": 87,
        "place": 4.44
      },
      {
        "unitId": "DA_Mel19",
        "count": 62,
        "place": 3.6
      },
      {
        "unitId": "DA_Vayne19",
        "count": 62,
        "place": 4.68
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 50,
        "place": 3.78
      },
      {
        "unitId": "DA_Vi19",
        "count": 49,
        "place": 3.51
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 45,
        "place": 3.84
      },
      {
        "unitId": "DA_Zeri19",
        "count": 34,
        "place": 2.94
      },
      {
        "unitId": "DA_Jinx19",
        "count": 32,
        "place": 4.56
      },
      {
        "unitId": "DA_19_Ahri",
        "count": 25,
        "place": 3.88
      },
      {
        "unitId": "DA_Draven19",
        "count": 24,
        "place": 5.5
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 23,
        "place": 3.17
      },
      {
        "unitId": "DA_Lucian19",
        "count": 21,
        "place": 4.24
      },
      {
        "unitId": "DA_MissFortune19",
        "count": 21,
        "place": 4.76
      },
      {
        "unitId": "DA_Nunu19",
        "count": 17,
        "place": 3.06
      },
      {
        "unitId": "DA_Jhin19",
        "count": 17,
        "place": 3.71
      },
      {
        "unitId": "DA_Neeko19",
        "count": 17,
        "place": 3.71
      },
      {
        "unitId": "DA_Kayle19",
        "count": 16,
        "place": 4.38
      },
      {
        "unitId": "DA_Seraphine19_Indie",
        "count": 15,
        "place": 3.07
      },
      {
        "unitId": "DA_AkaliKDA19",
        "count": 13,
        "place": 3.08
      }
    ],
    "DA_Heartsteel19_Emblem": [
      {
        "unitId": "DA_Leona19",
        "count": 99,
        "place": 4.6
      },
      {
        "unitId": "DA_Galio19",
        "count": 53,
        "place": 3.49
      },
      {
        "unitId": "DA_DrMundo19",
        "count": 44,
        "place": 4.11
      },
      {
        "unitId": "DA_Braum19",
        "count": 43,
        "place": 3.88
      },
      {
        "unitId": "DA_Nunu19",
        "count": 42,
        "place": 3.14
      },
      {
        "unitId": "DA_Mel19",
        "count": 38,
        "place": 4.03
      },
      {
        "unitId": "DA_Vi19",
        "count": 26,
        "place": 2.31
      },
      {
        "unitId": "DA_Yasuo19",
        "count": 25,
        "place": 4.4
      },
      {
        "unitId": "DA_Garen19",
        "count": 22,
        "place": 3.95
      },
      {
        "unitId": "DA_Swain19",
        "count": 20,
        "place": 4.45
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 19,
        "place": 4.63
      },
      {
        "unitId": "DA_Shyvana19",
        "count": 19,
        "place": 4.74
      },
      {
        "unitId": "DA_Rell19",
        "count": 18,
        "place": 2.67
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 17,
        "place": 4.41
      },
      {
        "unitId": "DA_Pyke19",
        "count": 13,
        "place": 4.31
      },
      {
        "unitId": "DA_Lucian19",
        "count": 12,
        "place": 4.92
      },
      {
        "unitId": "DA_Annie19",
        "count": 10,
        "place": 5.0
      },
      {
        "unitId": "DA_Graves19",
        "count": 10,
        "place": 5.5
      },
      {
        "unitId": "DA_Viego19",
        "count": 9,
        "place": 3.33
      },
      {
        "unitId": "DA_Locke19",
        "count": 9,
        "place": 3.44
      }
    ],
    "DA_TrueDamage19_Emblem": [
      {
        "unitId": "DA_Yone19",
        "count": 49,
        "place": 4.98
      },
      {
        "unitId": "DA_Mel19",
        "count": 36,
        "place": 3.36
      },
      {
        "unitId": "DA_Vi19",
        "count": 28,
        "place": 3.32
      },
      {
        "unitId": "DA_Pyke19",
        "count": 25,
        "place": 4.4
      },
      {
        "unitId": "DA_MissFortune19",
        "count": 24,
        "place": 4.71
      },
      {
        "unitId": "DA_KSante19",
        "count": 20,
        "place": 5.5
      },
      {
        "unitId": "DA_Leona19",
        "count": 18,
        "place": 5.0
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 17,
        "place": 4.24
      },
      {
        "unitId": "DA_Galio19",
        "count": 17,
        "place": 4.47
      },
      {
        "unitId": "DA_Nunu19",
        "count": 16,
        "place": 2.19
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 15,
        "place": 4.27
      },
      {
        "unitId": "DA_Graves19",
        "count": 12,
        "place": 4.0
      },
      {
        "unitId": "DA_Yorick19",
        "count": 11,
        "place": 4.91
      },
      {
        "unitId": "DA_Xayah19",
        "count": 11,
        "place": 5.09
      },
      {
        "unitId": "DA_Lucian19",
        "count": 10,
        "place": 4.8
      },
      {
        "unitId": "DA_Alune19",
        "count": 10,
        "place": 5.3
      },
      {
        "unitId": "DA_Bard19",
        "count": 10,
        "place": 5.3
      },
      {
        "unitId": "DA_Zeri19",
        "count": 10,
        "place": 5.6
      },
      {
        "unitId": "DA_Aphelios19",
        "count": 9,
        "place": 2.89
      },
      {
        "unitId": "DA_Swain19",
        "count": 9,
        "place": 3.22
      }
    ],
    "DA_Swiftstriker19_Emblem": [
      {
        "unitId": "DA_Graves19",
        "count": 125,
        "place": 3.97
      },
      {
        "unitId": "DA_Vi19",
        "count": 108,
        "place": 3.44
      },
      {
        "unitId": "DA_Mel19",
        "count": 64,
        "place": 3.48
      },
      {
        "unitId": "DA_Mordekaiser19",
        "count": 51,
        "place": 4.57
      },
      {
        "unitId": "DA_Lucian19",
        "count": 40,
        "place": 4.0
      },
      {
        "unitId": "DA_TwistedFate19",
        "count": 39,
        "place": 3.1
      },
      {
        "unitId": "DA_Vayne19",
        "count": 36,
        "place": 4.47
      },
      {
        "unitId": "DA_Pyke19",
        "count": 36,
        "place": 4.5
      },
      {
        "unitId": "DA_Jinx19",
        "count": 36,
        "place": 4.97
      },
      {
        "unitId": "DA_MissFortune19",
        "count": 27,
        "place": 2.85
      },
      {
        "unitId": "DA_Teemo19",
        "count": 25,
        "place": 2.36
      },
      {
        "unitId": "DA_Nunu19",
        "count": 24,
        "place": 4.54
      },
      {
        "unitId": "DA_Vladimir19",
        "count": 20,
        "place": 3.3
      },
      {
        "unitId": "DA_Tristana19",
        "count": 19,
        "place": 2.37
      },
      {
        "unitId": "DA_Lulu19",
        "count": 19,
        "place": 2.53
      },
      {
        "unitId": "DA_Yuumi19",
        "count": 19,
        "place": 2.95
      },
      {
        "unitId": "DA_Nidalee19",
        "count": 17,
        "place": 2.47
      },
      {
        "unitId": "DA_Seraphine19_Indie",
        "count": 15,
        "place": 4.47
      },
      {
        "unitId": "DA_Yone19",
        "count": 13,
        "place": 4.08
      },
      {
        "unitId": "DA_Galio19",
        "count": 12,
        "place": 3.33
      }
    ]
  },
  "holders": {},
  "traitSide": {
    "DA_Arcanist19": "damage",
    "DA_Rell19_UniqueTrait": "tank",
    "DA_Bodyguard19": "tank",
    "DA_Collab19": "damage",
    "DA_Malzahar19_UniqueTrait": "damage",
    "DA_Alistar19_UniqueTrait": "tank",
    "DA_Nunu19_UniqueTrait": "damage",
    "DA_Amumu19_UniqueTrait": "tank",
    "DA_Frontman19": "tank",
    "DA_Zeri19_UniqueTrait": "damage",
    "DA_Hitmaker19": "damage",
    "DA_Juggernaut19": "tank",
    "DA_Manager19": "damage",
    "DA_Gwen19_UniqueTrait": "tank",
    "DA_BaronNashor19_UniqueTrait": "damage",
    "DA_Pentakill19": "damage",
    "DA_Sona19_UniqueTrait": "damage",
    "DA_DrMundo19_UniqueTrait": "damage",
    "DA_Mosher19": "damage",
    "DA_Swiftstriker19": "damage",
    "DA_Garen19_UniqueTrait": "tank",
    "DA_TwistedFate19_UniqueTrait": "damage"
  },
  "itemSide": {
    "DA_Deathblade": "damage",
    "DA_GiantSlayer": "damage",
    "DA_HextechGunblade": "damage",
    "DA_SpearOfShojin": "damage",
    "DA_InfinityEdge": "damage",
    "DA_RedBuff": "damage",
    "DA_GuinsoosRageblade": "damage",
    "DA_VoidStaff": "damage",
    "DA_LastWhisper": "damage",
    "DA_RabadonsDeathcap": "damage",
    "DA_ArchangelsStaff": "damage",
    "DA_JeweledGauntlet": "damage",
    "DA_BlueBuff": "damage",
    "DA_ProtectorsVow": "tank",
    "DA_AdaptiveHelm": "tank",
    "DA_SpiritVisage": "tank",
    "DA_HandOfJustice": "damage",
    "DA_BrambleVest": "tank",
    "DA_GargoyleStoneplate": "tank",
    "DA_SunfireCape": "tank",
    "DA_DragonsClaw": "tank",
    "DA_Evenshroud": "tank",
    "DA_WarmogsArmor": "tank"
  },
  "unitItems": {
    "DA_Annie19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 124,
        "place": 5.03,
        "rank": 1
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 83,
        "place": 4.7,
        "rank": 2
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 70,
        "place": 4.67,
        "rank": 3
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 65,
        "place": 4.95,
        "rank": 4
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 61,
        "place": 5.16,
        "rank": 5
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 59,
        "place": 4.93,
        "rank": 6
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 55,
        "place": 4.53,
        "rank": 7
      },
      {
        "itemId": "DA_Crownguard",
        "count": 52,
        "place": 4.83,
        "rank": 8
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 44,
        "place": 4.09,
        "rank": 9
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 40,
        "place": 4.6,
        "rank": 10
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 33,
        "place": 4.52,
        "rank": 11
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 29,
        "place": 5.48,
        "rank": 12
      }
    ],
    "DA_Bard19": [
      {
        "itemId": "DA_Morellonomicon",
        "count": 184,
        "place": 4.28,
        "rank": 1
      },
      {
        "itemId": "DA_RedBuff",
        "count": 160,
        "place": 4.08,
        "rank": 2
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 114,
        "place": 5.46,
        "rank": 3
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 111,
        "place": 4.87,
        "rank": 4
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 104,
        "place": 5.04,
        "rank": 5
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 97,
        "place": 4.72,
        "rank": 6
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 58,
        "place": 4.26,
        "rank": 7
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 56,
        "place": 4.18,
        "rank": 8
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 52,
        "place": 5.15,
        "rank": 9
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 47,
        "place": 4.74,
        "rank": 10
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 45,
        "place": 4.36,
        "rank": 11
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 41,
        "place": 5.27,
        "rank": 12
      }
    ],
    "DA_Amumu19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 557,
        "place": 4.32,
        "rank": 1
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 327,
        "place": 4.35,
        "rank": 2
      },
      {
        "itemId": "DA_Crownguard",
        "count": 270,
        "place": 4.2,
        "rank": 3
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 249,
        "place": 4.35,
        "rank": 4
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 136,
        "place": 4.52,
        "rank": 5
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 96,
        "place": 4.18,
        "rank": 6
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 78,
        "place": 4.37,
        "rank": 7
      },
      {
        "itemId": "TFT_Emblem_CHANGEME",
        "count": 72,
        "place": 3.86,
        "rank": 8
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 58,
        "place": 4.33,
        "rank": 9
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 57,
        "place": 4.02,
        "rank": 10
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 53,
        "place": 3.94,
        "rank": 11
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 45,
        "place": 4.4,
        "rank": 12
      }
    ],
    "DA_Aurora19": [
      {
        "itemId": "DA_SpearOfShojin",
        "count": 555,
        "place": 4.52,
        "rank": 1
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 443,
        "place": 4.78,
        "rank": 2
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 364,
        "place": 4.39,
        "rank": 3
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 351,
        "place": 4.51,
        "rank": 4
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 295,
        "place": 4.41,
        "rank": 5
      },
      {
        "itemId": "DA_RedBuff",
        "count": 223,
        "place": 4.3,
        "rank": 6
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 222,
        "place": 4.24,
        "rank": 7
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 199,
        "place": 4.36,
        "rank": 8
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 195,
        "place": 4.56,
        "rank": 9
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 108,
        "place": 3.96,
        "rank": 10
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 104,
        "place": 4.24,
        "rank": 11
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 89,
        "place": 4.88,
        "rank": 12
      }
    ],
    "DA_Braum19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 827,
        "place": 4.71,
        "rank": 1
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 513,
        "place": 4.53,
        "rank": 2
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 474,
        "place": 4.47,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 442,
        "place": 4.46,
        "rank": 4
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 429,
        "place": 4.48,
        "rank": 5
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 412,
        "place": 4.34,
        "rank": 6
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 314,
        "place": 4.44,
        "rank": 7
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 277,
        "place": 4.37,
        "rank": 8
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 175,
        "place": 4.45,
        "rank": 9
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 172,
        "place": 4.28,
        "rank": 10
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 171,
        "place": 4.17,
        "rank": 11
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 171,
        "place": 4.32,
        "rank": 12
      }
    ],
    "DA_Alistar19": [
      {
        "itemId": "DA_ProtectorsVow",
        "count": 444,
        "place": 4.36,
        "rank": 1
      },
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 369,
        "place": 4.9,
        "rank": 2
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 226,
        "place": 4.67,
        "rank": 3
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 188,
        "place": 4.73,
        "rank": 4
      },
      {
        "itemId": "DA_Crownguard",
        "count": 122,
        "place": 4.52,
        "rank": 5
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 66,
        "place": 4.05,
        "rank": 6
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 62,
        "place": 4.85,
        "rank": 7
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 58,
        "place": 4.41,
        "rank": 8
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 50,
        "place": 4.42,
        "rank": 9
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 46,
        "place": 4.61,
        "rank": 10
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 46,
        "place": 4.93,
        "rank": 11
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 27,
        "place": 4.85,
        "rank": 12
      }
    ],
    "DA_Akali_TrueDamage19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 99,
        "place": 4.81,
        "rank": 1
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 70,
        "place": 4.99,
        "rank": 2
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 66,
        "place": 5.0,
        "rank": 3
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 42,
        "place": 4.64,
        "rank": 4
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 39,
        "place": 3.92,
        "rank": 5
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 37,
        "place": 3.97,
        "rank": 6
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 25,
        "place": 3.04,
        "rank": 7
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 21,
        "place": 4.1,
        "rank": 8
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 21,
        "place": 4.9,
        "rank": 9
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 19,
        "place": 4.53,
        "rank": 10
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 18,
        "place": 3.89,
        "rank": 11
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 16,
        "place": 4.0,
        "rank": 12
      }
    ],
    "DA_19_Ahri": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 3643,
        "place": 4.32,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 2418,
        "place": 4.27,
        "rank": 2
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 1198,
        "place": 4.32,
        "rank": 3
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 1119,
        "place": 4.25,
        "rank": 4
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 1059,
        "place": 4.36,
        "rank": 5
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 672,
        "place": 4.24,
        "rank": 6
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 488,
        "place": 4.64,
        "rank": 7
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 472,
        "place": 4.45,
        "rank": 8
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 380,
        "place": 4.03,
        "rank": 9
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 273,
        "place": 4.51,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 262,
        "place": 4.13,
        "rank": 11
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 212,
        "place": 4.75,
        "rank": 12
      }
    ],
    "DA_AkaliKDA19": [
      {
        "itemId": "DA_EdgeOfNight",
        "count": 183,
        "place": 3.16,
        "rank": 1
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 147,
        "place": 3.46,
        "rank": 2
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 139,
        "place": 3.24,
        "rank": 3
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 132,
        "place": 3.08,
        "rank": 4
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 129,
        "place": 3.31,
        "rank": 5
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 120,
        "place": 2.99,
        "rank": 6
      },
      {
        "itemId": "DA_RedBuff",
        "count": 97,
        "place": 3.55,
        "rank": 7
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 86,
        "place": 2.87,
        "rank": 8
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 67,
        "place": 3.42,
        "rank": 9
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 52,
        "place": 2.94,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 49,
        "place": 2.73,
        "rank": 11
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 49,
        "place": 3.33,
        "rank": 12
      }
    ],
    "DA_Briar19": [
      {
        "itemId": "DA_TitansResolve",
        "count": 164,
        "place": 4.02,
        "rank": 1
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 150,
        "place": 4.13,
        "rank": 2
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 150,
        "place": 4.54,
        "rank": 3
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 73,
        "place": 4.42,
        "rank": 4
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 67,
        "place": 4.13,
        "rank": 5
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 56,
        "place": 4.61,
        "rank": 6
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 42,
        "place": 4.29,
        "rank": 7
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 40,
        "place": 3.78,
        "rank": 8
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 30,
        "place": 3.97,
        "rank": 9
      },
      {
        "itemId": "DA_Deathblade",
        "count": 30,
        "place": 4.13,
        "rank": 10
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 28,
        "place": 3.54,
        "rank": 11
      },
      {
        "itemId": "DA_RedBuff",
        "count": 27,
        "place": 4.3,
        "rank": 12
      }
    ],
    "DA_Alune19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 448,
        "place": 4.98,
        "rank": 1
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 445,
        "place": 4.38,
        "rank": 2
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 406,
        "place": 4.54,
        "rank": 3
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 405,
        "place": 4.88,
        "rank": 4
      },
      {
        "itemId": "DA_RedBuff",
        "count": 269,
        "place": 4.29,
        "rank": 5
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 227,
        "place": 4.78,
        "rank": 6
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 189,
        "place": 4.8,
        "rank": 7
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 179,
        "place": 4.1,
        "rank": 8
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 160,
        "place": 4.57,
        "rank": 9
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 145,
        "place": 4.49,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 113,
        "place": 4.3,
        "rank": 11
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 101,
        "place": 4.94,
        "rank": 12
      }
    ],
    "DA_Aphelios19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 284,
        "place": 4.57,
        "rank": 1
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 170,
        "place": 4.54,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 125,
        "place": 4.15,
        "rank": 3
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 112,
        "place": 4.17,
        "rank": 4
      },
      {
        "itemId": "DA_Deathblade",
        "count": 81,
        "place": 4.32,
        "rank": 5
      },
      {
        "itemId": "DA_RedBuff",
        "count": 72,
        "place": 4.29,
        "rank": 6
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 54,
        "place": 3.83,
        "rank": 7
      },
      {
        "itemId": "DA_Mosher19_Emblem",
        "count": 39,
        "place": 3.59,
        "rank": 8
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 24,
        "place": 4.29,
        "rank": 9
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 20,
        "place": 4.75,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 19,
        "place": 4.16,
        "rank": 11
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 12,
        "place": 3.92,
        "rank": 12
      }
    ],
    "DA_Ekko19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 372,
        "place": 4.84,
        "rank": 1
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 207,
        "place": 4.42,
        "rank": 2
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 189,
        "place": 4.63,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 163,
        "place": 4.58,
        "rank": 4
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 124,
        "place": 4.64,
        "rank": 5
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 90,
        "place": 4.5,
        "rank": 6
      },
      {
        "itemId": "DA_KDA19_Emblem",
        "count": 83,
        "place": 4.48,
        "rank": 7
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 80,
        "place": 4.73,
        "rank": 8
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 78,
        "place": 4.73,
        "rank": 9
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 78,
        "place": 4.85,
        "rank": 10
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 75,
        "place": 4.13,
        "rank": 11
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 54,
        "place": 4.46,
        "rank": 12
      }
    ],
    "DA_Elise19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 30,
        "place": 5.83,
        "rank": 1
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 24,
        "place": 4.42,
        "rank": 2
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 23,
        "place": 4.48,
        "rank": 3
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 22,
        "place": 4.14,
        "rank": 4
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 21,
        "place": 5.29,
        "rank": 5
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 17,
        "place": 6.12,
        "rank": 6
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 16,
        "place": 4.56,
        "rank": 7
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 14,
        "place": 4.93,
        "rank": 8
      },
      {
        "itemId": "DA_Crownguard",
        "count": 14,
        "place": 5.07,
        "rank": 9
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 13,
        "place": 4.0,
        "rank": 10
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 11,
        "place": 4.82,
        "rank": 11
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 9,
        "place": 4.67,
        "rank": 12
      }
    ],
    "DA_Camille19": [
      {
        "itemId": "DA_SteraksGage",
        "count": 15,
        "place": 5.2,
        "rank": 1
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 13,
        "place": 5.31,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 12,
        "place": 5.17,
        "rank": 3
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 10,
        "place": 4.8,
        "rank": 4
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 10,
        "place": 6.2,
        "rank": 5
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 9,
        "place": 5.11,
        "rank": 6
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 8,
        "place": 4.75,
        "rank": 7
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 6,
        "place": 5.67,
        "rank": 8
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 6,
        "place": 6.5,
        "rank": 9
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 5,
        "place": 4.2,
        "rank": 10
      },
      {
        "itemId": "DA_Heartsteel19_Emblem",
        "count": 4,
        "place": 4.5,
        "rank": 11
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 4,
        "place": 5.25,
        "rank": 12
      }
    ],
    "DA_Galio19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 670,
        "place": 5.14,
        "rank": 1
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 529,
        "place": 4.14,
        "rank": 2
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 472,
        "place": 4.46,
        "rank": 3
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 428,
        "place": 4.88,
        "rank": 4
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 417,
        "place": 4.73,
        "rank": 5
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 406,
        "place": 4.22,
        "rank": 6
      },
      {
        "itemId": "DA_Crownguard",
        "count": 327,
        "place": 4.88,
        "rank": 7
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 286,
        "place": 4.44,
        "rank": 8
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 225,
        "place": 4.2,
        "rank": 9
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 203,
        "place": 4.08,
        "rank": 10
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 196,
        "place": 4.45,
        "rank": 11
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 190,
        "place": 4.4,
        "rank": 12
      }
    ],
    "DA_Draven19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 661,
        "place": 4.4,
        "rank": 1
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 552,
        "place": 4.31,
        "rank": 2
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 455,
        "place": 4.34,
        "rank": 3
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 276,
        "place": 4.45,
        "rank": 4
      },
      {
        "itemId": "DA_Deathblade",
        "count": 246,
        "place": 4.09,
        "rank": 5
      },
      {
        "itemId": "DA_RedBuff",
        "count": 135,
        "place": 4.8,
        "rank": 6
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 131,
        "place": 4.16,
        "rank": 7
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 110,
        "place": 4.15,
        "rank": 8
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 92,
        "place": 5.17,
        "rank": 9
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 45,
        "place": 5.02,
        "rank": 10
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 43,
        "place": 4.91,
        "rank": 11
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 30,
        "place": 5.1,
        "rank": 12
      }
    ],
    "DA_Ezreal19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 195,
        "place": 5.03,
        "rank": 1
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 114,
        "place": 4.84,
        "rank": 2
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 84,
        "place": 5.3,
        "rank": 3
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 78,
        "place": 4.77,
        "rank": 4
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 65,
        "place": 5.92,
        "rank": 5
      },
      {
        "itemId": "DA_Deathblade",
        "count": 51,
        "place": 4.88,
        "rank": 6
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 31,
        "place": 4.81,
        "rank": 7
      },
      {
        "itemId": "DA_RedBuff",
        "count": 30,
        "place": 6.0,
        "rank": 8
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 13,
        "place": 6.15,
        "rank": 9
      },
      {
        "itemId": "DA_Hitmaker19_Emblem",
        "count": 12,
        "place": 5.25,
        "rank": 10
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 10,
        "place": 5.0,
        "rank": 11
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 8,
        "place": 6.88,
        "rank": 12
      }
    ],
    "DA_Gnar19": [
      {
        "itemId": "DA_DemonVision19_Emblem",
        "count": 47,
        "place": 5.15,
        "rank": 1
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 37,
        "place": 4.59,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 26,
        "place": 4.08,
        "rank": 3
      },
      {
        "itemId": "DA_RedBuff",
        "count": 19,
        "place": 4.58,
        "rank": 4
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 17,
        "place": 4.59,
        "rank": 5
      },
      {
        "itemId": "DA_Deathblade",
        "count": 15,
        "place": 4.6,
        "rank": 6
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 14,
        "place": 4.14,
        "rank": 7
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 9,
        "place": 4.11,
        "rank": 8
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 7,
        "place": 4.43,
        "rank": 9
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 5,
        "place": 4.2,
        "rank": 10
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 4,
        "place": 3.0,
        "rank": 11
      },
      {
        "itemId": "DA_Swiftstriker19_Emblem",
        "count": 4,
        "place": 3.75,
        "rank": 12
      }
    ],
    "DA_Evelynn19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 214,
        "place": 3.68,
        "rank": 1
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 137,
        "place": 3.99,
        "rank": 2
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 122,
        "place": 4.11,
        "rank": 3
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 115,
        "place": 3.51,
        "rank": 4
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 86,
        "place": 2.86,
        "rank": 5
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 86,
        "place": 3.58,
        "rank": 6
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 82,
        "place": 3.1,
        "rank": 7
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 70,
        "place": 4.46,
        "rank": 8
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 69,
        "place": 4.26,
        "rank": 9
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 57,
        "place": 3.05,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 57,
        "place": 3.61,
        "rank": 11
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 50,
        "place": 3.48,
        "rank": 12
      }
    ],
    "DA_Graves19": [
      {
        "itemId": "DA_HandOfJustice",
        "count": 640,
        "place": 4.54,
        "rank": 1
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 544,
        "place": 4.44,
        "rank": 2
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 534,
        "place": 4.37,
        "rank": 3
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 436,
        "place": 4.55,
        "rank": 4
      },
      {
        "itemId": "DA_Deathblade",
        "count": 341,
        "place": 4.33,
        "rank": 5
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 307,
        "place": 4.82,
        "rank": 6
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 302,
        "place": 4.65,
        "rank": 7
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 264,
        "place": 4.48,
        "rank": 8
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 254,
        "place": 4.59,
        "rank": 9
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 233,
        "place": 4.27,
        "rank": 10
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 205,
        "place": 4.63,
        "rank": 11
      },
      {
        "itemId": "DA_Swiftstriker19_Emblem",
        "count": 125,
        "place": 3.97,
        "rank": 12
      }
    ],
    "DA_Gwen19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 144,
        "place": 3.78,
        "rank": 1
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 116,
        "place": 3.98,
        "rank": 2
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 104,
        "place": 4.01,
        "rank": 3
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 97,
        "place": 3.76,
        "rank": 4
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 84,
        "place": 3.92,
        "rank": 5
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 82,
        "place": 3.62,
        "rank": 6
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 75,
        "place": 4.13,
        "rank": 7
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 62,
        "place": 3.74,
        "rank": 8
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 52,
        "place": 4.08,
        "rank": 9
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 45,
        "place": 4.11,
        "rank": 10
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 43,
        "place": 3.72,
        "rank": 11
      },
      {
        "itemId": "DA_RedBuff",
        "count": 43,
        "place": 3.74,
        "rank": 12
      }
    ],
    "DA_Ashe19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 167,
        "place": 4.41,
        "rank": 1
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 130,
        "place": 4.37,
        "rank": 2
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 75,
        "place": 3.85,
        "rank": 3
      },
      {
        "itemId": "DA_RedBuff",
        "count": 72,
        "place": 4.07,
        "rank": 4
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 52,
        "place": 3.96,
        "rank": 5
      },
      {
        "itemId": "DA_Deathblade",
        "count": 48,
        "place": 3.98,
        "rank": 6
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 32,
        "place": 4.13,
        "rank": 7
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 16,
        "place": 4.56,
        "rank": 8
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 10,
        "place": 2.6,
        "rank": 9
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 10,
        "place": 5.6,
        "rank": 10
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 8,
        "place": 3.38,
        "rank": 11
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 5,
        "place": 4.6,
        "rank": 12
      }
    ],
    "DA_Garen19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 1758,
        "place": 4.38,
        "rank": 1
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 893,
        "place": 4.0,
        "rank": 2
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 847,
        "place": 4.2,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 692,
        "place": 4.05,
        "rank": 4
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 692,
        "place": 4.26,
        "rank": 5
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 438,
        "place": 3.76,
        "rank": 6
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 370,
        "place": 4.0,
        "rank": 7
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 359,
        "place": 4.01,
        "rank": 8
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 303,
        "place": 3.94,
        "rank": 9
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 300,
        "place": 4.01,
        "rank": 10
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 299,
        "place": 4.02,
        "rank": 11
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 274,
        "place": 3.74,
        "rank": 12
      }
    ],
    "DA_Jax19": [
      {
        "itemId": "DA_TitansResolve",
        "count": 280,
        "place": 4.43,
        "rank": 1
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 238,
        "place": 4.47,
        "rank": 2
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 210,
        "place": 4.19,
        "rank": 3
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 79,
        "place": 4.32,
        "rank": 4
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 56,
        "place": 4.52,
        "rank": 5
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 54,
        "place": 3.93,
        "rank": 6
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 47,
        "place": 4.04,
        "rank": 7
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 45,
        "place": 4.47,
        "rank": 8
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 36,
        "place": 4.75,
        "rank": 9
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 34,
        "place": 4.29,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 27,
        "place": 4.33,
        "rank": 11
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 26,
        "place": 4.58,
        "rank": 12
      }
    ],
    "DA_Jhin19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 2211,
        "place": 4.45,
        "rank": 1
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 1681,
        "place": 4.53,
        "rank": 2
      },
      {
        "itemId": "DA_Deathblade",
        "count": 1246,
        "place": 4.4,
        "rank": 3
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 492,
        "place": 4.7,
        "rank": 4
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 429,
        "place": 4.36,
        "rank": 5
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 369,
        "place": 4.68,
        "rank": 6
      },
      {
        "itemId": "DA_Hitmaker19_Emblem",
        "count": 296,
        "place": 3.96,
        "rank": 7
      },
      {
        "itemId": "DA_RedBuff",
        "count": 155,
        "place": 4.92,
        "rank": 8
      },
      {
        "itemId": "DA_Mosher19_Emblem",
        "count": 121,
        "place": 3.2,
        "rank": 9
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 84,
        "place": 4.35,
        "rank": 10
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 56,
        "place": 4.52,
        "rank": 11
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 21,
        "place": 3.86,
        "rank": 12
      }
    ],
    "DA_Jinx19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 3413,
        "place": 4.53,
        "rank": 1
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 2943,
        "place": 4.55,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 1796,
        "place": 4.51,
        "rank": 3
      },
      {
        "itemId": "DA_Deathblade",
        "count": 887,
        "place": 4.62,
        "rank": 4
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 609,
        "place": 4.4,
        "rank": 5
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 369,
        "place": 4.39,
        "rank": 6
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 281,
        "place": 4.32,
        "rank": 7
      },
      {
        "itemId": "DA_RedBuff",
        "count": 236,
        "place": 4.75,
        "rank": 8
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 112,
        "place": 5.63,
        "rank": 9
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 84,
        "place": 5.33,
        "rank": 10
      },
      {
        "itemId": "DA_Mosher19_Emblem",
        "count": 58,
        "place": 3.36,
        "rank": 11
      },
      {
        "itemId": "DA_Swiftstriker19_Emblem",
        "count": 36,
        "place": 4.97,
        "rank": 12
      }
    ],
    "DA_Illaoi19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 95,
        "place": 5.16,
        "rank": 1
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 59,
        "place": 4.46,
        "rank": 2
      },
      {
        "itemId": "DA_Crownguard",
        "count": 56,
        "place": 5.11,
        "rank": 3
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 46,
        "place": 4.85,
        "rank": 4
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 43,
        "place": 4.53,
        "rank": 5
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 38,
        "place": 5.11,
        "rank": 6
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 33,
        "place": 4.58,
        "rank": 7
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 30,
        "place": 4.47,
        "rank": 8
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 24,
        "place": 4.96,
        "rank": 9
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 20,
        "place": 5.3,
        "rank": 10
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 19,
        "place": 4.95,
        "rank": 11
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 18,
        "place": 4.17,
        "rank": 12
      }
    ],
    "DA_Gragas19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 1027,
        "place": 3.86,
        "rank": 1
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 468,
        "place": 3.84,
        "rank": 2
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 429,
        "place": 3.87,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 411,
        "place": 3.66,
        "rank": 4
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 150,
        "place": 4.71,
        "rank": 5
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 129,
        "place": 3.67,
        "rank": 6
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 122,
        "place": 3.84,
        "rank": 7
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 121,
        "place": 3.28,
        "rank": 8
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 116,
        "place": 3.95,
        "rank": 9
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 96,
        "place": 4.19,
        "rank": 10
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 77,
        "place": 3.66,
        "rank": 11
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 50,
        "place": 3.58,
        "rank": 12
      }
    ],
    "DA_KaiSa19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 354,
        "place": 4.49,
        "rank": 1
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 150,
        "place": 4.11,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 133,
        "place": 4.21,
        "rank": 3
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 132,
        "place": 4.48,
        "rank": 4
      },
      {
        "itemId": "DA_Deathblade",
        "count": 114,
        "place": 4.09,
        "rank": 5
      },
      {
        "itemId": "DA_RedBuff",
        "count": 112,
        "place": 4.23,
        "rank": 6
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 86,
        "place": 4.1,
        "rank": 7
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 74,
        "place": 3.92,
        "rank": 8
      },
      {
        "itemId": "DA_IllBeats19_Emblem",
        "count": 67,
        "place": 4.07,
        "rank": 9
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 43,
        "place": 4.81,
        "rank": 10
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 32,
        "place": 4.38,
        "rank": 11
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 25,
        "place": 4.08,
        "rank": 12
      }
    ],
    "DA_Katarina19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 21,
        "place": 4.9,
        "rank": 1
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 17,
        "place": 4.41,
        "rank": 2
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 15,
        "place": 4.8,
        "rank": 3
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 6,
        "place": 3.17,
        "rank": 4
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 5,
        "place": 4.4,
        "rank": 5
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 5,
        "place": 4.8,
        "rank": 6
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 5,
        "place": 4.8,
        "rank": 7
      },
      {
        "itemId": "DA_RedBuff",
        "count": 4,
        "place": 4.75,
        "rank": 8
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 4,
        "place": 5.25,
        "rank": 9
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 4,
        "place": 6.0,
        "rank": 10
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 4,
        "place": 6.5,
        "rank": 11
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 3,
        "place": 5.67,
        "rank": 12
      }
    ],
    "DA_Karthus19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 96,
        "place": 4.65,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 61,
        "place": 5.16,
        "rank": 2
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 47,
        "place": 4.45,
        "rank": 3
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 39,
        "place": 4.92,
        "rank": 4
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 36,
        "place": 4.83,
        "rank": 5
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 28,
        "place": 4.89,
        "rank": 6
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 24,
        "place": 4.13,
        "rank": 7
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 24,
        "place": 4.75,
        "rank": 8
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 24,
        "place": 5.29,
        "rank": 9
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 14,
        "place": 4.29,
        "rank": 10
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 11,
        "place": 5.64,
        "rank": 11
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 10,
        "place": 4.0,
        "rank": 12
      }
    ],
    "DA_Kobuko19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 1008,
        "place": 4.23,
        "rank": 1
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 546,
        "place": 4.3,
        "rank": 2
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 399,
        "place": 4.31,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 239,
        "place": 4.05,
        "rank": 4
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 105,
        "place": 4.67,
        "rank": 5
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 94,
        "place": 3.97,
        "rank": 6
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 85,
        "place": 4.27,
        "rank": 7
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 61,
        "place": 4.33,
        "rank": 8
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 53,
        "place": 5.28,
        "rank": 9
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 40,
        "place": 4.7,
        "rank": 10
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 36,
        "place": 5.81,
        "rank": 11
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 28,
        "place": 4.57,
        "rank": 12
      }
    ],
    "DA_DrMundo19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 1741,
        "place": 3.5,
        "rank": 1
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 1120,
        "place": 3.4,
        "rank": 2
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 1015,
        "place": 3.41,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 915,
        "place": 3.36,
        "rank": 4
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 392,
        "place": 3.57,
        "rank": 5
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 372,
        "place": 3.45,
        "rank": 6
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 345,
        "place": 3.34,
        "rank": 7
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 320,
        "place": 3.5,
        "rank": 8
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 319,
        "place": 3.33,
        "rank": 9
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 277,
        "place": 3.31,
        "rank": 10
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 242,
        "place": 3.91,
        "rank": 11
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 209,
        "place": 3.97,
        "rank": 12
      }
    ],
    "DA_Kayn19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 34,
        "place": 5.15,
        "rank": 1
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 31,
        "place": 5.16,
        "rank": 2
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 29,
        "place": 4.97,
        "rank": 3
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 14,
        "place": 4.79,
        "rank": 4
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 12,
        "place": 5.25,
        "rank": 5
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 12,
        "place": 5.42,
        "rank": 6
      },
      {
        "itemId": "DA_Deathblade",
        "count": 10,
        "place": 5.0,
        "rank": 7
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 10,
        "place": 5.4,
        "rank": 8
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 9,
        "place": 5.67,
        "rank": 9
      },
      {
        "itemId": "DA_RedBuff",
        "count": 8,
        "place": 6.38,
        "rank": 10
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 7,
        "place": 6.86,
        "rank": 11
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 5,
        "place": 4.0,
        "rank": 12
      }
    ],
    "DA_Kayle19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 693,
        "place": 4.75,
        "rank": 1
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 412,
        "place": 4.72,
        "rank": 2
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 260,
        "place": 4.47,
        "rank": 3
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 147,
        "place": 4.41,
        "rank": 4
      },
      {
        "itemId": "DA_RedBuff",
        "count": 142,
        "place": 4.53,
        "rank": 5
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 133,
        "place": 4.5,
        "rank": 6
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 118,
        "place": 4.46,
        "rank": 7
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 91,
        "place": 4.12,
        "rank": 8
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 83,
        "place": 4.39,
        "rank": 9
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 64,
        "place": 4.86,
        "rank": 10
      },
      {
        "itemId": "DA_DemonVision19_Emblem",
        "count": 25,
        "place": 5.52,
        "rank": 11
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 22,
        "place": 5.05,
        "rank": 12
      }
    ],
    "DA_LeeSin19": [
      {
        "itemId": "DA_SteraksGage",
        "count": 124,
        "place": 3.29,
        "rank": 1
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 115,
        "place": 3.31,
        "rank": 2
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 103,
        "place": 3.03,
        "rank": 3
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 80,
        "place": 3.39,
        "rank": 4
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 74,
        "place": 3.47,
        "rank": 5
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 71,
        "place": 3.0,
        "rank": 6
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 36,
        "place": 3.14,
        "rank": 7
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 33,
        "place": 3.27,
        "rank": 8
      },
      {
        "itemId": "DA_Deathblade",
        "count": 29,
        "place": 3.0,
        "rank": 9
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 27,
        "place": 3.74,
        "rank": 10
      },
      {
        "itemId": "DA_Hitmaker19_Emblem",
        "count": 26,
        "place": 4.08,
        "rank": 11
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 23,
        "place": 3.09,
        "rank": 12
      }
    ],
    "DA_Locke19": [
      {
        "itemId": "DA_EdgeOfNight",
        "count": 437,
        "place": 4.35,
        "rank": 1
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 434,
        "place": 4.46,
        "rank": 2
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 347,
        "place": 4.52,
        "rank": 3
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 221,
        "place": 4.64,
        "rank": 4
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 189,
        "place": 4.61,
        "rank": 5
      },
      {
        "itemId": "DA_Pentakill19_Emblem",
        "count": 178,
        "place": 4.87,
        "rank": 6
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 164,
        "place": 4.49,
        "rank": 7
      },
      {
        "itemId": "DA_Renegade19_Emblem",
        "count": 145,
        "place": 4.31,
        "rank": 8
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 104,
        "place": 4.15,
        "rank": 9
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 95,
        "place": 4.55,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 92,
        "place": 4.3,
        "rank": 11
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 83,
        "place": 4.72,
        "rank": 12
      }
    ],
    "DA_Leona19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 2540,
        "place": 4.51,
        "rank": 1
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 1396,
        "place": 4.31,
        "rank": 2
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 1227,
        "place": 4.19,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 1130,
        "place": 4.24,
        "rank": 4
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 748,
        "place": 3.97,
        "rank": 5
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 705,
        "place": 4.2,
        "rank": 6
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 557,
        "place": 3.97,
        "rank": 7
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 501,
        "place": 3.95,
        "rank": 8
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 476,
        "place": 4.2,
        "rank": 9
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 438,
        "place": 3.59,
        "rank": 10
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 422,
        "place": 3.96,
        "rank": 11
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 410,
        "place": 4.2,
        "rank": 12
      }
    ],
    "DA_Lucian19": [
      {
        "itemId": "DA_LastWhisper",
        "count": 242,
        "place": 4.93,
        "rank": 1
      },
      {
        "itemId": "DA_RedBuff",
        "count": 104,
        "place": 5.16,
        "rank": 2
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 96,
        "place": 4.94,
        "rank": 3
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 89,
        "place": 4.91,
        "rank": 4
      },
      {
        "itemId": "DA_Deathblade",
        "count": 78,
        "place": 5.15,
        "rank": 5
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 72,
        "place": 4.43,
        "rank": 6
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 59,
        "place": 4.98,
        "rank": 7
      },
      {
        "itemId": "DA_Mosher19_Emblem",
        "count": 58,
        "place": 3.41,
        "rank": 8
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 53,
        "place": 5.55,
        "rank": 9
      },
      {
        "itemId": "DA_Virtuosos19_Emblem",
        "count": 48,
        "place": 5.31,
        "rank": 10
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 48,
        "place": 6.13,
        "rank": 11
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 45,
        "place": 4.8,
        "rank": 12
      }
    ],
    "DA_Lulu19": [
      {
        "itemId": "DA_ThiefsGloves",
        "count": 84,
        "place": 3.86,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 68,
        "place": 4.28,
        "rank": 2
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 45,
        "place": 3.38,
        "rank": 3
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 42,
        "place": 3.21,
        "rank": 4
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 42,
        "place": 4.88,
        "rank": 5
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 33,
        "place": 3.97,
        "rank": 6
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 33,
        "place": 5.7,
        "rank": 7
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 25,
        "place": 3.36,
        "rank": 8
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 25,
        "place": 3.6,
        "rank": 9
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 24,
        "place": 3.58,
        "rank": 10
      },
      {
        "itemId": "DA_RedBuff",
        "count": 23,
        "place": 3.83,
        "rank": 11
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 21,
        "place": 3.9,
        "rank": 12
      }
    ],
    "DA_Lux19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 47,
        "place": 4.74,
        "rank": 1
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 32,
        "place": 5.19,
        "rank": 2
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 23,
        "place": 5.04,
        "rank": 3
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 19,
        "place": 4.84,
        "rank": 4
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 17,
        "place": 4.53,
        "rank": 5
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 17,
        "place": 4.82,
        "rank": 6
      },
      {
        "itemId": "DA_RedBuff",
        "count": 16,
        "place": 4.44,
        "rank": 7
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 16,
        "place": 5.81,
        "rank": 8
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 15,
        "place": 4.0,
        "rank": 9
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 14,
        "place": 4.64,
        "rank": 10
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 12,
        "place": 4.92,
        "rank": 11
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 12,
        "place": 5.08,
        "rank": 12
      }
    ],
    "DA_Mel19": [
      {
        "itemId": "DA_VoidStaff",
        "count": 2965,
        "place": 4.15,
        "rank": 1
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 2730,
        "place": 4.25,
        "rank": 2
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 1774,
        "place": 4.33,
        "rank": 3
      },
      {
        "itemId": "DA_RedBuff",
        "count": 1443,
        "place": 4.23,
        "rank": 4
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 1230,
        "place": 4.61,
        "rank": 5
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 966,
        "place": 4.19,
        "rank": 6
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 752,
        "place": 4.25,
        "rank": 7
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 612,
        "place": 4.35,
        "rank": 8
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 585,
        "place": 4.33,
        "rank": 9
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 463,
        "place": 4.06,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 435,
        "place": 4.38,
        "rank": 11
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 332,
        "place": 4.35,
        "rank": 12
      }
    ],
    "DA_Janna19": [
      {
        "itemId": "DA_Morellonomicon",
        "count": 171,
        "place": 4.03,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 110,
        "place": 4.09,
        "rank": 2
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 100,
        "place": 4.0,
        "rank": 3
      },
      {
        "itemId": "DA_RedBuff",
        "count": 93,
        "place": 3.89,
        "rank": 4
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 86,
        "place": 3.88,
        "rank": 5
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 71,
        "place": 3.32,
        "rank": 6
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 66,
        "place": 3.76,
        "rank": 7
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 64,
        "place": 4.02,
        "rank": 8
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 58,
        "place": 3.53,
        "rank": 9
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 39,
        "place": 3.1,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 37,
        "place": 4.08,
        "rank": 11
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 29,
        "place": 4.55,
        "rank": 12
      }
    ],
    "DA_MissFortune19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 494,
        "place": 4.21,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 422,
        "place": 4.23,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 356,
        "place": 3.94,
        "rank": 3
      },
      {
        "itemId": "DA_RedBuff",
        "count": 216,
        "place": 3.74,
        "rank": 4
      },
      {
        "itemId": "DA_Deathblade",
        "count": 196,
        "place": 3.79,
        "rank": 5
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 159,
        "place": 4.24,
        "rank": 6
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 150,
        "place": 3.77,
        "rank": 7
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 143,
        "place": 4.1,
        "rank": 8
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 113,
        "place": 4.04,
        "rank": 9
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 85,
        "place": 3.22,
        "rank": 10
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 71,
        "place": 4.14,
        "rank": 11
      },
      {
        "itemId": "DA_IonicSpark19_Emblem",
        "count": 65,
        "place": 4.11,
        "rank": 12
      }
    ],
    "DA_Kennen19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 46,
        "place": 5.22,
        "rank": 1
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 33,
        "place": 5.09,
        "rank": 2
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 16,
        "place": 5.31,
        "rank": 3
      },
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 16,
        "place": 5.88,
        "rank": 4
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 15,
        "place": 5.2,
        "rank": 5
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 12,
        "place": 5.5,
        "rank": 6
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 10,
        "place": 6.2,
        "rank": 7
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 9,
        "place": 3.67,
        "rank": 8
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 9,
        "place": 5.11,
        "rank": 9
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 7,
        "place": 3.57,
        "rank": 10
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 7,
        "place": 4.71,
        "rank": 11
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 7,
        "place": 5.14,
        "rank": 12
      }
    ],
    "DA_Malzahar19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 521,
        "place": 4.45,
        "rank": 1
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 276,
        "place": 4.08,
        "rank": 2
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 243,
        "place": 4.53,
        "rank": 3
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 194,
        "place": 4.27,
        "rank": 4
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 160,
        "place": 4.5,
        "rank": 5
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 137,
        "place": 4.59,
        "rank": 6
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 62,
        "place": 4.85,
        "rank": 7
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 60,
        "place": 5.43,
        "rank": 8
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 46,
        "place": 5.04,
        "rank": 9
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 45,
        "place": 4.87,
        "rank": 10
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 43,
        "place": 5.33,
        "rank": 11
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 40,
        "place": 4.25,
        "rank": 12
      }
    ],
    "DA_Nasus19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 280,
        "place": 4.86,
        "rank": 1
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 224,
        "place": 4.65,
        "rank": 2
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 196,
        "place": 4.56,
        "rank": 3
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 188,
        "place": 4.71,
        "rank": 4
      },
      {
        "itemId": "DA_Crownguard",
        "count": 167,
        "place": 4.31,
        "rank": 5
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 145,
        "place": 4.01,
        "rank": 6
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 76,
        "place": 4.66,
        "rank": 7
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 73,
        "place": 4.41,
        "rank": 8
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 73,
        "place": 4.58,
        "rank": 9
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 69,
        "place": 4.19,
        "rank": 10
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 64,
        "place": 4.13,
        "rank": 11
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 44,
        "place": 4.36,
        "rank": 12
      }
    ],
    "DA_Nunu19": [
      {
        "itemId": "DA_Morellonomicon",
        "count": 654,
        "place": 3.92,
        "rank": 1
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 435,
        "place": 3.17,
        "rank": 2
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 267,
        "place": 3.66,
        "rank": 3
      },
      {
        "itemId": "DA_RedBuff",
        "count": 256,
        "place": 3.68,
        "rank": 4
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 233,
        "place": 3.61,
        "rank": 5
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 197,
        "place": 3.43,
        "rank": 6
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 177,
        "place": 3.63,
        "rank": 7
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 176,
        "place": 3.31,
        "rank": 8
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 168,
        "place": 3.46,
        "rank": 9
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 164,
        "place": 3.32,
        "rank": 10
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 147,
        "place": 3.73,
        "rank": 11
      },
      {
        "itemId": "DA_Crownguard",
        "count": 133,
        "place": 3.74,
        "rank": 12
      }
    ],
    "DA_Olaf19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 50,
        "place": 4.28,
        "rank": 1
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 43,
        "place": 4.33,
        "rank": 2
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 35,
        "place": 4.03,
        "rank": 3
      },
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 34,
        "place": 5.44,
        "rank": 4
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 30,
        "place": 4.5,
        "rank": 5
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 28,
        "place": 4.71,
        "rank": 6
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 27,
        "place": 4.22,
        "rank": 7
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 19,
        "place": 6.11,
        "rank": 8
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 17,
        "place": 4.71,
        "rank": 9
      },
      {
        "itemId": "DA_Deathblade",
        "count": 15,
        "place": 4.47,
        "rank": 10
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 13,
        "place": 5.31,
        "rank": 11
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 12,
        "place": 6.17,
        "rank": 12
      }
    ],
    "DA_Mordekaiser19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 240,
        "place": 4.09,
        "rank": 1
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 238,
        "place": 4.12,
        "rank": 2
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 193,
        "place": 4.31,
        "rank": 3
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 110,
        "place": 3.94,
        "rank": 4
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 94,
        "place": 4.14,
        "rank": 5
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 66,
        "place": 4.79,
        "rank": 6
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 55,
        "place": 4.58,
        "rank": 7
      },
      {
        "itemId": "DA_Swiftstriker19_Emblem",
        "count": 51,
        "place": 4.57,
        "rank": 8
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 37,
        "place": 4.62,
        "rank": 9
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 35,
        "place": 4.37,
        "rank": 10
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 32,
        "place": 3.72,
        "rank": 11
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 32,
        "place": 4.31,
        "rank": 12
      }
    ],
    "DA_Qiyana19": [
      {
        "itemId": "DA_EdgeOfNight",
        "count": 53,
        "place": 4.42,
        "rank": 1
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 45,
        "place": 4.24,
        "rank": 2
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 27,
        "place": 3.7,
        "rank": 3
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 19,
        "place": 3.21,
        "rank": 4
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 19,
        "place": 4.21,
        "rank": 5
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 17,
        "place": 4.53,
        "rank": 6
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 14,
        "place": 6.07,
        "rank": 7
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 12,
        "place": 5.58,
        "rank": 8
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 11,
        "place": 3.82,
        "rank": 9
      },
      {
        "itemId": "DA_Deathblade",
        "count": 11,
        "place": 4.45,
        "rank": 10
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 8,
        "place": 5.5,
        "rank": 11
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 8,
        "place": 5.75,
        "rank": 12
      }
    ],
    "DA_KSante19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 471,
        "place": 5.16,
        "rank": 1
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 395,
        "place": 4.32,
        "rank": 2
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 319,
        "place": 4.37,
        "rank": 3
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 305,
        "place": 4.83,
        "rank": 4
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 271,
        "place": 4.83,
        "rank": 5
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 265,
        "place": 4.27,
        "rank": 6
      },
      {
        "itemId": "DA_Crownguard",
        "count": 229,
        "place": 4.99,
        "rank": 7
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 174,
        "place": 4.6,
        "rank": 8
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 158,
        "place": 4.16,
        "rank": 9
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 148,
        "place": 4.07,
        "rank": 10
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 147,
        "place": 4.45,
        "rank": 11
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 122,
        "place": 4.32,
        "rank": 12
      }
    ],
    "DA_Nidalee19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 343,
        "place": 3.36,
        "rank": 1
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 213,
        "place": 3.27,
        "rank": 2
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 192,
        "place": 3.33,
        "rank": 3
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 180,
        "place": 2.92,
        "rank": 4
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 169,
        "place": 3.53,
        "rank": 5
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 148,
        "place": 3.24,
        "rank": 6
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 141,
        "place": 3.09,
        "rank": 7
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 131,
        "place": 3.58,
        "rank": 8
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 105,
        "place": 2.74,
        "rank": 9
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 105,
        "place": 3.3,
        "rank": 10
      },
      {
        "itemId": "DA_RedBuff",
        "count": 100,
        "place": 3.54,
        "rank": 11
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 96,
        "place": 3.26,
        "rank": 12
      }
    ],
    "DA_Neeko19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 782,
        "place": 4.33,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 587,
        "place": 4.27,
        "rank": 2
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 351,
        "place": 4.01,
        "rank": 3
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 218,
        "place": 4.54,
        "rank": 4
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 210,
        "place": 4.27,
        "rank": 5
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 177,
        "place": 4.08,
        "rank": 6
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 147,
        "place": 3.95,
        "rank": 7
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 131,
        "place": 4.18,
        "rank": 8
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 104,
        "place": 4.17,
        "rank": 9
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 89,
        "place": 3.99,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 87,
        "place": 3.82,
        "rank": 11
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 83,
        "place": 3.88,
        "rank": 12
      }
    ],
    "DA_Renekton19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 183,
        "place": 4.21,
        "rank": 1
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 158,
        "place": 4.21,
        "rank": 2
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 152,
        "place": 4.12,
        "rank": 3
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 63,
        "place": 4.79,
        "rank": 4
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 45,
        "place": 4.07,
        "rank": 5
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 42,
        "place": 4.4,
        "rank": 6
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 38,
        "place": 4.16,
        "rank": 7
      },
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 38,
        "place": 4.97,
        "rank": 8
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 36,
        "place": 5.03,
        "rank": 9
      },
      {
        "itemId": "DA_Deathblade",
        "count": 33,
        "place": 3.55,
        "rank": 10
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 32,
        "place": 4.88,
        "rank": 11
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 25,
        "place": 4.04,
        "rank": 12
      }
    ],
    "DA_Rell19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 814,
        "place": 3.79,
        "rank": 1
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 479,
        "place": 3.75,
        "rank": 2
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 476,
        "place": 3.62,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 433,
        "place": 3.76,
        "rank": 4
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 304,
        "place": 3.51,
        "rank": 5
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 234,
        "place": 3.5,
        "rank": 6
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 229,
        "place": 3.74,
        "rank": 7
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 228,
        "place": 3.46,
        "rank": 8
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 187,
        "place": 3.28,
        "rank": 9
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 181,
        "place": 3.33,
        "rank": 10
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 165,
        "place": 3.37,
        "rank": 11
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 150,
        "place": 3.71,
        "rank": 12
      }
    ],
    "DA_RenataGlasc19": [
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 247,
        "place": 4.6,
        "rank": 1
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 237,
        "place": 4.41,
        "rank": 2
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 141,
        "place": 4.38,
        "rank": 3
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 59,
        "place": 4.92,
        "rank": 4
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 57,
        "place": 4.46,
        "rank": 5
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 51,
        "place": 4.76,
        "rank": 6
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 45,
        "place": 4.76,
        "rank": 7
      },
      {
        "itemId": "DA_RedBuff",
        "count": 41,
        "place": 5.0,
        "rank": 8
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 30,
        "place": 4.77,
        "rank": 9
      },
      {
        "itemId": "DA_Bodyguard19_Emblem",
        "count": 28,
        "place": 5.18,
        "rank": 10
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 27,
        "place": 4.81,
        "rank": 11
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 17,
        "place": 4.88,
        "rank": 12
      }
    ],
    "DA_Seraphine19_Indie": [
      {
        "itemId": "DA_VoidStaff",
        "count": 1097,
        "place": 3.8,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 846,
        "place": 3.86,
        "rank": 2
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 721,
        "place": 3.94,
        "rank": 3
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 677,
        "place": 3.79,
        "rank": 4
      },
      {
        "itemId": "DA_KDA19_Emblem",
        "count": 530,
        "place": 3.9,
        "rank": 5
      },
      {
        "itemId": "DA_RedBuff",
        "count": 316,
        "place": 3.87,
        "rank": 6
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 303,
        "place": 3.87,
        "rank": 7
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 236,
        "place": 3.58,
        "rank": 8
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 157,
        "place": 3.55,
        "rank": 9
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 144,
        "place": 3.81,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 140,
        "place": 4.36,
        "rank": 11
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 138,
        "place": 4.29,
        "rank": 12
      }
    ],
    "DA_Sett19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 46,
        "place": 4.85,
        "rank": 1
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 35,
        "place": 4.74,
        "rank": 2
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 32,
        "place": 3.97,
        "rank": 3
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 29,
        "place": 4.86,
        "rank": 4
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 23,
        "place": 4.96,
        "rank": 5
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 21,
        "place": 4.76,
        "rank": 6
      },
      {
        "itemId": "DA_Crownguard",
        "count": 21,
        "place": 4.86,
        "rank": 7
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 19,
        "place": 4.68,
        "rank": 8
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 18,
        "place": 5.0,
        "rank": 9
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 14,
        "place": 5.86,
        "rank": 10
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 13,
        "place": 4.54,
        "rank": 11
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 13,
        "place": 5.85,
        "rank": 12
      }
    ],
    "DA_Samira19": [
      {
        "itemId": "DA_LastWhisper",
        "count": 52,
        "place": 5.33,
        "rank": 1
      },
      {
        "itemId": "DA_DemonVision19_Emblem",
        "count": 31,
        "place": 4.84,
        "rank": 2
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 29,
        "place": 5.14,
        "rank": 3
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 28,
        "place": 4.96,
        "rank": 4
      },
      {
        "itemId": "DA_RedBuff",
        "count": 23,
        "place": 5.39,
        "rank": 5
      },
      {
        "itemId": "DA_Deathblade",
        "count": 20,
        "place": 4.5,
        "rank": 6
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 18,
        "place": 6.28,
        "rank": 7
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 16,
        "place": 4.75,
        "rank": 8
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 15,
        "place": 4.6,
        "rank": 9
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 14,
        "place": 5.71,
        "rank": 10
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 13,
        "place": 4.23,
        "rank": 11
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 8,
        "place": 4.0,
        "rank": 12
      }
    ],
    "DA_Swain19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 482,
        "place": 5.06,
        "rank": 1
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 341,
        "place": 4.66,
        "rank": 2
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 325,
        "place": 4.58,
        "rank": 3
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 313,
        "place": 4.75,
        "rank": 4
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 279,
        "place": 4.68,
        "rank": 5
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 260,
        "place": 4.38,
        "rank": 6
      },
      {
        "itemId": "DA_Crownguard",
        "count": 217,
        "place": 4.41,
        "rank": 7
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 201,
        "place": 4.27,
        "rank": 8
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 172,
        "place": 4.4,
        "rank": 9
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 166,
        "place": 4.58,
        "rank": 10
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 156,
        "place": 4.51,
        "rank": 11
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 123,
        "place": 4.23,
        "rank": 12
      }
    ],
    "DA_Pyke19": [
      {
        "itemId": "DA_EdgeOfNight",
        "count": 853,
        "place": 4.18,
        "rank": 1
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 628,
        "place": 3.94,
        "rank": 2
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 497,
        "place": 3.86,
        "rank": 3
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 479,
        "place": 4.08,
        "rank": 4
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 411,
        "place": 3.85,
        "rank": 5
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 385,
        "place": 3.94,
        "rank": 6
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 317,
        "place": 4.11,
        "rank": 7
      },
      {
        "itemId": "DA_Deathblade",
        "count": 244,
        "place": 3.77,
        "rank": 8
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 198,
        "place": 3.49,
        "rank": 9
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 185,
        "place": 4.02,
        "rank": 10
      },
      {
        "itemId": "DA_Oceansong19_Emblem",
        "count": 182,
        "place": 4.4,
        "rank": 11
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 180,
        "place": 4.08,
        "rank": 12
      }
    ],
    "DA_Lillia19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 192,
        "place": 5.22,
        "rank": 1
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 123,
        "place": 4.59,
        "rank": 2
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 105,
        "place": 4.21,
        "rank": 3
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 96,
        "place": 3.98,
        "rank": 4
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 95,
        "place": 3.96,
        "rank": 5
      },
      {
        "itemId": "DA_Crownguard",
        "count": 86,
        "place": 4.6,
        "rank": 6
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 83,
        "place": 4.53,
        "rank": 7
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 59,
        "place": 3.81,
        "rank": 8
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 52,
        "place": 4.1,
        "rank": 9
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 50,
        "place": 3.84,
        "rank": 10
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 49,
        "place": 3.78,
        "rank": 11
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 47,
        "place": 4.0,
        "rank": 12
      }
    ],
    "DA_Taric19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 37,
        "place": 5.57,
        "rank": 1
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 24,
        "place": 4.25,
        "rank": 2
      },
      {
        "itemId": "DA_Crownguard",
        "count": 24,
        "place": 4.96,
        "rank": 3
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 23,
        "place": 4.87,
        "rank": 4
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 22,
        "place": 4.09,
        "rank": 5
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 22,
        "place": 5.05,
        "rank": 6
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 20,
        "place": 4.35,
        "rank": 7
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 17,
        "place": 4.24,
        "rank": 8
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 14,
        "place": 4.5,
        "rank": 9
      },
      {
        "itemId": "DA_Frontman19_Emblem",
        "count": 11,
        "place": 3.82,
        "rank": 10
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 10,
        "place": 5.3,
        "rank": 11
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 9,
        "place": 3.78,
        "rank": 12
      }
    ],
    "DA_Taliyah19": [
      {
        "itemId": "DA_SpearOfShojin",
        "count": 433,
        "place": 4.36,
        "rank": 1
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 429,
        "place": 4.2,
        "rank": 2
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 267,
        "place": 4.09,
        "rank": 3
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 263,
        "place": 4.4,
        "rank": 4
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 177,
        "place": 4.16,
        "rank": 5
      },
      {
        "itemId": "DA_RedBuff",
        "count": 175,
        "place": 4.7,
        "rank": 6
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 170,
        "place": 4.28,
        "rank": 7
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 103,
        "place": 4.07,
        "rank": 8
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 93,
        "place": 4.04,
        "rank": 9
      },
      {
        "itemId": "DA_Renegade19_Emblem",
        "count": 87,
        "place": 4.44,
        "rank": 10
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 84,
        "place": 4.07,
        "rank": 11
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 78,
        "place": 3.82,
        "rank": 12
      }
    ],
    "DA_Shyvana19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 2777,
        "place": 4.37,
        "rank": 1
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 1772,
        "place": 4.34,
        "rank": 2
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 1326,
        "place": 4.27,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 1218,
        "place": 4.33,
        "rank": 4
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 699,
        "place": 4.4,
        "rank": 5
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 488,
        "place": 4.39,
        "rank": 6
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 470,
        "place": 4.65,
        "rank": 7
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 355,
        "place": 4.55,
        "rank": 8
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 334,
        "place": 4.39,
        "rank": 9
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 287,
        "place": 4.25,
        "rank": 10
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 233,
        "place": 4.8,
        "rank": 11
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 161,
        "place": 4.45,
        "rank": 12
      }
    ],
    "DA_Tristana19": [
      {
        "itemId": "DA_ThiefsGloves",
        "count": 66,
        "place": 3.79,
        "rank": 1
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 62,
        "place": 4.19,
        "rank": 2
      },
      {
        "itemId": "DA_Deathblade",
        "count": 55,
        "place": 3.33,
        "rank": 3
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 37,
        "place": 3.86,
        "rank": 4
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 36,
        "place": 3.53,
        "rank": 5
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 30,
        "place": 3.2,
        "rank": 6
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 27,
        "place": 3.37,
        "rank": 7
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 20,
        "place": 3.2,
        "rank": 8
      },
      {
        "itemId": "DA_Swiftstriker19_Emblem",
        "count": 19,
        "place": 2.37,
        "rank": 9
      },
      {
        "itemId": "DA_RedBuff",
        "count": 19,
        "place": 2.89,
        "rank": 10
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 19,
        "place": 3.74,
        "rank": 11
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 19,
        "place": 4.63,
        "rank": 12
      }
    ],
    "DA_TwistedFate19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 656,
        "place": 3.77,
        "rank": 1
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 263,
        "place": 3.56,
        "rank": 2
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 259,
        "place": 3.84,
        "rank": 3
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 236,
        "place": 3.5,
        "rank": 4
      },
      {
        "itemId": "DA_RedBuff",
        "count": 208,
        "place": 3.86,
        "rank": 5
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 206,
        "place": 3.39,
        "rank": 6
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 167,
        "place": 3.49,
        "rank": 7
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 163,
        "place": 4.14,
        "rank": 8
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 159,
        "place": 3.74,
        "rank": 9
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 136,
        "place": 3.18,
        "rank": 10
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 130,
        "place": 4.15,
        "rank": 11
      },
      {
        "itemId": "DA_DemonVision19_Emblem",
        "count": 97,
        "place": 3.73,
        "rank": 12
      }
    ],
    "DA_Teemo19": [
      {
        "itemId": "DA_SpearOfShojin",
        "count": 263,
        "place": 3.24,
        "rank": 1
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 226,
        "place": 2.93,
        "rank": 2
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 198,
        "place": 3.28,
        "rank": 3
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 133,
        "place": 3.7,
        "rank": 4
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 113,
        "place": 2.52,
        "rank": 5
      },
      {
        "itemId": "DA_RedBuff",
        "count": 98,
        "place": 2.92,
        "rank": 6
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 95,
        "place": 2.73,
        "rank": 7
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 84,
        "place": 3.2,
        "rank": 8
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 82,
        "place": 3.26,
        "rank": 9
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 79,
        "place": 2.9,
        "rank": 10
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 79,
        "place": 3.18,
        "rank": 11
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 77,
        "place": 3.66,
        "rank": 12
      }
    ],
    "DA_Syndra19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 41,
        "place": 5.2,
        "rank": 1
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 38,
        "place": 5.08,
        "rank": 2
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 33,
        "place": 5.3,
        "rank": 3
      },
      {
        "itemId": "DA_RedBuff",
        "count": 25,
        "place": 5.56,
        "rank": 4
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 21,
        "place": 4.95,
        "rank": 5
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 21,
        "place": 5.0,
        "rank": 6
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 20,
        "place": 4.95,
        "rank": 7
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 19,
        "place": 5.16,
        "rank": 8
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 15,
        "place": 5.53,
        "rank": 9
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 12,
        "place": 4.42,
        "rank": 10
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 10,
        "place": 5.4,
        "rank": 11
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 9,
        "place": 4.44,
        "rank": 12
      }
    ],
    "DA_Senna19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 93,
        "place": 5.32,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 73,
        "place": 5.59,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 55,
        "place": 5.62,
        "rank": 3
      },
      {
        "itemId": "DA_Deathblade",
        "count": 35,
        "place": 4.6,
        "rank": 4
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 27,
        "place": 4.78,
        "rank": 5
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 27,
        "place": 5.59,
        "rank": 6
      },
      {
        "itemId": "DA_RedBuff",
        "count": 26,
        "place": 5.92,
        "rank": 7
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 21,
        "place": 5.48,
        "rank": 8
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 19,
        "place": 5.68,
        "rank": 9
      },
      {
        "itemId": "DA_Mosher19_Emblem",
        "count": 12,
        "place": 4.67,
        "rank": 10
      },
      {
        "itemId": "DA_Renegade19_Emblem",
        "count": 12,
        "place": 5.0,
        "rank": 11
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 10,
        "place": 5.0,
        "rank": 12
      }
    ],
    "DA_Tibbers19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 74,
        "place": 4.77,
        "rank": 1
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 46,
        "place": 4.5,
        "rank": 2
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 45,
        "place": 4.49,
        "rank": 3
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 41,
        "place": 3.34,
        "rank": 4
      },
      {
        "itemId": "DA_Crownguard",
        "count": 35,
        "place": 4.69,
        "rank": 5
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 32,
        "place": 3.78,
        "rank": 6
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 28,
        "place": 3.25,
        "rank": 7
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 20,
        "place": 4.4,
        "rank": 8
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 19,
        "place": 3.89,
        "rank": 9
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 17,
        "place": 4.94,
        "rank": 10
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 16,
        "place": 3.56,
        "rank": 11
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 16,
        "place": 4.0,
        "rank": 12
      }
    ],
    "DA_Varus19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 14,
        "place": 4.29,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 11,
        "place": 4.55,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 10,
        "place": 5.3,
        "rank": 3
      },
      {
        "itemId": "DA_RedBuff",
        "count": 9,
        "place": 4.44,
        "rank": 4
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 8,
        "place": 5.13,
        "rank": 5
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 7,
        "place": 3.0,
        "rank": 6
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 4,
        "place": 3.75,
        "rank": 7
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 4,
        "place": 4.5,
        "rank": 8
      },
      {
        "itemId": "DA_KDA19_Emblem",
        "count": 3,
        "place": 3.33,
        "rank": 9
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 2,
        "place": 3.5,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 2,
        "place": 4.5,
        "rank": 11
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 2,
        "place": 6.5,
        "rank": 12
      }
    ],
    "DA_Vayne19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 1710,
        "place": 4.29,
        "rank": 1
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 1044,
        "place": 4.39,
        "rank": 2
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 979,
        "place": 4.26,
        "rank": 3
      },
      {
        "itemId": "DA_Deathblade",
        "count": 401,
        "place": 4.2,
        "rank": 4
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 399,
        "place": 4.27,
        "rank": 5
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 257,
        "place": 3.97,
        "rank": 6
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 128,
        "place": 4.2,
        "rank": 7
      },
      {
        "itemId": "DA_RedBuff",
        "count": 103,
        "place": 4.31,
        "rank": 8
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 88,
        "place": 4.42,
        "rank": 9
      },
      {
        "itemId": "DA_Renegade19_Emblem",
        "count": 62,
        "place": 4.68,
        "rank": 10
      },
      {
        "itemId": "DA_Swiftstriker19_Emblem",
        "count": 36,
        "place": 4.47,
        "rank": 11
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 30,
        "place": 4.3,
        "rank": 12
      }
    ],
    "DA_Thresh19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 2188,
        "place": 4.43,
        "rank": 1
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 1436,
        "place": 4.38,
        "rank": 2
      },
      {
        "itemId": "DA_Crownguard",
        "count": 1352,
        "place": 4.32,
        "rank": 3
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 842,
        "place": 4.47,
        "rank": 4
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 338,
        "place": 4.27,
        "rank": 5
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 198,
        "place": 4.74,
        "rank": 6
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 171,
        "place": 4.41,
        "rank": 7
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 171,
        "place": 4.44,
        "rank": 8
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 163,
        "place": 5.17,
        "rank": 9
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 151,
        "place": 4.28,
        "rank": 10
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 137,
        "place": 5.15,
        "rank": 11
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 125,
        "place": 4.25,
        "rank": 12
      }
    ],
    "DA_Wukong19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 433,
        "place": 4.51,
        "rank": 1
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 218,
        "place": 4.06,
        "rank": 2
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 214,
        "place": 4.25,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 206,
        "place": 4.33,
        "rank": 4
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 102,
        "place": 4.68,
        "rank": 5
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 96,
        "place": 4.05,
        "rank": 6
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 82,
        "place": 4.62,
        "rank": 7
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 63,
        "place": 4.02,
        "rank": 8
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 54,
        "place": 4.0,
        "rank": 9
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 53,
        "place": 4.4,
        "rank": 10
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 47,
        "place": 4.32,
        "rank": 11
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 34,
        "place": 3.97,
        "rank": 12
      }
    ],
    "DA_Vi19": [
      {
        "itemId": "DA_Bloodthirster",
        "count": 528,
        "place": 3.77,
        "rank": 1
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 477,
        "place": 3.58,
        "rank": 2
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 456,
        "place": 3.61,
        "rank": 3
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 401,
        "place": 3.53,
        "rank": 4
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 293,
        "place": 3.82,
        "rank": 5
      },
      {
        "itemId": "DA_Mosher19_Emblem",
        "count": 258,
        "place": 2.76,
        "rank": 6
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 246,
        "place": 3.76,
        "rank": 7
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 197,
        "place": 3.94,
        "rank": 8
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 181,
        "place": 3.85,
        "rank": 9
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 172,
        "place": 3.56,
        "rank": 10
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 159,
        "place": 3.78,
        "rank": 11
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 147,
        "place": 3.79,
        "rank": 12
      }
    ],
    "DA_Vladimir19": [
      {
        "itemId": "DA_Morellonomicon",
        "count": 1014,
        "place": 4.23,
        "rank": 1
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 857,
        "place": 4.07,
        "rank": 2
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 785,
        "place": 4.15,
        "rank": 3
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 700,
        "place": 4.06,
        "rank": 4
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 631,
        "place": 4.05,
        "rank": 5
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 469,
        "place": 4.13,
        "rank": 6
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 431,
        "place": 4.08,
        "rank": 7
      },
      {
        "itemId": "DA_RedBuff",
        "count": 385,
        "place": 4.06,
        "rank": 8
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 310,
        "place": 3.87,
        "rank": 9
      },
      {
        "itemId": "DA_Mosher19_Emblem",
        "count": 245,
        "place": 2.58,
        "rank": 10
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 213,
        "place": 4.19,
        "rank": 11
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 169,
        "place": 4.5,
        "rank": 12
      }
    ],
    "DA_Yasuo19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 148,
        "place": 4.63,
        "rank": 1
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 133,
        "place": 4.92,
        "rank": 2
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 130,
        "place": 4.92,
        "rank": 3
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 122,
        "place": 4.41,
        "rank": 4
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 116,
        "place": 4.7,
        "rank": 5
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 92,
        "place": 5.01,
        "rank": 6
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 54,
        "place": 4.44,
        "rank": 7
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 51,
        "place": 4.25,
        "rank": 8
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 44,
        "place": 3.91,
        "rank": 9
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 40,
        "place": 5.53,
        "rank": 10
      },
      {
        "itemId": "DA_RedBuff",
        "count": 36,
        "place": 4.36,
        "rank": 11
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 31,
        "place": 4.61,
        "rank": 12
      }
    ],
    "DA_Yunara19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 25,
        "place": 4.6,
        "rank": 1
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 13,
        "place": 4.08,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 13,
        "place": 5.92,
        "rank": 3
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 10,
        "place": 4.3,
        "rank": 4
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 9,
        "place": 5.11,
        "rank": 5
      },
      {
        "itemId": "DA_Deathblade",
        "count": 9,
        "place": 5.33,
        "rank": 6
      },
      {
        "itemId": "DA_Hitmaker19_Emblem",
        "count": 6,
        "place": 4.83,
        "rank": 7
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 6,
        "place": 7.5,
        "rank": 8
      },
      {
        "itemId": "DA_RedBuff",
        "count": 5,
        "place": 4.6,
        "rank": 9
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 3,
        "place": 6.33,
        "rank": 10
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 2,
        "place": 4.5,
        "rank": 11
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 2,
        "place": 8.0,
        "rank": 12
      }
    ],
    "DA_Viego19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 456,
        "place": 4.38,
        "rank": 1
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 363,
        "place": 4.44,
        "rank": 2
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 335,
        "place": 4.27,
        "rank": 3
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 147,
        "place": 4.54,
        "rank": 4
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 145,
        "place": 4.79,
        "rank": 5
      },
      {
        "itemId": "DA_Bloodthirster",
        "count": 137,
        "place": 4.56,
        "rank": 6
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 104,
        "place": 4.94,
        "rank": 7
      },
      {
        "itemId": "DA_Deathblade",
        "count": 92,
        "place": 4.6,
        "rank": 8
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 83,
        "place": 4.72,
        "rank": 9
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 76,
        "place": 4.57,
        "rank": 10
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 63,
        "place": 4.24,
        "rank": 11
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 60,
        "place": 4.52,
        "rank": 12
      }
    ],
    "DA_Xayah19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 542,
        "place": 4.4,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 448,
        "place": 4.62,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 333,
        "place": 4.59,
        "rank": 3
      },
      {
        "itemId": "DA_Deathblade",
        "count": 171,
        "place": 4.26,
        "rank": 4
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 121,
        "place": 4.56,
        "rank": 5
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 94,
        "place": 4.33,
        "rank": 6
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 94,
        "place": 4.54,
        "rank": 7
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 91,
        "place": 4.04,
        "rank": 8
      },
      {
        "itemId": "DA_RedBuff",
        "count": 64,
        "place": 4.73,
        "rank": 9
      },
      {
        "itemId": "DA_KrakensFury",
        "count": 32,
        "place": 4.38,
        "rank": 10
      },
      {
        "itemId": "DA_IonicSpark19_Emblem",
        "count": 27,
        "place": 4.78,
        "rank": 11
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 22,
        "place": 4.23,
        "rank": 12
      }
    ],
    "DA_Zac19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 1606,
        "place": 4.33,
        "rank": 1
      },
      {
        "itemId": "DA_Crownguard",
        "count": 917,
        "place": 4.3,
        "rank": 2
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 914,
        "place": 4.2,
        "rank": 3
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 913,
        "place": 4.29,
        "rank": 4
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 558,
        "place": 4.09,
        "rank": 5
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 313,
        "place": 4.09,
        "rank": 6
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 312,
        "place": 4.25,
        "rank": 7
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 214,
        "place": 4.32,
        "rank": 8
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 205,
        "place": 4.21,
        "rank": 9
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 199,
        "place": 4.31,
        "rank": 10
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 183,
        "place": 3.96,
        "rank": 11
      },
      {
        "itemId": "DA_IonicSpark",
        "count": 115,
        "place": 4.34,
        "rank": 12
      }
    ],
    "DA_Zeri19": [
      {
        "itemId": "DA_InfinityEdge",
        "count": 2429,
        "place": 4.13,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 2231,
        "place": 4.1,
        "rank": 2
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 1418,
        "place": 4.32,
        "rank": 3
      },
      {
        "itemId": "DA_Deathblade",
        "count": 523,
        "place": 4.29,
        "rank": 4
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 447,
        "place": 4.0,
        "rank": 5
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 436,
        "place": 3.84,
        "rank": 6
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 392,
        "place": 4.53,
        "rank": 7
      },
      {
        "itemId": "DA_RedBuff",
        "count": 307,
        "place": 4.29,
        "rank": 8
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 304,
        "place": 4.22,
        "rank": 9
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 80,
        "place": 4.53,
        "rank": 10
      },
      {
        "itemId": "DA_Mosher19_Emblem",
        "count": 79,
        "place": 3.33,
        "rank": 11
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 74,
        "place": 3.65,
        "rank": 12
      }
    ],
    "DA_Yone19": [
      {
        "itemId": "DA_Bloodthirster",
        "count": 183,
        "place": 4.84,
        "rank": 1
      },
      {
        "itemId": "DA_SteraksGage",
        "count": 176,
        "place": 4.36,
        "rank": 2
      },
      {
        "itemId": "DA_EdgeOfNight",
        "count": 175,
        "place": 4.43,
        "rank": 3
      },
      {
        "itemId": "DA_TitansResolve",
        "count": 172,
        "place": 4.74,
        "rank": 4
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 165,
        "place": 3.62,
        "rank": 5
      },
      {
        "itemId": "DA_InfinityEdge",
        "count": 149,
        "place": 4.78,
        "rank": 6
      },
      {
        "itemId": "DA_HandOfJustice",
        "count": 142,
        "place": 4.43,
        "rank": 7
      },
      {
        "itemId": "DA_LastWhisper",
        "count": 104,
        "place": 4.58,
        "rank": 8
      },
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 101,
        "place": 4.58,
        "rank": 9
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 86,
        "place": 4.57,
        "rank": 10
      },
      {
        "itemId": "DA_Quicksilver",
        "count": 83,
        "place": 4.05,
        "rank": 11
      },
      {
        "itemId": "DA_RedBuff",
        "count": 55,
        "place": 3.84,
        "rank": 12
      }
    ],
    "DA_Yorick19": [
      {
        "itemId": "DA_GargoyleStoneplate",
        "count": 1229,
        "place": 4.47,
        "rank": 1
      },
      {
        "itemId": "DA_SpiritVisage",
        "count": 940,
        "place": 4.45,
        "rank": 2
      },
      {
        "itemId": "DA_WarmogsArmor",
        "count": 739,
        "place": 4.29,
        "rank": 3
      },
      {
        "itemId": "DA_Crownguard",
        "count": 521,
        "place": 4.34,
        "rank": 4
      },
      {
        "itemId": "DA_SunfireCape",
        "count": 467,
        "place": 4.28,
        "rank": 5
      },
      {
        "itemId": "DA_Evenshroud",
        "count": 437,
        "place": 3.89,
        "rank": 6
      },
      {
        "itemId": "DA_ProtectorsVow",
        "count": 429,
        "place": 4.24,
        "rank": 7
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 220,
        "place": 4.39,
        "rank": 8
      },
      {
        "itemId": "DA_DragonsClaw",
        "count": 217,
        "place": 4.46,
        "rank": 9
      },
      {
        "itemId": "DA_SteadfastHeart",
        "count": 184,
        "place": 4.3,
        "rank": 10
      },
      {
        "itemId": "DA_BrambleVest",
        "count": 179,
        "place": 4.29,
        "rank": 11
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 154,
        "place": 4.06,
        "rank": 12
      }
    ],
    "DA_Ziggs19": [
      {
        "itemId": "DA_GuinsoosRageblade",
        "count": 854,
        "place": 4.4,
        "rank": 1
      },
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 598,
        "place": 4.47,
        "rank": 2
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 262,
        "place": 4.45,
        "rank": 3
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 171,
        "place": 4.63,
        "rank": 4
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 151,
        "place": 3.95,
        "rank": 5
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 121,
        "place": 3.74,
        "rank": 6
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 117,
        "place": 4.85,
        "rank": 7
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 61,
        "place": 4.62,
        "rank": 8
      },
      {
        "itemId": "DA_RedBuff",
        "count": 60,
        "place": 4.22,
        "rank": 9
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 52,
        "place": 5.08,
        "rank": 10
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 41,
        "place": 5.07,
        "rank": 11
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 27,
        "place": 3.96,
        "rank": 12
      }
    ],
    "DA_Yuumi19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 987,
        "place": 4.34,
        "rank": 1
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 703,
        "place": 4.3,
        "rank": 2
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 681,
        "place": 4.3,
        "rank": 3
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 673,
        "place": 4.38,
        "rank": 4
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 645,
        "place": 4.23,
        "rank": 5
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 454,
        "place": 4.23,
        "rank": 6
      },
      {
        "itemId": "DA_RedBuff",
        "count": 385,
        "place": 4.18,
        "rank": 7
      },
      {
        "itemId": "DA_Oceansong19_Emblem",
        "count": 327,
        "place": 4.18,
        "rank": 8
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 320,
        "place": 4.24,
        "rank": 9
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 318,
        "place": 4.45,
        "rank": 10
      },
      {
        "itemId": "DA_HextechGunblade",
        "count": 278,
        "place": 4.31,
        "rank": 11
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 275,
        "place": 4.1,
        "rank": 12
      }
    ],
    "DA_Zoe19": [
      {
        "itemId": "DA_JeweledGauntlet",
        "count": 30,
        "place": 5.53,
        "rank": 1
      },
      {
        "itemId": "DA_SpearOfShojin",
        "count": 27,
        "place": 6.22,
        "rank": 2
      },
      {
        "itemId": "DA_VoidStaff",
        "count": 19,
        "place": 5.74,
        "rank": 3
      },
      {
        "itemId": "DA_RabadonsDeathcap",
        "count": 10,
        "place": 5.0,
        "rank": 4
      },
      {
        "itemId": "DA_Morellonomicon",
        "count": 10,
        "place": 6.8,
        "rank": 5
      },
      {
        "itemId": "DA_NashorsTooth",
        "count": 8,
        "place": 4.88,
        "rank": 6
      },
      {
        "itemId": "DA_BlueBuff",
        "count": 7,
        "place": 5.71,
        "rank": 7
      },
      {
        "itemId": "DA_StrikersFlail",
        "count": 7,
        "place": 6.71,
        "rank": 8
      },
      {
        "itemId": "DA_AdaptiveHelm",
        "count": 6,
        "place": 4.83,
        "rank": 9
      },
      {
        "itemId": "DA_ArchangelsStaff",
        "count": 5,
        "place": 4.6,
        "rank": 10
      },
      {
        "itemId": "DA_ThiefsGloves",
        "count": 5,
        "place": 6.2,
        "rank": 11
      },
      {
        "itemId": "DA_GiantSlayer",
        "count": 4,
        "place": 5.0,
        "rank": 12
      }
    ]
  },
  "artifacts": {}
};
