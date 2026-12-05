/**
 * Count why stored item finishes miss, without changing the shop.
 *
 *   node --experimental-strip-types scripts/diagnoseItems.ts --stream holdout --trials 3000 --out scripts/results/item-finish/holdout-misses.json
 *
 * One trial has one primary cause. The causes are the ones in src/search/itemMiss.ts.
 * shortComponents is the BIS core and tank recipes still short of received components,
 * after completed copies of those items. A trial can name more than one component.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { BEST_ACTIONS } from "../src/data/bestActions.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { ITEMS } from "../src/data/catalog.ts";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import { diagnoseTrials, withRoster, type RoundAction } from "../src/search/buildupSim.ts";
import { type ItemMiss, type ItemMissKind } from "../src/search/itemMiss.ts";
import { wilson, type RateInterval } from "../src/search/shopStats.ts";
import { shopRulesOn } from "../src/search/shopRules.ts";
import { MEASURE_DECKS, findComp, isSet19, set19Roster, type MeasureDeckId } from "./decks.ts";

const KINDS: readonly ItemMissKind[] = [
  "unit-delay",
  "unlock-delay",
  "craft-held",
  "spent-elsewhere",
  "component-missing",
  "piece-short",
];

const KIND_LABEL: Record<ItemMissKind, string> = {
  "unit-delay": "기물 지연",
  "unlock-delay": "해금 지연",
  "craft-held": "조합 보류",
  "spent-elsewhere": "다른 아이템에 사용",
  "component-missing": "특정 재료 없음",
  "piece-short": "획득 수 부족",
};

const NAMES = new Map(ITEMS.map((item) => [item.id, item.name]));

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0) return undefined;
  return process.argv[index + 1];
}

function nameOf(id: string): string {
  return NAMES.get(id) ?? id;
}

function checksum(rows: readonly { unitOk: boolean; itemOk: boolean; unitRound: number | null; itemRound: number | null; unitSpent: number; itemSpent: number; unitRerolls: number; itemRerolls: number }[]): string {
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

function rateText(rate: RateInterval): string {
  return `${rate.hits}/${rate.n} (${(rate.p * 100).toFixed(1)}%, 95% ${(rate.low * 100).toFixed(1)}–${(rate.high * 100).toFixed(1)})`;
}

type DeckReport = {
  compId: string;
  compName: string;
  trials: number;
  unit: RateInterval;
  item: RateInterval;
  itemMisses: number;
  primary: Record<ItemMissKind, number>;
  unitAlsoBlocked: Record<ItemMissKind, number>;
  unitDelayDetail: { level: number; carry: number; copies: number; gold: number; tankBenched: number };
  shortComponents: { id: string; name: string; trials: number; deficit: number }[];
  extraCrafts: { id: string; name: string; trials: number }[];
  seraphineUnlocks: number;
  checksum: string;
  runtimeMs: number;
};

function tally(compId: MeasureDeckId): DeckReport {
  const comp = findComp(compId);
  const actions = (isSet19(compId) ? BEST_ACTIONS_19 : BEST_ACTIONS)[compId];
  if (!actions) throw new Error(`no stored actions for ${compId}`);
  const started = Date.now();
  const rows = diagnoseTrials(comp, actions as readonly RoundAction[], indexes, stream);
  const misses = rows.flatMap((row) => (row.miss ? [row] : []));
  const primary = Object.fromEntries(KINDS.map((kind) => [kind, 0])) as Record<ItemMissKind, number>;
  const unitAlsoBlocked = Object.fromEntries(KINDS.map((kind) => [kind, 0])) as Record<ItemMissKind, number>;
  const unitDelayDetail = { level: 0, carry: 0, copies: 0, gold: 0, tankBenched: 0 };
  const short = new Map<string, { trials: number; deficit: number }>();
  const extras = new Map<string, number>();
  for (const row of misses) {
    const miss = row.miss as ItemMiss;
    primary[miss.primary] += 1;
    if (miss.unitBlocked) unitAlsoBlocked[miss.primary] += 1;
    if (miss.primary === "unit-delay") {
      if (row.metrics.levelShort) unitDelayDetail.level += 1;
      if (row.metrics.carryOff) unitDelayDetail.carry += 1;
      if (row.metrics.copiesShort) unitDelayDetail.copies += 1;
      if (row.metrics.goldShort) unitDelayDetail.gold += 1;
      if (row.metrics.unitOk && !row.metrics.tankFielded) unitDelayDetail.tankBenched += 1;
    }
    for (const part of miss.shortComponents) {
      const cell = short.get(part.id) ?? { trials: 0, deficit: 0 };
      cell.trials += 1;
      cell.deficit += part.need - part.have;
      short.set(part.id, cell);
    }
    for (const id of new Set(miss.extraCrafts)) extras.set(id, (extras.get(id) ?? 0) + 1);
  }
  const metrics = rows.map((row) => row.metrics);
  const sera = metrics.filter((row) => row.unlocks.some((mark) => mark.championId === "DA_Seraphine19_Indie")).length;
  return {
    compId,
    compName: comp.name,
    trials: rows.length,
    unit: wilson(metrics.filter((row) => row.unitOk).length, rows.length),
    item: wilson(metrics.filter((row) => row.itemOk).length, rows.length),
    itemMisses: misses.length,
    primary,
    unitAlsoBlocked,
    unitDelayDetail,
    shortComponents: [...short.entries()]
      .map(([id, cell]) => ({ id, name: nameOf(id), ...cell }))
      .sort((left, right) => right.trials - left.trials || right.deficit - left.deficit || left.id.localeCompare(right.id)),
    extraCrafts: [...extras.entries()]
      .map(([id, trials]) => ({ id, name: nameOf(id), trials }))
      .sort((left, right) => right.trials - left.trials || left.id.localeCompare(right.id))
      .slice(0, 8),
    seraphineUnlocks: sera,
    checksum: checksum(metrics),
    runtimeMs: Date.now() - started,
  };
}

function printDeck(row: DeckReport) {
  console.log(`${row.compName} unit ${rateText(row.unit)} | item ${rateText(row.item)} | miss ${row.itemMisses} | ${(row.runtimeMs / 1000).toFixed(1)}s`);
  const parts = KINDS.map((kind) => `${KIND_LABEL[kind]} ${row.primary[kind]}`).join(" | ");
  console.log(`  ${parts}`);
  const delay = row.unitDelayDetail;
  console.log(`  기물 지연 상세 level ${delay.level} carry ${delay.carry} copies ${delay.copies} gold ${delay.gold} tank-benched ${delay.tankBenched}`);
  const tops = row.shortComponents.slice(0, 4).map((part) => `${part.name} ${part.trials} (−${part.deficit})`).join(", ");
  console.log(`  부족한 핵심 재료 ${tops || "—"}`);
  if (row.extraCrafts.length > 0) {
    console.log(`  다른 완성 ${row.extraCrafts.slice(0, 4).map((item) => `${item.name} ${item.trials}`).join(", ")}`);
  }
  if (row.compId === "s19-hyperpop-ziggs") console.log(`  세라핀 해금 ${row.seraphineUnlocks}/${row.trials}`);
}

const streamArg = arg("stream") ?? "holdout";
if (streamArg !== "eval" && streamArg !== "tune" && streamArg !== "holdout") throw new Error("--stream must be eval, tune, or holdout");
const stream = streamArg;
const trials = Number(arg("trials") ?? 3000);
if (!Number.isInteger(trials) || trials < 1) throw new Error("--trials must be a positive integer");
const indexes = Array.from({ length: trials }, (_, index) => index);
const requested = arg("deck");
const deckIds = (requested ? requested.split(",") : [...MEASURE_DECKS]) as MeasureDeckId[];
for (const id of deckIds) {
  if (!MEASURE_DECKS.includes(id)) throw new Error(`unknown deck ${id}`);
}

shopRulesOn();
const started = Date.now();
const decks: DeckReport[] = [];
const set18 = deckIds.filter((id) => !isSet19(id));
const set19 = deckIds.filter((id) => isSet19(id));
for (const id of set18) {
  const row = tally(id);
  decks.push(row);
  printDeck(row);
}
if (set19.length > 0) {
  selectGuide("19");
  withRoster(set19Roster(BEST_ACTIONS_19), () => {
    for (const id of set19) {
      const row = tally(id);
      decks.push(row);
      printDeck(row);
    }
  });
  selectGuide("18");
}

const report = {
  stream,
  trials,
  contest: false,
  rules: shopRulesOn(),
  readAs: "Current main. No new item rule is on. One primary cause per item miss. Primary counts sum to itemMisses. unitAlsoBlocked is the part of that cause whose unit gate also failed. shortComponents counts BIS core and tank components the trial received too few of, after copies of those items that were already completed. A granted or crafted core is not a missing component.",
  generatedAt: new Date().toISOString(),
  runtimeMs: Date.now() - started,
  decks,
};

const out = arg("out");
if (out) {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);
}
console.log(`total ${(report.runtimeMs / 1000).toFixed(1)}s`);
