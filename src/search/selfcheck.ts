import { champion } from "../data/catalog.ts";
import { COMPS, META_SOURCE } from "../data/comps.ts";
import { EMBLEMS } from "../data/emblems.ts";
import { HOLDERS, UNIT_ITEMS } from "../data/snapshot.ts";
import { ROLL_HOVER, SHOP_ODDS, catalogAgreesWithPool, deckHitPercent, finishTarget, levelFromBoard } from "../data/shop.ts";
import { balanceReport, scoreBoard } from "./balance.ts";
import { fallbackItems, itemAdvice, placeExtraItem } from "./gear.ts";
import { buildRoute, isTankUnit, pickHolder } from "./plan.ts";
import { rankComps, rerollClosed, scoreComp } from "./recommend.ts";

function assert(condition: unknown, message: string): void {
  if (!condition) throw new Error(message);
}

assert(COMPS.length >= 40, `expected a wide board list, got ${COMPS.length}`);
assert(new Set(COMPS.map((comp) => comp.id)).size === COMPS.length, "duplicate comp id");
assert(META_SOURCE.readOn === "2026-11-28", "read date");
assert(META_SOURCE.url === "https://tactics.tools/team-compositions", "source url");
assert(EMBLEMS.length >= 8, "emblem lines");
assert(EMBLEMS.every((emblem) => COMPS.some((comp) => comp.id === emblem.compId)), "emblem points at a real comp");

const expectedHolder: Record<string, string> = {
  "da-18-alune": "DA_Karma18",
  "da-draven18": "DA_CrimsonRaptor18",
  "da-brambleback18": "DA_18_MasterYi_AD",
};
const checkedRoutes = new Set(Object.keys(expectedHolder));

for (const comp of COMPS) {
  assert(comp.units.length === comp.targetLevel, `${comp.name} board size`);
  assert(comp.carryItems.length === 3, `${comp.name} carry items`);
  assert(comp.tankItems.length === 2, `${comp.name} tank items`);
  const holder = pickHolder(comp, new Set());
  if (comp.pattern === "reroll") {
    assert(holder === null, `${comp.name} reroll should not pick a holder`);
  } else if (expectedHolder[comp.id]) {
    assert(holder?.championId === expectedHolder[comp.id], `${comp.name} holder ${holder?.championId}`);
    assert(holder !== null && !comp.units.includes(holder.championId), `${comp.name} holder is on the final board`);
    assert((holder?.items.length ?? 0) === 3, `${comp.name} holder evidence`);
    for (const row of holder?.items ?? []) {
      assert(row.rank <= 12 && row.count >= 800, `${comp.name} ${row.itemId} rank ${row.rank}`);
    }
  }

  if (checkedRoutes.has(comp.id)) {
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
      const routeAgain = buildRoute(comp, []);
      const lastAgain = routeAgain.at(-1);
      const early = routeAgain.find((step) => step.units.some((unit) => unit.championId === holder.championId));
      assert(early?.items.some((row) => row.championId === holder.championId && row.itemIds.length === 3), `${comp.name} holder items`);
      assert(lastAgain?.items.some((row) => row.championId === comp.carryId), `${comp.name} carry receives items`);
      assert(!lastAgain?.units.some((unit) => unit.championId === holder.championId), `${comp.name} holder stays on the final board`);
    }
  }

  if (UNIT_ITEMS[comp.carryId]) {
    const fallback = fallbackItems(comp.carryId, comp.carryItems, 3);
    assert(fallback.length > 0 && fallback.length <= 3, `${comp.name} fallback`);
    assert(fallback.every((row) => !comp.carryItems.includes(row.itemId) && row.count > 0), `${comp.name} fallback is core or empty`);
  }

  const board = scoreBoard(comp);
  assert(board.augmentsIncluded === false, "augments");
  assert(board.damage > 0 && board.tank > 0, `${comp.name} balance ${board.damage}/${board.tank}`);
}

const alune = COMPS.find((comp) => comp.id === "da-18-alune");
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

