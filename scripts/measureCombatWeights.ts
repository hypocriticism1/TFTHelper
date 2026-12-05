/**
 * Fit combat weights on the public boards and score the eight stored decks separately.
 *
 *   node --experimental-strip-types scripts/measureCombatWeights.ts --out scripts/results/combat/weights.json
 *
 * The shop is not replayed. The eight decks are not part of the fit.
 */
import { writeFileSync } from "node:fs";
import { CHAMPIONS, TRAITS } from "../src/data/catalog.ts";
import { COMBAT_PUBLIC_SOURCE, publicBoard, top4Rate } from "../src/data/combatPublic.ts";
import { COMBAT_ROWS, COMBAT_ROW_SOURCE } from "../src/data/combatRows.ts";
import { SET19_STATS_SOURCE } from "../src/data/set19Stats.ts";
import { TRAIT_SIDE } from "../src/data/snapshot.ts";
import { SET19 } from "../src/data/seasons/set19.ts";
import { UNIT_BODY_SOURCE } from "../src/data/unitBodies.ts";
import {
  COMBAT_DECK_IDS,
  completedBoard,
  spearman,
  type CombatRoster,
} from "../src/search/combatScore.ts";
import {
  COMBAT_WEIGHT_SEED,
  predictPlace,
  publicPlaceFit,
  roleFeatures,
  unitKey,
  type CombatFeatures,
} from "../src/search/combatWeights.ts";
import { findComp, isSet19 } from "./decks.ts";

function roster(compId: string): CombatRoster {
  if (isSet19(compId)) return { champions: SET19.champions, traits: SET19.traits, traitSide: SET19.traitSide };
  return { champions: CHAMPIONS, traits: TRAITS, traitSide: TRAIT_SIDE };
}

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0) return undefined;
  return process.argv[index + 1];
}

const decks = COMBAT_DECK_IDS.map((compId) => {
  const comp = findComp(compId);
  return { compId, comp, key: unitKey(comp.units) };
});
const publicKeys = new Set(COMBAT_ROWS.map((row) => row.units.map((unit) => unit.id).join("&")));
const fit = publicPlaceFit(decks.map((deck) => deck.key));

const boards = decks.map((deck) => {
  const board = completedBoard(deck.comp, roster(deck.compId));
  const items = [
    { unitId: deck.comp.carryId, itemIds: deck.comp.carryItems },
    { unitId: deck.comp.tankId, itemIds: deck.comp.tankItems },
  ];
  const roles = roleFeatures(deck.comp.units, items);
  const features: CombatFeatures = {
    hp: board.hp,
    ad: board.ad,
    activeTraits: board.activeTraits.length,
    tankDealerRatio: roles.tankDealerRatio,
    itemFit: roles.itemFit,
  };
  const row = publicBoard(deck.compId);
  return {
    compId: deck.compId,
    compName: deck.comp.name,
    set: isSet19(deck.compId) ? "19" : "18",
    hp: features.hp,
    ad: features.ad,
    activeTraits: features.activeTraits,
    tankDealerRatio: features.tankDealerRatio,
    itemFit: features.itemFit,
    missingHp: board.missingHp,
    predictedPlace: predictPlace(fit, features),
    score: (() => {
      const place = predictPlace(fit, features);
      return place == null || fit.intercept == null ? null : fit.intercept - place;
    })(),
    avgPlace: row?.avgPlace ?? null,
    top4Rate: row ? top4Rate(row) : null,
    games: row?.games ?? null,
  };
});

const comparable = boards.filter((board) => board.predictedPlace != null && board.avgPlace != null);
const deckSpearman = spearman(
  comparable.map((board) => board.predictedPlace ?? 0),
  comparable.map((board) => board.avgPlace ?? 0),
);
const deckMae = comparable.length === 0
  ? null
  : comparable.reduce((sum, board) => sum + Math.abs((board.predictedPlace ?? 0) - (board.avgPlace ?? 0)), 0) / comparable.length;

const report = {
  generatedAt: new Date().toISOString(),
  sources: {
    rows: COMBAT_ROW_SOURCE,
    bodies: SET19_STATS_SOURCE,
    storedBodies: UNIT_BODY_SOURCE,
    eightDecks: COMBAT_PUBLIC_SOURCE,
  },
  starFactors: {
    hp: { 1: 1, 2: 1.8, 3: 3.24 },
    ad: { 1: 1, 2: 1.5, 3: 2.25 },
    hpCurve: "https://data.metatft.com/lookups/latest_TFTSet19_tables.json starMultipliers.Health",
    adCurve: "MetaTFT unit panel, 1.5 and 1.5×1.5. The curve table does not publish an attack-damage multiplier. Four-star attack damage is not used.",
  },
  seed: COMBAT_WEIGHT_SEED,
  fit: {
    usable: fit.usable,
    excluded: fit.excluded,
    excludedDecks: decks.filter((deck) => publicKeys.has(deck.key)).map((deck) => deck.compId),
    dropped: fit.dropped,
    calibration: fit.calibration.length,
    validation: fit.validation.length,
    intercept: fit.intercept,
    placePerUnit: fit.placePerUnit,
    scorePerUnit: fit.scorePerUnit,
    validationSpearman: fit.validationSpearman,
    validationMae: fit.validationMae,
    top4: fit.top4,
    winRateCoefficient: fit.winRateCoefficient,
    reason: fit.reason,
  },
  eightDecks: {
    note: "These eight boards were not used to fit the weights. Set 18 units have no set-19 itemization role, so their ratio, item fit, and predicted place stay empty. A board with missing health cannot take a predicted place while the health weight is in the model.",
    spearman: comparable.length >= 2 ? deckSpearman : null,
    mae: deckMae,
    n: comparable.length,
    boards,
  },
  pairs: decks.flatMap((left) => decks.filter((right) => right.compId !== left.compId).map((right) => ({
    left: left.compId,
    right: right.compId,
    winRate: null,
  }))),
};

const out = arg("out");
if (out) writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);

console.log(JSON.stringify({
  usable: fit.usable,
  excluded: fit.excluded,
  dropped: fit.dropped,
  spearman: fit.validationSpearman,
  mae: fit.validationMae,
  place: fit.placePerUnit,
}, null, 2));
for (const board of boards) {
  console.log([
    board.compName,
    `hp ${board.hp ?? "—"}`,
    `ad ${board.ad ?? "—"}`,
    `traits ${board.activeTraits}`,
    `ratio ${board.tankDealerRatio ?? "—"}`,
    `fit ${board.itemFit ?? "—"}`,
    `pred ${board.predictedPlace ?? "—"}`,
    `place ${board.avgPlace ?? "—"}`,
  ].join(" | "));
}
console.log(`eight-deck spearman ${deckSpearman ?? "—"} n ${comparable.length} mae ${deckMae ?? "—"}`);
