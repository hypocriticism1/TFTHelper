/**
 * Carry and tank substitutes a deck guide names outright.
 * Read 2026-12-05 KST. A comp with no row keeps the stored lists.
 * Blitz core-item dumps are not substitutes: those pages do not say which item replaces which.
 * Hexcomps already names Titan's Resolve and Hand of Justice for Brambleback, and both are
 * already in that carry's stored fallback table, so this list does not add them again.
 */

export type ItemSwap = { insteadOf: string; accept: readonly string[] };

export type AltPlan = {
  compId: string;
  url: string;
  readOn: string;
  note: string;
  carry: readonly ItemSwap[];
  tank: readonly ItemSwap[];
};

export const ALT_PLANS: readonly AltPlan[] = [
  {
    compId: "da-18-ahri-21947260",
    url: "https://hexcomps.com/ko/comps/spellweaver-ahri-zyra",
    readOn: "2026-12-05",
    note: "아리: 보석 건틀릿, 타격대의 철퇴, 쇼진의 창. 괄호가 쇼진의 창 뒤에 있어 푸른 파수꾼은 그 칸의 대안이다. 세트: 워모그의 갑옷에 덤불 조끼, 정령의 형상, 가고일 돌갑옷, 굳건한 심장 중 2개. 저장된 탱커 칸은 워모그와 가고일 두 개라서, 가고일 칸만 그 셋으로 바꾼다. 세 번째 탱커 아이템은 요구하지 않는다.",
    carry: [{ insteadOf: "DA_SpearOfShojin", accept: ["DA_BlueBuff"] }],
    tank: [{ insteadOf: "DA_GargoyleStoneplate", accept: ["DA_BrambleVest", "DA_SpiritVisage", "DA_SteadfastHeart"] }],
  },
];

export function altPlan(compId: string): AltPlan | null {
  return ALT_PLANS.find((row) => row.compId === compId) ?? null;
}

export function carrySwaps(compId: string): readonly ItemSwap[] {
  return altPlan(compId)?.carry ?? [];
}

export function tankSwaps(compId: string): readonly ItemSwap[] {
  return altPlan(compId)?.tank ?? [];
}

export function altsFor(compId: string, itemId: string, kind: "carry" | "tank"): readonly string[] {
  const rows = kind === "carry" ? carrySwaps(compId) : tankSwaps(compId);
  return rows.find((row) => row.insteadOf === itemId)?.accept ?? [];
}
