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
};

export const SHOP_RULES: ShopRules = {
  stagedCraft: true,
  itemGrants: true,
  coreCarousel: true,
};

export function setShopRules(next: Partial<ShopRules>): ShopRules {
  if (next.stagedCraft != null) SHOP_RULES.stagedCraft = next.stagedCraft;
  if (next.itemGrants != null) SHOP_RULES.itemGrants = next.itemGrants;
  if (next.coreCarousel != null) SHOP_RULES.coreCarousel = next.coreCarousel;
  return { ...SHOP_RULES };
}

/** All three off. This is the behavior from before these rules. */
export function shopRulesOff(): ShopRules {
  return setShopRules({ stagedCraft: false, itemGrants: false, coreCarousel: false });
}

/** All three on. */
export function shopRulesOn(): ShopRules {
  return setShopRules({ stagedCraft: true, itemGrants: true, coreCarousel: true });
}

export function shopRulesNamed(name: string): ShopRules {
  if (name === "off") return shopRulesOff();
  if (name === "all") return shopRulesOn();
  if (name === "staged") return setShopRules({ stagedCraft: true, itemGrants: false, coreCarousel: false });
  if (name === "items") return setShopRules({ stagedCraft: false, itemGrants: true, coreCarousel: false });
  if (name === "carousel") return setShopRules({ stagedCraft: false, itemGrants: false, coreCarousel: true });
  throw new Error(`unknown shop rules ${name}`);
}
