/**
 * Set 18 numbers read 2026-12-01 KST from public pages.
 * The shop simulation uses these tables and no others.
 * A rate that was not on the page is not filled in here.
 */

export const ODDS_READ = { readOn: "2026-12-01", zone: "KST" } as const;

export const ODDS_SOURCES = [
  {
    id: "shop",
    name: "Shop odds and pool",
    url: "https://topmeta.gg/en/tables/shop-odds/",
    note: "Set 18. Level odds, 2 gold reroll, 5 slots, free shop each round, start at level 2, XP, pool 30/25/18/10/9 and 14/13/14/14/10.",
  },
  {
    id: "shop-187",
    name: "Little Buddy Bot shop odds",
    url: "https://www.littlebuddybot.com/en/shop-odds/",
    note: "Patch 18.7. Same pool and the same odds from level 3 up, including level 7 at 16/30/43/10/1.",
  },
  {
    id: "rules",
    name: "TFT Codex rules",
    url: "https://tftcodex.com/tools/rules.html",
    note: "Patch 18.3 game files, page dated 25 Sep 2026. XP per level, sell values, round types, augment tier patterns, encounter weights.",
  },
  {
    id: "gold",
    name: "OP.GG gold and XP",
    url: "https://op.gg/tft/game-guide/gold-xp",
    note: "Set 18. Base gold by round, +1 for a win, interest, and the same streak table.",
  },
  {
    id: "carousel",
    name: "Little Buddy Bot carousel",
    url: "https://www.littlebuddybot.com/en/carousel-odds/",
    note: "Patch 18.7. Stage 2/3/4 item layouts: 82% every component, 15% every component plus Pan/Spat, 3% random component plus Pan/Spat.",
  },
  {
    id: "loot",
    name: "Little Buddy Bot loot",
    url: "https://www.littlebuddybot.com/en/loot-distribution/",
    note: "Patch 18.7. Packages read 2026-12-03 KST. Orb icons re-read 2026-12-04 KST. A full clear rolls that stage's package. Random components come from the eight-piece pool. Orb gold is the printed count on the loot-orb page. A component anvil on that page offers 4 of those components and keeps 1. A finished-item anvil offers 4 completed items and keeps 1. A unit icon is a random champion of that cost. A row that names Spatula or Frying Pan grants that item. An artifact anvil is named on the prismatic rows; the page does not list the artifacts, so none are invented.",
  },
  {
    id: "portals",
    name: "tactics.tools encounters",
    url: "https://tactics.tools/info/portals",
    note: "The visible list summed to 79% and left out encounters the Codex file lists. Weights are not taken from this page.",
  },
  {
    id: "augments",
    name: "tactics.tools augment text",
    url: "https://tactics.tools/info/augments",
    note: "Full Silver, Gold, and Prismatic lists read 2026-12-04 KST. The page does not print a per-augment offer rate, so a round draws 3 distinct augments of the rolled tier with equal weight. Only a component, completed item, or anvil with published contents is granted. Emblems, reforgers, radiant items, and artifact anvils are not.",
  },
] as const;

/** Percent per shop slot. Level 7 is the patch 18.7 row, 16/30/43/10/1. */
export const SHOP_ODDS_18: Readonly<Record<number, readonly [number, number, number, number, number]>> = {
  1: [100, 0, 0, 0, 0],
  2: [100, 0, 0, 0, 0],
  3: [75, 25, 0, 0, 0],
  4: [55, 30, 15, 0, 0],
  5: [45, 33, 20, 2, 0],
  6: [30, 40, 25, 5, 0],
  7: [16, 30, 43, 10, 1],
  8: [15, 20, 32, 30, 3],
  9: [10, 17, 25, 33, 15],
  10: [5, 10, 20, 40, 25],
};

export const POOL_COPIES_18: Readonly<Record<number, number>> = { 1: 30, 2: 25, 3: 18, 4: 10, 5: 9 };
export const POOL_CHAMPIONS_18: Readonly<Record<number, number>> = { 1: 14, 2: 13, 3: 14, 4: 14, 5: 10 };

