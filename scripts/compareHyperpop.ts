/**
 * Compare Ziggs fielding, level timing, and Seraphine rerolls on the tune stream.
 * Holdout is not read here. N is not chosen here.
 */
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import { measureTrials, withRoster } from "../src/search/buildupSim.ts";
import { setHyperpopPlan, type HyperpopPlan } from "../src/search/unlockPlan.ts";
import { findComp, set19Roster } from "./decks.ts";

const from = Number(process.argv[2] ?? 0);
const count = Number(process.argv[3] ?? 200);
const phase = process.argv[4] ?? "path";
const comp = findComp("s19-hyperpop-ziggs");
const stored = BEST_ACTIONS_19[comp.id];
if (!stored) throw new Error("no ziggs actions");

const QUESTS = ["DA_Kobuko19", "DA_Lulu19", "DA_Tristana19", "DA_Teemo19", "DA_Seraphine19_Indie"];

function report(name: string, plan: HyperpopPlan) {
  setHyperpopPlan(plan);
  const rows = measureTrials(comp, stored, Array.from({ length: count }, (_, index) => from + index), "tune");
  const unit = rows.filter((row) => row.unitOk).length;
  const item = rows.filter((row) => row.itemOk).length;
  const marks = QUESTS.map((id) => {
    const hits = rows.filter((row) => row.unlocks.some((mark) => mark.championId === id)).length;
    return `${id.replace("DA_", "").replace("19", "").replace("_Indie", "")}:${hits}`;
  }).join(" ");
  console.log(`${name} unit ${unit}/${count} item ${item}/${count} ${marks}`);
}

const none: readonly string[] = [];
const plans: { name: string; plan: HyperpopPlan }[] =
  phase === "sera"
    ? [
        { name: "pin-stored-no-sera", plan: { pin: true, rerollStages: none, levelStages: none } },
        { name: "pin-stored-r21", plan: { pin: true, rerollStages: ["2-1"], levelStages: none } },
        { name: "pin-stored-r2122", plan: { pin: true, rerollStages: ["2-1", "2-2"], levelStages: none } },
        { name: "pin-stored-r212223", plan: { pin: true, rerollStages: ["2-1", "2-2", "2-3"], levelStages: none } },
        { name: "open-stored-r21", plan: { pin: false, rerollStages: ["2-1"], levelStages: none } },
        { name: "levels-r21", plan: { pin: true, rerollStages: ["2-1"], levelStages: ["2-3", "3-2"] } },
      ]
    : [
        { name: "pin-stored", plan: { pin: true, rerollStages: none, levelStages: none } },
        { name: "open-stored", plan: { pin: false, rerollStages: none, levelStages: none } },
        { name: "pin-levels", plan: { pin: true, rerollStages: none, levelStages: ["2-3", "3-2"] } },
        { name: "open-levels", plan: { pin: false, rerollStages: none, levelStages: ["2-3", "3-2"] } },
      ];

selectGuide("19");
withRoster(set19Roster(BEST_ACTIONS_19), () => {
  for (const row of plans) report(row.name, row.plan);
});
