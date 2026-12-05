/**
 * Score the eight stored finishes and compare them with the plain public rows.
 *
 *   node --experimental-strip-types scripts/measureCombat.ts --out scripts/results/combat/boards.json
 *
 * The shop is not replayed. Unit and item finish rates are not inputs.
 */
import { writeFileSync } from "node:fs";
import { CHAMPIONS, TRAITS } from "../src/data/catalog.ts";
import { COMBAT_PUBLIC_SOURCE, publicBoard, top4Rate } from "../src/data/combatPublic.ts";
import { TRAIT_SIDE } from "../src/data/snapshot.ts";
import { SET19 } from "../src/data/seasons/set19.ts";
import { UNIT_BODY_SOURCE } from "../src/data/unitBodies.ts";
import {
  COMBAT_DECK_IDS,
  combatSplit,
  completedBoard,
  pairCall,
  searchHpWeight,
  spearman,
  type BoardFeatures,
  type CombatRoster,
} from "../src/search/combatScore.ts";
import { findComp, isSet19 } from "./decks.ts";

function roster(compId: string): CombatRoster {
  if (isSet19(compId)) {
    return { champions: SET19.champions, traits: SET19.traits, traitSide: SET19.traitSide };
  }
  return { champions: CHAMPIONS, traits: TRAITS, traitSide: TRAIT_SIDE };
}

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0) return undefined;
  return process.argv[index + 1];
}

type Scored = {
  compId: string;
  compName: string;
  set: "18" | "19";
  split: "calibration" | "validation";
  features: BoardFeatures;
  public: { games: number; avgPlace: number; top4: number; top4Rate: number; wins: number } | null;
};

const split = combatSplit(COMBAT_DECK_IDS);
const boards: Scored[] = COMBAT_DECK_IDS.map((compId) => {
  const comp = findComp(compId);
  const row = publicBoard(compId);
  return {
    compId,
    compName: comp.name,
    set: isSet19(compId) ? "19" : "18",
    split: split.calibration.includes(compId) ? "calibration" : "validation",
    features: completedBoard(comp, roster(compId)),
    public: row
      ? { games: row.games, avgPlace: row.avgPlace, top4: row.top4, top4Rate: top4Rate(row), wins: row.wins }
      : null,
  };
});

const calibration = boards.filter((board) => board.split === "calibration" && board.features.hp != null && board.features.ad != null && board.public);
const weight = searchHpWeight(calibration.map((board) => ({
  id: board.compId,
  hp: board.features.hp ?? 0,
  ad: board.features.ad ?? 0,
  place: board.public?.avgPlace ?? 0,
})));

function rankAgreement(rows: readonly Scored[], kind: "hp" | "ad", target: "place" | "top4"): { n: number; rho: number | null } {
  const ready = rows.filter((board) => board.public && board.features[kind] != null);
  if (ready.length < 2) return { n: ready.length, rho: null };
  const body = ready.map((board) => board.features[kind] ?? 0);
  const outcome = ready.map((board) => (target === "place" ? -(board.public?.avgPlace ?? 0) : (board.public?.top4Rate ?? 0)));
  return { n: ready.length, rho: spearman(body, outcome) };
}

const groups = {
  calibration: boards.filter((board) => board.split === "calibration"),
  validation: boards.filter((board) => board.split === "validation"),
  both: boards,
};

const agreement = {
  calibration: {
    hpPlace: rankAgreement(groups.calibration, "hp", "place"),
    adPlace: rankAgreement(groups.calibration, "ad", "place"),
    hpTop4: rankAgreement(groups.calibration, "hp", "top4"),
    adTop4: rankAgreement(groups.calibration, "ad", "top4"),
  },
  validation: {
    hpPlace: rankAgreement(groups.validation, "hp", "place"),
    adPlace: rankAgreement(groups.validation, "ad", "place"),
    hpTop4: rankAgreement(groups.validation, "hp", "top4"),
    adTop4: rankAgreement(groups.validation, "ad", "top4"),
  },
  all: {
    hpPlace: rankAgreement(groups.both, "hp", "place"),
    adPlace: rankAgreement(groups.both, "ad", "place"),
    hpTop4: rankAgreement(groups.both, "hp", "top4"),
    adTop4: rankAgreement(groups.both, "ad", "top4"),
  },
};

const pairs = boards.flatMap((left) => boards.filter((right) => right.compId !== left.compId).map((right) => ({
  left: left.compId,
  right: right.compId,
  ...pairCall(left.features, right.features),
})));

const report = {
  generatedAt: new Date().toISOString(),
  sources: { bodies: UNIT_BODY_SOURCE, public: COMBAT_PUBLIC_SOURCE },
  split,
  weights: {
    hpPerAd: weight,
    synergy: null,
    tankDealerRatio: null,
    level: null,
    itemCore: null,
    itemSecondary: null,
    itemWrong: null,
    note: "Synergy, tank ratio, level, and item weights are not searched. Every measured finish is level 8 with five core items and no secondary or wrong item, so those weights are not identified. No head-to-head table was published, so a score gap is not turned into a win rate or a count of units left alive.",
  },
  agreement,
  boards: boards.map((board) => ({
    compId: board.compId,
    compName: board.compName,
    set: board.set,
    split: board.split,
    hp: board.features.hp,
    ad: board.features.ad,
    missingHp: board.features.missingHp,
    missingAd: board.features.missingAd,
    tanks: board.features.tanks,
    dealers: board.features.dealers,
    both: board.features.both,
    unclassified: board.features.unclassified,
    tankDealerRatio: board.features.tankDealerRatio,
    activeTraits: board.features.activeTraits.length,
    level: board.features.level,
    coreItems: board.features.coreItems,
    secondaryItems: board.features.secondaryItems,
    wrongItems: board.features.wrongItems,
    combinedScore: null,
    avgPlace: board.public?.avgPlace ?? null,
    top4Rate: board.public?.top4Rate ?? null,
    games: board.public?.games ?? null,
    wins: board.public?.wins ?? null,
  })),
  pairs,
};

const out = arg("out");
if (out) writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);

for (const board of report.boards) {
  console.log([
    board.compName,
    board.split,
    `hp ${board.hp ?? "—"}`,
    `ad ${board.ad ?? "—"}`,
    `ratio ${board.tankDealerRatio ?? "—"}`,
    `traits ${board.activeTraits}`,
    `items ${board.coreItems}/${board.secondaryItems}/${board.wrongItems}`,
    `place ${board.avgPlace ?? "—"}`,
    `top4 ${board.top4Rate == null ? "—" : board.top4Rate.toFixed(4)}`,
  ].join(" | "));
}
console.log(`weight stored ${weight.stored ?? "—"} bestW ${weight.bestW ?? "—"} rho ${weight.bestRho ?? "—"}`);
console.log(`validation hp/place ${agreement.validation.hpPlace.rho ?? "—"} n ${agreement.validation.hpPlace.n} ad/place ${agreement.validation.adPlace.rho ?? "—"} n ${agreement.validation.adPlace.n}`);
