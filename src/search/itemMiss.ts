/**
 * Why a trial missed the stored item gate. Recording only.
 * The shop trial does not read this classification.
 *
 * One primary cause, in this order:
 * 1. itemsReady and the tank is an unlock unit that is not unlocked, owned, and fielded: unlock-delay.
 * 2. itemsReady otherwise: unit-delay. The lists are finished and the miss is the board, gold, or copies.
 * 3. piece-short. Components received from the eight are fewer than two per slot the grants did not fill.
 * 4. craft-held. The current bag can still pay the whole stored finish, and it was not combined.
 * 5. spent-elsewhere. The components received, plus completed items that did not consume components, could pay the finish, and the current bag cannot.
 * 6. component-missing. The received components cannot pay the stored finish, and the count is not short.
 */

export type ItemMissKind =
  | "unit-delay"
  | "unlock-delay"
  | "craft-held"
  | "spent-elsewhere"
  | "component-missing"
  | "piece-short";

export type ComponentShortfall = { id: string; have: number; need: number };

export type ItemMissInput = {
  itemsReady: boolean;
  /** slamWhenReady on the deadline bag and completed items. */
  bagCanFinish: boolean;
  /** slamWhenReady on every received component and every granted completed item. */
  receiptCanFinish: boolean;
  receivedCount: number;
  /** Carry and tank slots not already filled by a granted completed item. */
  slotsLeft: number;
  unitOk: boolean;
  unlockBlocked: boolean;
  shortComponents: readonly ComponentShortfall[];
  extraCrafts: readonly string[];
};

export type ItemMiss = {
  primary: ItemMissKind;
  unitBlocked: boolean;
  itemsReady: boolean;
  unlockBlocked: boolean;
  pieceShort: boolean;
  bagCanFinish: boolean;
  receiptCanFinish: boolean;
  shortComponents: ComponentShortfall[];
  extraCrafts: string[];
  received: number;
  neededPieces: number;
};

export function classifyItemMiss(input: ItemMissInput): ItemMiss {
  const neededPieces = input.slotsLeft * 2;
  const pieceShort = !input.receiptCanFinish && input.receivedCount < neededPieces;
  let primary: ItemMissKind;
  if (input.itemsReady) primary = input.unlockBlocked ? "unlock-delay" : "unit-delay";
  else if (pieceShort) primary = "piece-short";
  else if (input.bagCanFinish) primary = "craft-held";
  else if (input.receiptCanFinish) primary = "spent-elsewhere";
  else primary = "component-missing";
  return {
    primary,
    unitBlocked: !input.unitOk,
    itemsReady: input.itemsReady,
    unlockBlocked: input.unlockBlocked,
    pieceShort,
    bagCanFinish: input.bagCanFinish,
    receiptCanFinish: input.receiptCanFinish,
    shortComponents: input.shortComponents.map((row) => ({ ...row })),
    extraCrafts: [...input.extraCrafts],
    received: input.receivedCount,
    neededPieces,
  };
}
