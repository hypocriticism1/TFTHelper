import { writeFileSync } from "node:fs";
import { BEST_ACTIONS } from "../src/data/bestActions.ts";
import { COMPS } from "../src/data/comps.ts";
import {
  countChain,
  guideSeed,
  runPath,
  SHOP_ACTIONS,
  topSampledComps,
  type RoundAction,
  type ShopAction,
} from "../src/search/buildupSim.ts";

const ACTIONS: readonly ShopAction[] = SHOP_ACTIONS;

function clone(actions: readonly RoundAction[]): RoundAction[] {
  return actions.map((row) => ({ ...row }));
}

function search(compId: string, probe: number): RoundAction[] {
  const comp = COMPS.find((row) => row.id === compId);
  if (!comp) throw new Error(compId);
  const guide = guideSeed(compId);
  const deadline = guide[guide.length - 1]?.stage ?? "";
  const seeds: RoundAction[][] = [clone(guide)];
  const late = clone(guide);
  const levelRounds = late.filter((row) => row.action === "level").length;
  for (const row of late) row.action = "save";
  const tail = late.slice(-1 - levelRounds);
  tail.forEach((row, index) => {
    row.action = index === tail.length - 1 ? "reroll" : "level";
  });
  seeds.push(late);
  const aggressive = clone(guide);
  let levelsLeft = levelRounds;
  for (const row of aggressive) {
    if (levelsLeft > 0) {
      row.action = "level";
      levelsLeft -= 1;
    } else row.action = row.stage === deadline ? "reroll" : "save";
  }
  seeds.push(aggressive);
  const splitLevels = clone(guide);
  for (const row of splitLevels) {
    if (row.action === "level") row.action = "split";
  }
  seeds.push(splitLevels);
  const stored = BEST_ACTIONS[compId];
  if (stored) seeds.unshift(clone(stored));

  let best = seeds[0] ?? clone(guide);
  let bestHits = -1;
  for (const seed of seeds) {
    const hits = countChain(comp, seed, probe);
    console.log(`seed ${comp.name} ${hits}/${probe} ${seed.map((row) => (row.action === "split" ? "p" : row.action[0])).join("")}`);
    if (hits > bestHits) {
      best = clone(seed);
      bestHits = hits;
    }
  }
  for (let pass = 0; pass < 2; pass += 1) {
    let improved = false;
    for (let index = 0; index < best.length; index += 1) {
      for (const action of ACTIONS) {
        if (action === best[index]?.action) continue;
        const next = clone(best);
        const row = next[index];
        if (!row) continue;
        row.action = action;
        const hits = countChain(comp, next, probe);
        if (hits > bestHits) {
          best = next;
          bestHits = hits;
          improved = true;
          console.log(`improve ${comp.name} ${hits}/${probe} @ ${row.stage} ${action}`);
        }
      }
    }
    if (!improved) break;
  }
  const guideHits = countChain(comp, guide, 200);
  const foundHits = countChain(comp, best, 200);
  console.log(`confirm ${comp.name} search ${foundHits}/200 guide ${guideHits}/200`);
  const contenders: { name: string; actions: RoundAction[] }[] = [
    { name: "search", actions: clone(best) },
    { name: "guide", actions: clone(guide) },
  ];
  if (stored) contenders.push({ name: "stored", actions: clone(stored) });
  let winnerHits = -1;
  for (const row of contenders) {
    const hits = countChain(comp, row.actions, 400);
    console.log(`score ${comp.name} ${row.name} ${hits}/400`);
    if (hits > winnerHits || (row.name === "stored" && hits === winnerHits)) {
      best = clone(row.actions);
      winnerHits = hits;
    }
  }
  console.log(`best ${comp.name} ${best.map((row) => `${row.stage}:${row.action}`).join(" ")}`);
  return best;
}

const probe = Number(process.argv[2] ?? 80);
const found: Record<string, RoundAction[]> = {};
for (const comp of topSampledComps()) {
  const started = Date.now();
  found[comp.id] = search(comp.id, probe);
  console.log(`${comp.name} search ${(Date.now() - started) / 1000}s`);
}

const paths = topSampledComps().map((comp) => runPath(comp, found[comp.id] ?? [], 400));
for (const path of paths) {
  console.log(
    `${path.compName} ${path.guide.stage} ${path.chainHits}/${path.trials} ` +
      path.milestones.map((step) => `${step.level}:${step.hits}`).join(" "),
  );
}

const actionFile = `import type { RoundAction } from "../search/buildupSim.ts";

/** One shop choice per round, through the guide stage. Replay uses this list. */
export const BEST_ACTIONS: Readonly<Record<string, readonly RoundAction[]>> = ${JSON.stringify(found, null, 2)};
`;
writeFileSync(new URL("../src/data/bestActions.ts", import.meta.url), actionFile);

const stored = `import type { BuildPath } from "../search/buildupSim.ts";

export const STORED_PATHS: BuildPath[] = ${JSON.stringify(paths, null, 2)};
`;
writeFileSync(new URL("../src/data/storedPaths.ts", import.meta.url), stored);
console.log("wrote bestActions.ts and storedPaths.ts");
