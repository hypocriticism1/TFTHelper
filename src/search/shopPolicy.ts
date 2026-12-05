import { ENEMY_HOLDS } from "../data/shop.ts";

/**
 * Middle value of the shop panel's labeled what-if (0, 3, 6 other copies).
 * The lobby simulation does not remove this many copies. Other players buy and sell instead.
 * It is not a published count of what other players hold. The omitted list still names that count as unpublished.
 */
export const CONTEST_COPIES = ENEMY_HOLDS[1];

/** Drop up to `copies` of each key. A key that is already empty stays empty. */
export function holdOut(pool: Record<string, number>, keys: readonly string[], copies: number): void {
  const seen = new Set<string>();
  for (const key of keys) {
    if (seen.has(key)) continue;
    seen.add(key);
    const have = pool[key] ?? 0;
    if (have <= 0 || copies <= 0) continue;
    pool[key] = have - Math.min(copies, have);
  }
}

/**
 * Gold a reroll or a shop must leave once the guide level is already reached.
 * Below that level the level itself is still required, so the floor stays 0.
 */
export function protectedGold(level: number, guideLevel: number, minGold: number): number {
  if (level < guideLevel) return 0;
  return Math.max(0, minGold);
}

/**
 * A save round keeps the gold for the next level away from a unit that is not required
 * for the carry, the tank item unit, a missing final unit, or an empty board slot.
 */
export function blocksNextLevel(
  action: string,
  essential: boolean,
  gold: number,
  price: number,
  nextLevelGold: number,
): boolean {
  if (action !== "save" || essential || nextLevelGold <= 0) return false;
  return gold - price < nextLevelGold;
}

/** Copies kept. The carry uses the guide. A stored 3-star core keeps 9. Every other unit keeps a 2-star. */
export function keptCopies(isCarry: boolean, carryCopies: number, threeStar: boolean): number {
  if (isCarry) return carryCopies;
  if (threeStar) return 9;
  return 3;
}

export type FinishScore = {
  itemHits: number;
  unitHits: number;
  /** Median rounds among item finishes. Infinity when none finished. */
  itemRoundsMedian: number;
  itemGoldMean: number;
  itemRerollMean: number;
  /** Used when the item numbers tie, including when neither side finished an item. */
  unitRoundsMedian: number;
  unitGoldMean: number;
  unitRerollMean: number;
};

/**
 * More item finishes, then more unit finishes, then a cheaper finish.
 * Item speed is compared before unit speed. A faster path does not win if it finishes fewer decks.
 */
/**
 * A tune-set improvement has to clear a small bar on that sample.
 * One extra hit is not enough. Both the search half and the confirm half must pass this.
 */
export function acceptFinish(next: FinishScore, prev: FinishScore): boolean {
  const itemGain = next.itemHits - prev.itemHits;
  const unitGain = next.unitHits - prev.unitHits;
  if (itemGain >= 4 && unitGain >= -4) return true;
  if (itemGain >= 0 && unitGain >= 4) return true;
  if (itemGain < 0 || unitGain < -4) return false;
  if (next.itemHits > 0 && prev.itemHits > 0) {
    if (next.itemRoundsMedian > prev.itemRoundsMedian) return false;
    if (prev.itemRoundsMedian - next.itemRoundsMedian >= 1 && next.itemGoldMean <= prev.itemGoldMean + 1) return true;
    if (prev.itemGoldMean - next.itemGoldMean >= 4) return true;
    if (prev.itemRerollMean - next.itemRerollMean >= 1 && next.itemGoldMean <= prev.itemGoldMean + 1) return true;
    return false;
  }
  if (next.unitRoundsMedian > prev.unitRoundsMedian) return false;
  if (prev.unitRoundsMedian - next.unitRoundsMedian >= 1 && next.unitGoldMean <= prev.unitGoldMean + 1) return true;
  if (prev.unitGoldMean - next.unitGoldMean >= 4) return true;
  if (prev.unitRerollMean - next.unitRerollMean >= 1 && next.unitGoldMean <= prev.unitGoldMean + 1) return true;
  return false;
}

export function betterFinish(next: FinishScore, prev: FinishScore): boolean {
  if (next.itemHits !== prev.itemHits) return next.itemHits > prev.itemHits;
  if (next.unitHits !== prev.unitHits) return next.unitHits > prev.unitHits;
  if (next.itemRoundsMedian !== prev.itemRoundsMedian) return next.itemRoundsMedian < prev.itemRoundsMedian;
  if (next.itemGoldMean !== prev.itemGoldMean) return next.itemGoldMean < prev.itemGoldMean;
  if (next.itemRerollMean !== prev.itemRerollMean) return next.itemRerollMean < prev.itemRerollMean;
  if (next.unitRoundsMedian !== prev.unitRoundsMedian) return next.unitRoundsMedian < prev.unitRoundsMedian;
  if (next.unitGoldMean !== prev.unitGoldMean) return next.unitGoldMean < prev.unitGoldMean;
  if (next.unitRerollMean !== prev.unitRerollMean) return next.unitRerollMean < prev.unitRerollMean;
  return false;
}

export type WantInput = {
  shares: boolean;
  have: number;
  cap: number;
  carry: boolean;
  carryCopies: number;
  tank: boolean;
  finalUnit: boolean;
  action: string;
  boardFull: boolean;
  boardStrong: boolean;
};

/**
 * A full strong board stops extra buys.
 * A reroll still buys the carry and the stored tank-item unit. It does not buy other units just to fill a board that is already full.
 */
export function stillWanted(input: WantInput): boolean {
  if (!input.shares || input.have >= input.cap) return false;
  const needCarry = input.carry && input.have < input.carryCopies;
  const needTank = input.tank && input.have < 1;
  const needFinal = input.finalUnit && input.have < 1;
  if (input.boardStrong && input.boardFull && !needCarry && !needTank && !(input.action !== "reroll" && needFinal)) return false;
  return true;
}

/** Units that may spend the gold reserved for the next level. */
export function levelEssential(needCarry: boolean, needTank: boolean, needFinal: boolean, boardFull: boolean, have: number): boolean {
  return needCarry || needTank || needFinal || (!boardFull && have < 1);
}
