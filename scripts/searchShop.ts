/**
 * Search shop actions on the tune stream only.
 * Indexes 0..199 propose a change. Indexes 200..399 have to agree before it is kept.
 * Eval and holdout seeds are not read.
 *
 *   node --experimental-strip-types scripts/searchShop.ts --deck da-18-alune --out scripts/results/actions/da-18-alune.json
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { BEST_ACTIONS } from "../src/data/bestActions.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import {
  SHOP_ACTIONS,
  guideSeed,
  measureTrials,
  withRoster,
  type RoundAction,
  type ShopAction,
  type TrialMetrics,
} from "../src/search/buildupSim.ts";
import { acceptFinish, type FinishScore } from "../src/search/shopPolicy.ts";
import { median } from "../src/search/shopStats.ts";
import { MEASURE_DECKS, findComp, isSet19, set19Roster, type MeasureDeckId } from "./decks.ts";

const SEARCH = Array.from({ length: 200 }, (_, index) => index);
const CONFIRM = Array.from({ length: 200 }, (_, index) => index + 200);

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0) return undefined;
  return process.argv[index + 1];
}

function clone(actions: readonly RoundAction[]): RoundAction[] {
  return actions.map((row) => ({ stage: row.stage, action: row.action }));
}

function average(values: readonly number[]): number {
  if (values.length === 0) return Number.POSITIVE_INFINITY;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function scoreOf(rows: readonly TrialMetrics[]): FinishScore {
  const items = rows.filter((row) => row.itemOk);
  const units = rows.filter((row) => row.unitOk);
  return {
    itemHits: items.length,
    unitHits: units.length,
    itemRoundsMedian: items.length === 0 ? Number.POSITIVE_INFINITY : (median(items.map((row) => row.itemRound ?? 0)) ?? Number.POSITIVE_INFINITY),
    itemGoldMean: average(items.map((row) => row.itemSpent)),
    itemRerollMean: average(items.map((row) => row.itemRerolls)),
    unitRoundsMedian: units.length === 0 ? Number.POSITIVE_INFINITY : (median(units.map((row) => row.unitRound ?? 0)) ?? Number.POSITIVE_INFINITY),
    unitGoldMean: average(units.map((row) => row.unitSpent)),
    unitRerollMean: average(units.map((row) => row.unitRerolls)),
  };
}

function storedActions(compId: string): RoundAction[] {
  const actions = (isSet19(compId) ? BEST_ACTIONS_19 : BEST_ACTIONS)[compId];
  if (!actions) throw new Error(`no stored actions for ${compId}`);
  return clone(actions);
}

function variants(compId: string, stored: readonly RoundAction[]): RoundAction[][] {
  const guide = guideSeed(compId);
  const splitStored = clone(stored).map((row) => ({ ...row, action: row.action === "level" ? "split" : row.action }) as RoundAction);
  const earlySave = clone(stored).map((row) => ({
    ...row,
    action: row.stage.startsWith("2-") && row.action === "reroll" ? "save" : row.action,
  }));
  const splitGuide = clone(guide).map((row) => ({ ...row, action: row.action === "level" ? "split" : row.action }) as RoundAction);
  return [clone(stored), clone(guide), splitStored, earlySave, splitGuide];
}

type Scored = { actions: RoundAction[]; search: FinishScore; confirm: FinishScore };

function measure(compId: string, actions: readonly RoundAction[], indexes: readonly number[]): FinishScore {
  return scoreOf(measureTrials(findComp(compId), actions, indexes, "tune"));
}

function consider(compId: string, actions: readonly RoundAction[], best: Scored): Scored {
  const search = measure(compId, actions, SEARCH);
  if (!acceptFinish(search, best.search)) return best;
  const confirm = measure(compId, actions, CONFIRM);
  if (!acceptFinish(confirm, best.confirm)) return best;
  console.log(
    `accept ${findComp(compId).name} item ${best.confirm.itemHits}->${confirm.itemHits} unit ${best.confirm.unitHits}->${confirm.unitHits} gold ${best.confirm.itemGoldMean.toFixed(1)}/${best.confirm.unitGoldMean.toFixed(1)} -> ${confirm.itemGoldMean.toFixed(1)}/${confirm.unitGoldMean.toFixed(1)}`,
  );
  return { actions: clone(actions), search, confirm };
}

function searchDeck(compId: MeasureDeckId): RoundAction[] {
  const stored = storedActions(compId);
  let best: Scored = { actions: clone(stored), search: measure(compId, stored, SEARCH), confirm: measure(compId, stored, CONFIRM) };
  console.log(
    `base ${findComp(compId).name} search item ${best.search.itemHits} unit ${best.search.unitHits} confirm item ${best.confirm.itemHits} unit ${best.confirm.unitHits}`,
  );
  for (const candidate of variants(compId, stored)) {
    best = consider(compId, candidate, best);
  }
  for (let pass = 0; pass < 2; pass += 1) {
    let improved = false;
    for (let index = 0; index < best.actions.length; index += 1) {
      for (const action of SHOP_ACTIONS) {
        if (action === best.actions[index]?.action) continue;
        const next = clone(best.actions);
        const row = next[index];
        if (!row) continue;
        row.action = action as ShopAction;
        const updated = consider(compId, next, best);
        if (updated !== best) {
          best = updated;
          improved = true;
        }
      }
    }
    if (!improved) break;
  }
  console.log(`chosen ${findComp(compId).name} ${best.actions.map((row) => `${row.stage}:${row.action}`).join(" ")}`);
  return best.actions;
}

const requested = arg("deck");
const deckIds = (requested ? requested.split(",") : [...MEASURE_DECKS]) as MeasureDeckId[];
for (const id of deckIds) {
  if (!MEASURE_DECKS.includes(id)) throw new Error(`unknown deck ${id}`);
}
const out = arg("out");
const found: Record<string, RoundAction[]> = {};

function run(ids: MeasureDeckId[]) {
  for (const id of ids) {
    const started = Date.now();
    found[id] = searchDeck(id);
    console.log(`${findComp(id).name} ${(Date.now() - started) / 1000}s`);
  }
}

const set18 = deckIds.filter((id) => !isSet19(id));
const set19 = deckIds.filter((id) => isSet19(id));
run(set18);
if (set19.length > 0) {
  selectGuide("19");
  withRoster(set19Roster(BEST_ACTIONS_19), () => run(set19));
  selectGuide("18");
}

if (out) {
  mkdirSync(dirname(out), { recursive: true });
  const payload = deckIds.length === 1 ? found[deckIds[0]!] : found;
  writeFileSync(out, `${JSON.stringify(payload, null, 2)}\n`);
}
