import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import { measureTrials, withRoster, type RoundAction } from "../src/search/buildupSim.ts";
import { findComp, set19Roster } from "./decks.ts";

function early(source: readonly RoundAction[]): RoundAction[] {
  return source.map((row) => (row.stage === "2-1" || row.stage === "2-2" || row.stage === "2-3" ? { stage: row.stage, action: "reroll" as const } : { ...row }));
}

function report(compId: "s19-hyperpop-ziggs" | "s19-da-jinx19-1115" | "s19-da-mel19-254", name: string, actions: readonly RoundAction[]) {
  const comp = findComp(compId);
  const rows = measureTrials(comp, actions, Array.from({ length: 200 }, (_, index) => index), "tune");
  const unit = rows.filter((row) => row.unitOk).length;
  const item = rows.filter((row) => row.itemOk).length;
  const marks = new Map<string, number>();
  for (const row of rows) for (const mark of row.unlocks) marks.set(mark.championId, (marks.get(mark.championId) ?? 0) + 1);
  console.log(`${comp.name} ${name} unit ${unit}/200 item ${item}/200 ${[...marks.entries()].map(([id, hits]) => `${id}:${hits}`).join(" ")}`);
}

selectGuide("19");
withRoster(set19Roster(BEST_ACTIONS_19), () => {
  for (const id of ["s19-hyperpop-ziggs", "s19-da-jinx19-1115", "s19-da-mel19-254"] as const) {
    const stored = BEST_ACTIONS_19[id];
    if (!stored) throw new Error(id);
    report(id, "stored", stored);
    report(id, "early-reroll", early(stored));
  }
});