const listed = COMPS.filter((comp) => comp.games >= 200);
const bestPlace = Math.min(...listed.map((comp) => comp.avgPlace));
const empty = rankComps({ units: [], items: {}, stage: "2-1", boardCount: 0 });
assert(empty[0]?.comp.avgPlace === bestPlace && empty[0].comp.games >= 200, "empty roster follows the best sampled place");
assert(empty.every((row) => row.breakdown.total === 0), "empty roster is not a fake score");

const yi = COMPS.find((comp) => comp.id === "da-18-masteryi-ad");
assert(yi, "yi comp");
if (yi) {
  const ranked = rankComps({
    units: [
      { championId: yi.carryId, stars: 3 },
      { championId: "DA_Vi18", stars: 2 },
      { championId: "DA_18_Rengar", stars: 1 },
    ],
    items: {},
    stage: "4-2",
    boardCount: 3,
  });
  assert(ranked[0]?.comp.carryId === yi.carryId && ranked[0].comp.pattern === "reroll", `expected a yi reroll, got ${ranked[0]?.comp.name}`);
  const unfinished = rankComps({
    units: [{ championId: yi.carryId, stars: 2 }],
    items: {},
    stage: "4-2",
    boardCount: 8,
  });
  assert(unfinished[0]?.comp.id !== yi.id, `2-star yi still opened ${unfinished[0]?.comp.name}`);
  const route = buildRoute(yi, [yi.carryId, "DA_Vi18", "DA_18_Rengar"]);
  assert(route[0]?.units.some((unit) => unit.championId === yi.carryId), "owned reroll carry is on 2-1");
}

const aluneItems = COMPS.find((comp) => comp.id === "da-18-alune");
assert(aluneItems, "alune");
if (aluneItems) {
  const ranked = rankComps({
    units: [],
    items: Object.fromEntries(aluneItems.carryItems.map((id) => [id, 1])),
    stage: "4-2",
    boardCount: 0,
  });
  assert(ranked[0]?.comp.pattern === "item-holder", `items should follow a value comp, got ${ranked[0]?.comp.name}`);
  assert(aluneItems.carryItems.every((id) => ranked[0]?.comp.carryItems.includes(id)), "top value comp misses the completed items");
}

const draven = COMPS.find((comp) => comp.id === "da-draven18");
assert(draven, "draven");
if (draven) {
  const early = scoreComp(draven, { units: [{ championId: draven.carryId, stars: 1 }], items: {}, stage: "2-1", boardCount: 1 });
  const late = scoreComp(draven, { units: [{ championId: draven.carryId, stars: 1 }], items: {}, stage: "5-1", boardCount: 1 });
  const oneItem = scoreComp(draven, { units: [], items: { [draven.carryItems[0] ?? ""]: 1 }, stage: "5-1", boardCount: 0 });
  assert(early.unit >= oneItem.item && early.unit > late.unit, `early 5-cost ${early.unit} vs item ${oneItem.item} vs late ${late.unit}`);
  const ranked = rankComps({ units: [{ championId: draven.carryId, stars: 1 }], items: {}, stage: "2-1", boardCount: 1 });
  assert(ranked[0]?.comp.units.includes(draven.carryId), `early draven landed on ${ranked[0]?.comp.name}`);
}

const faeBoard = COMPS.find((comp) => comp.id === "da-18-xayah-78bc7b49");
assert(faeBoard?.pattern === "reroll" && faeBoard.carryId === "DA_18_Xayah", "fae spat board is the xayah reroll");
const faeOnly = rankComps({ units: [], items: { DA_18_EmblemFae: 1 }, stage: "4-1", boardCount: 0 });
assert(faeOnly[0]?.comp.pattern === "item-holder", `fae emblem alone picked ${faeOnly[0]?.comp.name}`);
assert(faeOnly[0]?.comp.carryId !== "DA_18_Xayah", "fae emblem selected a xayah reroll");
assert(
  rerollClosed(faeBoard!, { units: [{ championId: "DA_18_Leona", stars: 2 }], items: { DA_18_EmblemFae: 1 }, stage: "4-1", boardCount: 1 }),
  "1-cost reroll stays closed without the carry",
);
const faeOneStar = rankComps({
  units: [{ championId: "DA_18_Xayah", stars: 1 }],
  items: { DA_18_EmblemFae: 1 },
  stage: "4-1",
  boardCount: 1,
});
assert(faeOneStar[0]?.comp.pattern !== "reroll", `one xayah still opened ${faeOneStar[0]?.comp.name}`);
const faeWithCarry = rankComps({
  units: [{ championId: "DA_18_Xayah", stars: 3 }],
  items: { DA_18_EmblemFae: 1 },
  stage: "4-1",
  boardCount: 1,
});
assert(faeWithCarry[0]?.comp.id === "da-18-xayah-78bc7b49", `finished xayah plus emblem picked ${faeWithCarry[0]?.comp.name}`);

