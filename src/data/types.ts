export type TraitId =
  | "blossom"
  | "elderwood"
  | "spellweaver"
  | "rapidfire"
  | "brawler"
  | "defender"
  | "executioner"
  | "inferno";

export type Star = 1 | 2 | 3;

export type TraitDef = {
  id: TraitId;
  name: string;
  breakpoints: number[];
  summary: string;
};

export type Champion = {
  id: string;
  name: string;
  cost: 1 | 2 | 3 | 4 | 5;
  traits: TraitId[];
  /** Real Set 18 traits this subset does not score. */
  extra: string[];
};

export type ItemKind = "component" | "completed" | "emblem";

export type ItemDef = {
  id: string;
  name: string;
  short: string;
  kind: ItemKind;
  recipe?: readonly [string, string];
};

export type Comp = {
  id: string;
  name: string;
  blurb: string;
  carryId: string;
  carryStars: 2 | 3;
  targetLevel: number;
  bis: readonly [string, string, string];
  focusTraits: readonly TraitId[];
  /** Board priority, carry first. */
  priority: readonly string[];
  reroll: boolean;
};

export type UnitInstance = {
  uid: string;
  championId: string;
  stars: Star;
};

export type Zone = "board" | "bench";
