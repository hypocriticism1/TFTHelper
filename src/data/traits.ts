import type { TraitDef, TraitId } from "./types.ts";

/** Trait breakpoints written for this local experiment. Effect text is shortened. No scrape date. */
export const TRAITS: readonly TraitDef[] = [
  {
    id: "blossom",
    name: "개화",
    breakpoints: [3, 5, 7, 9, 11],
    summary: "개화 챔피언의 공격력·주문력·체력. 높은 구간은 수호령 운영이 붙습니다.",
  },
  {
    id: "elderwood",
    name: "나무정령",
    breakpoints: [3, 5, 7, 9, 11],
    summary: "돌껍질 나무와 생명꽃, 이후 깊은숲 수호자를 배치합니다.",
  },
  {
    id: "spellweaver",
    name: "주문술사",
    breakpoints: [2, 4, 6],
    summary: "아군 주문력. 주문술사는 스킬을 쓸수록 주문력이 더 오릅니다.",
  },
  {
    id: "rapidfire",
    name: "속사포",
    breakpoints: [2, 3, 4, 5],
    summary: "아군 공격 속도. 속사포는 기본 공격마다 공격 속도가 중첩됩니다.",
  },
  {
    id: "brawler",
    name: "싸움꾼",
    breakpoints: [2, 4, 6],
    summary: "아군 최대 체력. 싸움꾼은 더 얻습니다.",
  },
  {
    id: "defender",
    name: "엄호대",
    breakpoints: [2, 4, 6],
    summary: "아군 방어력과 마법 저항력. 엄호대는 더 얻습니다.",
  },
  {
    id: "executioner",
    name: "처형자",
    breakpoints: [2, 3, 4],
    summary: "치명타와 정밀. 3구간부터 출혈이 붙습니다.",
  },
  {
    id: "inferno",
    name: "지옥불",
    breakpoints: [2, 3, 5, 7],
    summary: "불태우기와 상처. 3구간부터 상점 칸을 점화합니다.",
  },
];

export const TRAIT_BY_ID: ReadonlyMap<TraitId, TraitDef> = new Map(
  TRAITS.map((trait) => [trait.id, trait]),
);

export function traitOf(id: TraitId): TraitDef {
  const trait = TRAIT_BY_ID.get(id);
  if (!trait) throw new Error(`unknown trait ${id}`);
  return trait;
}