export const REROLL_GOLD = 2;
export const SHOP_SLOTS_18 = 5;
export const XP_PER_ROUND = 2;
export const XP_BUY_GOLD = 4;
export const XP_BUY_AMOUNT = 4;
export const START_LEVEL = 2;

/** XP to reach this level from the one before it, starting at level 2. */
export const XP_TO_REACH: Readonly<Record<number, number>> = {
  3: 2,
  4: 6,
  5: 10,
  6: 20,
  7: 36,
  8: 56,
  9: 68,
  10: 68,
};

/** Base gold. 1-1 is not on the OP.GG table. 2-2 onward is 5. */
export function baseGold(stage: number, round: number): number {
  if (stage === 1 && round === 2) return 2;
  if (stage === 1 && round === 3) return 2;
  if (stage === 1 && round === 4) return 3;
  if (stage === 2 && round === 1) return 4;
  if (stage === 1 && round === 1) return 0;
  return 5;
}

export const WIN_GOLD = 1;

export function interestGold(held: number): number {
  if (held >= 50) return 5;
  if (held >= 40) return 4;
  if (held >= 30) return 3;
  if (held >= 20) return 2;
  if (held >= 10) return 1;
  return 0;
}

/** Same bonus for a win streak or a loss streak. */
export function streakGold(length: number): number {
  if (length >= 6) return 3;
  if (length >= 5) return 2;
  if (length >= 2) return 1;
  return 0;
}

/** Sell price by cost and star. */
export const SELL_GOLD: Readonly<Record<number, readonly [number, number, number, number]>> = {
  1: [0, 1, 3, 9],
  2: [0, 2, 5, 17],
  3: [0, 3, 8, 26],
  4: [0, 4, 11, 35],
  5: [0, 5, 14, 44],
};

export type RoundKind = "encounter" | "intro" | "augment" | "combat" | "carousel" | "creep";

const STAGE_1: readonly RoundKind[] = ["encounter", "intro", "intro", "intro"];
const STAGE_2: readonly RoundKind[] = ["augment", "combat", "combat", "carousel", "combat", "combat", "creep"];
const STAGE_3: readonly RoundKind[] = ["combat", "augment", "combat", "carousel", "combat", "combat", "creep"];
const STAGE_4: readonly RoundKind[] = ["combat", "augment", "combat", "carousel", "combat", "combat", "creep"];
const STAGE_LATER: readonly RoundKind[] = ["combat", "combat", "combat", "carousel", "combat", "combat", "creep"];

export type RoundStep = { stage: number; round: number; id: string; kind: RoundKind };

export function roundList(): readonly RoundStep[] {
  const steps: RoundStep[] = [];
  const push = (stage: number, kinds: readonly RoundKind[]) => {
    kinds.forEach((kind, index) => {
      const round = index + 1;
      steps.push({ stage, round, id: `${stage}-${round}`, kind });
    });
  };
  push(1, STAGE_1);
  push(2, STAGE_2);
  push(3, STAGE_3);
  push(4, STAGE_4);
  push(5, STAGE_LATER);
  push(6, STAGE_LATER);
  push(7, STAGE_LATER);
  return steps;
}

export type AugmentTier = "Silver" | "Gold" | "Prismatic";

/** The 18 patterns on the Codex page. Weights are the published shares times 10. */
export const AUGMENT_PATTERNS: readonly { tiers: readonly [AugmentTier, AugmentTier, AugmentTier]; weight: number }[] = [
  { tiers: ["Gold", "Gold", "Gold"], weight: 202 },
  { tiers: ["Gold", "Silver", "Gold"], weight: 165 },
  { tiers: ["Gold", "Gold", "Prismatic"], weight: 110 },
  { tiers: ["Silver", "Gold", "Gold"], weight: 110 },
  { tiers: ["Gold", "Prismatic", "Gold"], weight: 92 },
  { tiers: ["Gold", "Prismatic", "Silver"], weight: 55 },
  { tiers: ["Silver", "Gold", "Prismatic"], weight: 46 },
  { tiers: ["Silver", "Silver", "Gold"], weight: 46 },
  { tiers: ["Silver", "Silver", "Prismatic"], weight: 46 },
  { tiers: ["Prismatic", "Silver", "Gold"], weight: 37 },
  { tiers: ["Gold", "Silver", "Prismatic"], weight: 18 },
  { tiers: ["Prismatic", "Gold", "Gold"], weight: 18 },
  { tiers: ["Gold", "Prismatic", "Prismatic"], weight: 9 },
  { tiers: ["Prismatic", "Gold", "Prismatic"], weight: 9 },
  { tiers: ["Prismatic", "Prismatic", "Gold"], weight: 9 },
  { tiers: ["Prismatic", "Prismatic", "Prismatic"], weight: 9 },
  { tiers: ["Prismatic", "Silver", "Prismatic"], weight: 9 },
  { tiers: ["Silver", "Prismatic", "Prismatic"], weight: 9 },
];

