/**
 * The three shop-item rules. Each one stands alone.
 * Off puts that rule back to the stored behavior: slam only when every piece is payable,
 * the highest-cost tank, no augment or encounter anvil, and the previous carousel pick.
 * Defaults are on. Measurement turns them off without editing the rules.
 */
export type ShopRules = {
  /** Craft one payable stored item at a time, and wear tank items on comp.tankId. */
  stagedCraft: boolean;
  /** Grant published item augments and the two weight-7 encounter anvils. */
  itemGrants: boolean;
  /** Carousel 82/15 picks a missing carry-core component before a fallback or tank component. */
  coreCarousel: boolean;
  /** Unlock into the shop pool. Off grants one copy outside the shop, and only when a check exists. */
  unlockShop: boolean;
  /**
   * Trait-round unlocks, buying the guaranteed shop slot, and the Classical opener.
   * Off is the PR #6 unlock shop: per-combat estimates and the old buy checks.
   */
  unlockPath: boolean;
  /**
   * Lulu, Tristana, and Teemo unlock after N player combats with Hyperpop at 2.
   * The Ziggs plan chosen on tune seeds also runs only while this is on.
   * Off is PR #7: those three stay locked, and the Ziggs action list is unchanged.
   */
  hyperpopUnlock: boolean;
};

export const SHOP_RULES: ShopRules = {
  stagedCraft: true,
  itemGrants: true,
  coreCarousel: true,
  unlockShop: true,
  unlockPath: true,
  hyperpopUnlock: true,
};

export function setShopRules(next: Partial<ShopRules>): ShopRules {
  if (next.stagedCraft != null) SHOP_RULES.stagedCraft = next.stagedCraft;
  if (next.itemGrants != null) SHOP_RULES.itemGrants = next.itemGrants;
  if (next.coreCarousel != null) SHOP_RULES.coreCarousel = next.coreCarousel;
  if (next.unlockShop != null) SHOP_RULES.unlockShop = next.unlockShop;
  if (next.unlockPath != null) SHOP_RULES.unlockPath = next.unlockPath;
  if (next.hyperpopUnlock != null) SHOP_RULES.hyperpopUnlock = next.hyperpopUnlock;
  return { ...SHOP_RULES };
}

/** All three off. This is the behavior from before these rules. */
export function shopRulesOff(): ShopRules {
  return setShopRules({ stagedCraft: false, itemGrants: false, coreCarousel: false, unlockShop: false, unlockPath: false, hyperpopUnlock: false });
}

/** All four on. */
export function shopRulesOn(): ShopRules {
  return setShopRules({ stagedCraft: true, itemGrants: true, coreCarousel: true, unlockShop: true, unlockPath: true, hyperpopUnlock: true });
}

export function shopRulesNamed(name: string): ShopRules {
  if (name === "off") return shopRulesOff();
  if (name === "all") return shopRulesOn();
  if (name === "staged") return setShopRules({ stagedCraft: true, itemGrants: false, coreCarousel: false, unlockShop: false, unlockPath: false, hyperpopUnlock: false });
  if (name === "items") return setShopRules({ stagedCraft: false, itemGrants: true, coreCarousel: false, unlockShop: false, unlockPath: false, hyperpopUnlock: false });
  if (name === "carousel") return setShopRules({ stagedCraft: false, itemGrants: false, coreCarousel: true, unlockShop: false, unlockPath: false, hyperpopUnlock: false });
  throw new Error(`unknown shop rules ${name}`);
}
