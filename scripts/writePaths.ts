/**
 * Replay the action files already on disk and write the stored path modules.
 * Run this in a fresh process after bestActions.ts and bestActions19.ts are updated.
 */
import { writeFileSync } from "node:fs";
import { selectGuide } from "../src/data/guide.ts";
import "../src/data/seasons/index.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { simulateBuildups, simulateMatched, withRoster } from "../src/search/buildupSim.ts";
import { set19Roster } from "./decks.ts";

const paths = simulateBuildups();
writeFileSync(
  new URL("../src/data/storedPaths.ts", import.meta.url),
  `import type { BuildPath } from "../search/buildupSim.ts";

export const STORED_PATHS: BuildPath[] = ${JSON.stringify(paths, null, 2)};
`,
);
const matched = simulateMatched();
writeFileSync(
  new URL("../src/data/matchedPath.ts", import.meta.url),
  `import type { MatchedPath } from "../search/buildupSim.ts";

export const MATCHED_PATH: MatchedPath = ${JSON.stringify(matched, null, 2)};
`,
);
console.log(
  paths.map((path) => `${path.compName} unit ${path.unitHits} item ${path.itemHits} chain ${path.chainHits}`).join(" | "),
);
console.log(`matched ${matched.hits}/${matched.trials}`);

selectGuide("19");
withRoster(set19Roster(BEST_ACTIONS_19), () => {
  const paths19 = simulateBuildups();
  writeFileSync(
    new URL("../src/data/storedPaths19.ts", import.meta.url),
    `import type { BuildPath } from "../search/buildupSim.ts";

export const STORED_PATHS_19: BuildPath[] = ${JSON.stringify(paths19, null, 2)};
`,
  );
  const matched19 = simulateMatched();
  writeFileSync(
    new URL("../src/data/matchedPath19.ts", import.meta.url),
    `import type { MatchedPath } from "../search/buildupSim.ts";

export const MATCHED_PATH_19: MatchedPath = ${JSON.stringify(matched19, null, 2)};
`,
  );
  console.log(
    paths19.map((path) => `${path.compName} unit ${path.unitHits} item ${path.itemHits} chain ${path.chainHits}`).join(" | "),
  );
  console.log(`matched 19 ${matched19.hits}/${matched19.trials}`);
});
selectGuide("18");
