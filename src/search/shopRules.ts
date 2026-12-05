/** Component and completed anvils each draw this many offers. */
export const ANVIL_OFFERS = 4;

/** 4-2 augment, 4-3 combat, 4-4 carousel, 4-5 combat. Later creeps stay on the old pick. */
export const JHIN_PART_ROUNDS = new Set(["4-2", "4-3", "4-4", "4-5"]);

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
  /** A guide-named substitute can fill the stored slot it replaces. Off keeps the stored lists. */
  altItems: boolean;
  /**
   * While the stored finish is not ready, an item augment that gives a missing core or tank
   * component outranks a completed-item grant. The three offers are still an even draw.
   * Tune 400 did not raise item hits (560 vs 562) and lowered unit hits, so the default is off.
   * On is the rank above. Off keeps the previous rank, which prefers a completed anvil.
   */
  focusComponents: boolean;
  /**
   * Do not combine a fallback while that craft spends a component an unfinished core or
   * stored tank item still needs. Off combines the first payable stored item.
   * Classical Jhin stays out of this rule unless jhinCraftSave is on.
   */
  craftSave: boolean;
  /**
   * Classical Jhin also keeps components for unfinished BIS items.
   * On is the default. The 5-1 holdout (seeds 0–2999, contest off) moved his item hits
   * from 2317 to 2664 and strict hits from 1322 to 2309, with the unit hits unchanged.
   * Off is the old skip. Both tune halves lost item hits under the guide-stage gate.
   */
  jhinCraftSave: boolean;
  /**
   * Carousel 82/15 picks the BIS component the bag is shortest on, carry and tank together.
   * Tune 400 raised every deck's item hits, so the default is on.
   * Off keeps core-first: a missing carry component before a tank component.
   */
  gapCarousel: boolean;
  /**
   * A reforger turns a junk completed item into another completed item, and a surplus
   * component into another component. Off never grants or uses one.
   */
  itemReforge: boolean;
  /**
   * A magnetic remover moves stored items off a temporary holder onto the final carry and tank.
   * Off keeps the shared item pool, which is PR #8.
   */
  itemRemover: boolean;
  /**
   * Component and completed anvils stay closed until the next carousel or creep is in the bag.
   * Off opens them on receipt, which is PR #8.
   */
  holdAnvil: boolean;
  /**
   * Item and strict gates are scored at 5-1 for every deck, apart from the unit gate.
   * The trial keeps playing through 5-1 after the deck's own unit round.
   * Off scores them at that deck's guide stage and stops there, which is PR #8.
   */
  itemAtFiveOne: boolean;
  /**
   * Stored tank items count from the crafted list when the tank is not on the board.
   * Off requires that tank on the field, which is PR #8.
   */
  looseTank: boolean;
  /**
   * On 4-2, 4-3, 4-4, and 4-5, Classical Jhin takes a glove, then a bow, when an
   * unfinished BIS item still needs it. The 4-4 carousel choose is included.
   * A component anvil takes that part only when it is one of the four offers.
   * The 3% carousel row stays a uniform draw, and later creeps stay on the old pick.
   * Off is the default: on the same holdout this pick lowered the 5-1 item rate.
   */
  jhinGloveBow: boolean;
};

export const SHOP_RULES: ShopRules = {
  stagedCraft: true,
  itemGrants: true,
  coreCarousel: true,
  unlockShop: true,
  unlockPath: true,
  hyperpopUnlock: true,
  altItems: true,
  focusComponents: false,
  craftSave: true,
  jhinCraftSave: true,
  gapCarousel: true,
  itemReforge: true,
  itemRemover: true,
  holdAnvil: true,
  itemAtFiveOne: true,
  looseTank: true,
  jhinGloveBow: false,
};

/**
 * Craft-save lowered this deck's item hits on both tune halves (0–199: 31 to 26, 200–399: 26 to 21)
 * under the old guide-stage gate. jhinCraftSave puts him back in, and that flag defaults on
 * after the 5-1 holdout.
 */
