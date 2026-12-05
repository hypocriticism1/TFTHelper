/**
 * Replay the stored shop paths on a named seed stream.
 *
 *   node --experimental-strip-types scripts/measureShop.ts --stream eval --trials 3000 --out scripts/results/eval-before.json
 *
 * Streams are disjoint: eval, tune, holdout. The stored-path replay seed is none of these.
 * The default is a solo lobby: this player has the pool, which is the old contest-off measurement.
 * --contest solo is that default. --contest meta draws the other seven by published game counts.
 * --contest fixed --same N locks N of them to this deck and draws the rest from the other decks.
 * The old flag that removed 3 copies of each final unit is not a lobby and is rejected.
 */
import { writeFileSync } from "node:fs";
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
import { moment, wilson, type Moment, type RateInterval } from "../src/search/shopStats.ts";
import { setReforgeSurplus } from "../src/search/itemTools.ts";
import { setShopRules, shopRulesNamed } from "../src/search/shopRules.ts";
import { stageBefore } from "../src/search/unlockProgress.ts";
import { MEASURE_DECKS, findComp, isSet19, set19Roster, type MeasureDeckId } from "./decks.ts";

type StageRow = { round: number; stage: string };

type DeckSummary = {
  compId: string;
  compName: string;
  set: "18" | "19";
  trials: number;
  unit: RateInterval;
  item: RateInterval;
  strict: RateInterval;
  legacyItem: RateInterval;
  legacyStrict: RateInterval;
  itemAt42: RateInterval;
  itemAt45: RateInterval;
  itemAt51: RateInterval;
  unitRounds: Moment | null;
  itemRounds: Moment | null;
  unitGold: Moment | null;
  itemGold: Moment | null;
  unitRerolls: Moment | null;
  itemRerolls: Moment | null;
  unitMedianStage: string | null;
  itemMedianStage: string | null;
  unlocks: {
    championId: string;
    unlocked: number;
    medianStage: string | null;
    before42: number;
    before42OfUnlocks: number;
    before42OfTrials: number;
  }[];
  runtimeMs: number;
  checksum: string;
  diagnose?: {
    itemMisses: number;
    levelShort: number;
    carryOff: number;
    copiesShort: number;
    goldShort: number;
    gearShort: number;
    craftedButUnfinished: number;
      tankOwnedNotFielded: number;
      itemsNotCrafted: number;
      tankOwned: number;
      tankFielded: number;
      unitAndCrafted: number;
      unitAndGearMiss: number;
    };
};

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0) return undefined;
  return process.argv[index + 1];
}

function flag(name: string): boolean {
  return process.argv.includes(`--${name}`);
}

function streamOf(value: string | undefined): MeasureStream {
  if (value === "eval" || value === "tune" || value === "holdout") return value;
  throw new Error("--stream must be eval, tune, or holdout");
}

