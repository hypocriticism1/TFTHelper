import { writeFileSync } from "node:fs";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import { SET19 } from "../src/data/seasons/set19.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { SET19_FINISHES, SET19_MARKS, SET19_UNLOCKS } from "../src/data/set19Guides.ts";
import { SET19_UNLOCK_DEFS } from "../src/data/set19Unlocks.ts";
import {
  countChain,
  guideSeed,
  runPath,
  SHOP_ACTIONS,
  withRoster,
  type RoundAction,
  type ShopAction,
  type SimRoster,
} from "../src/search/buildupSim.ts";

const ACTIONS: readonly ShopAction[] = SHOP_ACTIONS;
const PATH_IDS = SET19_FINISHES.map((row) => row.compId);
const unlocks = new Set(SET19_UNLOCKS);

const roster: SimRoster = {
  champions: SET19.champions,
  traits: SET19.traits,
  items: SET19.items,
  traitSide: SET19.traitSide,
  itemSide: SET19.itemSide,
  poolChampions: SET19.champions.filter((unit) => !unlocks.has(unit.id)),
  comps: SET19.comps.filter((comp) => PATH_IDS.includes(comp.id)),
  guides: SET19_FINISHES,
  actions: {},
  poolKey: (id) => id,
  marks: (compId) => SET19_MARKS[compId] ?? {},
  unlocks: SET19_UNLOCK_DEFS,
};

function clone(actions: readonly RoundAction[]): RoundAction[] {
  return actions.map((row) => ({ ...row }));
}

function search(compId: string, probe: number): RoundAction[] {
  const comp = roster.comps.find((row) => row.id === compId);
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
  const stored = BEST_ACTIONS_19[compId];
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
  const guideHits = countChain(comp, guide, 120);
  const foundHits = countChain(comp, best, 120);
  console.log(`confirm ${comp.name} search ${foundHits}/120 guide ${guideHits}/120`);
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

const probe = Number(process.argv[2] ?? 24);
const found: Record<string, RoundAction[]> = {};
selectGuide("19");
withRoster(roster, () => {
  for (const comp of roster.comps) {
    const started = Date.now();
    found[comp.id] = search(comp.id, probe);
    console.log(`${comp.name} search ${(Date.now() - started) / 1000}s`);
  }
  roster.actions = found;
  const paths = roster.comps.map((comp) => {
    const path = runPath(comp, found[comp.id] ?? [], 400);
    const sentence = "세트 19에서 해금된 기물은 그 비용의 상점 풀에 들어가고, 다음 상점의 가장 오른쪽 칸에 1장이 뜬다. 그 칸이 필요한 기물이면 레벨 골드와 50골드 이자보다 먼저 산다. 아직 한 장도 없으면 등장 가중치는 남은 복사 수의 20%다. 해금 전에는 상점 밖에 두지 않는다. 클래식 쓰레쉬는 특성을 켠 플레이어 전투 8회에 해금한다. 룰루와 트리스타나는 하이퍼팝을 켠 플레이어 전투 2회에 해금한다. 티모는 8회다. 세라핀은 2-4 전 유료 새로고침 4회다. 공개된 해금 문장은 빌드업의 단계다.";
    if (!path.policy.includes(sentence)) path.policy = `${path.policy} ${sentence}`;
    return path;
  });
  for (const path of paths) {
    console.log(
      `${path.compName} ${path.guide.stage} ${path.chainHits}/${path.trials} ` +
        path.milestones.map((step) => `${step.level}:${step.hits}`).join(" "),
    );
  }
  const actionFile = `import type { RoundAction } from "../search/buildupSim.ts";

/** One shop choice per round, through the guide stage. Replay uses this list. */
export const BEST_ACTIONS_19: Readonly<Record<string, readonly RoundAction[]>> = ${JSON.stringify(found, null, 2)};
`;
  writeFileSync(new URL("../src/data/bestActions19.ts", import.meta.url), actionFile);
  const stored = `import type { BuildPath } from "../search/buildupSim.ts";

export const STORED_PATHS_19: BuildPath[] = ${JSON.stringify(paths, null, 2)};
`;
  writeFileSync(new URL("../src/data/storedPaths19.ts", import.meta.url), stored);
});
console.log("wrote bestActions19.ts and storedPaths19.ts");
