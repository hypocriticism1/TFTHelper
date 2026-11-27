import { COMPS } from "../data/comps.ts";
import { planItems } from "./score.ts";
import { search, type SearchInput } from "./pathfinder.ts";
import type { UnitInstance } from "../data/types.ts";
import { boardSize, BENCH_MAX } from "../data/rules.ts";

function assert(condition: unknown, message: string): void {
  if (!condition) throw new Error(message);
}

function near(actual: number, expected: number, eps = 0.02): boolean {
  return Math.abs(actual - expected) <= eps;
}

let uid = 0;
function unit(championId: string, stars: 1 | 2 | 3): UnitInstance {
  uid += 1;
  return { uid: `t${uid}`, championId, stars };
}

function units(list: readonly (readonly [string, 1 | 2 | 3])[]): UnitInstance[] {
  return list.map(([id, stars]) => unit(id, stars));
}

const ahri: SearchInput = {
  level: 6,
  gold: 46,
  stage: { major: 3, minor: 2 },
  board: units([
    ["karma", 2],
    ["yorick", 1],
    ["yunara", 1],
    ["veigar", 1],
    ["leblanc", 1],
    ["ornn", 1],
  ]),
  bench: units([["masteryi", 1]]),
  items: { rod: 3, tear: 1, glove: 1 },
};

const ahriResult = search(ahri);
assert(ahriResult.followed.id === "blossom-ahri", `expected 개화 아리, got ${ahriResult.followed.id} (${ahriResult.ranking.map((rank) => `${rank.comp.id}:${rank.breakdown.total.toFixed(1)}`).join(", ")})`);
assert(ahriResult.steps[0]?.level === 6, "first step should stay at the current level");
assert(ahriResult.steps.at(-1)?.level === 8, "ahri path should reach level 8");
assert(ahriResult.steps.some((step) => step.actions.some((action) => action.kind === "buy" && action.championId === "ahri")), "path should buy Ahri once odds allow");

const itemPlan = planItems({ rod: 2, tear: 1, glove: 1 }, ["jeweled", "archangel", "rabadon"]);
assert(near(itemPlan.fit, 1.4 / 3), `ahri item fit ${itemPlan.fit}`);
assert(itemPlan.rows.filter((row) => row.status === "craftable").length === 2, "two ahri items craft, rabadon does not share the rods");

const sharedGlove = planItems({ bf: 1, bow: 1, glove: 1 }, ["infinity-edge", "last-whisper", "giant-slayer"]);
assert(sharedGlove.rows.filter((row) => row.status === "craftable").length === 1, "one glove cannot finish two glove items");
assert(sharedGlove.fit <= 0.34, `shared glove fit too high: ${sharedGlove.fit}`);

const owned = planItems({ jeweled: 1, rod: 1, tear: 1 }, ["jeweled", "archangel", "rabadon"]);
assert(owned.rows[0]?.status === "owned", "completed jeweled counts as owned");
assert(owned.rows[1]?.status === "craftable", "remaining rod and tear craft archangel");

const kennen = search({
  level: 4,
  gold: 80,
  stage: { major: 2, minor: 1 },
  board: units([
    ["varus", 2],
    ["shen", 1],
    ["amumu", 1],
  ]),
  bench: [],
  items: { rod: 1, glove: 1, belt: 1, tear: 1 },
  }, "inferno-kennen");
for (const step of kennen.steps) {
  assert(step.board.length <= boardSize(step.level), `board overflow at level ${step.level}`);
  assert(step.bench.length <= BENCH_MAX, `bench overflow at level ${step.level}`);
  assert(new Set(step.board.map((unit) => unit.championId)).size === step.board.length, "duplicate champion on board");
  for (const action of step.actions) {
    if (action.kind === "buy" && action.championId === "kennen") {
      assert(step.level >= 9, `kennen bought at level ${step.level}`);
    }
  }
  for (const score of [step.score, step.breakdown.trait, step.breakdown.item, step.breakdown.star, step.breakdown.gold]) {
    assert(score >= -0.001 && score <= 100.001, `score out of range ${score}`);
  }
}

const crowded = search({
  level: 4,
  gold: 10,
  stage: { major: 2, minor: 5 },
  board: units([
    ["karma", 1],
    ["yorick", 1],
    ["ornn", 1],
    ["xayah", 1],
    ["varus", 1],
    ["veigar", 1],
  ]),
  bench: units([
    ["yunara", 1],
    ["alistar", 1],
    ["leblanc", 1],
    ["shen", 1],
    ["kayle", 1],
    ["masteryi", 1],
    ["fiddlesticks", 1],
    ["hecarim", 1],
    ["azir", 1],
  ]),
  items: {},
});
assert(crowded.steps[0]?.actions.some((action) => action.kind === "sell"), "overflow should sell");
assert((crowded.steps[0]?.bench.length ?? 9) <= 9, "bench capped");
assert((crowded.steps[0]?.board.length ?? 9) <= 4, "level 4 board capped");

const triple = search({
  level: 5,
  gold: 0,
  stage: null,
  board: units([
    ["karma", 1],
    ["karma", 1],
    ["karma", 1],
  ]),
  bench: [],
  items: {},
});
assert(
  triple.steps[0]?.actions.some((action) => action.kind === "combine" && action.championId === "karma" && action.toStars === 2),
  "three 1-stars combine",
);
assert(triple.steps[0]?.board.some((unit) => unit.championId === "karma" && unit.stars === 2), "combined karma is fielded");

const empty = search({ level: 7, gold: 0, stage: { major: 4, minor: 1 }, board: [], bench: [], items: {} });
assert(empty.ranking.length === COMPS.length, "all comps ranked");
assert(empty.steps.length >= 1, "empty roster still plans");
assert(empty.followed.id === "blossom-ahri", `tie should fall through to blossom-ahri, got ${empty.followed.id}`);

const xayah = search({
  level: 5,
  gold: 12,
  stage: { major: 3, minor: 2 },
  board: units([
    ["xayah", 2],
    ["kayle", 2],
    ["ornn", 2],
    ["varus", 1],
  ]),
  bench: units([
    ["xayah", 2],
    ["xayah", 1],
  ]),
  items: { bow: 2, rod: 1, glove: 1, bf: 1 },
});
assert(xayah.followed.id === "xayah-reroll", `expected xayah reroll, got ${xayah.followed.id} (${xayah.ranking.map((rank) => `${rank.comp.id}:${rank.breakdown.total.toFixed(1)}`).join(", ")})`);

console.log("selfcheck ok");
console.log(
  ahriResult.ranking.map((rank) => `${rank.comp.name} ${rank.breakdown.total.toFixed(1)}`).join(" | "),
);
console.log(
  xayah.ranking.map((rank) => `${rank.comp.name} ${rank.breakdown.total.toFixed(1)}`).join(" | "),
);
