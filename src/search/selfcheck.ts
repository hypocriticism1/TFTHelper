import { champion } from "../data/catalog.ts";
import { COMPS, META_SOURCE } from "../data/comps.ts";
import { HOLDERS } from "../data/snapshot.ts";
import { balanceReport, scoreBoard } from "./balance.ts";
import { fallbackItems, placeExtraItem } from "./gear.ts";
import { buildRoute, isTankUnit, pickHolder } from "./plan.ts";
import { rankComps } from "./recommend.ts";

function assert(condition: unknown, message: string): void {
  if (!condition) throw new Error(message);
}

assert(COMPS.length === 7, `expected 7 comps, got ${COMPS.length}`);
assert(META_SOURCE.readOn === "2026-11-28", "read date");
assert(META_SOURCE.url === "https://tactics.tools/team-compositions", "source url");

const expectedHolder: Record<string, string> = {
  "da-18-alune": "DA_Karma18",
  "da-draven18": "DA_CrimsonRaptor18",
  "da-brambleback18": "DA_18_MasterYi_AD",
};

for (const comp of COMPS) {
  assert(comp.units.length === comp.targetLevel, `${comp.name} board size`);
  assert(comp.carryItems.length === 3, `${comp.name} carry items`);
  assert(comp.tankItems.length === 2, `${comp.name} tank items`);
  const holder = pickHolder(comp, new Set());
  if (comp.pattern === "reroll") {
    assert(holder === null, `${comp.name} reroll should not pick a holder`);
  } else {
    assert(holder?.championId === expectedHolder[comp.id], `${comp.name} holder ${holder?.championId}`);
    assert(holder !== null && !comp.units.includes(holder.championId), `${comp.name} holder is on the final board`);
    assert((holder?.items.length ?? 0) === 3, `${comp.name} holder evidence`);
    for (const row of holder?.items ?? []) {
      assert(row.rank <= 12 && row.count >= 800, `${comp.name} ${row.itemId} rank ${row.rank}`);
    }
  }

  const route = buildRoute(comp, []);
  assert(route.map((step) => step.stage).join(",") === "2-1,3-2,4-1,5-1", `${comp.name} stages`);
  const last = route.at(-1);
  assert(last && comp.units.every((id) => last.units.some((unit) => unit.championId === id)), `${comp.name} final board`);
  assert(last && last.units.length === comp.units.length, `${comp.name} final count ${last?.units.length}`);
  for (const step of route) {
    const temps = step.units.filter((unit) => unit.temporary);
    assert(temps.length <= 3, `${comp.name} temps at ${step.stage}`);
    assert(step.units.some((unit) => isTankUnit(unit.championId)), `${comp.name} no front at ${step.stage}`);
    assert(new Set(step.units.map((unit) => unit.championId)).size === step.units.length, `${comp.name} duplicate`);
    if (comp.pattern === "reroll") {
      assert(step.units.every((unit) => unit.role !== "holder"), `${comp.name} reroll holder`);
      assert(step.items.every((row) => row.championId === comp.carryId), `${comp.name} items left the carry`);
    }
  }
  if (comp.pattern === "item-holder" && holder) {
    const early = route.find((step) => step.units.some((unit) => unit.championId === holder.championId));
    assert(early?.items.some((row) => row.championId === holder.championId && row.itemIds.length === 3), `${comp.name} holder items`);
    assert(last?.items.some((row) => row.championId === comp.carryId), `${comp.name} carry receives items`);
    assert(!last?.units.some((unit) => unit.championId === holder.championId), `${comp.name} holder stays on the final board`);
  }

  const fallback = fallbackItems(comp.carryId, comp.carryItems, 3);
  assert(fallback.length > 0 && fallback.length <= 3, `${comp.name} fallback`);
  assert(fallback.every((row) => !comp.carryItems.includes(row.itemId) && row.count > 0), `${comp.name} fallback is core or empty`);

  const board = scoreBoard(comp);
  assert(board.augmentsIncluded === false, "augments");
  assert(board.damage > 0 && board.tank > 0, `${comp.name} balance ${board.damage}/${board.tank}`);
}

const alune = COMPS[0];
assert(alune, "alune");
if (alune) {
  const teemo = pickHolder(alune, new Set(["DA_18_Teemo"]));
  assert(teemo?.championId === "DA_18_Teemo", `owned teemo holder ${teemo?.championId}`);
  const nashor = placeExtraItem(alune, "DA_NashorsTooth", "DA_Karma18");
  assert(nashor?.role === "carry-fallback" && nashor.unitId === alune.carryId, `nashor ${nashor?.role} ${nashor?.unitId}`);
  const blue = placeExtraItem(alune, "DA_BlueBuff", "DA_Karma18");
  assert(blue?.role === "holder" && blue.unitId === "DA_Karma18", `blue buff ${blue?.role} ${blue?.unitId}`);
  const vow = placeExtraItem(alune, "DA_ProtectorsVow", "DA_Karma18");
  assert(vow?.role === "tank" && vow.unitId === alune.tankId, `vow ${vow?.role} ${vow?.unitId}`);
  assert(placeExtraItem(alune, "DA_Item_Not_In_The_Feed", "DA_Karma18") === null, "unknown item invented a home");
  const report = balanceReport(alune);
  assert(report.reference.ratio > 0 && Number.isFinite(report.reference.ratio), "reference ratio");
  console.log(
    `reference ${report.reference.damage.toFixed(2)}:${report.reference.tank.toFixed(2)} ratio ${report.reference.ratio.toFixed(2)} from ${report.reference.compIds.join(",")}`,
  );
  console.log(`alune board ${report.board.damage.toFixed(2)}:${report.board.tank.toFixed(2)} ratio ${report.board.ratio.toFixed(2)}`);
}

for (const comp of COMPS) {
  const report = balanceReport(comp);
  console.log(`${comp.name} ${report.board.damage.toFixed(2)}:${report.board.tank.toFixed(2)} ratio ${report.board.ratio.toFixed(2)}`);
}

const empty = rankComps({ units: [], items: {} });
assert(empty[0]?.comp.id === COMPS[0]?.id, "empty roster follows snapshot place");
assert(empty.every((row) => row.breakdown.total === 0), "empty roster is not a fake score");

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
  const route = buildRoute(yi, [yi.carryId, "DA_Vi18", "DA_18_Rengar"]);
  assert(route[0]?.units.some((unit) => unit.championId === yi.carryId), "owned reroll carry is on 2-1");
}

assert(HOLDERS["da-18-alune"]?.some((holder) => holder.championId === "DA_Karma18"), "karma evidence stored");
console.log("selfcheck ok");
for (const comp of COMPS) {
  const holder = pickHolder(comp, new Set());
  const name = holder ? champion(holder.championId).name : "없음";
  console.log(`${comp.pattern} ${comp.name} holder ${name}${holder ? " " + holder.page : ""}`);
}
