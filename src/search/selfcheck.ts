import { COMPS, META_SOURCE } from "../data/comps.ts";
import { champion } from "../data/catalog.ts";
import { buildPlan, temporaryIds } from "./plan.ts";
import { rankComps } from "./recommend.ts";

function assert(condition: unknown, message: string): void {
  if (!condition) throw new Error(message);
}

assert(COMPS.length === 7, `expected 7 comps, got ${COMPS.length}`);
assert(META_SOURCE.readOn === "2026-11-28", "read date");
assert(META_SOURCE.url === "https://tactics.tools/team-compositions", "source url");

for (const comp of COMPS) {
  assert(comp.units.length === comp.targetLevel, `${comp.name} board should fill the target level`);
  assert(comp.carryItems.length === 3, `${comp.name} carry items`);
  assert(comp.tankItems.length === 2, `${comp.name} tank items`);
  assert(comp.units.includes(comp.carryId), `${comp.name} carry on board`);
  assert(comp.units.includes(comp.tankId), `${comp.name} tank on board`);
  const temps = temporaryIds(comp);
  assert(temps.length === 2, `${comp.name} temp count ${temps.length}`);
  for (const id of temps) {
    assert(!comp.units.includes(id), `${comp.name} temp is on the final board`);
    const shared = champion(id).traits.some((trait) => comp.units.some((unit) => champion(unit).traits.includes(trait)));
    assert(shared, `${comp.name} temp ${id} shares no trait`);
  }

  const plan = buildPlan(comp);
  assert(plan[0]?.level === 4 && plan.at(-1)?.level === 8, `${comp.name} level span`);
  const tempIds = new Set(plan.flatMap((step) => step.units.filter((unit) => unit.temporary).map((unit) => unit.championId)));
  assert(tempIds.size === 2, `${comp.name} temporary set ${[...tempIds].join(",")}`);
  for (const step of plan) {
    assert(step.units.filter((unit) => unit.temporary).length <= 2, `${comp.name} too many temps at ${step.level}`);
    assert(new Set(step.units.map((unit) => unit.championId)).size === step.units.length, `${comp.name} duplicate at ${step.level}`);
    assert(step.units.length <= step.level, `${comp.name} overflow at ${step.level}`);
  }

  const last = plan.at(-1);
  assert(last, "last step");
  if (!last) continue;
  assert(comp.units.every((id) => last.units.some((unit) => unit.championId === id && !unit.temporary)), `${comp.name} final board`);
  for (const id of comp.threeStar) {
    assert(last.units.some((unit) => unit.championId === id && unit.stars === 3), `${comp.name} ${id} not 3-star`);
  }

  if (comp.pattern === "reroll") {
    assert(comp.threeStar.includes(comp.carryId), `${comp.name} reroll carry`);
    assert(plan[0]?.units.some((unit) => unit.championId === comp.carryId && unit.stars === 1), `${comp.name} carry from the start`);
    const spike = plan.find((step) => step.level === comp.spikeLevel);
    assert(spike?.units.some((unit) => unit.championId === comp.carryId && unit.stars === 3), `${comp.name} 3-star spike`);
    assert(!spike?.units.some((unit) => unit.temporary), `${comp.name} temps remain at spike`);
  } else {
    assert(comp.threeStar.length === 0, `${comp.name} item holder is not a 3-star line`);
    assert(champion(comp.carryId).cost >= 4, `${comp.name} high-cost carry`);
    assert(!plan[0]?.units.some((unit) => unit.championId === comp.carryId), `${comp.name} carry is early`);
    assert(plan[0]?.items.some((row) => row.championId !== comp.carryId && row.itemIds.length === 3), `${comp.name} holder items`);
    const spike = plan.find((step) => step.level === comp.spikeLevel);
    assert(spike?.units.some((unit) => unit.championId === comp.carryId), `${comp.name} carry arrives`);
    assert(!spike?.units.some((unit) => unit.temporary), `${comp.name} holders stay`);
    assert((spike?.sells.length ?? 0) >= 1, `${comp.name} holders are not sold`);
  }
}

const empty = rankComps({ units: [], items: {} });
assert(empty.length === COMPS.length, "ranks every comp");
assert(empty[0]?.comp.id === COMPS[0]?.id, "empty roster follows snapshot place");
assert(empty.every((row) => row.breakdown.total === 0), "empty roster is not a fake score");
const keys = Object.keys(empty[0]?.breakdown ?? {});
assert(keys.length === 3 && keys.includes("unit") && keys.includes("item") && keys.includes("total"), `score keys ${keys.join(",")}`);

const yi = COMPS.find((comp) => comp.carryId === "DA_18_MasterYi_AD");
assert(yi, "yi comp");
if (yi) {
  const ranked = rankComps({
    units: [
      { championId: yi.carryId, stars: 2 },
      { championId: "DA_Vi18", stars: 2 },
      { championId: "DA_18_Rengar", stars: 1 },
    ],
    items: { DA_GuinsoosRageblade: 1, DA_EdgeOfNight: 1 },
  });
  assert(ranked[0]?.comp.id === yi.id, `expected yi, got ${ranked[0]?.comp.name}`);
}

console.log("selfcheck ok");
console.log(`${COMPS.length} comps from ${META_SOURCE.url} read ${META_SOURCE.readOn} ${META_SOURCE.zone}`);
for (const comp of COMPS) {
  const temps = temporaryIds(comp).map((id) => champion(id).name);
  console.log(`${comp.avgPlace.toFixed(2)} ${comp.pattern} ${comp.name} temps ${temps.join(", ")}`);
}