export type EncounterDef = { id: string; name: string; weight: number; kind: "units" | "cheaper" | "tier" | "none" };

/**
 * Codex encounter weights. They sum to 103 because the page rounds each share.
 * The draw uses these weights, not a rescaled percent that the page did not print.
 */
export const ENCOUNTERS: readonly EncounterDef[] = [
  { id: "two-cost", name: "2 Cost Start", weight: 7, kind: "units" },
  { id: "completed-anvil", name: "Completed Item Anvil", weight: 7, kind: "none" },
  { id: "component-anvils", name: "Component Anvils", weight: 7, kind: "none" },
  { id: "final-showdown", name: "Final Showdown", weight: 7, kind: "none" },
  { id: "golden-gala", name: "Golden Gala", weight: 7, kind: "tier" },
  { id: "howling", name: "Howling Abyss", weight: 7, kind: "units" },
  { id: "upgraded", name: "Upgraded Start", weight: 7, kind: "none" },
  { id: "three-cost", name: "3 Cost Start", weight: 6, kind: "units" },
  { id: "cheaper", name: "Cheaper Levels", weight: 5, kind: "cheaper" },
  { id: "gold-sub", name: "Gold Subscription", weight: 5, kind: "none" },
  { id: "golden-finale", name: "Golden Finale", weight: 5, kind: "tier" },
  { id: "golden-prelude", name: "Golden Prelude", weight: 5, kind: "tier" },
  { id: "prismatic-finisher", name: "Prismatic Finisher", weight: 5, kind: "tier" },
  { id: "prismatic-opener", name: "Prismatic Opener", weight: 5, kind: "tier" },
  { id: "scouting", name: "Scouting Party", weight: 5, kind: "none" },
  { id: "item-forge", name: "Item Forge", weight: 3, kind: "none" },
  { id: "none", name: "No Encounter", weight: 3, kind: "none" },
  { id: "reroll-sub", name: "Reroll Subscription", weight: 3, kind: "none" },
  { id: "emblems", name: "Emblem Ensemble", weight: 2, kind: "none" },
  { id: "prismatic-party", name: "Prismatic Party", weight: 2, kind: "tier" },
];

/** Stage 2/3/4 carousel. Choice rows let the path pick one component. */
export const CAROUSEL_STAGE_2_TO_4 = [
  { weight: 82, grant: "choose" },
  { weight: 15, grant: "choose" },
  { weight: 3, grant: "random" },
] as const;

