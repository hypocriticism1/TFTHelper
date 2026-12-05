/**
 * Refresh src/data/holdoutCards.ts from the committed holdout files.
 *
 *   node --experimental-strip-types scripts/writeHoldoutCards.ts
 *
 * Seven decks copy holdout-horizon.json. Classical Jhin's item columns copy the
 * craft cell in holdout-jhin-parts.json, which is the shipped default
 * (jhinCraftSave on, jhinGloveBow off). His unit hits and median stay on the
 * horizon row after the script checks those unit hits still match.
 * The script refuses to write when SHOP_RULES no longer matches that measurement.
 */
import { writeFileSync } from "node:fs";
import { SHOP_RULES, type ShopRules } from "../src/search/shopRules.ts";

type Hits = { hits: number; n: number };

type HorizonDeck = {
  compId: string;
  trials: number;
  unit: Hits;
  itemAt42: Hits;
  itemAt45: Hits;
  itemAt51: Hits;
  unitRounds: { median: number };
  unitMedianStage: string;
};

type JhinCell = {
  name: string;
  jhinCraftSave: boolean;
  jhinGloveBow: boolean;
  unit: Hits;
  item: Hits;
  itemAt42: Hits;
  itemAt45: Hits;
  itemAt51: Hits;
};

const horizon = (await import("../scripts/results/item-finish/holdout-horizon.json", { with: { type: "json" } })).default as {
  generatedAt: string;
  trials: number;
  contest: boolean;
  ruleFlags: Partial<ShopRules>;
  decks: HorizonDeck[];
};
const parts = (await import("../scripts/results/item-finish/holdout-jhin-parts.json", { with: { type: "json" } })).default as {
  generatedAt: string;
  trials: number;
  seeds: string;
  contest: boolean;
  jhin: JhinCell[];
  otherDecks: { compId: string; sameHits: boolean }[];
};

const JHIN = "s19-classical-jhin";

function sameHits(row: Hits, hits: number, n: number, label: string) {
  if (row.hits !== hits || row.n !== n) throw new Error(`${label} ${row.hits}/${row.n} !== ${hits}/${n}`);
}

if (horizon.trials !== 3000 || parts.trials !== 3000) throw new Error("trials are not 3000");
if (horizon.contest !== false || parts.contest !== false) throw new Error("contest is not off");
if (parts.seeds !== "0-2999") throw new Error(`seeds ${parts.seeds}`);
for (const [key, value] of Object.entries(horizon.ruleFlags)) {
  if (SHOP_RULES[key as keyof ShopRules] !== value) throw new Error(`SHOP_RULES.${key} no longer matches holdout-horizon.json`);
}
if (!SHOP_RULES.jhinCraftSave || SHOP_RULES.jhinGloveBow) {
  throw new Error("cards describe jhinCraftSave on and jhinGloveBow off");
}
const craft = parts.jhin.find((cell) => cell.name === "craft");
const bow = parts.jhin.find((cell) => cell.name === "bow");
if (!craft || !bow) throw new Error("jhin craft and bow cells are missing");
if (!craft.jhinCraftSave || craft.jhinGloveBow) throw new Error("craft cell is not the shipped default");
if (bow.jhinCraftSave || !bow.jhinGloveBow) throw new Error("bow cell is not glove-bow only");
if (!parts.otherDecks.every((row) => row.sameHits)) throw new Error("a non-jhin deck changed under the shipped jhin flags");

const horizonJhin = horizon.decks.find((deck) => deck.compId === JHIN);
if (!horizonJhin) throw new Error("horizon has no jhin");
sameHits(craft.unit, horizonJhin.unit.hits, horizonJhin.unit.n, "jhin unit");
sameHits(craft.item, craft.itemAt51.hits, craft.itemAt51.n, "jhin 5-1 item");
sameHits(bow.item, bow.itemAt51.hits, bow.itemAt51.n, "jhin glove-bow 5-1 item");

