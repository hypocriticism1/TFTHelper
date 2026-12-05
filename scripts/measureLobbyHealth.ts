/**
 * Eight-player health lobby. Reached only through --lobby.
 *
 *   node --experimental-strip-types scripts/measureShop.ts --lobby --fit-trials 400 --trials 2000 --out scripts/results/lobby/health.json
 *
 * The scale grid is LOBBY_SCALE_GRID. The search uses the meta lobby and only the
 * calibration decks that have a published average place. It minimizes the mean
 * squared error of simulated mean place against that published place. A tie keeps
 * the larger scale. Validation decks are not read until the scale is locked.
 * The reported games start after the fit games, so the table does not reuse them.
 * Same-deck lobbies lock all seven rivals to the measured deck and are not used to fit.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { BEST_ACTIONS } from "../src/data/bestActions.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { COMBAT_PUBLIC_SOURCE, publicBoard } from "../src/data/combatPublic.ts";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import { combatSplit, COMBAT_DECK_IDS, spearman } from "../src/search/combatScore.ts";
import { centeredPlaceMse, LOBBY_SCALE_GRID, LOBBY_START_HP, selectLobbyScale } from "../src/search/lobbyHealth.ts";
import { measureLobbyHealth, withRoster, type LobbyHealthTrial, type LobbyScoreMode, type RoundAction } from "../src/search/buildupSim.ts";
import { PSEUDO_FIT, PSEUDO_NOTES, STAGE_MARKS } from "../src/search/pseudoScore.ts";
import { wilson, type RateInterval } from "../src/search/shopStats.ts";
import { MEASURE_DECKS, findComp, isSet19, set19Roster, type MeasureDeckId } from "./decks.ts";

type Mode = "meta" | "fixed";

type Cell = {
  compId: string;
  compName: string;
  set: "18" | "19";
  split: "calibration" | "validation";
  trials: number;
  meanPlace: number;
  placeSd: number;
  top4: RateInterval;
  first: RateInterval;
  publicPlace: number | null;
  publicTop4: number | null;
  publicFirst: number | null;
  placeError: number | null;
  top4Error: number | null;
  firstError: number | null;
  scoredFights: number;
  unscoredFights: number;
  stages: {
    id: string;
    n: number;
    meanScore: number | null;
    meanPredictedPlace: number | null;
    meanHp: number | null;
    meanHpCountingEliminated: number | null;
  }[];
  runtimeMs: number;
};

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0) return undefined;
  const value = process.argv[index + 1];
  if (value == null || value.startsWith("--")) return undefined;
  return value;
}

function actionsFor(compId: string): readonly RoundAction[] {
  const actions = (isSet19(compId) ? BEST_ACTIONS_19 : BEST_ACTIONS)[compId];
  if (!actions) throw new Error(`no stored actions for ${compId}`);
  return actions;
}

function runDeck(
  id: MeasureDeckId,
  mode: Mode,
  same: number,
  scale: number,
  indexes: readonly number[],
  score: LobbyScoreMode,
): LobbyHealthTrial[] {
  const comp = findComp(id);
  const play = () => measureLobbyHealth(comp, actionsFor(id), indexes, mode, same, scale, score);
  if (!isSet19(id)) return play();
  selectGuide("19");
  const rows = withRoster(set19Roster(BEST_ACTIONS_19), play);
  selectGuide("18");
  return rows;
}

function summarize(id: MeasureDeckId, rows: readonly LobbyHealthTrial[], started: number): Cell {
  const comp = findComp(id);
  const n = rows.length;
  const mean = rows.reduce((sum, row) => sum + row.place, 0) / n;
  const variance = rows.reduce((sum, row) => sum + (row.place - mean) ** 2, 0) / n;
  const pub = publicBoard(id);
  const top4 = wilson(rows.filter((row) => row.place <= 4).length, n);
  const first = wilson(rows.filter((row) => row.place === 1).length, n);
  const publicTop4 = pub ? pub.top4 / pub.games : null;
  const publicFirst = pub ? pub.wins / pub.games : null;
  const split = combatSplit(COMBAT_DECK_IDS);
  return {
    compId: id,
    compName: comp.name,
    set: isSet19(id) ? "19" : "18",
    split: split.calibration.includes(id) ? "calibration" : "validation",
    trials: n,
    meanPlace: mean,
    placeSd: Math.sqrt(variance),
    top4,
    first,
    publicPlace: pub?.avgPlace ?? null,
    publicTop4,
    publicFirst,
    placeError: pub ? mean - pub.avgPlace : null,
    top4Error: publicTop4 == null ? null : top4.p - publicTop4,
    firstError: publicFirst == null ? null : first.p - publicFirst,
    scoredFights: rows.reduce((sum, row) => sum + row.scoredFights, 0),
    unscoredFights: rows.reduce((sum, row) => sum + row.unscoredFights, 0),
    stages: STAGE_MARKS.map((id) => {
      const snaps = rows.flatMap((row) => row.stages.filter((stage) => stage.id === id));
      const scored = snaps.flatMap((stage) => (stage.score == null ? [] : [stage.score]));
      const meanScore = scored.length === 0 ? null : scored.reduce((sum, value) => sum + value, 0) / scored.length;
      const meanHp = snaps.length === 0 ? null : snaps.reduce((sum, stage) => sum + stage.hp, 0) / snaps.length;
      const reachedHp = snaps.reduce((sum, stage) => sum + stage.hp, 0);
      const meanHpCountingEliminated = n === 0 ? null : reachedHp / n;
      return {
        id,
        n: snaps.length,
        meanScore,
        meanPredictedPlace: meanScore == null ? null : -meanScore,
        meanHp,
        meanHpCountingEliminated,
      };
    }),
    runtimeMs: Date.now() - started,
  };
}

function correlation(rows: readonly Cell[]): { n: number; spearman: number | null; mae: number | null } {
  const usable = rows.filter((row) => row.publicPlace != null && row.placeError != null);
  return {
    n: usable.length,
    spearman: spearman(
      usable.map((row) => row.meanPlace),
      usable.map((row) => row.publicPlace ?? 0),
    ),
    mae: usable.length === 0 ? null : usable.reduce((sum, row) => sum + Math.abs(row.placeError ?? 0), 0) / usable.length,
  };
}

function printCell(label: string, row: Cell) {
  const pub = row.publicPlace == null ? "—" : row.publicPlace.toFixed(3);
  const err = row.placeError == null ? "—" : row.placeError.toFixed(3);
  console.log(
    `${label} ${row.compName} place ${row.meanPlace.toFixed(3)} (public ${pub}, error ${err}) top4 ${row.top4.hits}/${row.top4.n} [${row.top4.low.toFixed(3)}, ${row.top4.high.toFixed(3)}] first ${row.first.hits}/${row.first.n} [${row.first.low.toFixed(3)}, ${row.first.high.toFixed(3)}] scored ${row.scoredFights}/${row.scoredFights + row.unscoredFights} ${(row.runtimeMs / 1000).toFixed(1)}s`,
  );
}

function scoreMode(): LobbyScoreMode {
  const score = arg("score") ?? "ensemble";
  if (score !== "stat" && score !== "main" && score !== "pairs" && score !== "full" && score !== "ensemble") {
    throw new Error("--score must be stat, main, pairs, full, or ensemble");
  }
  return score;
}

export async function main() {
  const score = scoreMode();
  const fitTrials = Number(arg("fit-trials") ?? 400);
  const reportTrials = Number(arg("trials") ?? 2000);
  const same = Number(arg("same") ?? 7);
  if (!Number.isInteger(fitTrials) || fitTrials < 1) throw new Error("--fit-trials must be a positive integer");
  if (!Number.isInteger(reportTrials) || reportTrials < 1) throw new Error("--trials must be a positive integer");
  if (!Number.isInteger(same) || same < 0 || same > 7) throw new Error("--same must be an integer from 0 to 7");
  const split = combatSplit([...COMBAT_DECK_IDS]);
  const fitIds = split.calibration.filter((id): id is MeasureDeckId => publicBoard(id) != null);
  const requested = arg("scale");
  const fitIndexes = Array.from({ length: fitTrials }, (_, index) => index);
  const reportIndexes = Array.from({ length: reportTrials }, (_, index) => fitTrials + index);
  const search: {
    scale: number;
    mse: number;
    centeredMse: number;
    rows: { compId: string; set: string; meanPlace: number; publicPlace: number; error: number }[];
  }[] = [];
  let scale = requested == null ? null : Number(requested);
  if (scale == null) {
    for (const candidate of LOBBY_SCALE_GRID) {
      const rows = [];
      for (const id of fitIds) {
        const started = Date.now();
        const played = runDeck(id, "meta", 0, candidate, fitIndexes, score);
        const cell = summarize(id, played, started);
        if (cell.publicPlace == null || cell.placeError == null) throw new Error(`${id} was fit without a public place`);
        rows.push({ compId: id, set: cell.set, meanPlace: cell.meanPlace, publicPlace: cell.publicPlace, error: cell.placeError });
        printCell(`fit ${candidate}`, cell);
      }
      const mse = rows.reduce((sum, row) => sum + row.error ** 2, 0) / rows.length;
      const centeredMse = centeredPlaceMse(rows);
      search.push({ scale: candidate, mse, centeredMse, rows });
      console.log(`scale ${candidate} centeredMse ${centeredMse.toFixed(4)} rawMse ${mse.toFixed(4)}`);
    }
    const best = selectLobbyScale(search);
    scale = best.scale;
    console.log(`locked scale ${scale} (centeredMse ${best.centeredMse.toFixed(4)})`);
  }
  if (scale == null || !(scale > 0)) throw new Error("--scale must be positive");
  const locked = scale;
  if (process.argv.includes("--fit-only")) {
    const out = arg("out") ?? "scripts/results/lobby/health-fit.json";
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, `${JSON.stringify({ scale: locked, scaleGrid: [...LOBBY_SCALE_GRID], fitTrials, fitSeeds: `0-${fitTrials - 1}`, fit: fitIds, search }, null, 2)}\n`);
    console.log(`wrote ${out} scale ${locked}`);
    return;
  }
  const decks = (arg("deck") ? arg("deck")!.split(",") : [...MEASURE_DECKS]) as MeasureDeckId[];
  for (const id of decks) {
    if (!MEASURE_DECKS.includes(id)) throw new Error(`unknown deck ${id}`);
  }
  const modeArg = arg("mode") ?? "both";
  if (modeArg !== "meta" && modeArg !== "same" && modeArg !== "both") throw new Error("--mode must be meta, same, or both");
  const modes: { mode: Mode; same: number; label: string }[] = [];
  if (modeArg === "meta" || modeArg === "both") modes.push({ mode: "meta", same: 0, label: "meta" });
  if (modeArg === "same" || modeArg === "both") modes.push({ mode: "fixed", same, label: "same" });
  const tables: Record<string, Cell[]> = {};
  for (const mode of modes) {
    const rows: Cell[] = [];
    for (const id of decks) {
      const started = Date.now();
      const played = runDeck(id, mode.mode, mode.same, locked, reportIndexes, score);
      const cell = summarize(id, played, started);
      rows.push(cell);
      printCell(mode.label, cell);
    }
    tables[mode.label] = rows;
  }
  const meta = tables.meta ?? [];
  const report = {
    flag: "--lobby",
    score,
    startHp: LOBBY_START_HP,
    scale: locked,
    scaleGrid: [...LOBBY_SCALE_GRID],
    scaleRule: "Meta lobby only. Calibration decks with a published average place. Within-set mean-centered squared place error so closed-lobby 4.50 offset does not collapse spread. Validation is not used.",
    fitTrials,
    fitSeeds: `0-${fitTrials - 1}`,
    reportTrials,
    reportSeeds: `${fitTrials}-${fitTrials + reportTrials - 1}`,
    sameDeckRivals: same,
    search,
    split: {
      calibration: split.calibration,
      validation: split.validation,
      fit: fitIds,
      noPublicPlace: [...split.calibration, ...split.validation].filter((id) => publicBoard(id) == null),
    },
    publicSource: COMBAT_PUBLIC_SOURCE,
    meta: {
      rows: meta,
      calibration: correlation(meta.filter((row) => row.split === "calibration")),
      validation: correlation(meta.filter((row) => row.split === "validation")),
      allPublic: correlation(meta),
    },
    same: {
      rows: tables.same ?? [],
      calibration: correlation((tables.same ?? []).filter((row) => row.split === "calibration")),
      validation: correlation((tables.same ?? []).filter((row) => row.split === "validation")),
      allPublic: correlation(tables.same ?? []),
    },
    pseudo: score === "stat" ? null : PSEUDO_FIT,
    assumptions: [
      ...PSEUDO_NOTES,
      "Pairing is a seeded shuffle. An odd count fights a ghost copy of a random other alive board. A ghost loss deals no damage. At three players the highest life faces the ghost. Tied life uses the pairing seed. The wiki states this; it is not a set-19 patch note. Unofficial repeat-avoidance is not implemented.",
      "Player damage uses the set-19 stage bases for stages 1–7 plus one per unit currently on the winner's board. Unit deaths are not simulated, so that count is an upper bound. Stage 8 is not in the cited table and these rounds stop at stage 7.",
      "2-1 does not move health. 3-2 and 4-2 do, even though the round list marks them as augment. That is an assumption. Stage curves record the focus board after 2-1, 3-2, 4-2, and 5-1. meanHp averages trials that reached the stage. meanHpCountingEliminated counts a player eliminated before that stage as 0.",
      score === "stat"
        ? "A board score exists only when health, attack damage, a set-19 role, and a classified item are all present. Otherwise the win chance is empty and the match seed flips a coin. The coin does not depend on the scale. Set 18 has no published role in this model, and Locke and Shyvana have no health."
        : "This run uses the public-stat pseudo-score. A missing unit adds nothing. The predicted place is still a number, so the match is not a coin flip. The stat method remains the committed health.json run and is not refit here.",
      score === "stat"
        ? "The score weights were fit on set-19 level-8 boards. Using them on earlier, smaller boards is an assumption."
        : "Regression weights were fit on set-19 level-8 rows. Using those weights on earlier boards, and on set 18, is an assumption.",
      "Eliminated players stop shopping. Same-round deaths use the wiki order: least-negative life, then life before the round, then the place seed. If the round list ends with several players alive, the same order assigns the remaining places.",
      "Same-deck means the other seven seats play this deck. It is not used to choose the scale.",
    ],
    generatedAt: new Date().toISOString(),
  };
  const out = arg("out") ?? (score === "stat" ? "scripts/results/lobby/health.json" : `scripts/results/lobby/pseudo-${score}.json`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);
  console.log(`wrote ${out} scale ${locked}`);
}

if (process.argv[1]?.endsWith("measureLobbyHealth.ts")) await main();
