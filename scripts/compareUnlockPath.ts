/**
 * Compare opener lists and action lists on the tune stream only.
 * Holdout is not read here.
 */
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import { measureTrials, withRoster, type RoundAction, type ShopAction } from "../src/search/buildupSim.ts";
import { setOpenerMode, type OpenerMode } from "../src/search/unlockPlan.ts";
import { findComp, set19Roster } from "./decks.ts";

const compId = process.argv[2] ?? "s19-classical-jhin";
const from = Number(process.argv[3] ?? 0);
const count = Number(process.argv[4] ?? 200);
const comp = findComp(compId as "s19-classical-jhin");
const stored = BEST_ACTIONS_19[comp.id];
if (!stored) throw new Error("no actions");

function withAction(stage: string, action: ShopAction, source: readonly RoundAction[]): RoundAction[] {
  return source.map((row) => (row.stage === stage ? { stage, action } : { ...row }));
}

function earlyReroll(source: readonly RoundAction[]): RoundAction[] {
  return source.map((row) => (row.stage === "2-1" || row.stage === "2-2" || row.stage === "2-3" ? { stage: row.stage, action: "reroll" } : { ...row }));
}

function aggressive(source: readonly RoundAction[]): RoundAction[] {
  const levels = source.filter((row) => row.action === "level" || row.action === "split").length;
  let left = levels;
  return source.map((row) => {
    if (left > 0) {
      left -= 1;
      return { stage: row.stage, action: "level" };
    }
    return { stage: row.stage, action: row.stage === source.at(-1)?.stage ? "reroll" : "save" };
  });
}

const plans: { name: string; mode: OpenerMode; actions: readonly RoundAction[] }[] = [
  { name: "katarina-stored", mode: "katarina", actions: stored },
  { name: "renata-stored", mode: "renata", actions: stored },
  { name: "both-stored", mode: "both", actions: stored },
  { name: "samira-stored", mode: "samira", actions: stored },
  { name: "any-stored", mode: "any", actions: stored },
  { name: "katarina-early-reroll", mode: "katarina", actions: earlyReroll(stored) },
  { name: "any-early-reroll", mode: "any", actions: earlyReroll(stored) },
  { name: "katarina-aggressive", mode: "katarina", actions: aggressive(stored) },
  { name: "any-aggressive", mode: "any", actions: aggressive(stored) },
  { name: "katarina-2-1-level", mode: "katarina", actions: withAction("2-1", "level", stored) },
];

const indexes = Array.from({ length: count }, (_, index) => from + index);
selectGuide("19");
withRoster(set19Roster(BEST_ACTIONS_19), () => {
  for (const plan of plans) {
    setOpenerMode(plan.mode);
    const rows = measureTrials(comp, plan.actions, indexes, "tune");
    const unit = rows.filter((row) => row.unitOk).length;
    const item = rows.filter((row) => row.itemOk).length;
    const thresh = rows.filter((row) => row.unlocks.some((mark) => mark.championId === "DA_Thresh19"));
    const stages = new Map<string, number>();
    for (const row of thresh) {
      const stage = row.unlocks.find((mark) => mark.championId === "DA_Thresh19")?.stage ?? "?";
      stages.set(stage, (stages.get(stage) ?? 0) + 1);
    }
    const top = [...stages.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([stage, hits]) => `${stage}:${hits}`).join(",");
    console.log(`${plan.name} unit ${unit}/${count} item ${item}/${count} thresh ${thresh.length}/${count} stages ${top || "-"}`);
  }
});
