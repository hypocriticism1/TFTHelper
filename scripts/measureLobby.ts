/**
 * Eight-player lobby on a measure stream.
 *
 *   node --experimental-strip-types scripts/measureLobby.ts --stream holdout --trials 3000 --same 0,1,2,3 --out scripts/results/lobby/holdout.json
 *
 * --contest fixed is the table: N of the other seven play this deck, and the rest are drawn
 * from the other stored decks of the set by their published game counts.
 * Same-deck 0 is that full lobby with none of them on this deck. It is not the solo flag.
 * The solo flag is --contest solo, and that path is the single-player pool.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { BEST_ACTIONS } from "../src/data/bestActions.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import {
  measureTrials,
  withRoster,
  type LobbyMeasure,
  type MeasureStream,
  type RoundAction,
  type TrialMetrics,
} from "../src/search/buildupSim.ts";
import { moment, wilson, type RateInterval } from "../src/search/shopStats.ts";
import { MEASURE_DECKS, findComp, isSet19, set19Roster, type MeasureDeckId } from "./decks.ts";

type Cell = {
  compId: string;
  compName: string;
  set: "18" | "19";
  same: number;
  trials: number;
  unit: RateInterval;
  item: RateInterval;
  unitMedianRound: number | null;
  itemMedianRound: number | null;
  unitMedianStage: string | null;
  itemMedianStage: string | null;
  runtimeMs: number;
  versusMain?: { unit: string; item: string };
};

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0) return undefined;
  return process.argv[index + 1];
}

function streamOf(value: string | undefined): MeasureStream {
  if (value === "eval" || value === "tune" || value === "holdout") return value;
  throw new Error("--stream must be eval, tune, or holdout");
}

function actionsFor(compId: string): readonly RoundAction[] {
  const actions = (isSet19(compId) ? BEST_ACTIONS_19 : BEST_ACTIONS)[compId];
  if (!actions) throw new Error(`no stored actions for ${compId}`);
  return actions;
}

function medianStage(rows: readonly TrialMetrics[], kind: "unit" | "item"): string | null {
  const picked: { round: number; stage: string }[] = [];
  for (const row of rows) {
    if (kind === "unit" && row.unitOk && row.unitRound != null && row.unitStage) picked.push({ round: row.unitRound, stage: row.unitStage });
    if (kind === "item" && row.itemOk && row.itemRound != null && row.itemStage) picked.push({ round: row.itemRound, stage: row.itemStage });
  }
  picked.sort((left, right) => left.round - right.round || left.stage.localeCompare(right.stage));
  if (picked.length === 0) return null;
  return picked[Math.floor((picked.length - 1) / 2)]?.stage ?? null;
}

function cell(compId: MeasureDeckId, same: number, rows: readonly TrialMetrics[], runtimeMs: number): Cell {
  const comp = findComp(compId);
  const unitRows = rows.filter((row) => row.unitOk);
  const itemRows = rows.filter((row) => row.itemOk);
  return {
    compId,
    compName: comp.name,
    set: isSet19(compId) ? "19" : "18",
    same,
    trials: rows.length,
    unit: wilson(unitRows.length, rows.length),
    item: wilson(itemRows.length, rows.length),
    unitMedianRound: moment(unitRows.map((row) => row.unitRound ?? 0))?.median ?? null,
    itemMedianRound: moment(itemRows.map((row) => row.itemRound ?? 0))?.median ?? null,
    unitMedianStage: medianStage(rows, "unit"),
    itemMedianStage: medianStage(rows, "item"),
    runtimeMs,
  };
}

function runOne(compId: MeasureDeckId, same: number, indexes: readonly number[], stream: MeasureStream): Cell {
  const lobby: LobbyMeasure = { mode: "fixed", same };
  const started = Date.now();
  const rows = measureTrials(findComp(compId), actionsFor(compId), indexes, stream, { lobby });
  return cell(compId, same, rows, Date.now() - started);
}

type MainRate = { hits: number; n: number; low: number; high: number };

function overlaps(left: RateInterval, right: MainRate): boolean {
  return left.low <= right.high && right.low <= left.high;
}

function verdict(row: RateInterval, main: MainRate): string {
  if (row.hits === main.hits && row.n === main.n) return "hit";
  if (overlaps(row, main)) return "interval";
  return "outside";
}

function mainRates(): Map<string, { unit: MainRate; item: MainRate }> {
  const horizon = JSON.parse(readFileSync(new URL("./results/item-finish/holdout-horizon.json", import.meta.url), "utf8")) as {
    decks: { compId: string; unit: MainRate; item: MainRate }[];
  };
  const found = new Map(horizon.decks.map((deck) => [deck.compId, { unit: deck.unit, item: deck.item }]));
  const jhin = found.get("s19-classical-jhin");
  if (!jhin) throw new Error("missing jhin baseline");
  // Current main turned jhinCraftSave on. Unit hits stayed 2844. The 5-1 item hits moved to 2664.
  jhin.item = {
    hits: 2664,
    n: 3000,
    low: 0.8762148526106215,
    high: 0.8987927243534901,
  };
  return found;
}

function attachMain(rows: Cell[]) {
  let main: Map<string, { unit: MainRate; item: MainRate }>;
  try {
    main = mainRates();
  } catch (error) {
    console.error(`main baseline was not attached: ${error instanceof Error ? error.message : error}`);
    return;
  }
  for (const row of rows) {
    if (row.same !== 0 || row.trials !== 3000) continue;
    const base = main.get(row.compId);
    if (!base || base.unit.n !== row.trials) continue;
    row.versusMain = { unit: verdict(row.unit, base.unit), item: verdict(row.item, base.item) };
  }
}

const stream = streamOf(arg("stream") ?? "holdout");
const trials = Number(arg("trials") ?? 3000);
if (!Number.isInteger(trials) || trials < 1) throw new Error("--trials must be a positive integer");
const requested = arg("deck");
const deckIds = (requested ? requested.split(",") : [...MEASURE_DECKS]) as MeasureDeckId[];
for (const id of deckIds) {
  if (!MEASURE_DECKS.includes(id)) throw new Error(`unknown deck ${id}`);
}
const sameArg = arg("same") ?? "0,1,2,3";
const sames = sameArg.split(",").map((part) => Number(part));
for (const same of sames) {
  if (!Number.isInteger(same) || same < 0 || same > 7) throw new Error("--same must be integers from 0 to 7");
}
const indexes = Array.from({ length: trials }, (_, index) => index);
const started = Date.now();
const rows: Cell[] = [];

function runIds(ids: readonly MeasureDeckId[]) {
  for (const id of ids) {
    for (const same of sames) {
      const row = runOne(id, same, indexes, stream);
      rows.push(row);
      console.log(
        `${row.compName} same ${row.same} unit ${row.unit.hits}/${row.unit.n} (${(row.unit.p * 100).toFixed(1)}%) @ ${row.unitMedianStage ?? "—"} med ${row.unitMedianRound ?? "—"} | item ${row.item.hits}/${row.item.n} (${(row.item.p * 100).toFixed(1)}%) @ ${row.itemMedianStage ?? "—"} | ${(row.runtimeMs / 1000).toFixed(1)}s`,
      );
    }
  }
}

const set18 = deckIds.filter((id) => !isSet19(id));
const set19 = deckIds.filter((id) => isSet19(id));
runIds(set18);
if (set19.length > 0) {
  selectGuide("19");
  withRoster(set19Roster(BEST_ACTIONS_19), () => runIds(set19));
  selectGuide("18");
}

attachMain(rows);
const report = {
  stream,
  trials,
  seeds: `0-${trials - 1}`,
  wilson: "95%",
  lobby: "fixed",
  pool: "One pool per trial. Copies per cost are POOL_COPIES_18. Lux forms share poolKey DA_Lux18_Base. An unlocked champion's copies are added to that pool once.",
  assignment:
    "N rivals play the measured deck. The other 7-N are drawn, with replacement, from the other stored decks of the set, weighted by the published games field. The draw uses mulberry32(fnv32('lobby-deck' + NUL + trialSeed)) and does not consume the measured player's rng.",
  order:
    "The measured player acts first each round, then rivals in slot order. Every seat sells before the next seat of that round starts, because each seat plays the whole round before the next seat. Rival rng is mulberry32(fnv32('lobby-rival' + NUL + trialSeed + NUL + slot)).",
  solo: "Omit --contest, or pass --contest solo. That path does not build rivals. Same-deck 0 here is not that path.",
  generatedAt: new Date().toISOString(),
  runtimeMs: Date.now() - started,
  rows,
};

const out = arg("out");
if (out) writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);
console.log(`total ${(report.runtimeMs / 1000).toFixed(1)}s`);