/**
 * Creep loot read 2026-12-03 KST.
 * Packages: https://www.littlebuddybot.com/en/loot-distribution/ (patch 18.7, page updated 26 August 2026).
 * Orb gold: https://www.littlebuddybot.com/en/loot-orbs/ (same patch and update date).
 * Component pool: https://www.tftclimb.com/en/tools/tft-item-drop-odds (page labeled Set 19 on that read; the eight-piece pool rule).
 * Stage 5+ clear: https://www.tftclimb.com/en/cheatsheet/tft-loot-distribution (gray orb, blue orb, and a finished-item anvil on a win).
 * Weights are the printed percents times 100. Stage 3 sums to 100.25 and stage 4 to 101.03, so those weights are not rescaled.
 * Stage 4's printed component count includes one component anvil. The count here is the random components only, and each stage 4 row also grants that anvil.
 * Orb rows keep the printed weight. A unit icon is that many champions of that cost. An anvil icon is that anvil. Rows that do not show one do not grant one.
 * Named orb icons re-read 2026-12-04 KST from the loot-orb page (page updated 26 August 2026).
 * Prismatic 15% with two artifact anvils, and prismatic 10% with one, are the only artifact-anvil rows.
 * The same page names Frying Pan on one prismatic 15% row and Spatula on the next. The spat-or-pan icon does not name which item, so those rows grant neither.
 * The artifact anvil's offer list is not on that page. Community Dragon's TFTSet18 record TFT_Assist_ItemArmoryOrnn, read the same day, is named Artifact Anvil and has an empty composition. No artifact is invented.
 */
export const LOOT_READ = { readOn: "2026-12-03", zone: "KST" } as const;

/** Orb icon names read 2026-12-04 KST. The artifact offer list was not on the page. */
export const ORB_NAMED_READ = {
  readOn: "2026-12-04",
  zone: "KST",
  url: "https://www.littlebuddybot.com/en/loot-orbs/",
  gameDataUrl: "https://raw.communitydragon.org/latest/cdragon/tft/en_us.json",
} as const;

/** Empty because no published artifact set was found. An artifact anvil grants nothing from this list. */
export const ARTIFACT_IDS: readonly string[] = [];

export const SPATULA_ID = "DA_Component_Spatula";
export const FRYING_PAN_ID = "DA_Component_FryingPan";

export const CREEP_LOOT_URLS = {
  packages: "https://www.littlebuddybot.com/en/loot-distribution/",
  orbs: "https://www.littlebuddybot.com/en/loot-orbs/",
  pool: "https://www.tftclimb.com/en/tools/tft-item-drop-odds",
  stage5: "https://www.tftclimb.com/en/cheatsheet/tft-loot-distribution",
} as const;

export type CreepOrb = "silver" | "blue" | "gold" | "prism";

export type CreepPackage = {
  weight: number;
  components: number;
  orbs: readonly CreepOrb[];
  /** Component anvils the stage row names. Stage 4 names one on every row. */
  componentAnvils: number;
};

export type OrbGrant = {
  weight: number;
  gold: number;
  gloves: boolean;
  /** One champion per entry, of that cost. Empty when the row has no unit icon. */
  champions: readonly number[];
  componentAnvils: number;
  completedAnvils: number;
  /** Artifact anvils the row names. The offer list is unpublished, so the grant is empty. */
  artifactAnvils: number;
  /** Rows whose icon is named Spatula. */
  spatulas: number;
  /** Rows whose icon is named Frying Pan. */
  pans: number;
  /**
   * Reforgers attached to a row a second table names.
   * Little Buddy Bot does not name the icon. The weight and the gold stay that page's row.
   * Read 2026-12-05 KST from https://tftips.app/en/tables/orb.
   * Zero when that row is not a reforger row.
   */
  reforgers: number;
  /** Magnetic removers attached the same way. Zero when the row is not a remover row. */
  removers: number;
};

const pack = (weight: number, components: number, orbs: readonly CreepOrb[], componentAnvils = 0): CreepPackage => ({
  weight,
  components,
  orbs,
  componentAnvils,
});

const orb = (
  weight: number,
  gold: number,
  extra?: {
    gloves?: boolean;
    champions?: readonly number[];
    componentAnvils?: number;
    completedAnvils?: number;
    artifactAnvils?: number;
    spatulas?: number;
    pans?: number;
    reforgers?: number;
    removers?: number;
  },
): OrbGrant => ({
  weight,
  gold,
  gloves: extra?.gloves ?? false,
  champions: extra?.champions ?? [],
  componentAnvils: extra?.componentAnvils ?? 0,
  completedAnvils: extra?.completedAnvils ?? 0,
  artifactAnvils: extra?.artifactAnvils ?? 0,
  spatulas: extra?.spatulas ?? 0,
  pans: extra?.pans ?? 0,
  reforgers: extra?.reforgers ?? 0,
  removers: extra?.removers ?? 0,
});

