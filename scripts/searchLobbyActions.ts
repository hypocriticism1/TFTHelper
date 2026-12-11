/**
 * Multi-round best-response buildup schedule optimizer minimizing 8-player health lobby
 * average placement (`meanPlace`, `ensemble`, `scale = 2`) strictly on calibration seeds `0..399`
 * (never reading report evaluation seeds `400..2399`).
 *
 *   node --experimental-strip-types scripts/searchLobbyActions.ts
 */
import { writeFileSync } from "node:fs";
import os from "node:os";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { BEST_ACTIONS } from "../src/data/bestActions.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import {
  guideSeed,
  measureLobbyHealth,
  measureTrials,
  runPath,
  withRoster,
  type RoundAction,
} from "../src/search/buildupSim.ts";
import type { ShopAction } from "../src/search/shopPolicy.ts";
import { setShopRules } from "../src/search/shopRules.ts";
import { MEASURE_DECKS, findComp, isSet19, set19Roster, type MeasureDeckId } from "./decks.ts";

type EvalJob = {
  jobId: number;
  id: MeasureDeckId;
  actions: readonly RoundAction[];
  rivalActions: Record<string, readonly RoundAction[]>;
  start: number;
  count: number;
  scale: number;
};

type EvalResult = {
  jobId: number;
  placeSum: number;
  hp42Sum: number;
  count: number;
};

