import type { ItemDef } from "./types.ts";

/**
 * Item list written for this local experiment. No external scrape date.
 * Frying-pan emblems (속사포, 주문술사, 처형자, 싸움꾼 등) are omitted.
 */
export const ITEMS: readonly ItemDef[] = [
  { id: "bf", name: "B.F. 대검", short: "대검", kind: "component" },
  { id: "bow", name: "곡궁", short: "곡궁", kind: "component" },
  { id: "rod", name: "쓸데없이 큰 지팡이", short: "지팡이", kind: "component" },
  { id: "tear", name: "여신의 눈물", short: "눈물", kind: "component" },
  { id: "vest", name: "쇠사슬 조끼", short: "조끼", kind: "component" },
  { id: "cloak", name: "음전자 망토", short: "망토", kind: "component" },
  { id: "belt", name: "거인의 허리띠", short: "허리띠", kind: "component" },
  { id: "glove", name: "연습용 장갑", short: "장갑", kind: "component" },
  { id: "spatula", name: "뒤집개", short: "뒤집개", kind: "component" },

  { id: "deathblade", name: "죽음의 검", short: "죽검", kind: "completed", recipe: ["bf", "bf"] },
  { id: "giant-slayer", name: "거인 학살자", short: "거학", kind: "completed", recipe: ["bf", "bow"] },
  { id: "gunblade", name: "마법공학 총검", short: "총검", kind: "completed", recipe: ["bf", "rod"] },
  { id: "shojin", name: "쇼진의 창", short: "쇼진", kind: "completed", recipe: ["bf", "tear"] },
  { id: "edge-of-night", name: "밤의 끝자락", short: "밤끝", kind: "completed", recipe: ["bf", "vest"] },
  { id: "bloodthirster", name: "피바라기", short: "피바", kind: "completed", recipe: ["bf", "cloak"] },
  { id: "sterak", name: "스테락의 도전", short: "스테락", kind: "completed", recipe: ["bf", "belt"] },
  { id: "infinity-edge", name: "무한의 대검", short: "무한", kind: "completed", recipe: ["bf", "glove"] },
  { id: "red-buff", name: "붉은 덩굴정령", short: "레드", kind: "completed", recipe: ["bow", "bow"] },
  { id: "guinsoo", name: "구인수의 격노검", short: "구인수", kind: "completed", recipe: ["bow", "rod"] },
  { id: "void-staff", name: "공허의 지팡이", short: "공허", kind: "completed", recipe: ["bow", "tear"] },
  { id: "titan", name: "거인의 결의", short: "결의", kind: "completed", recipe: ["bow", "vest"] },
  { id: "kraken", name: "크라켄의 분노", short: "크라켄", kind: "completed", recipe: ["bow", "cloak"] },
  { id: "nashor", name: "내셔의 이빨", short: "내셔", kind: "completed", recipe: ["bow", "belt"] },
  { id: "last-whisper", name: "최후의 속삭임", short: "라위", kind: "completed", recipe: ["bow", "glove"] },
  { id: "rabadon", name: "라바돈의 죽음모자", short: "라바돈", kind: "completed", recipe: ["rod", "rod"] },
  { id: "archangel", name: "대천사의 지팡이", short: "대천사", kind: "completed", recipe: ["rod", "tear"] },
  { id: "crownguard", name: "크라운가드", short: "크라운", kind: "completed", recipe: ["rod", "vest"] },
  { id: "ionic", name: "이온 충격기", short: "이온", kind: "completed", recipe: ["rod", "cloak"] },
  { id: "morello", name: "모렐로노미콘", short: "모렐로", kind: "completed", recipe: ["rod", "belt"] },
  { id: "jeweled", name: "보석 건틀릿", short: "보석", kind: "completed", recipe: ["rod", "glove"] },
  { id: "blue", name: "블루 버프", short: "블루", kind: "completed", recipe: ["tear", "tear"] },
  { id: "vow", name: "수호자의 맹세", short: "맹세", kind: "completed", recipe: ["tear", "vest"] },
  { id: "adaptive", name: "적응형 투구", short: "적응", kind: "completed", recipe: ["tear", "cloak"] },
  { id: "spirit", name: "정령의 형상", short: "정령", kind: "completed", recipe: ["tear", "belt"] },
  { id: "hoj", name: "정의의 손길", short: "정의", kind: "completed", recipe: ["tear", "glove"] },
  { id: "bramble", name: "가시 갑옷", short: "가시", kind: "completed", recipe: ["vest", "vest"] },
  { id: "gargoyle", name: "가고일 돌갑옷", short: "가고일", kind: "completed", recipe: ["vest", "cloak"] },
  { id: "sunfire", name: "태양불꽃 망토", short: "태양", kind: "completed", recipe: ["vest", "belt"] },
  { id: "steadfast", name: "굳건한 심장", short: "심장", kind: "completed", recipe: ["vest", "glove"] },
  { id: "claw", name: "용의 발톱", short: "용발", kind: "completed", recipe: ["cloak", "cloak"] },
  { id: "evenshroud", name: "저녁갑옷", short: "저녁", kind: "completed", recipe: ["cloak", "belt"] },
  { id: "qss", name: "수은", short: "수은", kind: "completed", recipe: ["cloak", "glove"] },
  { id: "warmog", name: "워모그의 갑옷", short: "워모그", kind: "completed", recipe: ["belt", "belt"] },
  { id: "flail", name: "타격대의 철퇴", short: "철퇴", kind: "completed", recipe: ["belt", "glove"] },
  { id: "thieves", name: "도적의 장갑", short: "도적", kind: "completed", recipe: ["glove", "glove"] },

  { id: "emblem-blossom", name: "개화 상징", short: "개화 상징", kind: "emblem", recipe: ["spatula", "rod"] },
  { id: "emblem-elderwood", name: "나무정령 상징", short: "나무정령 상징", kind: "emblem", recipe: ["spatula", "vest"] },
  { id: "emblem-inferno", name: "지옥불 상징", short: "지옥불 상징", kind: "emblem", recipe: ["spatula", "bow"] },
  { id: "emblem-fae", name: "요정 상징", short: "요정 상징", kind: "emblem", recipe: ["spatula", "bf"] },
  { id: "emblem-lunar", name: "달빛 상징", short: "달빛 상징", kind: "emblem", recipe: ["spatula", "tear"] },
  { id: "emblem-blackthorn", name: "검은 가시 상징", short: "가시 상징", kind: "emblem", recipe: ["spatula", "belt"] },
  { id: "emblem-sprykin", name: "날렵이 상징", short: "날렵이 상징", kind: "emblem", recipe: ["spatula", "cloak"] },
  { id: "emblem-primal", name: "원시 상징", short: "원시 상징", kind: "emblem", recipe: ["spatula", "glove"] },
  { id: "tactician-crown", name: "전술가의 왕관", short: "전술가 왕관", kind: "emblem", recipe: ["spatula", "spatula"] },
];

export const ITEM_BY_ID: ReadonlyMap<string, ItemDef> = new Map(ITEMS.map((item) => [item.id, item]));

export const COMPONENTS = ITEMS.filter((item) => item.kind === "component");
export const COMPLETED_ITEMS = ITEMS.filter((item) => item.kind === "completed");
export const EMBLEMS = ITEMS.filter((item) => item.kind === "emblem");

export function itemOf(id: string): ItemDef {
  const item = ITEM_BY_ID.get(id);
  if (!item) throw new Error(`unknown item ${id}`);
  return item;
}

export function recipeLabel(item: ItemDef): string {
  if (!item.recipe) return "";
  const [a, b] = item.recipe;
  return `${itemOf(a).short}+${itemOf(b).short}`;
}