/** One package for the stage. Stage 1 is the 1-2 through 1-4 clear, not one package per minion round. */
export const CREEP_PACKAGES: Readonly<Record<number, readonly CreepPackage[]>> = {
  1: [
    pack(3500, 3, ["silver", "silver", "silver"]),
    pack(3500, 3, ["blue"]),
    pack(800, 2, ["silver", "silver", "silver", "blue"]),
    pack(800, 2, ["blue", "blue"]),
    pack(300, 5, ["silver", "silver", "silver"]),
    pack(300, 5, ["blue"]),
    pack(300, 4, ["blue"]),
    pack(200, 3, ["blue", "blue"]),
    pack(200, 1, ["silver", "silver", "silver", "blue", "blue"]),
    pack(100, 3, ["silver", "silver", "silver", "silver", "silver"]),
  ],
  2: [
    pack(2000, 3, ["silver"]),
    pack(1700, 2, ["silver"]),
    pack(1700, 2, ["blue"]),
    pack(1500, 3, ["blue"]),
    pack(1300, 2, ["silver", "silver"]),
    pack(500, 3, ["silver", "silver", "silver"]),
    pack(400, 2, ["silver", "gold"]),
    pack(400, 2, ["silver", "blue"]),
    pack(400, 2, ["blue", "blue"]),
    pack(100, 2, ["blue", "gold"]),
  ],
  3: [
    pack(2000, 4, ["silver"]),
    pack(2000, 4, ["silver", "silver"]),
    pack(1700, 3, ["silver", "blue"]),
    pack(1300, 3, ["silver", "silver", "silver"]),
    pack(1300, 3, ["blue", "blue"]),
    pack(500, 4, ["blue"]),
    pack(400, 5, ["silver"]),
    pack(300, 3, ["silver", "gold"]),
    pack(200, 3, ["silver", "prism"]),
    pack(200, 2, ["blue", "blue"]),
    pack(100, 3, ["blue", "gold"]),
    pack(25, 4, ["silver", "gold"]),
  ],
  4: [
    pack(1800, 2, ["silver", "silver"], 1),
    pack(1800, 2, ["silver", "blue"], 1),
    pack(1800, 2, ["silver", "silver", "blue"], 1),
    pack(1500, 3, ["silver"], 1),
    pack(1300, 2, ["silver", "silver", "silver"], 1),
    pack(500, 4, ["silver"], 1),
    pack(400, 3, ["silver", "blue"], 1),
    pack(400, 2, ["silver", "gold"], 1),
    pack(300, 1, ["blue", "blue"], 1),
    pack(200, 1, ["silver", "silver", "prism"], 1),
    pack(100, 2, ["blue", "blue", "gold"], 1),
    pack(3, 1, ["gold", "prism"], 1),
  ],
};

/** Stage 5+ full clear. The cheatsheet names a gray orb, a blue orb, and one finished-item anvil on a win. */
export const STAGE5_CLEAR = { orbs: ["silver", "blue"] as const, completedAnvils: 1 };

/**
 * Consumables on the existing Little Buddy Bot rows. Weights, gold, and champions are unchanged.
 * Read 2026-12-05 KST from https://tftips.app/en/tables/orb.
 * Gray and blue rows match that table's gold: 2 gold is a reforger or a remover, 6 gold and 8 gold are reforgers.
 * The 1% row with no gold stays a duplicator and grants neither.
 * Gold stage 2's 4-gold row and gold stage 4's 1-gold component-anvil row are the spat-or-pan rows on that table.
 * The icon still does not name spat versus pan, so those rows gain a reforger and still grant neither item.
 * Prismatic spat and pan rows gain a reforger because Riot 14.23 says an orb that contains one also contains a reforger:
 * https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-14-23-notes/
 * The other prismatic remover rows are the TFTips labels (2 artifact anvils, the lone component anvil, and 25 gold plus an artifact anvil).
 * That page also names a masterwork on the component-anvil row. No masterwork list is published here, so none is granted.
 * TFTips prints 5.3 where this table already uses weight 5. The weight stays 5.
 */