if (!isMainThread) {
  parentPort?.on("message", (job: EvalJob) => {
    const comp = findComp(job.id);
    const indexes = Array.from({ length: job.count }, (_, idx) => job.start + idx);
    const run = () => measureLobbyHealth(comp, job.actions, indexes, "meta", 0, job.scale, "ensemble", job.rivalActions);
    const rows = isSet19(job.id)
      ? (() => {
          selectGuide("19");
          const out = withRoster(set19Roster(job.rivalActions), run);
          selectGuide("18");
          return out;
        })()
      : run();
    let placeSum = 0;
    let hp42Sum = 0;
    for (const r of rows) {
      placeSum += r.place;
      hp42Sum += r.stages.find((s) => s.id === "4-2")?.hp ?? 0;
    }
    const res: EvalResult = { jobId: job.jobId, placeSum, hp42Sum, count: rows.length };
    parentPort?.postMessage(res);
  });
} else {
  const CREEP_STAGES = new Set(["2-7", "3-7", "4-7"]);
  const SCALE = 2;
  const PROBE_SEEDS = 60; // calibration seeds 0..59 for fast candidate screening
  const FULL_CAL_SEEDS = 400; // calibration seeds 0..399 for finalist selection (never >= 400)

  function clone(actions: readonly RoundAction[]): RoundAction[] {
    return actions.map((r) => ({ stage: r.stage, action: r.action }));
  }

  function sig(actions: readonly RoundAction[]): string {
    return actions.map((r) => `${r.stage}:${r.action}`).join("|");
  }

  function shortSig(actions: readonly RoundAction[]): string {
    return actions
      .filter((r) => r.action !== "save")
      .map((r) => `${r.stage}:${r.action}`)
      .join(" ");
  }

  function fromMap(template: readonly RoundAction[], map: Readonly<Record<string, ShopAction>>): RoundAction[] {
    return template.map((r) => ({ stage: r.stage, action: map[r.stage] ?? "save" }));
  }

  function getGuideSeed(id: MeasureDeckId): RoundAction[] {
    if (isSet19(id)) {
      selectGuide("19");
      const out = withRoster(set19Roster(BEST_ACTIONS_19), () => clone(guideSeed(id)));
      selectGuide("18");
      return out;
    }
    return clone(guideSeed(id));
  }

  function checkFeasible(id: MeasureDeckId, actions: readonly RoundAction[]): { ok: boolean; chainHits: number; unitHits: number; itemHits: number } {
    const comp = findComp(id);
    const run = () => {
      if (id === "s19-da-jinx19-1115") {
        const idx30 = Array.from({ length: 30 }, (_, i) => i);
        setShopRules({ unlockPath: false });
        const pathOff = measureTrials(comp, actions, idx30, "tune");
        setShopRules({ unlockPath: true });
        const pathOn = measureTrials(comp, actions, idx30, "tune");
        const countReason = (rows: typeof pathOn, reason: string) =>
          rows.reduce((sum, row) => sum + row.promiseShops.filter((s) => s.id === "DA_Jinx19" && s.reason === reason).length, 0);
        if (
          !(
            countReason(pathOff, "level-floor") > countReason(pathOn, "level-floor") &&
            countReason(pathOn, "bought") > countReason(pathOff, "bought") &&
            pathOn.filter((r) => r.unitOk).length >= pathOff.filter((r) => r.unitOk).length
          )
        ) {
          return { ok: false, chainHits: 0, unitHits: 0, itemHits: 0 };
        }
      }
      if (id === "s19-hyperpop-ziggs") {
        const idx20 = Array.from({ length: 20 }, (_, i) => i);
        setShopRules({ hyperpopUnlock: true });
        const hyperOn = measureTrials(comp, actions, idx20, "tune");
        const unlocked = (uid: string) => hyperOn.some((r) => r.unlocks.some((m) => m.championId === uid));
        if (!unlocked("DA_Lulu19") || !unlocked("DA_Tristana19")) {
          return { ok: false, chainHits: 0, unitHits: 0, itemHits: 0 };
        }
      }
      const p = runPath(comp, actions, 400);
      const ok = p.unitHits >= p.itemHits && p.itemHits >= p.chainHits && p.unitHits > 0;
      return { ok, chainHits: p.chainHits, unitHits: p.unitHits, itemHits: p.itemHits };
    };
    if (isSet19(id)) {
      selectGuide("19");
      const out = withRoster(set19Roster(BEST_ACTIONS_19), run);
      selectGuide("18");
      return out;
    }
    return run();
  }

  function allowedActionsFor(id: MeasureDeckId, stage: string): readonly ShopAction[] {
    const comp = findComp(id);
    if (comp.pattern === "reroll") {
      return CREEP_STAGES.has(stage) ? ["save", "level", "reroll"] : ["save", "level", "split", "reroll"];
    }
    if (stage.startsWith("2-")) {
      return ["save", "level"];
    }
    if (CREEP_STAGES.has(stage)) {
      return ["save", "level"];
    }
    return ["save", "level", "split", "reroll"];
  }

  function buildSeedCandidates(id: MeasureDeckId): RoundAction[][] {
    const gs = getGuideSeed(id);
    const comp = findComp(id);
    const lastStage = gs.at(-1)?.stage ?? "4-2";
    const list: RoundAction[][] = [clone(gs)];

    if (comp.pattern === "reroll") {
      const stored = BEST_ACTIONS_19[id];
      if (stored) list.push(clone(stored));
      list.push(
        fromMap(gs, {
          "2-5": "level",
          "3-2": "split",
          "3-3": "reroll",
          "3-5": "reroll",
          "3-6": "reroll",
          "4-1": "reroll",
          "4-2": "level",
          "4-5": "reroll",
          "5-1": "level",
        }),
        fromMap(gs, {
          "3-1": "reroll",
          "3-2": "level",
          "3-3": "reroll",
          "3-5": "reroll",
          "3-6": "reroll",
          "4-1": "reroll",
          "4-2": "level",
          "4-5": "level",
          "5-1": "split",
        }),
        fromMap(gs, {
          "2-3": "level",
          "3-2": "level",
          "3-3": "reroll",
          "3-5": "reroll",
          "3-6": "reroll",
          "4-1": "reroll",
          "4-2": "split",
          "4-5": "reroll",
          "5-1": "split",
        }),
      );
      return list;
    }

    if (lastStage === "5-1") {
      // Fast-8 -> 9 (e.g. Set 18 Alune)
      list.push(
        fromMap(gs, { "2-5": "level", "3-2": "level", "3-5": "level", "4-2": "split", "5-1": "split" }),
        fromMap(gs, { "2-5": "level", "3-2": "level", "3-5": "level", "4-2": "level", "4-5": "reroll", "5-1": "split" }),
        fromMap(gs, { "2-5": "level", "3-2": "level", "3-5": "level", "4-2": "level", "4-5": "level", "5-1": "reroll" }),
        fromMap(gs, { "2-1": "level", "2-5": "level", "3-2": "level", "3-5": "level", "4-2": "split", "5-1": "split" }),
        fromMap(gs, { "3-2": "level", "3-5": "level", "4-2": "level", "4-5": "level", "5-1": "reroll" }),
      );
      return list;
    }

    // Standard 4-2 Level-8 item-holder decks
    const gsSplit = clone(gs);
    if (gsSplit.at(-1)) gsSplit[gsSplit.length - 1] = { stage: "4-2", action: "split" };
    const gsReroll = clone(gs);
    if (gsReroll.at(-1)) gsReroll[gsReroll.length - 1] = { stage: "4-2", action: "reroll" };
    list.push(
      gsSplit,
      gsReroll,
      fromMap(gs, { "2-5": "level", "3-2": "level", "3-5": "level", "4-2": "split" }),
      fromMap(gs, { "2-5": "level", "3-2": "level", "3-5": "level", "4-1": "level", "4-2": "reroll" }),
      fromMap(gs, { "2-5": "level", "3-2": "level", "3-6": "level", "4-2": "split" }),
      fromMap(gs, { "2-5": "level", "3-2": "level", "3-6": "level", "4-1": "level", "4-2": "reroll" }),
      fromMap(gs, { "2-1": "level", "2-5": "level", "3-2": "level", "3-5": "level", "4-2": "split" }),
      fromMap(gs, { "2-2": "level", "2-5": "level", "3-2": "level", "3-5": "level", "4-2": "split" }),
      fromMap(gs, { "2-3": "level", "2-5": "level", "3-2": "level", "3-5": "level", "4-2": "split" }),
      fromMap(gs, { "3-2": "level", "3-5": "level", "4-1": "level", "4-2": "reroll" }),
      fromMap(gs, { "3-2": "level", "3-5": "level", "4-2": "split" }),
      fromMap(gs, { "2-5": "level", "3-2": "level", "3-5": "level", "3-6": "level", "4-2": "reroll" }),
      fromMap(gs, { "3-1": "level", "3-5": "level", "3-6": "level", "4-2": "reroll" }),
    );
    const stored = (isSet19(id) ? BEST_ACTIONS_19 : BEST_ACTIONS)[id];
    if (stored && stored.every((r) => !r.stage.startsWith("2-") || r.action !== "reroll")) {
      list.push(clone(stored));
    }
    return list;
  }

  const concurrency = Math.max(2, Math.min(os.cpus().length, 8));
  const workers = Array.from({ length: concurrency }, () => new Worker(new URL(import.meta.url)));

  async function evaluateCandidates(
    id: MeasureDeckId,
    candidates: readonly (readonly RoundAction[])[],
    rivalActions: Record<string, readonly RoundAction[]>,
    start: number,
    count: number,
  ): Promise<{ meanPlace: number; meanHp42: number }[]> {
    if (candidates.length === 0) return [];
    // Shard each candidate into chunks of 20 trials so both workers stay saturated
    const CHUNK = 20;
    const jobs: Omit<EvalJob, "jobId">[] = [];
    const jobToCand: number[] = [];
    candidates.forEach((actions, cIdx) => {
      for (let s = 0; s < count; s += CHUNK) {
        jobs.push({
          id,
          actions,
          rivalActions,
          start: start + s,
          count: Math.min(CHUNK, count - s),
          scale: SCALE,
        });
        jobToCand.push(cIdx);
      }
    });

    const sums = candidates.map(() => ({ place: 0, hp42: 0, n: 0 }));
    let cursor = 0;
    let nextId = 1;
    await Promise.all(
      workers.map(
        (worker) =>
          new Promise<void>((resolve, reject) => {
            const step = () => {
              const idx = cursor++;
              if (idx >= jobs.length) {
                resolve();
                return;
              }
              const jobId = nextId++;
              const onMessage = (msg: EvalResult) => {
                if (msg.jobId !== jobId) return;
                worker.off("message", onMessage);
                worker.off("error", reject);
                const cIdx = jobToCand[idx]!;
                sums[cIdx]!.place += msg.placeSum;
                sums[cIdx]!.hp42 += msg.hp42Sum;
                sums[cIdx]!.n += msg.count;
                step();
              };
              worker.on("message", onMessage);
              worker.once("error", reject);
              worker.postMessage({ ...jobs[idx]!, jobId });
            };
            step();
          }),
      ),
    );
    return sums.map((s) => ({ meanPlace: s.place / s.n, meanHp42: s.hp42 / s.n }));
  }

  async function optimizeSet(setLabel: string, deckIds: readonly MeasureDeckId[]): Promise<Record<string, RoundAction[]>> {
    console.log(`\n=== Optimizing Set ${setLabel} (${deckIds.join(", ")}) on calibration seeds 0..${FULL_CAL_SEEDS - 1} ===`);
    const current: Record<string, RoundAction[]> = {};
    const feasCache = new Map<string, ReturnType<typeof checkFeasible>>();
    const getFeas = (id: MeasureDeckId, actions: readonly RoundAction[]) => {
      const k = `${id}::${sig(actions)}`;
      let cached = feasCache.get(k);
      if (!cached) {
        cached = checkFeasible(id, actions);
        feasCache.set(k, cached);
      }
      return cached;
    };

    // Initialize lobby with realistic guide-based tempo schedules (so search starts in a tempo lobby, not an AFK lobby)
    for (const id of deckIds) {
      const seeds = buildSeedCandidates(id);
      const withChain = seeds.find((s) => {
        const f = getFeas(id, s);
        return f.ok && f.chainHits > 0;
      });
      const anyOk = seeds.find((s) => getFeas(id, s).ok);
      current[id] = clone(withChain ?? anyOk ?? seeds[0]!);
      const f = getFeas(id, current[id]!);
      console.log(`init ${id.padEnd(26)} | chain=${f.chainHits}/400 unit=${f.unitHits}/400 | ${shortSig(current[id]!)}`);
    }

    for (let pass = 0; pass < 2; pass += 1) {
      console.log(`\n--- Set ${setLabel} Best-Response Pass ${pass + 1}/2 ---`);
      for (const id of deckIds) {
        const seen = new Map<string, RoundAction[]>();
        const addCand = (cand: RoundAction[]) => {
          const k = sig(cand);
          if (seen.has(k)) return;
          const f = getFeas(id, cand);
          if (!f.ok) return;
          seen.set(k, cand);
        };

        addCand(clone(current[id]!));
        for (const s of buildSeedCandidates(id)) addCand(s);

        // Completion floor: a schedule must still build this deck. Keep at least half of the best
        // chain rate any template reaches (solo replay, 400 calibration trials); otherwise the
        // lobby objective trades the comp away for pure early tempo.
        const maxChain = Math.max(0, ...[...seen.values()].map((c) => getFeas(id, c).chainHits));
        const chainFloor = maxChain > 0 ? Math.max(1, Math.floor(maxChain * 0.5)) : 0;
        const meetsFloor = (f: { chainHits: number }) => f.chainHits >= chainFloor;
        const filterPool = (list: RoundAction[][]) => list.filter((c) => meetsFloor(getFeas(id, c)));

        // 1) Screen initial template pool on probe seeds 0..PROBE_SEEDS-1
        let pool = filterPool([...seen.values()]);
        const initScores = await evaluateCandidates(id, pool, current, 0, PROBE_SEEDS);
        let bestIdx = 0;
        for (let i = 1; i < pool.length; i += 1) {
          if (initScores[i]!.meanPlace < initScores[bestIdx]!.meanPlace - 1e-9) bestIdx = i;
        }
        let anchor = clone(pool[bestIdx]!);
        let anchorProbe = initScores[bestIdx]!.meanPlace;

        // 2) Single-round coordinate neighbourhood around best template
        const mutMap = new Map<string, RoundAction[]>();
        for (let rIdx = 0; rIdx < anchor.length; rIdx += 1) {
          const stage = anchor[rIdx]!.stage;
          for (const act of allowedActionsFor(id, stage)) {
            if (act === anchor[rIdx]!.action) continue;
            const next = clone(anchor);
            next[rIdx] = { stage, action: act };
            const k = sig(next);
            if (seen.has(k) || mutMap.has(k)) continue;
            const f = getFeas(id, next);
            if (!f.ok || !meetsFloor(f)) continue;
            mutMap.set(k, next);
          }
        }
        const mutList = [...mutMap.values()];
        const mutScores = await evaluateCandidates(id, mutList, current, 0, PROBE_SEEDS);

        // Combine all evaluated probe candidates and take top 4 finalists for full 400-seed calibration confirmation
        const allEvaluated: { actions: RoundAction[]; probePlace: number }[] = [
          ...pool.map((actions, i) => ({ actions, probePlace: initScores[i]!.meanPlace })),
          ...mutList.map((actions, i) => ({ actions, probePlace: mutScores[i]!.meanPlace })),
        ];
        allEvaluated.sort((a, b) => a.probePlace - b.probePlace);

        // Always keep current[id] among finalists so a noisy probe never regresses on 400 seeds
        const finalists: RoundAction[] = [];
        const finKeys = new Set<string>();
        for (const row of [{ actions: current[id]!, probePlace: anchorProbe }, ...allEvaluated]) {
          if (finalists.length >= 5) break;
          const k = sig(row.actions);
          if (finKeys.has(k)) continue;
          const f = getFeas(id, row.actions);
          if (!f.ok || !meetsFloor(f)) continue;
          finKeys.add(k);
          finalists.push(clone(row.actions));
        }

        const fullScores = await evaluateCandidates(id, finalists, current, 0, FULL_CAL_SEEDS);
        let winIdx = 0;
        for (let i = 1; i < finalists.length; i += 1) {
          if (fullScores[i]!.meanPlace < fullScores[winIdx]!.meanPlace - 1e-9) winIdx = i;
        }
        current[id] = clone(finalists[winIdx]!);
        const wf = getFeas(id, current[id]!);
        console.log(
          `pick ${id.padEnd(26)} | cal400=${fullScores[winIdx]!.meanPlace.toFixed(3)}등 (4-2 HP ${fullScores[winIdx]!.meanHp42.toFixed(1)}) | chain=${wf.chainHits}/400 unit=${wf.unitHits}/400 | ${shortSig(current[id]!)}`,
        );
      }
    }
    return current;
  }

  try {
    const started = Date.now();
    const s18Ids = MEASURE_DECKS.filter((id) => !isSet19(id));
    const s19Ids = MEASURE_DECKS.filter((id) => isSet19(id));

    const best18 = await optimizeSet("18", s18Ids);
    const best19 = await optimizeSet("19", s19Ids);

    // Preserve exact key order in bestActions.ts and bestActions19.ts
    const ordered18: Record<string, readonly RoundAction[]> = {};
    for (const k of Object.keys(BEST_ACTIONS)) {
      ordered18[k] = best18[k] ?? BEST_ACTIONS[k]!;
    }
    const ordered19: Record<string, readonly RoundAction[]> = {};
    for (const k of Object.keys(BEST_ACTIONS_19)) {
      ordered19[k] = best19[k] ?? BEST_ACTIONS_19[k]!;
    }

    writeFileSync(
      new URL("../src/data/bestActions.ts", import.meta.url),
      `import type { RoundAction } from "../search/buildupSim.ts";\n\n/** One shop choice per round, through the guide stage. Replay uses this list. */\nexport const BEST_ACTIONS: Readonly<Record<string, readonly RoundAction[]>> = ${JSON.stringify(ordered18, null, 2)};\n`,
    );
    writeFileSync(
      new URL("../src/data/bestActions19.ts", import.meta.url),
      `import type { RoundAction } from "../search/buildupSim.ts";\n\n/** One shop choice per round, through the guide stage. Replay uses this list. */\nexport const BEST_ACTIONS_19: Readonly<Record<string, readonly RoundAction[]>> = ${JSON.stringify(ordered19, null, 2)};\n`,
    );
    console.log(`\nWrote src/data/bestActions.ts and src/data/bestActions19.ts in ${((Date.now() - started) / 1000).toFixed(1)}s.`);
  } finally {
    await Promise.all(workers.map((w) => w.terminate()));
  }
}
