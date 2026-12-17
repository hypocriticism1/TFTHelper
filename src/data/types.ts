export type Star = 1 | 2 | 3;

export type Pattern = "reroll" | "item-holder";

export type TraitDef = {
  id: string;
  name: string;
  breakpoints: number[];
};

export type Champion = {
  id: string;
  name: string;
  cost: 1 | 2 | 3 | 4 | 5;
  /** Published shop purchase gold when higher than tier `cost` (e.g. Set 19 7-gold unlock finishers). */
  shopGold?: number;
  traits: string[];
  icon: string;
};

export type ItemKind = "component" | "completed";

export type ItemDef = {
  id: string;
  name: string;
  kind: ItemKind;
  icon: string;
  recipe?: readonly [string, string];
};

export type EmblemLine = {
  itemId: string;
  games: number;
  avgPlace: number;
};

export type EmblemDef = {
  id: string;
  name: string;
  icon: string;
  games: number;
  avgPlace: number;
  /** Emblem-tab board for this emblem. Absent when that tab had no such board. */
  compId?: string;
};

export type Comp = {
  id: string;
  name: string;
  pattern: Pattern;
  targetLevel: number;
  spikeLevel: number;
  avgPlace: number;
  games: number;
  units: readonly string[];
  carryId: string;
  threeStar: readonly string[];
  carryItems: readonly string[];
  tankId: string;
  tankItems: readonly string[];
  /** Emblem-tab board from the team-comp page. Present only on that specialized deck. */
  emblems?: readonly EmblemLine[];
};

export type StageId = "2-1" | "3-2" | "4-1" | "4-2" | "5-1";

export type UnitInstance = {
  uid: string;
  championId: string;
  stars: Star;
};

export type Zone = "board" | "bench";