export const CONSUMABLE_READ = {
  readOn: "2026-12-05",
  zone: "KST",
  url: "https://tftips.app/en/tables/orb",
  reforgerUrl: "https://wiki.leagueoflegends.com/en-us/TFT:Reforger",
  removerUrl: "https://wiki.leagueoflegends.com/en-us/TFT:Magnetic_Remover",
  patchUrl: "https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-14-23-notes/",
} as const;

/**
 * Item bench, not the champion bench.
 * Riot patch 14.23 (2024-11-19), read 2026-12-05 KST: "Hold up to 20 items/consumables."
 * The same note says consumables stack. Identical components are counted as one stack here.
 * That stacking is an assumption: the note says consumables stack and does not say components do.
 */
export const ITEM_BENCH = 20;

export const ORB_GRANTS: Readonly<Record<string, readonly OrbGrant[]>> = {
  "silver-1": [
    orb(48, 0, { champions: [1, 1] }),
    orb(47, 0, { champions: [2] }),
    orb(3, 2, { reforgers: 1 }),
    orb(1, 2, { removers: 1 }),
    orb(1, 0),
  ],
  "silver-3": [
    orb(49, 0, { champions: [3] }),
    orb(46, 1, { champions: [2] }),
    orb(3, 3, { reforgers: 1 }),
    orb(1, 3, { removers: 1 }),
    orb(1, 0),
  ],
  "blue-1": [
    orb(33, 0, { champions: [3, 3] }),
    orb(31, 3, { champions: [3] }),
    orb(31, 0, { champions: [2, 2, 2] }),
    orb(2, 0, { champions: [2, 2] }),
    orb(2, 6, { reforgers: 1 }),
    orb(1, 0, { champions: [3] }),
  ],
  "blue-4": [orb(49, 4, { champions: [4] }), orb(47, 2, { champions: [3, 3] }), orb(3, 8, { reforgers: 1 }), orb(1, 3)],
  "gold-2": [
    orb(20, 15),
    orb(18, 0, { completedAnvils: 1 }),
    orb(15, 4, { reforgers: 1 }),
    orb(15, 6, { champions: [4, 4] }),
    orb(13, 2, { champions: [3] }),
    orb(10, 1, { gloves: true }),
    orb(3, 6),
    orb(3, 2),
    orb(3, 5, { champions: [3] }),
  ],
  "gold-4": [
    orb(21, 13, { champions: [5] }),
    orb(21, 2, { componentAnvils: 2 }),
    orb(16, 10, { champions: [4, 4] }),
    orb(16, 2, { completedAnvils: 1 }),
    orb(11, 3, { gloves: true }),
    orb(5, 8),
    orb(5, 7, { champions: [5, 5] }),
    orb(5, 1, { componentAnvils: 1, reforgers: 1 }),
  ],
  prism: [
    orb(15, 0, { artifactAnvils: 2, removers: 1 }),
    orb(15, 0, { componentAnvils: 1, removers: 1 }),
    orb(15, 24),
    orb(15, 10),
    orb(15, 18, { componentAnvils: 1, completedAnvils: 1, pans: 1, reforgers: 1 }),
    orb(15, 18, { componentAnvils: 1, completedAnvils: 1, spatulas: 1, reforgers: 1 }),
    orb(10, 25, { artifactAnvils: 1, removers: 1 }),
  ],
};

export function orbTable(stage: number, color: CreepOrb): readonly OrbGrant[] {
  if (color === "silver") return ORB_GRANTS[stage <= 2 ? "silver-1" : "silver-3"] ?? [];
  if (color === "blue") return ORB_GRANTS[stage <= 3 ? "blue-1" : "blue-4"] ?? [];
  if (color === "gold") return ORB_GRANTS[stage <= 3 ? "gold-2" : "gold-4"] ?? [];
  return ORB_GRANTS.prism ?? [];
}