const lunar = EMBLEMS.find((emblem) => emblem.id === "DA_18_EmblemLunar");
assert(lunar, "lunar emblem");
if (lunar) {
  const ranked = rankComps({ units: [], items: { [lunar.id]: 1 }, stage: "4-2", boardCount: 0 });
  assert(ranked[0]?.comp.id === lunar.compId, `emblem opened ${ranked[0]?.comp.name}, expected ${lunar.compId}`);
}

assert(HOLDERS["da-18-alune"]?.some((holder) => holder.championId === "DA_Karma18"), "karma evidence stored");
assert(catalogAgreesWithPool(), "pool champion counts");
assert(SHOP_ODDS[4]?.join("/") === "55/30/15/0/0", "level 4 odds");
assert(SHOP_ODDS[7]?.join("/") === "19/30/40/10/1", "level 7 odds");
assert(SHOP_ODDS[8]?.join("/") === "15/20/32/30/3", "level 8 odds");
assert(SHOP_ODDS[9]?.join("/") === "10/17/25/33/15", "level 9 odds");
assert(SHOP_ODDS[10]?.join("/") === "5/10/20/40/25", "level 10 odds");
assert(Object.values(SHOP_ODDS).every((row) => row.reduce((sum, n) => sum + n, 0) === 100), "odds rows sum to 100");
assert(levelFromBoard(8) === 8 && levelFromBoard(10) === 10 && levelFromBoard(12) === 10 && levelFromBoard(0) === 0, "board size is the level");
assert(ROLL_HOVER === "리롤 10회 안에 완성될 확률", "hover text");
const fourCost = finishTarget(4, 0, 0, 8, 3);
assert(fourCost > 0 && fourCost < 1, `4-cost 2-star at 8 units ${fourCost}`);
assert(finishTarget(4, 3, 0, 8, 3) === 1, "already 2-star");
assert(finishTarget(1, 0, 0, 7, 9) < 0.0001, "xayah from zero at 7 units");
assert(finishTarget(3, 9, 0, 7, 9) === 1, "already 3-star");
assert(finishTarget(5, 0, 0, 4, 3) === 0, "5-cost cannot appear at 4 units");
const yiBoard = COMPS.find((comp) => comp.id === "da-18-masteryi-ad");
assert(yiBoard, "yi board");
if (yiBoard) {
  const three = deckHitPercent(yiBoard, "DA_18_MasterYi_AD", 7, []);
  assert(three !== null && three.endsWith("%") && three !== "100%", `3-cost core percent ${three}`);
  assert(deckHitPercent(yiBoard, "DA_18_MasterYi_AD", 7, [{ championId: "DA_18_MasterYi_AD", stars: 3 }]) === "100%", "finished 3-star shows 100");
}
const value = COMPS.find((comp) => comp.pattern === "item-holder");
assert(value, "value board");
if (value) {
  const four = value.units.find((id) => champion(id).cost === 4);
  const five = value.units.find((id) => champion(id).cost === 5);
  const cheap = value.units.find((id) => champion(id).cost <= 2);
  if (four) {
    const shown = deckHitPercent(value, four, 8, []);
    assert(shown !== null && shown.endsWith("%"), `4-cost percent ${shown}`);
    assert(deckHitPercent(value, four, 8, [{ championId: four, stars: 2 }]) === "100%", "owned 2-star shows 100");
  }
  if (five) assert(deckHitPercent(value, five, 4, []) === "0%", "5-cost at 4 units is 0");
  if (cheap) assert(deckHitPercent(value, cheap, 8, []) === null, "1-cost and 2-cost stay unlabeled");
  const threeOnValue = value.units.find((id) => champion(id).cost === 3);
  if (threeOnValue) assert(deckHitPercent(value, threeOnValue, 8, []) === null, "a 3-cost on a value board is not a reroll core");
}