function checksum(rows: readonly TrialMetrics[]): string {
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

function stages(rows: readonly TrialMetrics[], kind: "unit" | "item"): StageRow[] {
  const picked: StageRow[] = [];
  for (const row of rows) {
    if (kind === "unit" && row.unitOk && row.unitRound != null && row.unitStage) {
      picked.push({ round: row.unitRound, stage: row.unitStage });
    }
    if (kind === "item" && row.itemOk && row.itemRound != null && row.itemStage) {
      picked.push({ round: row.itemRound, stage: row.itemStage });
    }
  }
  picked.sort((left, right) => left.round - right.round || left.stage.localeCompare(right.stage));
  return picked;
}

function medianStage(picked: readonly StageRow[]): string | null {
  if (picked.length === 0) return null;
  return picked[Math.floor((picked.length - 1) / 2)]?.stage ?? null;
}

function medianStageId(stages: readonly string[]): string | null {
  if (stages.length === 0) return null;
  const sorted = stages.slice().sort((left, right) => (stageBefore(left, right) ? -1 : stageBefore(right, left) ? 1 : 0));
  return sorted[Math.floor((sorted.length - 1) / 2)] ?? null;
}

function unlockReport(rows: readonly TrialMetrics[]): DeckSummary["unlocks"] {
  const ids = new Set<string>();
  for (const row of rows) for (const mark of row.unlocks) ids.add(mark.championId);
  return [...ids].sort().map((championId) => {
    const marks = rows.flatMap((row) => row.unlocks.filter((mark) => mark.championId === championId));
    const before42 = marks.filter((mark) => stageBefore(mark.stage, "4-2")).length;
    return {
      championId,
      unlocked: marks.length,
      medianStage: medianStageId(marks.map((mark) => mark.stage)),
      before42,
      before42OfUnlocks: marks.length === 0 ? 0 : before42 / marks.length,
      before42OfTrials: rows.length === 0 ? 0 : before42 / rows.length,
    };
  });
}

function summarize(compId: string, compName: string, rows: readonly TrialMetrics[], runtimeMs: number, diagnose: boolean): DeckSummary {
  const unitHits = rows.filter((row) => row.unitOk).length;
  const itemHits = rows.filter((row) => row.itemOk).length;
  const strictHits = rows.filter((row) => row.strictOk).length;
  const unitRows = rows.filter((row) => row.unitOk);
  const itemRows = rows.filter((row) => row.itemOk);
  const summary: DeckSummary = {
    compId,
    compName,
    set: isSet19(compId) ? "19" : "18",
    trials: rows.length,
    unit: wilson(unitHits, rows.length),
    item: wilson(itemHits, rows.length),
    strict: wilson(strictHits, rows.length),
    legacyItem: wilson(rows.filter((row) => row.legacyItemOk).length, rows.length),
    legacyStrict: wilson(rows.filter((row) => row.legacyStrictOk).length, rows.length),
    itemAt42: wilson(rows.filter((row) => row.itemAt42).length, rows.length),
    itemAt45: wilson(rows.filter((row) => row.itemAt45).length, rows.length),
    itemAt51: wilson(rows.filter((row) => row.itemAt51).length, rows.length),
    unitRounds: moment(unitRows.map((row) => row.unitRound ?? 0)),
    itemRounds: moment(itemRows.map((row) => row.itemRound ?? 0)),
    unitGold: moment(unitRows.map((row) => row.unitSpent)),
    itemGold: moment(itemRows.map((row) => row.itemSpent)),
    unitRerolls: moment(unitRows.map((row) => row.unitRerolls)),
    itemRerolls: moment(itemRows.map((row) => row.itemRerolls)),
    unitMedianStage: medianStage(stages(rows, "unit")),
    itemMedianStage: medianStage(stages(rows, "item")),
    unlocks: unlockReport(rows),
    runtimeMs,
    checksum: checksum(rows),
  };
  if (diagnose) {
    const misses = rows.filter((row) => !row.itemOk);
    summary.diagnose = {
      itemMisses: misses.length,
      levelShort: misses.filter((row) => row.levelShort).length,
      carryOff: misses.filter((row) => row.carryOff).length,
      copiesShort: misses.filter((row) => row.copiesShort).length,
      goldShort: misses.filter((row) => row.goldShort).length,
      gearShort: misses.filter((row) => row.gearShort).length,
      craftedButUnfinished: rows.filter((row) => row.itemsCrafted && !row.itemOk).length,
      tankOwnedNotFielded: rows.filter((row) => row.tankOwned && !row.tankFielded).length,
      itemsNotCrafted: rows.filter((row) => !row.itemsCrafted).length,
      tankOwned: rows.filter((row) => row.tankOwned).length,
      tankFielded: rows.filter((row) => row.tankFielded).length,
      unitAndCrafted: rows.filter((row) => row.unitOk && row.itemsCrafted).length,
      unitAndGearMiss: rows.filter((row) => row.unitOk && row.gearShort).length,
    };
  }
  return summary;
}

function rateText(rate: RateInterval): string {
  return `${rate.hits}/${rate.n} (${(rate.p * 100).toFixed(1)}%, 95% ${((rate.low * 100).toFixed(1))}–${(rate.high * 100).toFixed(1)})`;
}

function momentText(value: Moment | null): string {
  if (!value) return "—";
  const spread = value.sd == null || value.ci95Low == null || value.ci95High == null
    ? ""
    : ` sd ${value.sd.toFixed(1)} CI ${value.ci95Low.toFixed(1)}–${value.ci95High.toFixed(1)}`;
  return `med ${value.median.toFixed(1)} mean ${value.mean.toFixed(1)}${spread}`;
}

function printTable(rows: readonly DeckSummary[]) {
  for (const row of rows) {
    console.log(
      [
        row.compName,
        `unit ${rateText(row.unit)}`,
        `item ${rateText(row.item)}`,
        `strict ${rateText(row.strict)}`,
        `legacy-item ${rateText(row.legacyItem)}`,
        `legacy-strict ${rateText(row.legacyStrict)}`,
        `at 4-2 ${rateText(row.itemAt42)}`,
        `at 4-5 ${rateText(row.itemAt45)}`,
        `at 5-1 ${rateText(row.itemAt51)}`,
        `unit rounds ${momentText(row.unitRounds)} @ ${row.unitMedianStage ?? "—"}`,
        `item rounds ${momentText(row.itemRounds)} @ ${row.itemMedianStage ?? "—"}`,
        `unit gold ${momentText(row.unitGold)}`,
        `item gold ${momentText(row.itemGold)}`,
        `unit rerolls ${momentText(row.unitRerolls)}`,
        `item rerolls ${momentText(row.itemRerolls)}`,
        `${(row.runtimeMs / 1000).toFixed(2)}s`,
      ].join(" | "),
    );
    for (const unlock of row.unlocks) {
      console.log(
        `  unlock ${unlock.championId} ${unlock.unlocked}/${row.trials} median ${unlock.medianStage ?? "—"} before 4-2 ${unlock.before42}/${unlock.unlocked} of unlocks, ${unlock.before42}/${row.trials} of trials`,
      );
    }
    if (row.diagnose) {
      console.log(
        `  miss ${row.diagnose.itemMisses} level ${row.diagnose.levelShort} carry ${row.diagnose.carryOff} copies ${row.diagnose.copiesShort} gold ${row.diagnose.goldShort} gear ${row.diagnose.gearShort} crafted-unfinished ${row.diagnose.craftedButUnfinished} tank-benched ${row.diagnose.tankOwnedNotFielded} not-crafted ${row.diagnose.itemsNotCrafted} tank-owned ${row.diagnose.tankOwned} tank-fielded ${row.diagnose.tankFielded} unit+crafted ${row.diagnose.unitAndCrafted} unit+gear-miss ${row.diagnose.unitAndGearMiss}`,
      );
    }
  }
}

function actionsFor(compId: string): readonly RoundAction[] {
  const actions = (isSet19(compId) ? BEST_ACTIONS_19 : BEST_ACTIONS)[compId];
  if (!actions) throw new Error(`no stored actions for ${compId}`);
  return actions;
}

function contestMode(): LobbyMeasure | undefined {
  const index = process.argv.indexOf("--contest");
  if (index < 0) return undefined;
  const value = process.argv[index + 1];
  if (value !== "solo" && value !== "meta" && value !== "fixed") {
    throw new Error("--contest takes solo, meta, or fixed. Removing 3 copies at the start is not a lobby. Omit the flag for solo.");
  }
  if (value === "solo") return { mode: "solo" };
  const same = value === "fixed" ? Number(arg("same") ?? "0") : undefined;
  if (value === "fixed" && (!Number.isInteger(same) || (same ?? -1) < 0 || (same ?? 8) > 7)) {
    throw new Error("--same must be an integer from 0 to 7");
  }
  return { mode: value, same };
}

function runDeck(compId: MeasureDeckId, indexes: readonly number[], stream: MeasureStream, lobby: LobbyMeasure | undefined): DeckSummary {
  const comp = findComp(compId);
  const started = Date.now();
  const rows = measureTrials(comp, actionsFor(compId), indexes, stream, lobby ? { lobby } : undefined);
  return summarize(compId, comp.name, rows, Date.now() - started, flag("diagnose"));
}

if (flag("lobby")) {
  const { main } = await import("./measureLobbyHealth.ts");
  await main();
  process.exit(0);
}

const rulesName = arg("rules") ?? "all";
let rules = shopRulesNamed(rulesName);
const unlockArg = arg("unlock");
if (unlockArg === "off" || unlockArg === "on") rules = setShopRules({ unlockShop: unlockArg === "on" });
else if (unlockArg != null) throw new Error("--unlock must be on or off");
const pathArg = arg("path");
if (pathArg === "off" || pathArg === "on") rules = setShopRules({ unlockPath: pathArg === "on" });
else if (pathArg != null) throw new Error("--path must be on or off");
const hyperArg = arg("hyperpop");
if (hyperArg === "off" || hyperArg === "on") rules = setShopRules({ hyperpopUnlock: hyperArg === "on" });
else if (hyperArg != null) throw new Error("--hyperpop must be on or off");
for (const [name, key] of [
  ["alt", "altItems"],
  ["focus", "focusComponents"],
  ["craft", "craftSave"],
  ["gap", "gapCarousel"],
  ["reforge", "itemReforge"],
  ["remover", "itemRemover"],
  ["anvil", "holdAnvil"],
  ["five", "itemAtFiveOne"],
  ["loose", "looseTank"],
  ["jhin-craft", "jhinCraftSave"],
  ["jhin-bow", "jhinGloveBow"],
] as const) {
  const value = arg(name);
  if (value === "off" || value === "on") rules = setShopRules({ [key]: value === "on" });
  else if (value != null) throw new Error(`--${name} must be on or off`);
}
const parts = arg("reforge-parts");
if (parts === "off" || parts === "on") setReforgeSurplus(parts === "on");
else if (parts != null) throw new Error("--reforge-parts must be on or off");
const stream = streamOf(arg("stream"));
const trials = Number(arg("trials") ?? (stream === "eval" ? 3000 : stream === "holdout" ? 1000 : 400));
if (!Number.isInteger(trials) || trials < 1) throw new Error("--trials must be a positive integer");
const lobby = contestMode();
const requested = arg("deck");
const deckIds = (requested ? requested.split(",") : [...MEASURE_DECKS]) as MeasureDeckId[];
for (const id of deckIds) {
  if (!MEASURE_DECKS.includes(id)) throw new Error(`unknown deck ${id}`);
}
const indexes = Array.from({ length: trials }, (_, index) => index);
const started = Date.now();
const summaries: DeckSummary[] = [];

const set18 = deckIds.filter((id) => !isSet19(id));
const set19 = deckIds.filter((id) => isSet19(id));
for (const id of set18) summaries.push(runDeck(id, indexes, stream, lobby));
if (set19.length > 0) {
  selectGuide("19");
  withRoster(set19Roster(BEST_ACTIONS_19), () => {
    for (const id of set19) summaries.push(runDeck(id, indexes, stream, lobby));
  });
  selectGuide("18");
}

const ordered = MEASURE_DECKS.filter((id) => deckIds.includes(id)).map((id) => {
  const row = summaries.find((summary) => summary.compId === id);
  if (!row) throw new Error(id);
  return row;
});

const report = {
  stream,
  rules: rulesName,
  ruleFlags: rules,
  trials,
  lobby: lobby?.mode ?? "solo",
  same: lobby?.mode === "fixed" ? (lobby.same ?? 0) : null,
  lobbyNote:
    (lobby?.mode ?? "solo") === "solo"
      ? "Solo. This player has the pool. The other seven do not buy. This is the previous contest-off measurement."
      : lobby?.mode === "meta"
        ? "Eight players share the pool. The other seven are drawn with replacement by published game counts of the stored decks in this set."
        : `Eight players share the pool. ${lobby?.same ?? 0} of the other seven play this deck. The rest are drawn from the other stored decks by published game counts.`,
  seed: "mulberry32((fnv32(stream + NUL + compId) + index * 997) >>> 0), index 0..trials-1. Not the stored-path replay seed.",
  gold: "Gold paid for units, XP buys, and 2-gold rerolls, up to the first round the deadline gate held. Income is not subtracted. The free shop each round is not a reroll.",
  rounds: "Rounds from 2-1 through the first round the deadline gate held, among trials that still hold that gate at the guide stage.",
  generatedAt: new Date().toISOString(),
  runtimeMs: Date.now() - started,
  decks: ordered,
};

const out = arg("out");
if (out) writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);
printTable(ordered);
console.log(`total ${(report.runtimeMs / 1000).toFixed(2)}s ${stream} trials ${trials} lobby ${report.lobby} same ${report.same ?? "—"} rules ${rulesName}`);