export const OMITTED = [
  { id: "spells", name: "주문(Wisp)의 종류별 확률, 가격, 효과" },
  {
    id: "creep-orb-rest",
    name: "크립 구슬의 복사기, 빛나는 상자, 대장장이 아이템, 그리고 스패튤라와 뒤집개 중 어느 쪽인지 적지 않은 아이콘. 재조합기와 제거기는 2026-12-05 KST에 읽은 TFTips 줄에만 붙인다",
  },
  {
    id: "artifact-set",
    name: "유물 모루의 유물 목록. 2026-12-04 KST에 읽은 https://www.littlebuddybot.com/en/loot-orbs/ 와 Community Dragon의 모루 항목에 그 목록이 없어 유물을 만들지 않는다",
  },
  { id: "augment-rate", name: "등급 안에서 특정 증강이 나오는 확률. 2026-12-04 KST에 읽은 tactics.tools 목록을 균등으로 3장 뽑고, 아이템을 주는 문장만 받는다" },
  { id: "anvil", name: "대장간 조우와 상징 조우. 완성 모루 조우와 재료 모루 조우는 2026-12-04 KST에 읽은 Codex 문장대로 1장과 2장을 준다. 대장간과 상징은 내용이 불명확해 넣지 않는다" },
  { id: "gold-sub", name: "골드 구독이 주는 골드의 양" },
  { id: "reroll-sub", name: "리롤 구독이 주는 리롤 수" },
  { id: "upgraded", name: "업그레이드 시작의 2성 기물 비용" },
  { id: "emblem-roll", name: "무작위 상징이 어떤 상징인지" },
  { id: "showdown", name: "최종 결전 70골드. 상위 2명에게만 가고, 등수는 전투를 굴리지 않아 모른다" },
  { id: "carousel-late", name: "5단계 이후 돌림판의 완성 아이템 종류" },
  { id: "spat", name: "돌림판의 팬과 스패튤라 종류" },
  { id: "contest", name: "다른 플레이어가 들고 있는 기물 장수" },
  { id: "bench", name: "기물 대기석 칸 수. 아이템 대기석은 패치 14.23의 20칸을 쓴다" },
  { id: "start-gold", name: "시작 골드" },
  { id: "round-1-1", name: "1-1 기본 골드. 읽은 라운드 표에 없다" },
  { id: "riftbeast-shop", name: "협곡야수 단계가 다음 상점을 협곡야수로 바꾸는 규칙" },
  { id: "unit-slots", name: "기물 하나가 차지하는 보드 칸 수" },
  { id: "player-hp", name: "체력과 전투 피해. 그 단계 전에 탈락하는지는 넣지 않는다" },
] as const;

/** Guide pages read 2026-12-02 KST. The comp is complete at this stage, not at 7-7. */
export const GUIDE_READ = { readOn: "2026-12-02", zone: "KST" } as const;

export type GuideFinish = {
  compId: string;
  stage: "4-2" | "5-1";
  level: number;
  /** Copies of the comp carry required on the deadline board. 3 is a 2-star. */
  carryCopies: number;
  /** Gold still held at the end of the deadline round. Blitz stabilize keeps 20. */
  minGold: number;
  url: string;
  text: string;
  /** When the guide page was read. Set 18 paths use GUIDE_READ. */
  readOn?: string;
};

export const GUIDE_FINISHES: readonly GuideFinish[] = [
  {
    compId: "da-brambleback18-12222be6",
    stage: "4-2",
    level: 8,
    carryCopies: 3,
    minGold: 0,
    url: "https://hexcomps.com/ko/comps/riftbeast-brambleback",
    text: "4-2에 8레벨과 2성 덩굴정령",
  },
  {
    compId: "da-18-ahri-21947260",
    stage: "4-2",
    level: 8,
    carryCopies: 1,
    minGold: 0,
    url: "https://hexcomps.com/ko/comps/spellweaver-ahri-zyra",
    text: "4-2에 8레벨과 아리",
  },
  {
    compId: "da-18-alune",
    stage: "5-1",
    level: 9,
    carryCopies: 1,
    minGold: 20,
    url: "https://blitz.gg/ko/tft/comps/c_26dtcqqd",
    text: "5-1에 9레벨, 알룬, 20골드 이상",
  },
];
