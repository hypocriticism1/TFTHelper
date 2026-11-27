import type { Champion } from "./types.ts";

/**
 * 24 champions written for this local experiment (Set 18 theme).
 * No external scrape date. `extra` traits are shown and not scored.
 */
export const CHAMPIONS: readonly Champion[] = [
  { id: "karma", name: "카르마", cost: 1, traits: ["blossom", "spellweaver"], extra: [] },
  { id: "yorick", name: "요릭", cost: 1, traits: ["blossom"], extra: ["소환사", "전쟁기계"] },
  { id: "ornn", name: "오른", cost: 1, traits: ["elderwood", "defender"], extra: [] },
  { id: "xayah", name: "자야", cost: 1, traits: ["elderwood", "rapidfire"], extra: ["요정"] },
  { id: "varus", name: "바루스", cost: 1, traits: ["inferno", "rapidfire"], extra: [] },
  { id: "veigar", name: "베이가", cost: 1, traits: ["spellweaver"], extra: ["검은 가시", "날렵이"] },
  { id: "yunara", name: "유나라", cost: 2, traits: ["blossom", "executioner"], extra: [] },
  { id: "alistar", name: "알리스타", cost: 2, traits: ["elderwood", "brawler"], extra: [] },
  { id: "leblanc", name: "르블랑", cost: 2, traits: ["elderwood", "spellweaver"], extra: [] },
  { id: "shen", name: "쉔", cost: 2, traits: ["inferno", "defender"], extra: [] },
  { id: "kayle", name: "케일", cost: 2, traits: ["rapidfire"], extra: ["햇빛"] },
  { id: "masteryi", name: "마스터 이", cost: 3, traits: ["blossom"], extra: ["적응가"] },
  { id: "fiddlesticks", name: "피들스틱", cost: 3, traits: ["defender", "spellweaver"], extra: ["치명적인 꽃"] },
  { id: "hecarim", name: "헤카림", cost: 3, traits: ["elderwood"], extra: ["선봉대"] },
  { id: "azir", name: "아지르", cost: 3, traits: ["executioner"], extra: ["검은 가시", "소환사"] },
  { id: "rammus", name: "람머스", cost: 3, traits: ["defender"], extra: ["날렵이"] },
  { id: "ahri", name: "아리", cost: 4, traits: ["blossom", "spellweaver"], extra: [] },
  { id: "sett", name: "세트", cost: 4, traits: ["blossom", "brawler"], extra: [] },
  { id: "ezreal", name: "이즈리얼", cost: 4, traits: ["elderwood", "executioner"], extra: [] },
  { id: "amumu", name: "아무무", cost: 4, traits: ["inferno"], extra: ["전쟁기계"] },
  { id: "soraka", name: "소라카", cost: 4, traits: ["executioner"], extra: ["치명적인 꽃"] },
  { id: "ashe", name: "애쉬", cost: 5, traits: ["blossom"], extra: ["사냥꾼"] },
  { id: "gnar", name: "나르", cost: 5, traits: ["elderwood", "brawler"], extra: ["날렵이"] },
  { id: "kennen", name: "케넨", cost: 5, traits: ["inferno", "executioner"], extra: [] },
];

export const CHAMPION_BY_ID: ReadonlyMap<string, Champion> = new Map(
  CHAMPIONS.map((champion) => [champion.id, champion]),
);

export function championOrNull(id: string): Champion | null {
  return CHAMPION_BY_ID.get(id) ?? null;
}

export function champion(id: string): Champion {
  const found = championOrNull(id);
  if (!found) throw new Error(`unknown champion ${id}`);
  return found;
}