const aluneAdvice = COMPS.find((comp) => comp.id === "da-18-alune");
assert(aluneAdvice, "alune advice");
if (aluneAdvice) {
  const staff = itemAdvice(
    aluneAdvice,
    {
      DA_Component_NeedlesslyLargeRod: 1,
      DA_Component_TearOfTheGoddess: 1,
      DA_InfinityEdge: 1,
    },
    "DA_Karma18",
  );
  assert(staff.crafts.length === 1 && staff.crafts[0]?.itemId === "DA_ArchangelsStaff", `expected archangels, got ${staff.crafts.map((row) => row.itemId).join(",")}`);
  assert(staff.spareCompleted.includes("DA_InfinityEdge") && !staff.spareCompleted.includes("DA_ArchangelsStaff"), "infinity edge is outside the alune lists");
  assert(!staff.spareComponents.includes("DA_Component_TearOfTheGoddess"), "tear is in a listed recipe");
  const gauntlet = itemAdvice(aluneAdvice, { DA_Component_SparringGloves: 1, DA_Component_NeedlesslyLargeRod: 1 }, null);
  assert(gauntlet.crafts[0]?.itemId === "DA_JeweledGauntlet", "first listed carry craft");
}

const azir = COMPS.find((comp) => comp.id === "da-18-azir-caac6d84");
assert(azir, "azir");
if (azir) {
  const invented = itemAdvice(azir, { DA_Component_RecurveBow: 1, DA_Component_BFSword: 1 }, null);
  assert(invented.crafts.length === 0, "bow and sword are not a listed azir craft");
  assert(invented.spareComponents.length === 0, "bow is guinsoo and sword is gunblade");
  const slam = itemAdvice(
    azir,
    { DA_Component_RecurveBow: 1, DA_Component_NeedlesslyLargeRod: 1, DA_Component_TearOfTheGoddess: 1, DA_InfinityEdge: 1 },
    null,
  );
  assert(slam.crafts.map((row) => row.itemId).join(",") === "DA_GuinsoosRageblade", `azir craft ${slam.crafts.map((row) => row.itemId).join(",")}`);
  assert(slam.spareComponents.includes("DA_Component_TearOfTheGoddess") && slam.spareCompleted.includes("DA_InfinityEdge"), "tear and infinity edge stay off the azir lists");
  const owned = itemAdvice(azir, { DA_GuinsoosRageblade: 1, DA_Component_RecurveBow: 1, DA_Component_NeedlesslyLargeRod: 1 }, null);
  assert(!owned.crafts.some((row) => row.itemId === "DA_GuinsoosRageblade"), "do not recraft a completed item already held");
  assert(!owned.spareCompleted.includes("DA_GuinsoosRageblade"), "held guinsoo is a listed carry item");
}

const dravenAdvice = COMPS.find((comp) => comp.id === "da-draven18");
assert(dravenAdvice, "draven advice");
if (dravenAdvice) {
  const one = itemAdvice(dravenAdvice, { DA_Component_BFSword: 1 }, null);
  const two = itemAdvice(dravenAdvice, { DA_Component_BFSword: 2 }, null);
  assert(!one.crafts.some((row) => row.itemId === "DA_Deathblade"), "one sword is not deathblade");
  assert(two.crafts.some((row) => row.itemId === "DA_Deathblade"), "two swords match the stored deathblade row");
}
console.log("selfcheck ok");
for (const comp of COMPS) {
  const holder = pickHolder(comp, new Set());
  const name = holder ? champion(holder.championId).name : "없음";
  console.log(`${comp.pattern} ${comp.name} holder ${name}${holder ? " " + holder.page : ""}`);
}
