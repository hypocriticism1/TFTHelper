/**
 * Tune-only search of one reroll or level move per deck.
 *
 *   node --experimental-strip-types scripts/searchTiming.ts
 *
 * Select is tune index 0–199. Confirm is 200–399. A move is kept only when
 * both halves gain item finishes and neither half loses a unit finish.
 * This script does not read the holdout stream.
 *
 * Seraphine plans reroll 2-1, 2-1+2-2, and 2-1+2-2+2-3 on Ziggs. They count
 * paid refreshes before 2-4. A plan that lowers Ziggs unit or item hits is
 * reported and not kept.
 */
import { writeFileSync } from "node:fs";
import { BEST_ACTIONS } from "../src/data/bestActions.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import { measureTrials, withRoster, type RoundAction, type ShopAction } from "../src/search/buildupSim.ts";
import { shopRulesOn } from "../src/search/shopRules.ts";
import { setHyperpopPlan } from "../src/search/unlockPlan.ts";
import { MEASURE_DECKS, findComp, isSet19, set19Roster, type MeasureDeckId } from "./decks.ts";

const SELECT = Array.from({ length: 200 }, (_, index) => index);
const CONFIRM = Array.from({ length: 200 }, (_, index) => index + 200);
const SERAPHINE = "DA_Seraphine19_Indie";

type Score = { unit: number; item: number; strict: number; seraphine: number };

function score(compId: MeasureDeckId, actions: readonly RoundAction[], indexes: readonly number[]): Score {
  const comp = findComp(compId);
  const run = () => {
    const rows = measureTrials(comp, actions, indexes, "tune");
    return {
      unit: rows.filter((row) => row.unitOk).length,
      item: rows.filter((row) => row.itemOk).length,
      strict: rows.filter((row) => row.strictOk).length,
      seraphine: rows.filter((row) => row.unlocks.some((mark) => mark.championId === SERAPHINE)).length,
    };
  };
  if (!isSet19(compId)) return run();
  selectGuide("19");
  const scored = withRoster(set19Roster(BEST_ACTIONS_19), run);
  selectGuide("18");
  return scored;
}

function baseActions(compId: MeasureDeckId): RoundAction[] {
  const stored = (isSet19(compId) ? BEST_ACTIONS_19 : BEST_ACTIONS)[compId];
  if (!stored) throw new Error(`no stored actions for ${compId}`);
  return stored.map((row) => ({ stage: row.stage, action: row.action }));
}

function neighbors(actions: readonly RoundAction[]): { label: string; actions: RoundAction[] }[] {
  const found: { label: string; actions: RoundAction[] }[] = [];
  for (let index = 0; index < actions.length; index += 1) {
    const current = actions[index]!;
    if (current.action === "save" || current.action === "reroll") {
      const next = actions.map((row) => ({ ...row }));
      const flipped: ShopAction = current.action === "save" ? "reroll" : "save";
      next[index] = { stage: current.stage, action: flipped };
      found.push({ label: `${current.stage} ${current.action}->${flipped}`, actions: next });
    }
    if (current.action !== "level") continue;
    for (const other of [index - 1, index + 1]) {
      const side = actions[other];
      if (!side || (side.action !== "save" && side.action !== "reroll")) continue;
      const next = actions.map((row) => ({ ...row }));
      next[index] = { stage: current.stage, action: side.action };
      next[other] = { stage: side.stage, action: "level" };
      found.push({ label: `level ${current.stage}->${side.stage}`, actions: next });
    }
  }
  return found;
}

function better(next: Score, base: Score): boolean {
  return next.item > base.item && next.unit >= base.unit;
}

shopRulesOn();
setHyperpopPlan({ pin: true, rerollStages: [], levelStages: [] });

const decks: {
  compId: string;
  base: { select: Score; confirm: Score };
  kept: string | null;
  keptScore: { select: Score; confirm: Score } | null;
  seraphine: { plan: string; select: Score; confirm: Score }[];
}[] = [];

for (const compId of MEASURE_DECKS) {
  const actions = baseActions(compId);
  const baseSelect = score(compId, actions, SELECT);
  let best: { label: string; actions: RoundAction[]; select: Score } | null = null;
  for (const move of neighbors(actions)) {
    const select = score(compId, move.actions, SELECT);
    if (!better(select, baseSelect)) continue;
    if (!best || select.item > best.select.item || (select.item === best.select.item && select.unit > best.select.unit)) {
      best = { label: move.label, actions: move.actions, select };
    }
  }
  const baseConfirm = score(compId, actions, CONFIRM);
  let kept: string | null = null;
  let keptScore: { select: Score; confirm: Score } | null = null;
  if (best) {
    const confirm = score(compId, best.actions, CONFIRM);
    if (better(confirm, baseConfirm)) {
      kept = best.label;
      keptScore = { select: best.select, confirm };
    }
  }
  const seraphine: { plan: string; select: Score; confirm: Score }[] = [];
  if (compId === "s19-hyperpop-ziggs") {
    for (const stages of [[], ["2-1"], ["2-1", "2-2"], ["2-1", "2-2", "2-3"]] as const) {
      setHyperpopPlan({ pin: true, rerollStages: stages, levelStages: [] });
      const plan = stages.length === 0 ? "none" : stages.join("+");
      seraphine.push({ plan, select: score(compId, actions, SELECT), confirm: score(compId, actions, CONFIRM) });
    }
    setHyperpopPlan({ pin: true, rerollStages: [], levelStages: [] });
  }
  decks.push({ compId, base: { select: baseSelect, confirm: baseConfirm }, kept, keptScore, seraphine });
  console.log(
    `${compId} base select ${baseSelect.unit}/${baseSelect.item} confirm ${baseConfirm.unit}/${baseConfirm.item} kept ${kept ?? "none"}`,
  );
  for (const row of seraphine) {
    console.log(
      `  seraphine ${row.plan} select ${row.select.unit}/${row.select.item} unlock ${row.select.seraphine} confirm ${row.confirm.unit}/${row.confirm.item} unlock ${row.confirm.seraphine}`,
    );
  }
}

const out = {
  stream: "tune",
  select: "0-199",
  confirm: "200-399",
  rule: "Keep one move only when both halves raise item hits and neither half lowers unit hits. Holdout is not used.",
  generatedAt: new Date().toISOString(),
  decks,
};
writeFileSync("scripts/results/item-finish/tune-timing.json", `${JSON.stringify(out, null, 2)}\n`);
console.log("wrote scripts/results/item-finish/tune-timing.json");