export const CRAFT_SAVE_SKIP = new Set(["s19-classical-jhin"]);

export function craftSaveFor(compId: string): boolean {
  if (!SHOP_RULES.craftSave) return false;
  if (compId === "s19-classical-jhin") return SHOP_RULES.jhinCraftSave;
  return !CRAFT_SAVE_SKIP.has(compId);
}

export function setShopRules(next: Partial<ShopRules>): ShopRules {
  if (next.stagedCraft != null) SHOP_RULES.stagedCraft = next.stagedCraft;
  if (next.itemGrants != null) SHOP_RULES.itemGrants = next.itemGrants;
  if (next.coreCarousel != null) SHOP_RULES.coreCarousel = next.coreCarousel;
  if (next.unlockShop != null) SHOP_RULES.unlockShop = next.unlockShop;
  if (next.unlockPath != null) SHOP_RULES.unlockPath = next.unlockPath;
  if (next.hyperpopUnlock != null) SHOP_RULES.hyperpopUnlock = next.hyperpopUnlock;
  if (next.altItems != null) SHOP_RULES.altItems = next.altItems;
  if (next.focusComponents != null) SHOP_RULES.focusComponents = next.focusComponents;
  if (next.craftSave != null) SHOP_RULES.craftSave = next.craftSave;
  if (next.jhinCraftSave != null) SHOP_RULES.jhinCraftSave = next.jhinCraftSave;
  if (next.gapCarousel != null) SHOP_RULES.gapCarousel = next.gapCarousel;
  if (next.itemReforge != null) SHOP_RULES.itemReforge = next.itemReforge;
  if (next.itemRemover != null) SHOP_RULES.itemRemover = next.itemRemover;
  if (next.holdAnvil != null) SHOP_RULES.holdAnvil = next.holdAnvil;
  if (next.itemAtFiveOne != null) SHOP_RULES.itemAtFiveOne = next.itemAtFiveOne;
  if (next.looseTank != null) SHOP_RULES.looseTank = next.looseTank;
  if (next.jhinGloveBow != null) SHOP_RULES.jhinGloveBow = next.jhinGloveBow;
  return { ...SHOP_RULES };
}

/** All three off. This is the behavior from before these rules. */
const PREVIOUS_OFF = {
  stagedCraft: false,
  itemGrants: false,
  coreCarousel: false,
  unlockShop: false,
  unlockPath: false,
  hyperpopUnlock: false,
  altItems: false,
  focusComponents: false,
  craftSave: false,
  jhinCraftSave: false,
  gapCarousel: false,
  itemReforge: false,
  itemRemover: false,
  holdAnvil: false,
  itemAtFiveOne: false,
  looseTank: false,
  jhinGloveBow: false,
} as const;

export function shopRulesOff(): ShopRules {
  return setShopRules(PREVIOUS_OFF);
}

/** Every shipped rule on. focusComponents and the Jhin glove-bow pick stay off. */
export function shopRulesOn(): ShopRules {
  return setShopRules({
    stagedCraft: true,
    itemGrants: true,
    coreCarousel: true,
    unlockShop: true,
    unlockPath: true,
    hyperpopUnlock: true,
    altItems: true,
    focusComponents: false,
    craftSave: true,
    jhinCraftSave: true,
    gapCarousel: true,
    itemReforge: true,
    itemRemover: true,
    holdAnvil: true,
    itemAtFiveOne: true,
    looseTank: true,
    jhinGloveBow: false,
  });
}

export function shopRulesNamed(name: string): ShopRules {
  if (name === "off") return shopRulesOff();
  if (name === "all") return shopRulesOn();
  if (name === "staged") return setShopRules({ ...PREVIOUS_OFF, stagedCraft: true });
  if (name === "items") return setShopRules({ ...PREVIOUS_OFF, itemGrants: true });
  if (name === "carousel") return setShopRules({ ...PREVIOUS_OFF, coreCarousel: true });
  throw new Error(`unknown shop rules ${name}`);
}