type Card = {
  compId: string;
  trials: number;
  unit: Hits;
  unitMedianRound: number;
  unitMedianStage: string;
  itemAt42: Hits;
  itemAt45: Hits;
  itemAt51: Hits;
  source: string;
};

const cards: Card[] = horizon.decks.map((deck) => {
  const same = parts.otherDecks.find((row) => row.compId === deck.compId);
  if (deck.compId === JHIN) {
    return {
      compId: deck.compId,
      trials: deck.trials,
      unit: { hits: deck.unit.hits, n: deck.unit.n },
      unitMedianRound: deck.unitRounds.median,
      unitMedianStage: deck.unitMedianStage,
      itemAt42: { hits: craft.itemAt42.hits, n: craft.itemAt42.n },
      itemAt45: { hits: craft.itemAt45.hits, n: craft.itemAt45.n },
      itemAt51: { hits: craft.itemAt51.hits, n: craft.itemAt51.n },
      source:
        "기물 히트와 중앙 라운드는 scripts/results/item-finish/holdout-horizon.json. 아이템 4-2·4-5·5-1은 scripts/results/item-finish/holdout-jhin-parts.json의 craft 칸이다. 그 칸은 jhinCraftSave만 켠 기본값이다.",
    };
  }
  if (!same?.sameHits) throw new Error(`${deck.compId} is not marked identical in holdout-jhin-parts.json`);
  return {
    compId: deck.compId,
    trials: deck.trials,
    unit: { hits: deck.unit.hits, n: deck.unit.n },
    unitMedianRound: deck.unitRounds.median,
    unitMedianStage: deck.unitMedianStage,
    itemAt42: { hits: deck.itemAt42.hits, n: deck.itemAt42.n },
    itemAt45: { hits: deck.itemAt45.hits, n: deck.itemAt45.n },
    itemAt51: { hits: deck.itemAt51.hits, n: deck.itemAt51.n },
    source:
      "scripts/results/item-finish/holdout-horizon.json. holdout-jhin-parts.json은 jhinCraftSave를 켜고 장갑·곡궁 우선을 끈 재측정에서 이 덱의 히트가 같다고 적는다.",
  };
});

const rules = JSON.stringify(SHOP_RULES, null, 2).replaceAll("\n", "\n  ");
const body = `/**
 * Generated by scripts/writeHoldoutCards.ts. Do not edit by hand.
 * Horizon ${horizon.generatedAt}. Jhin parts ${parts.generatedAt}.
 * 3000 trials, seeds 0-2999, contest off. Wilson intervals are computed at display time.
 */
import type { ShopRules } from "../search/shopRules.ts";

export const HOLDOUT_TRIALS = 3000;
export const HOLDOUT_SEEDS = "0-2999" as const;

export const HOLDOUT_RULES: ShopRules = ${rules};

export type HoldoutHits = { hits: number; n: number };

export type HoldoutCard = {
  compId: string;
  trials: number;
  unit: HoldoutHits;
  /** Rounds from 2-1 among trials that still hold the unit gate at the guide stage. */
  unitMedianRound: number;
  unitMedianStage: string;
  itemAt42: HoldoutHits;
  itemAt45: HoldoutHits;
  itemAt51: HoldoutHits;
  source: string;
};

export const HOLDOUT_CARDS: readonly HoldoutCard[] = ${JSON.stringify(cards, null, 2)};

/** 5-1 item hits when Classical Jhin prefers glove then bow and craft-save is off. Not the default. */
export const JHIN_GLOVE_BOW_ITEM: HoldoutHits = ${JSON.stringify({ hits: bow.item.hits, n: bow.item.n })};

export function holdoutCard(compId: string): HoldoutCard | null {
  return HOLDOUT_CARDS.find((row) => row.compId === compId) ?? null;
}
`;

writeFileSync(new URL("../src/data/holdoutCards.ts", import.meta.url), body);
console.log(`wrote ${cards.length} holdout cards`);
