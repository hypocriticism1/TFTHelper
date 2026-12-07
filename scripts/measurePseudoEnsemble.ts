/**
 * Parallel 5-way lobby comparison (stat from committed health.json + main, pairs, full, ensemble)
 * using mean-centered MSE scale selection and 8-deck solo holdout checksum verification.
 *
 *   node --experimental-strip-types scripts/measurePseudoEnsemble.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import { dirname } from "node:path";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { BEST_ACTIONS } from "../src/data/bestActions.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { COMBAT_PUBLIC_SOURCE, publicBoard } from "../src/data/combatPublic.ts";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import { COMBAT_DECK_IDS, combatSplit, spearman } from "../src/search/combatScore.ts";
import { centeredPlaceMse, LOBBY_SCALE_GRID, LOBBY_START_HP, selectLobbyScale } from "../src/search/lobbyHealth.ts";
import {
  measureLobbyHealth,
  measureTrials,
  withRoster,
  type LobbyHealthTrial,
  type LobbyScoreMode,
  type RoundAction,
  type TrialMetrics,
} from "../src/search/buildupSim.ts";
import { PSEUDO_FIT, PSEUDO_NOTES, STAGE_MARKS } from "../src/search/pseudoScore.ts";
import { wilson, type RateInterval } from "../src/search/shopStats.ts";
import { MEASURE_DECKS, findComp, isSet19, set19Roster, type MeasureDeckId } from "./decks.ts";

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
    meanTwoStars: number | null;
    carryTwoStarRate: number | null;
  }[];
  runtimeMs: number;
};

function actionsFor(compId: string): readonly RoundAction[] {
  const actions = (isSet19(compId) ? BEST_ACTIONS_19 : BEST_ACTIONS)[compId];
  if (!actions) throw new Error(`no stored actions for ${compId}`);
  return actions;
}

function summarize(id: MeasureDeckId, rows: readonly LobbyHealthTrial[], runtimeMs: number): Cell {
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
    stages: STAGE_MARKS.map((stageId) => {
      const snaps = rows.flatMap((row) => row.stages.filter((stage) => stage.id === stageId));
      const scored = snaps.flatMap((stage) => (stage.score == null ? [] : [stage.score]));
      const aliveSnaps = snaps.filter((stage) => stage.score != null);
      const meanScore = scored.length === 0 ? null : scored.reduce((sum, v) => sum + v, 0) / scored.length;
      const meanHp = snaps.length === 0 ? null : snaps.reduce((sum, s) => sum + s.hp, 0) / snaps.length;
      const reachedHp = snaps.reduce((sum, s) => sum + s.hp, 0);
      const meanTwoStars =
        aliveSnaps.length === 0 ? null : aliveSnaps.reduce((sum, s) => sum + s.twoStarCount, 0) / aliveSnaps.length;
      const carryTwoStarRate =
        aliveSnaps.length === 0 ? null : aliveSnaps.filter((s) => s.carryTwoStar).length / aliveSnaps.length;
      return {
        id: stageId,
        n: snaps.length,
        meanScore,
        meanPredictedPlace: meanScore == null ? null : -meanScore,
        meanHp,
        meanHpCountingEliminated: n === 0 ? null : reachedHp / n,
        meanTwoStars,
        carryTwoStarRate,
      };
    }),
    runtimeMs,
  };
}

function holdoutChecksum(rows: readonly TrialMetrics[]): string {
  let hash = 2166136261;
  for (const row of rows) {
    const text = [
      row.unitOk ? 1 : 0,
      row.itemOk ? 1 : 0,
      row.unitRound ?? "-",
      row.itemRound ?? "-",
      row.unitSpent,
      row.itemSpent,
      row.unitRerolls,
      row.itemRerolls,
    ].join(",");
    for (const char of `${text};`) {
      hash ^= char.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
  }
  return (hash >>> 0).toString(16);
}

type WorkerJob =
  | {
      jobId: number;
      kind: "lobby-batch";
      id: MeasureDeckId;
      lobbyMode: "meta" | "fixed";
      same: number;
      scale: number;
      start: number;
      count: number;
      score: LobbyScoreMode;
    }
  | { jobId: number; kind: "holdout"; id: MeasureDeckId; count: number };

if (!isMainThread) {
  const roster19 = set19Roster(BEST_ACTIONS_19);
  parentPort?.on("message", (job: WorkerJob) => {
    const started = Date.now();
    const comp = findComp(job.id);
    const actions = actionsFor(job.id);
    if (job.kind === "lobby-batch") {
      const indexes = Array.from({ length: job.count }, (_, idx) => job.start + idx);
      const play = () => measureLobbyHealth(comp, actions, indexes, job.lobbyMode, job.same, job.scale, job.score);
      const rows = isSet19(job.id)
        ? (() => {
            selectGuide("19");
            const out = withRoster(roster19, play);
            selectGuide("18");
            return out;
          })()
        : play();
      parentPort?.postMessage({ jobId: job.jobId, rows, runtimeMs: Date.now() - started });
    } else {
      const indexes = Array.from({ length: job.count }, (_, idx) => idx);
      const play = () => measureTrials(comp, actions, indexes, "holdout");
      const rows = isSet19(job.id)
        ? (() => {
            selectGuide("19");
            const out = withRoster(roster19, play);
            selectGuide("18");
            return out;
          })()
        : play();
      parentPort?.postMessage({
        jobId: job.jobId,
        result: {
          compId: job.id,
          unitHits: rows.filter((r) => r.unitOk).length,
          itemHits: rows.filter((r) => r.itemOk).length,
          checksum: holdoutChecksum(rows),
        },
      });
    }
  });
} else {
  const concurrency = Math.max(2, Math.min(os.cpus().length, 16));
  console.log(`Spawning ${concurrency} persistent workers...`);

  const workers = Array.from(
    { length: concurrency },
    () => new Worker(new URL(import.meta.url), { execArgv: ["--experimental-strip-types"] }),
  );
  let seq = 0;

  async function runPool<I extends Omit<WorkerJob, "jobId">, R>(
    items: readonly I[],
    extract: (msg: Record<string, unknown>) => R,
  ): Promise<R[]> {
    const out = new Array<R>(items.length);
    let cursor = 0;
    await Promise.all(
      workers.map(
        (worker) =>
          new Promise<void>((resolve, reject) => {
            const next = () => {
              if (cursor >= items.length) {
                worker.removeAllListeners("message");
                worker.removeAllListeners("error");
                resolve();
                return;
              }
              const idx = cursor;
              cursor += 1;
              const jobId = ++seq;
              const onMessage = (msg: Record<string, unknown>) => {
                if (msg.jobId !== jobId) return;
                worker.off("message", onMessage);
                worker.off("error", reject);
                out[idx] = extract(msg);
                next();
              };
              worker.on("message", onMessage);
              worker.once("error", reject);
              worker.postMessage({ ...items[idx]!, jobId });
            };
            next();
          }),
      ),
    );
    return out;
  }

  try {
    // 1) Verify 8 solo holdout checksums
    const holdouts = await runPool(
      MEASURE_DECKS.map((id) => ({ kind: "holdout" as const, id, count: 3000 })),
      (msg) => msg.result as { compId: string; unitHits: number; itemHits: number; checksum: string },
    );
    for (const h of holdouts) {
      console.log(`holdout ${h.compId}: unit=${h.unitHits}/3000 item=${h.itemHits}/3000 checksum=${h.checksum}`);
    }

    // 2) Fit logistic scale via within-set mean-centered MSE on calibration seeds 0..399
    const fitTrials = 400;
    const reportTrials = 2000;
    const split = combatSplit([...COMBAT_DECK_IDS]);
    const fitIds = split.calibration.filter((id): id is MeasureDeckId => publicBoard(id) != null);
    const modes: ("main" | "pairs" | "full" | "ensemble")[] = ["main", "pairs", "full", "ensemble"];

    const fitSpecs: { mode: (typeof modes)[number]; scale: number; id: MeasureDeckId }[] = [];
    for (const mode of modes) {
      for (const scale of LOBBY_SCALE_GRID) {
        for (const id of fitIds) fitSpecs.push({ mode, scale, id });
      }
    }
    const fitBatches = await runPool(
      fitSpecs.map((j) => ({
        kind: "lobby-batch" as const,
        id: j.id,
        lobbyMode: "meta" as const,
        same: 0,
        scale: j.scale,
        start: 0,
        count: fitTrials,
        score: j.mode,
      })),
      (msg) => msg as { rows: LobbyHealthTrial[]; runtimeMs: number },
    );
    const fitCells = fitSpecs.map((j, idx) => summarize(j.id, fitBatches[idx]!.rows, fitBatches[idx]!.runtimeMs));

    const healthCommitted = JSON.parse(readFileSync("scripts/results/lobby/health.json", "utf8"));
    const scaleSearch: Record<string, { scale: number; mse: number; centeredMse: number }[]> = {
      stat: healthCommitted.search.map(
        (r: { scale: number; mse: number; rows: { compId: string; meanPlace: number; publicPlace: number }[] }) => ({
          scale: r.scale,
          mse: r.mse,
          centeredMse: centeredPlaceMse(r.rows),
        }),
      ),
    };
    const lockedScales: Record<string, number> = { stat: healthCommitted.scale };

    for (const mode of modes) {
      const rows: { scale: number; mse: number; centeredMse: number }[] = [];
      for (const scale of LOBBY_SCALE_GRID) {
        const cells = fitSpecs
          .map((j, idx) => ({ j, cell: fitCells[idx]! }))
          .filter((x) => x.j.mode === mode && x.j.scale === scale)
          .map((x) => x.cell);
        const mse = cells.reduce((sum, c) => sum + (c.placeError ?? 0) ** 2, 0) / cells.length;
        const centeredMse = centeredPlaceMse(
          cells.map((c) => ({
            compId: c.compId,
            set: c.set,
            meanPlace: c.meanPlace,
            publicPlace: c.publicPlace ?? 0,
          })),
        );
        rows.push({ scale, mse, centeredMse });
      }
      scaleSearch[mode] = rows;
      const best = selectLobbyScale(rows);
      lockedScales[mode] = best.scale;
      console.log(
        `Locked scale [${mode}] = ${best.scale} (centeredMSE=${best.centeredMse.toFixed(4)}, rawMSE=${best.mse.toFixed(4)})`,
      );
    }

    // 3) Run 2,000 report games (seeds 400..2399) split into 500-trial slices so all workers finish evenly
    const sliceSize = 500;
    const slices = reportTrials / sliceSize;
    type ReportDeckKey = {
      tag: string;
      mode: (typeof modes)[number];
      lobbyMode: "meta" | "fixed";
      same: number;
      id: MeasureDeckId;
    };
    const deckKeys: ReportDeckKey[] = [];
    for (const mode of modes) {
      for (const id of MEASURE_DECKS) deckKeys.push({ tag: mode, mode, lobbyMode: "meta", same: 0, id });
    }
    for (const id of MEASURE_DECKS) deckKeys.push({ tag: "sameEnsemble", mode: "ensemble", lobbyMode: "fixed", same: 7, id });

    const sliceJobs: { deckIdx: number; sliceIdx: number; spec: Omit<Extract<WorkerJob, { kind: "lobby-batch" }>, "jobId"> }[] = [];
    deckKeys.forEach((dk, deckIdx) => {
      for (let s = 0; s < slices; s += 1) {
        sliceJobs.push({
          deckIdx,
          sliceIdx: s,
          spec: {
            kind: "lobby-batch",
            id: dk.id,
            lobbyMode: dk.lobbyMode,
            same: dk.same,
            scale: lockedScales[dk.mode]!,
            start: fitTrials + s * sliceSize,
            count: sliceSize,
            score: dk.mode,
          },
        });
      }
    });

    const sliceResults = await runPool(
      sliceJobs.map((j) => j.spec),
      (msg) => msg as { rows: LobbyHealthTrial[]; runtimeMs: number },
    );

    const reportCells: Cell[] = deckKeys.map((dk, deckIdx) => {
      const matching = sliceJobs
        .map((j, idx) => ({ j, res: sliceResults[idx]! }))
        .filter((x) => x.j.deckIdx === deckIdx)
        .sort((a, b) => a.j.sliceIdx - b.j.sliceIdx);
      const mergedRows = matching.flatMap((x) => x.res.rows);
      const totalMs = matching.reduce((s, x) => s + x.res.runtimeMs, 0);
      return summarize(dk.id, mergedRows, totalMs);
    });

    function correlation(rows: readonly Cell[]) {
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

    const metaByMode: Record<
      string,
      {
        rows: Cell[];
        calibration: ReturnType<typeof correlation>;
        validation: ReturnType<typeof correlation>;
        allPublic: ReturnType<typeof correlation>;
      }
    > = {
      stat: healthCommitted.meta,
    };
    for (const mode of modes) {
      const rows = deckKeys
        .map((dk, idx) => ({ dk, cell: reportCells[idx]! }))
        .filter((x) => x.dk.tag === mode)
        .map((x) => x.cell);
      metaByMode[mode] = {
        rows,
        calibration: correlation(rows.filter((r) => r.split === "calibration")),
        validation: correlation(rows.filter((r) => r.split === "validation")),
        allPublic: correlation(rows),
      };
    }
    const sameEnsembleRows = deckKeys
      .map((dk, idx) => ({ dk, cell: reportCells[idx]! }))
      .filter((x) => x.dk.tag === "sameEnsemble")
      .map((x) => x.cell);

    const rowMetrics = {
      stat: PSEUDO_FIT.stat,
      main: PSEUDO_FIT.main,
      pairs: PSEUDO_FIT.pairs,
      full: PSEUDO_FIT.full,
      ensemble: PSEUDO_FIT.ensemble,
    };

    const comparison = (["stat", "main", "pairs", "full", "ensemble"] as const).map((method) => {
      const rowVal =
        method === "stat"
          ? { spearman: PSEUDO_FIT.stat.validationSpearman, mae: PSEUDO_FIT.stat.validationMae }
          : PSEUDO_FIT[method].validation;
      const lobbyMeta = metaByMode[method]!;
      const places = lobbyMeta.rows.map((r) => r.meanPlace);
      return {
        method,
        scale: lockedScales[method],
        rowValidationSpearman: rowVal.spearman,
        rowValidationMae: rowVal.mae,
        lobbyValidationSpearman: lobbyMeta.validation.spearman,
        lobbyValidationMae: lobbyMeta.validation.mae,
        placeSpread: Math.max(...places) - Math.min(...places),
        lobbyMeanPlace: Object.fromEntries(lobbyMeta.rows.map((r) => [r.compId, r.meanPlace])),
      };
    });

    const out = {
      flag: "--lobby",
      score: "ensemble",
      scaleObjective: "within-set mean-centered MSE on calibration decks",
      comparedWith: "scripts/results/lobby/health.json",
      n0: PSEUDO_FIT.n0,
      minPairGames: PSEUDO_FIT.minPairGames,
      ridgeLambda: PSEUDO_FIT.ridgeLambda,
      overlapFloor: PSEUDO_FIT.overlapFloor,
      stageRamp: PSEUDO_FIT.stageRamp,
      ensembleWeight: PSEUDO_FIT.ensemble.w,
      matchMinUnits: PSEUDO_FIT.matchMinUnits,
      lateStage: PSEUDO_FIT.lateStage,
      baselines: PSEUDO_FIT.baselines,
      weights: {
        main: {
          intercept: PSEUDO_FIT.main.intercept,
          unit: PSEUDO_FIT.main.unit,
          item: PSEUDO_FIT.main.item,
          trait: PSEUDO_FIT.main.trait,
        },
        pairs: {
          intercept: PSEUDO_FIT.pairs.intercept,
          unit: PSEUDO_FIT.pairs.unit,
          item: PSEUDO_FIT.pairs.item,
          trait: PSEUDO_FIT.pairs.trait,
          pair: PSEUDO_FIT.pairs.pair,
        },
        ensemble: {
          w: PSEUDO_FIT.ensemble.w,
          statNorm: PSEUDO_FIT.ensemble.statNorm,
          pseudoNorm: PSEUDO_FIT.ensemble.pseudoNorm,
        },
      },
      shrinkSearch: PSEUDO_FIT.search,
      alphaSearch: PSEUDO_FIT.alphaSearch,
      ensembleGrid: PSEUDO_FIT.ensemble.grid,
      rowMetrics,
      scales: {
        ...lockedScales,
        grid: [...LOBBY_SCALE_GRID],
        search: scaleSearch,
      },
      split: healthCommitted.split,
      trials: { fit: fitTrials, report: reportTrials, reportSeeds: `${fitTrials}-${fitTrials + reportTrials - 1}` },
      holdoutChecksums: holdouts,
      comparison,
      meta: metaByMode,
      sameEnsemble: {
        rows: sameEnsembleRows,
        calibration: correlation(sameEnsembleRows.filter((r) => r.split === "calibration")),
        validation: correlation(sameEnsembleRows.filter((r) => r.split === "validation")),
        allPublic: correlation(sameEnsembleRows),
      },
      stagesFullMeta: metaByMode.full!.rows.map((r) => ({
        compId: r.compId,
        compName: r.compName,
        split: r.split,
        stages: r.stages,
      })),
      stagesEnsembleMeta: metaByMode.ensemble!.rows.map((r) => ({
        compId: r.compId,
        compName: r.compName,
        split: r.split,
        stages: r.stages,
      })),
      publicSource: COMBAT_PUBLIC_SOURCE,
      notes: PSEUDO_NOTES,
      generatedAt: new Date().toISOString(),
    };

    const outPath = "scripts/results/lobby/pseudo.json";
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
    console.log(`Wrote ${outPath}`);
    console.log(JSON.stringify(comparison, null, 2));
  } finally {
    await Promise.all(workers.map((w) => w.terminate()));
  }
}
