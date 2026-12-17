import { CHAMPIONS, TRAITS, champion, itemOf } from "../data/catalog.ts";
import { COMPS, META_SOURCE } from "../data/comps.ts";
import { EMBLEM_SOURCE, EMBLEMS, emblemGapLine } from "../data/emblems.ts";
import { champion as seasonUnit, champions, currentGuide, emblemHolderOnBoard, selectGuide, seasons } from "../data/guide.ts";
import "../data/seasons/index.ts";
import { EMBLEM_HOLDER_SOURCE, emblemHolder } from "../data/emblemHolders.ts";
import { HOLDERS, TRAIT_SIDE, UNIT_ITEMS } from "../data/snapshot.ts";
import { HALF_THREE, HALF_TWO, SHOP_ODDS, catalogAgreesWithPool, deckRoll, formatRollCount, levelFromBoard, poolChampionCount, rollStats } from "../data/shop.ts";
import { balanceReport, scoreBoard } from "./balance.ts";
import { carryFallbackIds, fallbackItems, finalBoardGear, itemAdvice, placeExtraItem, storedTankItems, tankItemUnit } from "./gear.ts";
import { buildRoute, holderSampleGates, isTankUnit, pickHolder } from "./plan.ts";
import { HOLDOUT_RULES, holdoutCard } from "../data/holdoutCards.ts";
import { formatRate, playbookFor, playbookText } from "./playbook.ts";
import { chaseClosed, rankComps, rerollClosed, scoreComp } from "./recommend.ts";
import { publicBoard } from "../data/combatPublic.ts";
import { starPoints } from "../data/unitBodies.ts";
import { COMBAT_ROWS } from "../data/combatRows.ts";
import { SET19_STATS } from "../data/set19Stats.ts";
import { combatSplit, completedBoard, itemFit, pairCall, searchHpWeight, spearman, COMBAT_DECK_IDS } from "./combatScore.ts";
import { COMBAT_WEIGHT_SEED, leastSquares, publicPlaceFit, scaledBody, unitKey } from "./combatWeights.ts";
import { centeredPlaceMse, eliminationOrder, liveScore, LOBBY_SCALE_GRID, LOBBY_START_HP, pairAlive, playerDamage, selectLobbyScale, winProbability } from "./lobbyHealth.ts";
import { liveCombatReport } from "./liveAdvice.ts";
import { PSEUDO_PUBLIC } from "../data/pseudoPublic.ts";
import { ensemblePlace, LATE_STAGE, lobbyExcludeKey, MATCH_MIN_UNITS, MIN_PAIR_GAMES, PSEUDO_FIT, pseudoPlace, shrunkDelta, SHRINK_GRID } from "./pseudoScore.ts";

function assert(condition: unknown, message: string): void {
  if (!condition) throw new Error(message);
}

assert(COMPS.length >= 40, `expected a wide board list, got ${COMPS.length}`);
assert(new Set(COMPS.map((comp) => comp.id)).size === COMPS.length, "duplicate comp id");
assert(META_SOURCE.readOn === "2026-11-28", "read date");
assert(META_SOURCE.url === "https://tactics.tools/team-compositions", "source url");
assert(EMBLEMS.length === 21, `emblem lines ${EMBLEMS.length}`);
assert(EMBLEM_SOURCE.readOn === "2026-11-29", "emblem board read date");
assert(
  EMBLEMS.every((emblem) => !emblem.compId || COMPS.some((comp) => comp.id === emblem.compId)),
  "emblem points at a real comp",
);
assert(EMBLEM_HOLDER_SOURCE.readOn === "2026-11-29", "emblem holder read date");
assert(emblemHolder("DA_18_EmblemLunar")?.unitId === "DA_18_Morgana", "lunar emblem holder");
assert(emblemHolder("DA_18_EmblemVanguard")?.unitId === "DA_18_Lillia", "vanguard emblem holder");
assert(emblemHolder("DA_18_EmblemMissing") === null, "missing emblem holder is not guessed");
const vanguardBoard = COMPS.find((comp) => comp.id === "da-18-alune-a88a8c48");
assert(vanguardBoard?.name === "선봉대 상징 · 알룬", "vanguard alune board");
if (vanguardBoard) {
  assert(tankItemUnit(vanguardBoard) === "DA_Taric18", `vanguard tank items on ${tankItemUnit(vanguardBoard)}`);
  const placed = finalBoardGear(vanguardBoard, { DA_18_EmblemVanguard: 1 });
  assert(placed.get("DA_18_Lillia")?.join(",") === "DA_18_EmblemVanguard", `lillia slots ${placed.get("DA_18_Lillia")?.join(",")}`);
  assert(
    placed.get("DA_18_Alune")?.join(",") === vanguardBoard.carryItems.join(","),
    `alune keeps carry items ${placed.get("DA_18_Alune")?.join(",")}`,
  );
  assert(
    placed.get("DA_Taric18")?.join(",") === "DA_GargoyleStoneplate,DA_ProtectorsVow",
    `taric tank slots ${placed.get("DA_Taric18")?.join(",")}`,
  );
  const missingHolder = finalBoardGear(vanguardBoard, { DA_18_EmblemDefender: 1 });
  assert(
    ![...missingHolder.values()].some((ids) => ids.includes("DA_18_EmblemDefender")),
    "emblem stays off the board when its holder is absent",
  );
  const unheld = finalBoardGear(vanguardBoard, {});
  assert(unheld.get("DA_18_Lillia")?.join(",") === "DA_18_EmblemVanguard", "the specialized board shows its emblem with nothing held");
}
const floraBoard = COMPS.find((comp) => comp.id === "da-18-veigar-flora");
assert(floraBoard?.name === "치명적인 꽃 상징 · 베이가", "flora veigar board");
if (floraBoard) {
  assert(emblemHolder("DA_18_EmblemFloraFatalis")?.unitId === "DA_18_Zyra", "flora table leader");
  assert(!floraBoard.units.includes("DA_18_Zyra"), "flora leader is off the veigar board");
  const onBoard = emblemHolderOnBoard("DA_18_EmblemFloraFatalis", floraBoard.units);
  assert(onBoard?.unitId === "DA_18_Veigar" && onBoard.count === 2448, `flora holder ${onBoard?.unitId} ${onBoard?.count}`);
  const slots = finalBoardGear(floraBoard, {});
  assert(
    slots.get("DA_18_Veigar")?.join(",") === [...floraBoard.carryItems, "DA_18_EmblemFloraFatalis"].join(","),
    `veigar slots ${slots.get("DA_18_Veigar")?.join(",")}`,
  );
}
const xayahBoard = COMPS.find((comp) => comp.id === "da-18-xayah-78bc7b49");
assert(xayahBoard?.pattern === "reroll", "xayah reroll");
if (xayahBoard) assert(tankItemUnit(xayahBoard) === "DA_18_Sejuani", `xayah tank core ${tankItemUnit(xayahBoard)}`);
const bramble = COMPS.find((comp) => comp.id === "da-brambleback18-12222be6");
if (bramble) {
  const slots = finalBoardGear(bramble, {});
  const holder = tankItemUnit(bramble);
  assert(holder, "bramble tank unit");
  assert(slots.get(holder ?? "")?.includes("DA_ProtectorsVow") && !slots.get(holder ?? "")?.includes("DA_SpiritVisage"), "spirit visage is not a tank item");
}
for (const emblem of EMBLEMS) {
  const holder = emblemHolder(emblem.id);
  assert(holder && champion(holder.unitId).name.length > 0, `${emblem.name} holder`);
}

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
      const tempCap = step.stage === "2-1" ? 4 : step.stage === "3-2" ? 6 : step.stage === "4-1" ? 8 : 3;
      assert(temps.length <= tempCap, `${comp.name} temps at ${step.stage}`);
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

  const route = buildRoute(comp, []);
  for (const stageName of ["2-1", "3-2", "4-1"] as const) {
    const step = route.find((row) => row.stage === stageName);
    if (!step) throw new Error(`${comp.id} ${stageName} missing`);
    const want = stageName === "2-1" ? 4 : stageName === "3-2" ? 6 : 8;
    assert(step.units.length >= want, `${comp.id} ${stageName} has ${step.units.length}`);
    assert(step.units.some((unit) => isTankUnit(unit.championId)), `${comp.id} ${stageName} tank`);
    assert(step.units.filter((unit) => unit.temporary).length <= want, `${comp.id} ${stageName} temps`);
    assert(new Set(step.units.map((unit) => unit.championId)).size === step.units.length, `${comp.id} ${stageName} duplicate`);
    if (stageName === "4-1" && comp.pattern === "item-holder" && !step.units.some((unit) => unit.championId === comp.carryId)) {
      assert(step.units.some((unit) => unit.role === "holder"), `${comp.id} 4-1 has no item holder`);
    }
    const traits = new Set(comp.units.flatMap((id) => champion(id).traits));
    for (const unit of step.units) {
      if (comp.units.includes(unit.championId)) continue;
      assert(champion(unit.championId).traits.some((trait) => traits.has(trait)), `${comp.id} ${stageName} ${unit.championId} shares no trait`);
    }
  }
  const atFour = route.find((row) => row.stage === "4-1");
  const atFive = route.find((row) => row.stage === "5-1");
  assert(atFour && atFive && atFive.units.length >= atFour.units.length, `${comp.id} 5-1 is thinner than 4-1`);
  assert(atFive && atFive.units.length === comp.units.length, `${comp.id} 5-1 changed size`);
  const opening = route[0];
  const damage = opening?.units.find((unit) => unit.role === "holder");
  if (comp.pattern === "item-holder" && damage && opening) {
    assert(opening.items.some((row) => row.championId === damage.championId && row.itemIds.length === 3), `${comp.id} 2-1 items`);
    assert(opening.units.some((unit) => unit.championId !== damage.championId && isTankUnit(unit.championId)), `${comp.id} 2-1 tank beside the holder`);
    assert(!comp.units.includes(damage.championId), `${comp.id} opening holder is a final unit`);
  }
  if (comp.pattern === "reroll") {
    assert(route.every((step) => step.units.every((unit) => unit.role !== "holder")), `${comp.name} reroll holder`);
    assert(route.every((step) => step.items.every((row) => row.championId === comp.carryId)), `${comp.name} items left the carry`);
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
  const oneStarLate = { units: [{ championId: yi.carryId, stars: 1 as const }], items: {}, stage: "4-2" as const, boardCount: 8 };
  assert(rerollClosed(yi, oneStarLate), "1-star yi after level 7 is not a pair yet");
  const twoStar = { units: [{ championId: yi.carryId, stars: 2 as const }], items: {}, stage: "4-2" as const, boardCount: 8 };
  assert(!rerollClosed(yi, twoStar), "one 2-star yi at level 7 is enough");
  const partial = rankComps(twoStar);
  assert(partial[0]?.comp.carryId === yi.carryId && partial[0].comp.pattern === "reroll", `2-star yi landed on ${partial[0]?.comp.name}`);
  assert(rollStats(3, 3, 0, 0, 7, 9).half === 57, "3-cost 2-star at 7 units");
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
  assert(oneItem.item === 36 && oneItem.item > early.unit && early.unit > late.unit, `item ${oneItem.item} should beat early 5-cost ${early.unit} and late ${late.unit}`);
  const mixed = rankComps({
    units: [{ championId: draven.carryId, stars: 1 }],
    items: { DA_JeweledGauntlet: 1 },
    stage: "2-1",
    boardCount: 1,
  });
  assert(mixed[0]?.comp.carryItems.includes("DA_JeweledGauntlet"), `completed item lost to ${mixed[0]?.comp.name}`);
  const ranked = rankComps({ units: [{ championId: draven.carryId, stars: 1 }], items: {}, stage: "2-1", boardCount: 1 });
  assert(ranked[0]?.comp.units.includes(draven.carryId), `early draven landed on ${ranked[0]?.comp.name}`);
  const opening = buildRoute(draven, [])[0];
  assert(opening && opening.units.length >= 4, `draven 2-1 ${opening?.units.length}`);
  assert(opening.units.some((unit) => unit.role === "holder" && champion(unit.championId).cost <= 2), "draven 2-1 holder can be played");
  assert(opening.units.some((unit) => isTankUnit(unit.championId) && unit.role !== "holder"), "draven 2-1 tank");
  const varusRoster = { units: [{ championId: "DA_18_Varus", stars: 1 as const }], items: {}, stage: "2-1" as const, boardCount: 1 };
  const withVarus = scoreComp(draven, varusRoster);
  assert(withVarus.unit > scoreComp(draven, { units: [], items: {}, stage: "2-1", boardCount: 0 }).unit, "owned early holder raises draven");
  const varusRanked = rankComps(varusRoster);
  const dravenRow = varusRanked.find((row) => row.comp.id === draven.id);
  const cold = varusRanked.find((row) => !buildRoute(row.comp, ["DA_18_Varus"]).some((step) => (step.stage === "2-1" || step.stage === "3-2") && step.units.some((unit) => unit.championId === "DA_18_Varus")));
  assert(cold && dravenRow && dravenRow.breakdown.total > cold.breakdown.total, `varus path ${dravenRow?.breakdown.total} vs ${cold?.comp.name} ${cold?.breakdown.total}`);
}

const faeBoard = COMPS.find((comp) => comp.id === "da-18-xayah-78bc7b49");
assert(faeBoard?.pattern === "reroll" && faeBoard.carryId === "DA_18_Xayah", "xayah reroll still exists");
assert(!faeBoard?.emblems?.some((line) => line.itemId === "DA_18_EmblemFae"), "fae emblem is not the generic xayah board");
const faeEmblem = EMBLEMS.find((emblem) => emblem.id === "DA_18_EmblemFae");
assert(faeEmblem?.compId, "fae emblem board");
const faeOnly = rankComps({ units: [], items: { DA_18_EmblemFae: 1 }, stage: "4-1", boardCount: 0 });
assert(faeOnly[0]?.comp.id === faeEmblem?.compId, `fae emblem alone picked ${faeOnly[0]?.comp.name}`);
assert(faeOnly[0]?.comp.carryId !== "DA_18_Xayah", "fae emblem selected a xayah reroll");
assert(
  rerollClosed(faeBoard!, { units: [{ championId: "DA_18_Leona", stars: 2 }], items: { DA_18_EmblemFae: 1 }, stage: "4-1", boardCount: 1 }),
  "1-cost reroll stays closed without the carry",
);
const faeOne = { units: [{ championId: "DA_18_Xayah", stars: 1 as const }], items: { DA_18_EmblemFae: 1 }, stage: "2-1" as const, boardCount: 4 };
assert(!rerollClosed(faeBoard!, faeOne), "1-star xayah at 2-1 stays a candidate");
assert(rankComps(faeOne)[0]?.comp.id === faeEmblem?.compId, `1-star xayah at 2-1 with the emblem picked ${rankComps(faeOne)[0]?.comp.name}`);
assert(
  rankComps({ units: [{ championId: "DA_18_Xayah", stars: 1 }], items: {}, stage: "2-1", boardCount: 4 })[0]?.comp.id === "da-18-xayah-78bc7b49",
  "1-star xayah at 2-1 without an emblem still opens the xayah reroll",
);
assert(rerollClosed(faeBoard!, { units: [{ championId: "DA_18_Xayah", stars: 1 }], items: { DA_18_EmblemFae: 1 }, stage: "3-2", boardCount: 5 }), "1-star xayah at level 5 still needs a 2-star");
assert(rollStats(1, 1, 0, 0, 2, 9).half === 26, "1-cost 1-star at 2 units");
const faeTwo = rankComps({
  units: [{ championId: "DA_18_Xayah", stars: 2 }],
  items: { DA_18_EmblemFae: 1 },
  stage: "4-1",
  boardCount: 2,
});
assert(rollStats(1, 3, 0, 0, 2, 9).half === 20, "1-cost 2-star at 2 units");
assert(faeTwo[0]?.comp.id === faeEmblem?.compId, `2-star xayah on 2 units with the emblem picked ${faeTwo[0]?.comp.name}`);
const faeWithCarry = rankComps({
  units: [{ championId: "DA_18_Xayah", stars: 3 }],
  items: { DA_18_EmblemFae: 1 },
  stage: "4-1",
  boardCount: 1,
});
assert(faeWithCarry[0]?.comp.id === faeEmblem?.compId, `finished xayah plus emblem picked ${faeWithCarry[0]?.comp.name}`);

const lunar = EMBLEMS.find((emblem) => emblem.id === "DA_18_EmblemLunar");
assert(lunar, "lunar emblem");
if (lunar) {
  const parked = rankComps({ units: [], items: { [lunar.id]: 1 }, stage: "4-2", boardCount: 0 });
  const alune = COMPS.find((comp) => comp.id === lunar.compId);
  assert(alune && chaseClosed(alune, { units: [], items: { [lunar.id]: 1 }, stage: "4-2", boardCount: 0 }), "empty board cannot 2-star alune in 20");
  assert(parked[0]?.comp.id === lunar.compId, `lunar emblem searched ${parked[0]?.comp.name} first`);
  const unrelated = parked.findIndex((row) => !row.comp.emblems?.some((line) => line.itemId === lunar.id));
  assert(unrelated > 0, "unrelated comps still follow the lunar line");
  const ready = rankComps({
    units: [{ championId: "DA_18_Alune", stars: 1 }],
    items: { [lunar.id]: 1 },
    stage: "4-2",
    boardCount: 10,
  });
  assert(ready[0]?.comp.id === lunar.compId, `1-star alune on 10 units opened ${ready[0]?.comp.name}`);
}

const elderwood = EMBLEMS.find((emblem) => emblem.id === "DA_18_EmblemElderwood");
assert(elderwood, "elderwood emblem");
if (elderwood && draven) {
  const only = rankComps({ units: [], items: { [elderwood.id]: 1 }, stage: "4-1", boardCount: 8 });
  assert(only[0]?.comp.id === elderwood.compId, `elderwood emblem searched ${only[0]?.comp.name} first`);
  assert(chaseClosed(only[0]!.comp, { units: [], items: { [elderwood.id]: 1 }, stage: "4-1", boardCount: 8 }), "elderwood line is still outside 20 rolls");
  const withItems = rankComps({
    units: [],
    items: { [elderwood.id]: 1, ...Object.fromEntries(draven.carryItems.map((id) => [id, 1])) },
    stage: "4-2",
    boardCount: 8,
  });
  assert(withItems[0]?.comp.id === elderwood.compId, `draven items outranked the elderwood line with ${withItems[0]?.comp.name}`);
  assert(withItems.some((row) => row.comp.id === draven.id), "draven still appears after the emblem line");
}

const executioner = EMBLEMS.find((emblem) => emblem.id === "DA_18_EmblemExecutioner");
assert(executioner?.compId, "executioner emblem");
if (executioner?.compId) {
  const line = COMPS.find((comp) => comp.id === executioner.compId);
  assert(line?.pattern === "reroll" && line.carryId === "DA_Karma18", "executioner line is the karma spat board");
  const alone = rankComps({ units: [], items: { [executioner.id]: 1 }, stage: "4-1", boardCount: 0 });
  assert(alone[0]?.comp.id !== executioner.compId, `executioner emblem opened ${alone[0]?.comp.name} with no karma`);
  assert(alone[0]?.comp.pattern === "item-holder", `executioner emblem with no core picked ${alone[0]?.comp.name}`);
  const azirOnly = rankComps({
    units: [{ championId: "DA_18_Azir", stars: 2 }],
    items: { [executioner.id]: 1 },
    stage: "4-1",
    boardCount: 7,
  });
  assert(azirOnly[0]?.comp.id !== executioner.compId, `azir without karma opened ${azirOnly[0]?.comp.name}`);
  const owned = rankComps({
    units: [{ championId: "DA_Karma18", stars: 2 }],
    items: { [executioner.id]: 1 },
    stage: "4-1",
    boardCount: 7,
  });
  assert(owned[0]?.comp.id === executioner.compId, `owned karma plus emblem picked ${owned[0]?.comp.name}`);
}

const slayer = EMBLEMS.find((emblem) => emblem.id === "DA_18_EmblemSlayer");
const vanguard = EMBLEMS.find((emblem) => emblem.id === "DA_18_EmblemVanguard");
assert(slayer && vanguard, "slayer and vanguard emblems");
if (slayer && vanguard) {
  const both = rankComps({
    units: [],
    items: { [slayer.id]: 1, [vanguard.id]: 1 },
    stage: "4-1",
    boardCount: 8,
  });
  const firstGap = both.findIndex((row) => !row.comp.emblems?.some((line) => line.itemId === slayer.id || line.itemId === vanguard.id));
  assert(firstGap >= 2, `two emblems only lifted ${firstGap} lines`);
  assert(both.slice(0, firstGap).some((row) => row.comp.id === slayer.compId), "slayer line missing");
  assert(both.slice(0, firstGap).some((row) => row.comp.id === vanguard.compId), "vanguard line missing");
}

const plain = rankComps({ units: [], items: {}, stage: "4-1", boardCount: 8 }).map((row) => row.comp.id).join();
for (const emblem of EMBLEMS) {
  const held = rankComps({ units: [], items: { [emblem.id]: 1 }, stage: "4-1", boardCount: 8 });
  if (!emblem.compId) {
    assert(held.map((row) => row.comp.id).join() === plain, `${emblem.name} reordered comps without a board`);
    assert(!COMPS.some((comp) => comp.emblems?.some((line) => line.itemId === emblem.id)), `${emblem.name} tagged a generic comp`);
    continue;
  }
  const line = COMPS.find((comp) => comp.id === emblem.compId);
  assert(line?.emblems?.some((row) => row.itemId === emblem.id), `${emblem.name} board lists another emblem`);
  if (!line) continue;
  if (line.pattern === "reroll") {
    assert(held[0]?.comp.id !== line.id, `${emblem.name} opened ${held[0]?.comp.name} with no core`);
    const owned = rankComps({
      units: [{ championId: line.carryId, stars: 2 }],
      items: { [emblem.id]: 1 },
      stage: "4-1",
      boardCount: 7,
    });
    assert(owned[0]?.comp.id === line.id, `${emblem.name} with its core opened ${owned[0]?.comp.name}`);
  } else {
    assert(held[0]?.comp.id === line.id, `${emblem.name} value line opened ${held[0]?.comp.name}`);
  }
}
assert(emblemGapLine({ DA_18_EmblemBlossom: 1 }) === "개화 상징은 전용 덱이 없습니다.", "blossom note");
assert(emblemGapLine({ DA_18_EmblemCoven: 1, DA_18_EmblemFloraFatalisAugment: 1 }) === "악의 여단 상징, 치명적인 꽃 상징은 전용 덱이 없습니다.", "two missing boards");
assert(emblemGapLine({ DA_18_EmblemLunar: 1 }) === "", "a board does not add the gap line");

assert(HOLDERS["da-18-alune"]?.some((holder) => holder.championId === "DA_Karma18"), "karma evidence stored");
assert(catalogAgreesWithPool(), "pool champion counts");
assert(SHOP_ODDS[4]?.join("/") === "55/30/15/0/0", "level 4 odds");
assert(SHOP_ODDS[7]?.join("/") === "19/30/40/10/1", "level 7 odds");
assert(SHOP_ODDS[8]?.join("/") === "15/20/32/30/3", "level 8 odds");
assert(SHOP_ODDS[9]?.join("/") === "10/17/25/33/15", "level 9 odds");
assert(SHOP_ODDS[10]?.join("/") === "5/10/20/40/25", "level 10 odds");
assert(Object.values(SHOP_ODDS).every((row) => row.reduce((sum, n) => sum + n, 0) === 100), "odds rows sum to 100");
assert(levelFromBoard(8) === 8 && levelFromBoard(10) === 10 && levelFromBoard(12) === 10 && levelFromBoard(0) === 0, "board size is the level");
assert(HALF_THREE.includes("3성") && HALF_TWO.includes("2성") && HALF_TWO.includes("0장"), "hover names the star and the empty enemy pool");
const fourOpen = rollStats(4, 0, 0, 0, 8, 3);
const fourHeld = [0, 3, 6].map((enemy) => rollStats(4, 0, enemy, 0, 8, 3).expected);
assert(fourOpen.half === 28, `4-cost 2-star at 8 units ${fourOpen.half}`);
assert(fourHeld[0] !== null && fourHeld[1] !== null && fourHeld[2] !== null && fourHeld[0] < fourHeld[1] && fourHeld[1] < fourHeld[2], "enemy copies stretch the 4-cost");
assert(rollStats(4, 1, 0, 0, 8, 3).half === 19, "owned 4-cost at 8 units");
assert(rollStats(4, 3, 0, 0, 8, 3).half === 0, "already 2-star");
assert(rollStats(5, 0, 0, 0, 4, 3).half === null, "5-cost cannot appear at 4 units");
assert(rollStats(5, 0, 0, 0, 10, 3).half === 24, "unowned 5-cost at 10 units");
assert(formatRollCount(fourOpen.half) === "28" && !formatRollCount(fourOpen.half).includes("%"), "main text is the reroll count");
const yiBoard = COMPS.find((comp) => comp.id === "da-18-masteryi-ad");
assert(yiBoard, "yi board");
if (yiBoard) {
  const three = deckRoll(yiBoard, "DA_18_MasterYi_AD", 7, []);
  assert(three?.half === 80 && three.contest === null, `3-cost core rerolls ${three?.half}`);
  assert(deckRoll(yiBoard, "DA_18_MasterYi_AD", 7, [{ championId: "DA_18_MasterYi_AD", stars: 3 }])?.half === 0, "finished 3-star shows 0");
}
const value = COMPS.find((comp) => comp.pattern === "item-holder");
assert(value, "value board");
if (value) {
  const four = value.units.find((id) => champion(id).cost === 4);
  const five = value.units.find((id) => champion(id).cost === 5);
  const cheap = value.units.find((id) => champion(id).cost <= 2);
  if (four) {
    const shown = deckRoll(value, four, 8, []);
    assert(shown?.contest?.map((row) => row.held).join(",") === "0,3,6", "enemy holds are labeled 0, 3, 6");
    assert(formatRollCount(shown?.half ?? null) === "28", "4-cost main count");
    assert(deckRoll(value, four, 8, [{ championId: four, stars: 2 }])?.half === 0, "owned 2-star shows 0");
  }
  if (five) assert(deckRoll(value, five, 4, [])?.half === null, "5-cost at 4 units has no roll");
  if (cheap) assert(deckRoll(value, cheap, 8, []) === null, "1-cost and 2-cost stay unlabeled");
  const threeOnValue = value.units.find((id) => champion(id).cost === 3);
  if (threeOnValue) assert(deckRoll(value, threeOnValue, 8, []) === null, "a 3-cost on a value board is not a reroll core");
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

const saved = currentGuide().id;
for (const guide of seasons()) {
  selectGuide(guide.id);
  assert(guide.source.url.startsWith("https://"), `${guide.source.setLabel} source url`);
  assert(guide.source.readOn.length === 10, `${guide.source.setLabel} read date`);
  assert(guide.comps.length > 0 && guide.champions.length > 0 && guide.emblems.length > 0, `${guide.source.setLabel} empty guide`);
  assert(new Set(guide.comps.map((comp) => comp.id)).size === guide.comps.length, `${guide.source.setLabel} duplicate comp`);
  const ids = new Set(guide.champions.map((unit) => unit.id));
  for (const comp of guide.comps) {
    assert(comp.units.length === 8, `${comp.name} board`);
    assert(comp.carryItems.length === 3 && comp.tankItems.length === 2, `${comp.name} items`);
    assert(comp.units.every((id) => ids.has(id)), `${comp.name} unknown unit`);
    const route = buildRoute(comp, []);
    assert(route.map((step) => step.units.length).join(",") === "4,6,8,8", `${comp.name} stage sizes ${route.map((step) => step.units.length).join(",")}`);
    for (const step of route) {
      assert(step.units.some((unit) => isTankUnit(unit.championId)), `${comp.name} tank ${step.stage}`);
    }
    if (comp.pattern === "reroll") {
      assert(rerollClosed(comp, { units: [], items: {}, stage: "2-1", boardCount: 0 }), `${comp.name} zero copies`);
    }
  }
  const ownedAll = champions().map((unit) => ({ championId: unit.id, stars: 3 as const }));
  let maxUnit = 0;
  for (const comp of guide.comps) {
    maxUnit = Math.max(maxUnit, scoreComp(comp, { units: ownedAll, items: {}, stage: "2-1", boardCount: 8 }).unit);
  }
  let placedBoards = 0;
  for (const emblem of guide.emblems) {
    if (!emblem.compId) {
      assert(!guide.comps.some((comp) => comp.emblems?.some((line) => line.itemId === emblem.id)), `${emblem.name} generic tag`);
      continue;
    }
    const line = guide.comps.find((comp) => comp.id === emblem.compId);
    assert(line?.emblems?.some((row) => row.itemId === emblem.id), `${emblem.name} board`);
    if (!line) continue;
    const holder = emblemHolderOnBoard(emblem.id, line.units);
    const gear = finalBoardGear(line, {});
    const placed = [...gear.values()].some((ids) => ids.includes(emblem.id));
    if (!holder) {
      assert(!placed, `${emblem.name} was placed without a table holder`);
      continue;
    }
    assert(line.units.includes(holder.unitId), `${emblem.name} holder is off the board`);
    assert(gear.get(holder.unitId)?.includes(emblem.id), `${emblem.name} is missing from ${holder.unitId}`);
    placedBoards += 1;
    const scored = scoreComp(line, { units: [], items: { [emblem.id]: 1 }, stage: "2-1", boardCount: 0 });
    if (line.pattern !== "reroll") {
      assert(scored.emblem > maxUnit, `${emblem.name} weight ${scored.emblem} lost to unit score ${maxUnit}`);
      const ranked = rankComps({ units: ownedAll, items: { [emblem.id]: 1 }, stage: "2-1", boardCount: 8 });
      assert(ranked[0]?.comp.id === line.id, `${emblem.name} lost to ${ranked[0]?.comp.name}`);
    } else {
      const withoutCore = ownedAll.filter((unit) => unit.championId !== line.carryId);
      const closed = rankComps({ units: withoutCore, items: { [emblem.id]: 1 }, stage: "4-1", boardCount: 8 });
      assert(closed[0]?.comp.id !== line.id, `${emblem.name} opened ${closed[0]?.comp.name} with 0 copies of the core`);
      const ownedCore = rankComps({
        units: [{ championId: line.carryId, stars: 2 }],
        items: { [emblem.id]: 1 },
        stage: "4-1",
        boardCount: 7,
      });
      assert(ownedCore[0]?.comp.id === line.id, `${emblem.name} with its core opened ${ownedCore[0]?.comp.name}`);
    }
  }
  console.log(`${guide.source.setLabel} emblem boards placed ${placedBoards}`);
}
selectGuide(saved);
assert(currentGuide().id === "18", "set 18 stays the default after the season check");

const { OMITTED, GUIDE_FINISHES, GUIDE_READ, LOOT_READ, ORB_NAMED_READ, ARTIFACT_IDS, SPATULA_ID, FRYING_PAN_ID, CREEP_PACKAGES, ENCOUNTERS, ORB_GRANTS, STAGE5_CLEAR, ITEM_BENCH, CONSUMABLE_READ } = await import("../data/published.ts");
const { STORED_PATHS } = await import("../data/storedPaths.ts");
const { fieldScore, milestoneBoardOk } = await import("./fieldStrength.ts");
const { ANVIL_OFFERS, actionsCover, chooseCarouselComponent, chooseCoreFirst, diagnoseTrials, finishGear, finishTankId, goldForOneLevel, helpfulAnvilPick, matchTarget, matchedSignature, measureTrials, pathSignature, pickComponentAnvil, poolCountsMatch, publishedTablesHold, simulateBuildups, simulateMatched, slamStaged, slamWhenReady, topSampledComps, withRoster } = await import("./buildupSim.ts");
const { classifyItemMiss } = await import("./itemMiss.ts");
{
  const sample = {
    itemsReady: false,
    bagCanFinish: false,
    receiptCanFinish: false,
    receivedCount: 10,
    slotsLeft: 5,
    unitOk: true,
    unlockBlocked: false,
    shortComponents: [],
    extraCrafts: [],
  };
  assert(classifyItemMiss({ ...sample, itemsReady: true, unitOk: false }).primary === "unit-delay", "ready items and a missed unit are a unit delay");
  assert(classifyItemMiss({ ...sample, itemsReady: true, unlockBlocked: true, unitOk: true }).primary === "unlock-delay", "ready items and a locked tank are an unlock delay");
  assert(classifyItemMiss({ ...sample, receivedCount: 4 }).primary === "piece-short", "too few components is a short receipt");
  assert(classifyItemMiss({ ...sample, bagCanFinish: true, receivedCount: 4 }).primary === "piece-short", "a short receipt stays short when one craft is payable");
  assert(classifyItemMiss({ ...sample, bagCanFinish: true }).primary === "craft-held", "a payable bag that was not combined is held");
  assert(classifyItemMiss({ ...sample, receiptCanFinish: true }).primary === "spent-elsewhere", "a finishable receipt that is no longer in the bag was spent");
  assert(classifyItemMiss(sample).primary === "component-missing", "enough components of the wrong kind are a missing component");
}
const { AUGMENT_OFFERS } = await import("../data/itemAugments.ts");
const { craftSaveFor, setShopRules, SHOP_RULES } = await import("./shopRules.ts");
assert(SHOP_RULES.jhinCraftSave && !SHOP_RULES.jhinGloveBow, "shipped default saves jhin components and leaves the glove bias off");
assert(publishedTablesHold(), "published odds tables");
assert(poolCountsMatch(), "pool counts");
assert(GUIDE_READ.readOn === "2026-12-02" && GUIDE_READ.zone === "KST", "guide read date");
assert(OMITTED.some((row) => row.id === "spells"), "spells left out");
assert(LOOT_READ.readOn === "2026-12-03" && LOOT_READ.zone === "KST", "loot read date");
assert(ORB_NAMED_READ.readOn === "2026-12-04" && ORB_NAMED_READ.zone === "KST" && ORB_NAMED_READ.url.includes("loot-orbs"), "orb icon read");
assert(ARTIFACT_IDS.length === 0, "artifact set is unpublished");
assert(SPATULA_ID === "DA_Component_Spatula" && FRYING_PAN_ID === "DA_Component_FryingPan", "named spat and pan");
assert(OMITTED.some((row) => row.id === "creep-orb-rest"), "unnamed creep orb drops left out");
assert(OMITTED.some((row) => row.id === "artifact-set"), "unpublished artifact set is named");
assert(ANVIL_OFFERS === 4, "an anvil offers 4");
assert(goldForOneLevel(4, 0, false) === 12, "level 5 costs 12 gold from 0 xp");
assert(goldForOneLevel(4, 8, false) === 4, "two xp short of level 5 is one buy");
assert(goldForOneLevel(7, 0, false) === 56, "level 8 costs 56 gold");
assert(goldForOneLevel(4, 0, true) === 8, "cheaper level 5 costs 8 gold");
const { median, moment, sampleVariance, wilson } = await import("./shopStats.ts");
const { CONTEST_COPIES, acceptFinish, betterFinish, blocksNextLevel, holdOut, keptCopies, protectedGold, stillWanted } = await import("./shopPolicy.ts");
assert(median([1, 2, 3]) === 2 && median([1, 2, 3, 4]) === 2.5 && median([]) === null, "median");
assert(sampleVariance([1, 2, 3]) === 1 && sampleVariance([1]) === null, "sample variance");
const spread = moment([1, 2, 3]);
assert(spread?.mean === 2 && spread.variance === 1 && spread.ci95Low != null && spread.ci95Low < 2 && spread.ci95High != null && spread.ci95High > 2, "mean interval");
const even = wilson(500, 1000);
assert(even.low < 0.5 && even.high > 0.5 && even.low > 0.45 && even.high < 0.55, "wilson around one half");
const none = wilson(0, 1000);
assert(none.low === 0 && none.high > 0 && none.high < 0.01, "wilson empty rate");
assert(CONTEST_COPIES === 3, "contest copies stay the labeled middle hold");
assert(OMITTED.some((row) => row.id === "contest"), "enemy copy count stays unpublished");
const pool: Record<string, number> = { a: 10, b: 2 };
holdOut(pool, ["a", "a", "b", "missing"], 3);
assert(pool.a === 7 && pool.b === 0 && pool.missing == null, "contest hold does not invent copies");
const { assignRivals } = await import("./lobbyAssign.ts");
const { BEST_ACTIONS: LOBBY_ACTIONS } = await import("../data/bestActions.ts");
const lobbyWeights = [
  { id: "a", games: 1 },
  { id: "b", games: 1 },
  { id: "c", games: 8 },
];
assert(assignRivals("solo", "a", 0, lobbyWeights, () => 0).length === 0, "solo lobby has no rivals");
const noSame = assignRivals("fixed", "a", 0, lobbyWeights, () => 0);
assert(noSame.length === 7 && noSame.every((id) => id !== "a"), "zero same-deck rivals stay on other decks");
const threeSame = assignRivals("fixed", "a", 3, lobbyWeights, () => 0);
assert(threeSame.filter((id) => id === "a").length === 3 && threeSame.slice(3).every((id) => id === "b"), "three rivals lock to the deck and the rest take the first other weight");
const metaDraw = assignRivals("meta", "a", 0, lobbyWeights, () => 0.99);
assert(metaDraw.length === 7 && metaDraw.every((id) => id === "c"), "meta draw follows the game weights");
{
  const bramble = COMPS.find((comp) => comp.id === "da-brambleback18-12222be6");
  const actions = LOBBY_ACTIONS["da-brambleback18-12222be6"];
  if (!bramble || !actions) throw new Error("bramble lobby fixture");
  const seeds = [0, 1];
  const alone = measureTrials(bramble, actions, seeds, "holdout");
  const shared = measureTrials(bramble, actions, seeds, "holdout", { lobby: { mode: "fixed", same: 1 } });
  const repeat = measureTrials(bramble, actions, seeds, "holdout", { lobby: { mode: "fixed", same: 1 } });
  assert(alone.length === 2 && shared.length === 2, "lobby replays the holdout seeds");
  assert(JSON.stringify(shared) === JSON.stringify(repeat), "a fixed lobby repeats on the same seeds");
  const zero = measureTrials(bramble, actions, seeds, "holdout", { lobby: { mode: "solo" } });
  assert(JSON.stringify(zero) === JSON.stringify(alone), "contest solo matches the single-player pool");
}
assert(protectedGold(7, 8, 20) === 0 && protectedGold(8, 8, 20) === 20, "min gold waits for the guide level");
assert(blocksNextLevel("save", false, 10, 4, 8) && !blocksNextLevel("save", true, 10, 4, 8) && !blocksNextLevel("reroll", false, 10, 4, 8), "save keeps the next level");
assert(keptCopies(true, 9, false) === 9 && keptCopies(false, 1, true) === 9 && keptCopies(false, 1, false) === 3, "copies kept");
const fastMiss = { itemHits: 1, unitHits: 50, itemRoundsMedian: 1, itemGoldMean: 0, itemRerollMean: 0, unitRoundsMedian: 1, unitGoldMean: 0, unitRerollMean: 0 };
const slowHit = { itemHits: 2, unitHits: 0, itemRoundsMedian: 99, itemGoldMean: 99, itemRerollMean: 99, unitRoundsMedian: 99, unitGoldMean: 99, unitRerollMean: 99 };
assert(betterFinish(slowHit, fastMiss), "item finishes outrank a faster miss");
const slower = { itemHits: 1, unitHits: 1, itemRoundsMedian: 8, itemGoldMean: 10, itemRerollMean: 1, unitRoundsMedian: 8, unitGoldMean: 10, unitRerollMean: 1 };
const quicker = { itemHits: 1, unitHits: 1, itemRoundsMedian: 7, itemGoldMean: 10, itemRerollMean: 1, unitRoundsMedian: 7, unitGoldMean: 10, unitRerollMean: 1 };
assert(!betterFinish(slower, quicker), "a slower tie is not better");
assert(acceptFinish({ ...fastMiss, itemHits: 8 }, { ...fastMiss, itemHits: 2 }), "a clear item gain is accepted");
assert(!acceptFinish({ ...fastMiss, itemHits: 2 }, { ...fastMiss, itemHits: 1 }), "one item hit is not a tune-set win");
assert(acceptFinish({ ...fastMiss, unitHits: 40, itemHits: 0 }, { ...fastMiss, unitHits: 30, itemHits: 0 }), "a clear unit gain is accepted");
const full = { shares: true, have: 0, cap: 3, carry: false, carryCopies: 1, tank: false, finalUnit: true, action: "reroll", boardFull: true, boardStrong: true };
assert(stillWanted({ ...full, tank: true }), "a reroll still buys the tank item unit");
assert(stillWanted({ ...full, carry: true, have: 0 }), "a reroll still buys the carry");
assert(!stillWanted(full), "a full reroll skips other units");
assert(stillWanted({ ...full, action: "level" }), "a level round can still buy a missing final unit");
assert([1, 2, 3].every((stage) => (CREEP_PACKAGES[stage] ?? []).every((row) => row.componentAnvils === 0)), "stages 1-3 name no component anvil");
assert((CREEP_PACKAGES[4] ?? []).every((row) => row.components >= 1 && row.componentAnvils === 1), "stage 4 names one component anvil and keeps a random component");
assert(STAGE5_CLEAR.orbs.join() === "silver,blue" && STAGE5_CLEAR.completedAnvils === 1, "stage 5 names one finished-item anvil");
assert(ENCOUNTERS.find((row) => row.id === "completed-anvil")?.kind === "none", "an encounter anvil is not a loot drop");
assert(ENCOUNTERS.find((row) => row.id === "component-anvils")?.kind === "none", "encounter component anvils are not a loot drop");
const orbShape = (key: string) =>
  (ORB_GRANTS[key] ?? [])
    .map(
      (row) =>
        `${row.weight}:${row.gold}:${row.gloves ? 1 : 0}:${row.champions.join(".")}:${row.componentAnvils}:${row.completedAnvils}:${row.artifactAnvils}:${row.spatulas}:${row.pans}`,
    )
    .join(",");
assert(orbShape("silver-1") === "48:0:0:1.1:0:0:0:0:0,47:0:0:2:0:0:0:0:0,3:2:0::0:0:0:0:0,1:2:0::0:0:0:0:0,1:0:0::0:0:0:0:0", "stage 1 gray orb rows");
assert(orbShape("silver-3") === "49:0:0:3:0:0:0:0:0,46:1:0:2:0:0:0:0:0,3:3:0::0:0:0:0:0,1:3:0::0:0:0:0:0,1:0:0::0:0:0:0:0", "stage 3 gray orb rows");
assert(orbShape("blue-1") === "33:0:0:3.3:0:0:0:0:0,31:3:0:3:0:0:0:0:0,31:0:0:2.2.2:0:0:0:0:0,2:0:0:2.2:0:0:0:0:0,2:6:0::0:0:0:0:0,1:0:0:3:0:0:0:0:0", "early blue orb rows");
assert(orbShape("blue-4") === "49:4:0:4:0:0:0:0:0,47:2:0:3.3:0:0:0:0:0,3:8:0::0:0:0:0:0,1:3:0::0:0:0:0:0", "stage 4 blue orb rows");
assert(
  orbShape("gold-2") ===
    "20:15:0::0:0:0:0:0,18:0:0::0:1:0:0:0,15:4:0::0:0:0:0:0,15:6:0:4.4:0:0:0:0:0,13:2:0:3:0:0:0:0:0,10:1:1::0:0:0:0:0,3:6:0::0:0:0:0:0,3:2:0::0:0:0:0:0,3:5:0:3:0:0:0:0:0",
  "early gold orb rows",
);
assert(
  orbShape("gold-4") ===
    "21:13:0:5:0:0:0:0:0,21:2:0::2:0:0:0:0,16:10:0:4.4:0:0:0:0:0,16:2:0::0:1:0:0:0,11:3:1::0:0:0:0:0,5:8:0::0:0:0:0:0,5:7:0:5.5:0:0:0:0:0,5:1:0::1:0:0:0:0",
  "stage 4 gold orb rows",
);
assert(
  orbShape("prism") ===
    "15:0:0::0:0:2:0:0,15:0:0::1:0:0:0:0,15:24:0::0:0:0:0:0,15:10:0::0:0:0:0:0,15:18:0::1:1:0:0:1,15:18:0::1:1:0:1:0,10:25:0::0:0:1:0:0",
  "prismatic orb rows",
);
const namedGrants = Object.values(ORB_GRANTS).flat();
assert(namedGrants.reduce((sum, row) => sum + row.artifactAnvils, 0) === 3, "artifact anvils only on the named prismatic rows");
assert(namedGrants.reduce((sum, row) => sum + row.spatulas, 0) === 1, "one named spatula row");
assert(namedGrants.reduce((sum, row) => sum + row.pans, 0) === 1, "one named frying pan row");
assert((ORB_GRANTS["gold-2"]?.[2]?.spatulas ?? 1) === 0 && (ORB_GRANTS["gold-4"]?.[7]?.pans ?? 1) === 0, "the unnamed spat-or-pan icon grants neither");
assert(ORB_GRANTS["silver-1"]?.[2]?.reforgers === 1 && ORB_GRANTS["silver-1"]?.[3]?.removers === 1, "gray stage 1 names a reforger and a remover");
assert(ORB_GRANTS["silver-3"]?.[2]?.reforgers === 1 && ORB_GRANTS["silver-3"]?.[3]?.removers === 1, "gray stage 3 names a reforger and a remover");
assert(ORB_GRANTS["blue-1"]?.[4]?.reforgers === 1 && ORB_GRANTS["blue-4"]?.[2]?.reforgers === 1, "blue rows name a reforger");
assert(ORB_GRANTS["gold-2"]?.[2]?.reforgers === 1 && ORB_GRANTS["gold-4"]?.[7]?.reforgers === 1, "gold rows name a reforger and keep the anvil");
assert(ORB_GRANTS.prism?.[4]?.reforgers === 1 && ORB_GRANTS.prism?.[5]?.reforgers === 1, "a named spat or pan orb includes a reforger");
assert(ORB_GRANTS.prism?.[0]?.removers === 1 && ORB_GRANTS.prism?.[1]?.removers === 1 && ORB_GRANTS.prism?.[6]?.removers === 1, "prismatic remover rows");
assert(CONSUMABLE_READ.readOn === "2026-12-05" && CONSUMABLE_READ.zone === "KST", "consumable read date");
assert(ITEM_BENCH === 20, "item bench holds 20");
const { heldOpensThisLoot, junkCompleted, rollSameKind, wearRole } = await import("./itemTools.ts");
assert(heldOpensThisLoot(0, 1) && !heldOpensThisLoot(1, 1), "an anvil waits for the next loot");
assert(rollSameKind("DA_SunfireCape", [], ["DA_SunfireCape", "DA_GuinsoosRageblade", "DA_Bloodthirster"], () => 0) === "DA_GuinsoosRageblade", "a reforge skips itself");
assert(
  rollSameKind("DA_SunfireCape", ["DA_GuinsoosRageblade"], ["DA_SunfireCape", "DA_GuinsoosRageblade", "DA_Bloodthirster"], () => 0) === "DA_Bloodthirster",
  "the previous reforge stays out",
);
assert(OMITTED.some((row) => row.id === "augment-rate"), "augment offer rates left out");
assert(OMITTED.some((row) => row.id === "riftbeast-shop"), "riftbeast shop left out");
assert(OMITTED.some((row) => row.id === "unit-slots"), "unit slots left out");
assert(OMITTED.some((row) => row.id === "player-hp"), "player hp left out");

function copies(ids: readonly string[], count: number) {
  return ids.map((championId) => ({ championId, copies: count }));
}
const guideBramble = COMPS.find((comp) => comp.id === "da-brambleback18-12222be6");
const guideAhri = COMPS.find((comp) => comp.id === "da-18-ahri-21947260");
const guideAlune = COMPS.find((comp) => comp.id === "da-18-alune");
  assert(guideBramble && guideAhri && guideAlune, "guide comps");
if (guideBramble && guideAhri && guideAlune) {
  assert(junkCompleted(guideBramble, [...guideBramble.carryItems, "DA_SunfireCape"]).join() === "DA_SunfireCape", "an unlisted completed item is junk");
  assert(junkCompleted(guideBramble, guideBramble.carryItems).length === 0, "stored cores are not junk");
  assert(wearRole(guideBramble, guideBramble.carryItems[0] ?? "") === "carry", "a core is worn by the carry");
  const one = fieldScore([{ championId: "DA_Murkwolf18", copies: 1 }], []);
  const two = fieldScore([{ championId: "DA_Murkwolf18", copies: 3 }], []);
  assert(two.strength === one.strength * 2, "2-star doubles the cost weight");
  const damageOnly = copies(["DA_Cinderling18", "DA_18_Sentry", "DA_Murkwolf18", "DA_18_Akali_AD"], 3);
  assert(!milestoneBoardOk(guideBramble, damageOnly, [], 4), "damage-only board");
  assert(!milestoneBoardOk(guideBramble, damageOnly, ["DA_Component_NeedlesslyLargeRod"], 4), "a component is not on the ratio");
  assert(
    helpfulAnvilPick("component", ["DA_Component_GiantsBelt", "DA_Component_NeedlesslyLargeRod"], ["DA_Component_RecurveBow"], [], guideBramble) ===
      "DA_Component_NeedlesslyLargeRod",
    "component anvil takes the rod that finishes Guinsoo",
  );
  assert(
    helpfulAnvilPick("completed", ["DA_SunfireCape", "DA_GuinsoosRageblade"], [], [], guideBramble) === "DA_GuinsoosRageblade",
    "completed anvil takes the carry item",
  );
  assert(
    helpfulAnvilPick("completed", ["DA_GuinsoosRageblade", "DA_ProtectorsVow"], ["DA_Component_RecurveBow", "DA_Component_NeedlesslyLargeRod"], [], guideBramble) ===
      "DA_ProtectorsVow",
    "completed anvil takes the tank item the bag cannot craft",
  );
  assert(
    helpfulAnvilPick("component", ["DA_Component_BFSword", "DA_Component_RecurveBow"], [], [], guideBramble) === "DA_Component_BFSword",
    "an anvil tie keeps the first offer",
  );
  assert(storedTankItems(guideBramble).join() === "DA_ProtectorsVow", "bramble tank list is the stored tank item");
  assert(!storedTankItems(guideBramble).includes("DA_SpiritVisage"), "spirit visage is not added as a tank item");
  assert(!storedTankItems(guideBramble).includes("DA_GargoyleStoneplate"), "bramble does not invent gargoyle");
  assert(
    helpfulAnvilPick("completed", ["DA_GargoyleStoneplate", "DA_HandOfJustice"], [], [], guideBramble) === "DA_HandOfJustice",
    "anvil takes the stored carry fallback, not an unlisted tank item",
  );
  assert(
    helpfulAnvilPick("completed", ["DA_SpiritVisage", "DA_ProtectorsVow"], [], [], guideBramble) === "DA_ProtectorsVow",
    "anvil keeps the stored tank item over one the side table does not mark",
  );
  const brambleField = [{ championId: guideBramble.carryId }, { championId: guideBramble.tankId }];
  const brambleCores = [...guideBramble.carryItems];
  assert(finishGear(guideBramble, brambleField, [...brambleCores, "DA_ProtectorsVow"]).ok, "bramble cores plus vow finish");
  assert(!finishGear(guideBramble, brambleField, [...brambleCores, "DA_SpiritVisage"]).ok, "spirit visage does not finish the tank");
  assert(!finishGear(guideBramble, brambleField, [...brambleCores, "DA_GargoyleStoneplate"]).ok, "an unlisted tank item does not finish");
  assert(!finishGear(guideBramble, brambleField, [...brambleCores.slice(0, 2), "DA_ProtectorsVow"]).ok, "two cores are short");
  assert(
    finishGear(guideBramble, brambleField, [...brambleCores.slice(0, 2), "DA_HandOfJustice", "DA_ProtectorsVow"]).ok,
    "the next stored carry item fills the missing core",
  );
  assert(!finishGear(guideBramble, [{ championId: guideBramble.tankId }], [...brambleCores, "DA_ProtectorsVow"]).ok, "the carry has to be on the board");
  assert(carryFallbackIds(guideAhri).length === 0, "ahri has no stored next carry item");
  assert(storedTankItems(guideAhri).join() === "DA_GargoyleStoneplate,DA_WarmogsArmor", "ahri tank list");
  const ahriField = [{ championId: guideAhri.carryId }, { championId: guideAhri.tankId }];
  assert(!finishGear(guideAhri, ahriField, [...guideAhri.carryItems.slice(0, 2), "DA_RabadonsDeathcap", ...storedTankItems(guideAhri)]).ok, "ahri does not invent a carry item");
  assert(finishGear(guideAhri, ahriField, [...guideAhri.carryItems, ...storedTankItems(guideAhri)]).ok, "ahri cores plus stored tank items finish");
  const parts = (ids: readonly string[]) => ids.flatMap((id) => [...(itemOf(id).recipe ?? [])]);
  assert(slamWhenReady(parts(["DA_GuinsoosRageblade"]), [], guideBramble) === null, "one bramble core stays held");
  assert(slamWhenReady(parts(brambleCores), [], guideBramble) === null, "bramble cores without the stored tank item stay held");
  assert(
    slamWhenReady(parts([...brambleCores, "DA_ProtectorsVow"]), [], guideBramble)?.join() === [...brambleCores, "DA_ProtectorsVow"].join(),
    "bramble slams the 3 cores and the stored tank item",
  );
  const withGargoyle = slamWhenReady(parts([...brambleCores, "DA_ProtectorsVow", "DA_GargoyleStoneplate"]), [], guideBramble);
  assert(withGargoyle?.join() === [...brambleCores, "DA_ProtectorsVow"].join(), "an unlisted item is not combined");
  const nextBest = slamWhenReady(
    parts([...brambleCores.filter((id) => id !== "DA_EdgeOfNight"), "DA_HandOfJustice", "DA_ProtectorsVow"]),
    [],
    guideBramble,
  );
  assert(nextBest && !nextBest.includes("DA_EdgeOfNight"), "a missing core is not invented");
  assert(
    nextBest?.includes("DA_GuinsoosRageblade") && nextBest.includes("DA_Quicksilver") && nextBest.includes("DA_ProtectorsVow"),
    "held cores and the stored tank item combine with the next item",
  );
  assert(
    nextBest?.every((id) => brambleCores.includes(id) || id === "DA_ProtectorsVow" || carryFallbackIds(guideBramble).includes(id)),
    "the slam stays on the stored lists",
  );
  assert(nextBest ? finishGear(guideBramble, brambleField, nextBest).ok : false, "the held next item finishes the stored slots");
  const ownedCore = slamWhenReady(
    parts([...brambleCores.filter((id) => id !== "DA_GuinsoosRageblade"), "DA_ProtectorsVow"]),
    ["DA_GuinsoosRageblade"],
    guideBramble,
  );
  assert(ownedCore && !ownedCore.includes("DA_GuinsoosRageblade") && ownedCore.includes("DA_ProtectorsVow"), "a completed core is not combined again");
  assert(slamWhenReady(parts(guideAhri.carryItems.slice(0, 2)), [], guideAhri) === null, "two ahri cores stay held");
  assert(
    slamWhenReady(parts([...guideAhri.carryItems, ...storedTankItems(guideAhri)]), [], guideAhri)?.join() ===
      [...guideAhri.carryItems, ...storedTankItems(guideAhri)].join(),
    "ahri slams the 3 cores and the stored tank items",
  );
  assert(
    !slamWhenReady(parts([...guideAhri.carryItems, ...storedTankItems(guideAhri), "DA_RabadonsDeathcap"]), [], guideAhri)?.includes("DA_RabadonsDeathcap"),
    "ahri does not combine an unlisted item",
  );
  setShopRules({ altItems: true });
  assert(
    finishGear(guideAhri, ahriField, [...guideAhri.carryItems.filter((id) => id !== "DA_SpearOfShojin"), "DA_BlueBuff", ...storedTankItems(guideAhri)]).ok,
    "blue buff fills the shojin slot when the guide substitute is on",
  );
  assert(
    finishGear(guideAhri, ahriField, [...guideAhri.carryItems, "DA_BrambleVest", "DA_WarmogsArmor"]).ok,
    "bramble vest fills the gargoyle slot when the guide substitute is on",
  );
  assert(
    !finishGear(guideAhri, ahriField, [...guideAhri.carryItems.slice(0, 2), "DA_RabadonsDeathcap", ...storedTankItems(guideAhri)]).ok,
    "an unnamed item still does not finish ahri",
  );
  const savedBelt = slamStaged(["DA_Component_GiantsBelt", "DA_Component_TearOfTheGoddess"], [], guideAhri);
  assert(savedBelt == null || !savedBelt.includes("DA_SpiritVisage"), "spirit visage does not spend a belt warmog still needs");
  setShopRules({ altItems: false });
  assert(
    !finishGear(guideAhri, ahriField, [...guideAhri.carryItems.filter((id) => id !== "DA_SpearOfShojin"), "DA_BlueBuff", ...storedTankItems(guideAhri)]).ok,
    "blue buff does not fill shojin when the substitute flag is off",
  );
  setShopRules({ altItems: true, craftSave: true });
  assert(
    slamStaged(parts(["DA_HandOfJustice", "DA_Component_ChainVest"]), [], guideBramble) == null,
    "a fallback does not spend a component the stored tank item still needs",
  );
  setShopRules({ craftSave: false });
  assert(slamStaged(parts(["DA_HandOfJustice"]), [], guideBramble)?.join() === "DA_HandOfJustice", "craft save off combines the payable fallback");
  setShopRules({ altItems: true, craftSave: true });
  assert(slamStaged(parts(["DA_GuinsoosRageblade"]), [], guideBramble)?.join() === "DA_GuinsoosRageblade", "one payable core is combined");
  assert(slamStaged(parts(["DA_ProtectorsVow"]), [], guideBramble)?.join() === "DA_ProtectorsVow", "a payable tank item is combined without the cores");
  const stagedBoth = slamStaged(parts([...brambleCores, "DA_ProtectorsVow"]), [], guideBramble);
  assert(
    stagedBoth?.[0] === brambleCores[0] && stagedBoth.at(-1) === "DA_ProtectorsVow" && !stagedBoth.includes("DA_GargoyleStoneplate"),
    "cores are combined before the stored tank item",
  );
  assert(
    slamStaged(parts([...brambleCores, "DA_ProtectorsVow", "DA_GargoyleStoneplate"]), [], guideBramble)?.includes("DA_GargoyleStoneplate") === false,
    "an unlisted item is not combined one at a time",
  );
  assert(chooseCoreFirst(guideBramble, [], []) === "DA_Component_RecurveBow", "carousel takes the first missing core component");
  assert(
    chooseCoreFirst(guideBramble, ["DA_Component_RecurveBow", "DA_Component_NeedlesslyLargeRod"], []) !== "DA_Component_RecurveBow",
    "a core component already in the bag is not chosen again",
  );
  assert(AUGMENT_OFFERS.Silver.length === 69 && AUGMENT_OFFERS.Gold.length === 111 && AUGMENT_OFFERS.Prismatic.length === 68, "augment lists keep every published row");
  assert(AUGMENT_OFFERS.Silver.find((row) => row.name === "Iron Assets")?.grant?.kind === "component-anvil", "iron assets is a component anvil");
  assert(AUGMENT_OFFERS.Silver.some((row) => row.grant == null), "a non-item augment stays in the list and grants nothing");
  assert(AUGMENT_OFFERS.Gold.find((row) => row.name === "Portable Forge")?.grant == null, "an artifact anvil augment grants nothing");
  assert(AUGMENT_OFFERS.Prismatic.find((row) => row.name === "We Stick Together")?.grant?.kind === "completed-anvil", "we stick together keeps the completed anvil");
  setShopRules({ stagedCraft: false });
  try {
    const taricField = [{ championId: guideBramble.carryId }, { championId: "DA_Taric18" }];
    assert(finishGear(guideBramble, taricField, [...brambleCores, "DA_ProtectorsVow"]).ok, "flag off keeps the highest-cost tank");
    assert(!finishGear(guideBramble, brambleField, [...brambleCores, "DA_ProtectorsVow"]).ok, "flag off does not accept the stored tank unit");
  } finally {
    setShopRules({ stagedCraft: true });
  }
  const openThree = [guideBramble, guideAhri, guideAlune];
  assert(matchTarget(openThree, [], "2-1")?.id === guideBramble.id, "with no items the top stored deck stays");
  assert(
    matchTarget(openThree, [...guideAhri.carryItems, ...storedTankItems(guideAhri)], "4-2")?.id === guideAhri.id,
    "ahri's completed items choose ahri while 4-2 is still open",
  );
  assert(
    matchTarget(openThree, ["DA_Component_RecurveBow", "DA_Component_NeedlesslyLargeRod"], "3-2", new Set(), [])?.id === guideBramble.id,
    "a bow and a rod are not ahri items",
  );
  assert(
    matchTarget(
      openThree,
      [],
      "3-2",
      new Set(),
      ["DA_Component_RecurveBow", "DA_Component_NeedlesslyLargeRod"],
    )?.id === guideBramble.id,
    "components that finish guinsoo stay on bramble",
  );
  assert(matchTarget(openThree, [...guideAhri.carryItems, ...storedTankItems(guideAhri)], "4-3")?.id === guideAlune.id, "after 4-2 only alune can still finish");
  assert(matchTarget(openThree, [], "2-1", new Set([guideBramble.id]))?.id === guideAhri.id, "a deck that can no longer finish is skipped");
  assert(matchTarget(openThree, ["DA_SunfireCape"], "4-2")?.id === guideBramble.id, "an unlisted item does not change the top deck");
  assert(milestoneBoardOk(guideBramble, damageOnly, ["DA_ProtectorsVow"], 4), "a tank item on the board");
  assert(fieldScore(damageOnly, ["DA_ProtectorsVow"]).tank === fieldScore(damageOnly, []).tank + 1, "equipped tank item");
  const brambleMixes = [
    copies(["DA_Cinderling18", "DA_18_Sentry", "DA_Murkwolf18", "DA_18_RekSai"], 3),
    copies(["DA_18_Sentry", "DA_Murkwolf18", "DA_Krug18", "DA_18_Rakan"], 3),
    copies(["DA_18_Akali_AD", "DA_18_Camille", "DA_18_RekSai", "DA_18_Kobuko"], 3),
  ];
  const ahriMixes = [
    copies(["DA_Karma18", "DA_18_Yorick", "DA_18_Yunara", "DA_18_Rakan"], 3),
    copies(["DA_Karma18", "DA_18_Veigar", "DA_18_Rakan", "DA_18_Yorick"], 3),
    copies(["DA_Karma18", "DA_18_Yunara", "DA_18_Yorick", "DA_18_Sett"], 3),
  ];
  const aluneMixes = [
    copies(["DA_18_Rakan", "DA_18_Xayah", "DA_18_Leona", "DA_18_Ornn"], 3),
    copies(["DA_18_Rakan", "DA_18_Xayah", "DA_Karma18", "DA_18_LeBlanc"], 3),
    copies(["DA_18_Rakan", "DA_18_Xayah", "DA_18_Leona", "DA_Karma18"], 3),
  ];
  for (const [comp, mixes] of [
    [guideBramble, brambleMixes],
    [guideAhri, ahriMixes],
    [guideAlune, aluneMixes],
  ] as const) {
    const names = mixes.map((mix) => mix.map((unit) => unit.championId).sort().join());
    assert(new Set(names).size === mixes.length, `${comp.name} mixes differ`);
    for (const mix of mixes) {
      assert(milestoneBoardOk(comp, mix, [], 4), `${comp.name} 2-star mix`);
      assert(milestoneBoardOk(comp, mix.map((unit) => ({ ...unit, copies: 1 })), [], 4), `${comp.name} 1-star mix`);
    }
    assert(fieldScore(mixes[0] ?? [], []).strength > fieldScore((mixes[0] ?? []).map((unit) => ({ ...unit, copies: 1 })), []).strength, `${comp.name} stars`);
  }
  assert(
    !milestoneBoardOk(guideBramble, copies(["DA_18_Rakan", "DA_18_RekSai", "DA_18_Akali_AD", "DA_18_Sentry"], 3), [], 4),
    "no breakpoint",
  );
  assert(!milestoneBoardOk(guideBramble, brambleMixes[0] ?? [], [], 5), "short of the level");
  assert(!milestoneBoardOk(guideBramble, copies(["DA_18_Leona", "DA_18_Ornn", "DA_18_Xayah", "DA_18_Varus"], 3), [], 4), "unrelated board");
}

const sampled = topSampledComps();
assert(sampled.length === 3 && sampled.every((comp) => comp.games >= 200), "three sampled comps");
assert(sampled.map((comp) => comp.id).join() === GUIDE_FINISHES.map((row) => row.compId).join(), "guide comps are the sampled three");
assert(STORED_PATHS.length === 3, "one stored path for each comp");
const fresh = simulateBuildups();
assert(JSON.stringify(pathSignature(fresh)) === JSON.stringify(pathSignature(STORED_PATHS)), "stored paths are the seeded simulation");
for (const path of STORED_PATHS) {
  const comp = COMPS.find((entry) => entry.id === path.compId);
  const finish = GUIDE_FINISHES.find((row) => row.compId === path.compId);
  assert(comp && finish, path.compId);
  if (!comp || !finish) continue;
  assert(path.guide.stage === finish.stage && path.guide.level === finish.level, `${comp.name} guide stage`);
  assert(path.guide.readOn === "2026-12-02" && path.guide.url === finish.url, `${comp.name} guide source`);
  assert(actionsCover(comp.id, path.actions), `${comp.name} actions`);
  assert(!path.actions.some((row) => !["reroll", "level", "save", "split"].includes(row.action)), `${comp.name} action`);
  assert(!path.milestones.some((step) => step.stage === "7-7"), `${comp.name} still ends at 7-7`);
  const finalStep = path.milestones[path.milestones.length - 1];
  assert(finalStep?.kind === "final" && finalStep.stage === finish.stage, `${comp.name} final stage`);
  assert(path.chainHits === finalStep?.hitsGivenPrior, `${comp.name} chain`);
  assert(path.trials === 400, `${comp.name} trials`);
  assert(path.unitHits >= path.itemHits && path.itemHits >= path.chainHits, `${comp.name} unit ${path.unitHits} item ${path.itemHits} finish ${path.chainHits}`);
  const boardLevels = path.milestones.filter((step) => step.kind === "board").map((step) => step.level);
  assert(boardLevels.join() === Array.from({ length: finish.level - 4 }, (_, index) => index + 4).join(), `${comp.name} levels`);
  for (const step of path.milestones) {
    const score = fieldScore(step.units, step.itemIds);
    assert(Math.round(score.strength * 1000) === Math.round(step.strength * 1000), `${comp.name} ${step.level} score`);
    assert(step.hits >= 0 && step.hits <= path.trials && step.hitsGivenPrior <= step.priorHits, "hits");
    if (step.units.length === 0) continue;
    const slots = step.kind === "final" ? finish.level : step.level;
    assert(milestoneBoardOk(comp, step.units, step.itemIds, slots), `${comp.name} ${step.level} example`);
    for (const unit of step.units) {
      if (!unit.temporary) continue;
      const traits = new Set(comp.units.flatMap((id) => champion(id).traits));
      assert(champion(unit.championId).traits.some((trait) => traits.has(trait)), `${unit.championId} shares no trait`);
    }
  }
  const carry = finalStep?.units.find((unit) => unit.championId === comp.carryId);
  if (path.chainHits > 0) {
    assert(carry && carry.copies >= finish.carryCopies, `${comp.name} carry copies ${carry?.copies}`);
    const gear = finishGear(comp, finalStep?.units ?? [], finalStep?.itemIds ?? []);
    assert(gear.ok && gear.itemIds.join() === (finalStep?.itemIds ?? []).join(), `${comp.name} finish items ${gear.itemIds.join()}`);
    const wanted = storedTankItems(comp);
    if (wanted.length === 0) {
      const allowed = new Set([...comp.carryItems, ...carryFallbackIds(comp)]);
      assert((finalStep?.itemIds ?? []).every((id) => allowed.has(id)), `${comp.name} invented a tank item`);
    } else {
      const tank = finishTankId(comp);
      assert(tank && finalStep?.units.some((unit) => unit.championId === tank), `${comp.name} tank unit ${tank}`);
    }
  }
}
assert(STORED_PATHS.some((path) => path.policy.includes("아이템이 맞아야")), "policy names the item finish");
assert(STORED_PATHS.some((path) => path.policy.includes("남긴 골드로 레벨")), "policy names the split");
assert(STORED_PATHS.some((path) => path.policy.includes("유물 목록이 공개되어 있지 않아")), "policy names the unpublished artifact set");
assert(STORED_PATHS.some((path) => path.policy.includes("받는 즉시 합치지 않는다")), "policy holds components until the stored items are finished");
console.log(
  STORED_PATHS.map(
    (path) => `${path.compName} ${path.guide.stage} unit ${path.unitHits}/${path.trials} item ${path.itemHits}/${path.trials} finish ${path.chainHits}/${path.trials}`,
  ).join(" · "),
);
const { MATCHED_PATH } = await import("../data/matchedPath.ts");
const { MATCHED_PATH_19 } = await import("../data/matchedPath19.ts");
const matched = simulateMatched();
assert(matched.trials === 400 && matched.seed === MATCHED_PATH.seed, "matched seed");
assert(JSON.stringify(matchedSignature(matched)) === JSON.stringify(matchedSignature(MATCHED_PATH)), "matched path is the seeded simulation");
assert(matched.hits === matched.decks.reduce((sum, row) => sum + row.hits, 0), "each matched hit is one deck");
assert(matched.actions.every((row) => ["reroll", "level", "save", "split"].includes(row.action)), "matched action");
assert(matched.policy.includes("한 조합으로 고정하지 않는다"), "matched policy");
if (matched.hits > 0 && matched.example) {
  const comp = COMPS.find((row) => row.id === matched.example?.compId);
  const finish = GUIDE_FINISHES.find((row) => row.compId === matched.example?.compId);
  assert(comp && finish, "matched example deck");
  if (comp && finish && matched.example) {
    assert(matched.example.stage === finish.stage, "matched example stage");
    const gear = finishGear(comp, matched.example.units, matched.example.itemIds);
    assert(gear.ok && gear.itemIds.join() === matched.example.itemIds.join(), `matched example items ${gear.itemIds.join()}`);
    assert(milestoneBoardOk(comp, matched.example.units, matched.example.itemIds, finish.level), "matched example board");
  }
}
console.log(
  `matched ${matched.hits}/${matched.trials} ${matched.decks.map((row) => `${row.compName} ${row.hits}`).join(" · ")}`,
);

const {
  LULU_TRAIT_COMBATS,
  TEEMO_TRAIT_COMBATS,
  THRESH_CAPTIVATE_SECONDS,
  THRESH_TRAIT_COMBATS,
  TRISTANA_TRAIT_COMBATS,
  captivateSeconds,
  hyperpopCasts,
  hyperpopHype,
  hyperpopKills,
  shopWeight,
  nthPlayerCombat,
  stageBefore,
  withRightmost,
} = await import("./unlockProgress.ts");
assert(THRESH_CAPTIVATE_SECONDS === 275, "thresh uses the patch 19.1 275 second quest");
assert(nthPlayerCombat("2-2", 2) === "2-3", "two hyperpop combats from 2-2 land on 2-3");
assert(nthPlayerCombat("2-2", 8) === "3-6", "eight classical combats from 2-2 land on 3-6");
assert(THRESH_TRAIT_COMBATS === 8, "thresh unlocks on the eighth classical combat");
assert(LULU_TRAIT_COMBATS === 2 && TRISTANA_TRAIT_COMBATS === 2, "lulu and tristana use a couple of rounds");
assert(TEEMO_TRAIT_COMBATS === 8, "teemo uses the published 3-star combat count");
assert(captivateSeconds([{ id: "DA_Katarina19", copies: 1 }]) === 16, "katarina is 8 seconds on two enemies");
assert(captivateSeconds([{ id: "DA_Nasus19", copies: 1 }]) === 5, "nasus is one enemy for 5 seconds");
assert(captivateSeconds([{ id: "DA_RenataGlasc19", copies: 1 }]) === 9, "1-star renata is 3 seconds on three enemies");
assert(captivateSeconds([{ id: "DA_RenataGlasc19", copies: 3 }]) === 18, "2-star renata is 6 seconds on three enemies");
assert(captivateSeconds([{ id: "DA_Samira19", copies: 1 }]) === 7, "samira is one crit");
assert(captivateSeconds([{ id: "DA_Jhin19", copies: 1 }]) === 4, "jhin is one captivating attack");
assert(captivateSeconds([{ id: "DA_Vladimir19", copies: 1 }]) === 9, "vladimir's active is three enemies for 3 seconds");
assert(captivateSeconds([{ id: "DA_Thresh19", copies: 9 }]) === 0, "thresh's own passive is not given a fight length");
assert(hyperpopHype([{ copies: 1 }]) === 0, "one hyperpop unit does not generate hype");
assert(hyperpopHype([{ copies: 1 }, { copies: 1 }]) === 6, "two 1-star hyperpop units are 3 plus 3 at 1x");
assert(hyperpopHype([{ copies: 3 }, { copies: 3 }, { copies: 3 }, { copies: 3 }]) === 72, "four 2-star units use the wiki 3x multiplier");
assert(hyperpopCasts(1) === 0 && hyperpopCasts(3) === 3, "casts are one per fielded hyperpop unit once the trait is active");
assert(hyperpopKills(2, false) === 0 && hyperpopKills(2, true) === 1, "a won hyperpop combat counts as one kill");
assert(shopWeight(10, false, 0) === 10 && shopWeight(10, true, 1) === 10, "normal weight before unlock and after a copy is owned");
assert(shopWeight(10, true, 0) === 2, "an unowned unlocked unit keeps 20% of its copy weight");
assert(stageBefore("3-7", "4-2") && stageBefore("2-3", "2-4") && !stageBefore("4-2", "4-2"), "stage order");
const forced = withRightmost(["a", "b", "c", "d", "e"], { DA_Thresh19: 10, e: 4 }, "DA_Thresh19");
assert(forced.placed && forced.slots.at(-1) === "DA_Thresh19" && forced.slots.slice(0, 4).join() === "a,b,c,d", "the next shop's rightmost slot is the unlocked unit");
assert(forced.pool.DA_Thresh19 === 9 && forced.pool.e === 5, "the displaced unit returns to the pool and the unlocked unit stays in it");
const moved = withRightmost(["a", "DA_Thresh19", "c"], { DA_Thresh19: 8 }, "DA_Thresh19");
assert(moved.placed && moved.slots.join() === "a,c,DA_Thresh19" && moved.pool.DA_Thresh19 === 8, "a copy already in the shop moves to the rightmost slot");
const missing = withRightmost(["a", "b"], { DA_Thresh19: 0 }, "DA_Thresh19");
assert(!missing.placed && missing.slots.join() === "a,b", "an empty pool does not invent a copy");

const { SET19 } = await import("../data/seasons/set19.ts");
const { SET19_FINISHES, SET19_MARKS, SET19_UNLOCKS } = await import("../data/set19Guides.ts");
const { SET19_UNLOCK_DEFS } = await import("../data/set19Unlocks.ts");
const threshDef = SET19_UNLOCK_DEFS.find((row) => row.championId === "DA_Thresh19");
assert(threshDef?.text.includes("275초") && threshDef.note.includes("250초"), "the korean sentence says 275 and keeps the 250 source");
assert(SET19_UNLOCK_DEFS.find((row) => row.championId === "DA_Lulu19")?.check == null, "lulu still has no published check");
const { BEST_ACTIONS_19 } = await import("../data/bestActions19.ts");
const { STORED_PATHS_19 } = await import("../data/storedPaths19.ts");
const unlocks = new Set(SET19_UNLOCKS);
selectGuide("19");
withRoster(
  {
    champions: SET19.champions,
    traits: SET19.traits,
    items: SET19.items,
    traitSide: SET19.traitSide,
    itemSide: SET19.itemSide,
    poolChampions: SET19.champions.filter((unit) => !unlocks.has(unit.id)),
    comps: SET19.comps.filter((comp) => SET19_FINISHES.some((row) => row.compId === comp.id)),
    guides: SET19_FINISHES,
    actions: BEST_ACTIONS_19,
    poolKey: (id) => id,
    marks: (compId) => SET19_MARKS[compId] ?? {},
    unlocks: SET19_UNLOCK_DEFS,
  },
  () => {
    const jhin = SET19.comps.find((comp) => comp.id === "s19-classical-jhin");
    const ziggs = SET19.comps.find((comp) => comp.id === "s19-hyperpop-ziggs");
    const jhinActions = BEST_ACTIONS_19["s19-classical-jhin"];
    const ziggsActions = BEST_ACTIONS_19["s19-hyperpop-ziggs"];
    assert(jhin && ziggs && jhinActions && ziggsActions, "unlock decks");
    if (jhin && ziggs && jhinActions && ziggsActions) {
      setShopRules({ unlockShop: false });
      try {
        const locked = measureTrials(jhin, jhinActions, [0, 1, 2, 3, 4], "holdout");
        assert(locked.every((row) => row.unlocks.length === 0 && !row.tankOwned && !row.legacyItemOk), "flag off does not grant thresh or finish his tank items");
        const ziggsOff = measureTrials(ziggs, ziggsActions, [0, 1, 2, 3, 4], "holdout");
        assert(ziggsOff.every((row) => row.unlocks.length === 0), "flag off keeps cumulative units out of the unlock list");
      } finally {
        setShopRules({ unlockShop: true });
      }
      const jinx = SET19.comps.find((comp) => comp.id === "s19-da-jinx19-1115");
      const jinxActions = BEST_ACTIONS_19["s19-da-jinx19-1115"];
      if (jinx && jinxActions) {
        const indexes = Array.from({ length: 30 }, (_, index) => index);
        setShopRules({ unlockPath: false });
        const pathOff = measureTrials(jinx, jinxActions, indexes, "tune");
        setShopRules({ unlockPath: true });
        const pathOn = measureTrials(jinx, jinxActions, indexes, "tune");
        const countReason = (rows: typeof pathOn, reason: string) =>
          rows.reduce((sum, row) => sum + row.promiseShops.filter((shop) => shop.id === "DA_Jinx19" && shop.reason === reason).length, 0);
        assert(countReason(pathOff, "level-floor") > countReason(pathOn, "level-floor"), "unlockPath off still skips Jinx under the level-gold floor");
        assert(countReason(pathOn, "bought") > countReason(pathOff, "bought"), "unlockPath buys the guaranteed Jinx slot");
        assert(pathOn.filter((row) => row.unitOk).length >= pathOff.filter((row) => row.unitOk).length, "buying that slot does not finish fewer Jinx boards");
      }
      const indexes = Array.from({ length: 20 }, (_, index) => index);
      setShopRules({ hyperpopUnlock: false });
      const hyperOff = measureTrials(ziggs, ziggsActions, indexes, "tune");
      setShopRules({ hyperpopUnlock: true });
      const hyperOn = measureTrials(ziggs, ziggsActions, indexes, "tune");
      const unlocked = (rows: typeof hyperOn, id: string) => rows.some((row) => row.unlocks.some((mark) => mark.championId === id));
      assert(!unlocked(hyperOff, "DA_Lulu19") && !unlocked(hyperOff, "DA_Tristana19") && !unlocked(hyperOff, "DA_Teemo19"), "hyperpopUnlock off leaves Lulu, Tristana, and Teemo locked");
      assert(unlocked(hyperOn, "DA_Lulu19") && unlocked(hyperOn, "DA_Tristana19"), "hyperpopUnlock counts the trait rounds for Lulu and Tristana");
      const opened = measureTrials(jhin, jhinActions, [0, 1, 2, 3, 4], "holdout");
      for (const row of opened) {
        const thresh = row.unlocks.find((mark) => mark.championId === "DA_Thresh19");
        if (row.tankFielded || row.legacyItemOk) assert(thresh, "the guide-stage tank gate counts only after thresh unlocks");
        if (!thresh) assert(!row.legacyItemOk, "the guide-stage jhin gate fails before thresh unlocks");
      }
      if (jhin && ziggs) {
        const sword = "DA_Component_BFSword";
        const glove = "DA_Component_SparringGloves";
        const bow = "DA_Component_RecurveBow";
        const held = [glove, glove, bow];
        const mixed = [sword, glove, bow, "DA_Component_ChainVest"];
        const noGlove = [sword, "DA_Component_NeedlesslyLargeRod", "DA_Component_TearOfTheGoddess", "DA_Component_ChainVest"];
        setShopRules({ craftSave: true, jhinCraftSave: false, jhinGloveBow: false, gapCarousel: true });
        try {
          assert(!craftSaveFor(jhin.id), "jhin stays out of craft save until his flag");
          assert(craftSaveFor(ziggs.id), "another deck still uses craft save");
          assert(chooseCarouselComponent(jhin, [], [], "4-4") === sword, "jhin carousel still takes the sword deficit");
          const ziggsOff = chooseCarouselComponent(ziggs, [], [], "4-4");
          assert(slamStaged([glove, "DA_Component_GiantsBelt"], [], jhin)?.includes("DA_StrikersFlail") === true, "jhin still combines a fallback that spends a glove");
          setShopRules({ jhinCraftSave: true });
          assert(craftSaveFor(jhin.id), "jhin craft save flag includes him");
          setShopRules({ craftSave: false });
          assert(!craftSaveFor(jhin.id), "the master craft save flag still gates jhin");
          setShopRules({ craftSave: true, jhinCraftSave: true });
          assert(slamStaged([glove, "DA_Component_GiantsBelt"], [], jhin) == null, "jhin craft save keeps the glove for an unfinished core");
          setShopRules({ jhinCraftSave: false, jhinGloveBow: true });
          assert(chooseCarouselComponent(jhin, [], [], "4-4") === glove, "around 4-4 jhin takes a glove first");
          assert(chooseCarouselComponent(jhin, [], [], "4-2") === glove && chooseCarouselComponent(jhin, [], [], "4-5") === glove, "the glove bias covers 4-2 and 4-5");
          assert(chooseCarouselComponent(jhin, [], [], "3-4") === sword && chooseCarouselComponent(jhin, [], [], "4-6") === sword, "the glove bias stays off the earlier carousel and the later rounds");
          assert(chooseCarouselComponent(jhin, held, [], "4-4") === sword, "a glove and bow already in the bag leave the sword deficit");
          assert(chooseCarouselComponent(ziggs, [], [], "4-4") === ziggsOff, "the glove bias does not change another deck");
          assert(pickComponentAnvil(jhin, mixed, [], [], "4-4") === glove, "a component anvil takes the glove before the bow");
          assert(pickComponentAnvil(jhin, [sword, bow, "DA_Component_TearOfTheGoddess", "DA_Component_ChainVest"], [], [], "4-4") === bow, "a component anvil takes the bow when the glove was not offered");
          const plain = pickComponentAnvil(jhin, noGlove, [], [], "4-5");
          setShopRules({ jhinGloveBow: false });
          assert(pickComponentAnvil(jhin, noGlove, [], [], "4-5") === plain, "an anvil stays on the old pick when glove and bow were not offered");
          const early = pickComponentAnvil(jhin, mixed, [], [], "3-4");
          setShopRules({ jhinGloveBow: true });
          assert(pickComponentAnvil(jhin, mixed, [], [], "3-4") === early, "the anvil bias stays off 3-4");
        } finally {
          setShopRules({ craftSave: true, jhinCraftSave: true, jhinGloveBow: false, gapCarousel: true });
        }
      }
      const jhinGuide = playbookText(jhin);
      const ziggsGuide = playbookText(ziggs);
      assert(jhinGuide.includes("가정") && jhinGuide.includes("8회째는 3-6"), "jhin labels the thresh combat count");
      assert(jhinGuide.includes("무한의 대검") && jhinGuide.includes("B.F. 대검 차선"), "jhin names the sword items");
      assert(jhinGuide.includes("서두르지 않는다"), "jhin says not to rush the sword fallback");
      assert(jhinGuide.includes("2844/3000 (94.8%, 93.9–95.5)"), "jhin unit rate");
      assert(jhinGuide.includes("873/3000 (29.1%, 27.5–30.8)"), "jhin 4-2 item rate");
      assert(jhinGuide.includes("1820/3000 (60.7%, 58.9–62.4)"), "jhin 4-5 item rate");
      assert(jhinGuide.includes("2664/3000 (88.8%, 87.6–89.9)"), "jhin 5-1 item rate");
      assert(jhinGuide.includes("2170/3000 (72.3%, 70.7–73.9)"), "jhin keeps the glove-bow measurement");
      assert(!jhinGuide.includes("2317"), "jhin guide does not show the craft-off item count");
      assert(jhinGuide.includes("등수와 강함은 이 글의 범위 밖이다"), "jhin guide does not rank a board");
      assert(!jhinGuide.includes("평균 등수"), "jhin guide does not repeat placement");
      assert(ziggsGuide.includes("가정") && ziggsGuide.includes("2회째는 2-3") && ziggsGuide.includes("8회째는 3-6"), "ziggs labels the combat counts");
      assert(ziggsGuide.includes("앞당기지 않는다"), "ziggs does not pull Seraphine rerolls forward");
      assert(ziggsGuide.includes("3장에서 멈추고"), "ziggs shop stops non-carry three-stars at 3");
      setShopRules({ jhinGloveBow: true });
      try {
        const gloveOn = playbookText(jhin);
        assert(gloveOn.includes("4-2, 4-3, 4-4, 4-5") && gloveOn.includes("연습용 장갑"), "glove-bow on names the window");
        assert(!gloveOn.includes("지금은 가장 부족한 재료를 집는다"), "glove-bow on does not say that pick is off");
      } finally {
        setShopRules({ jhinGloveBow: false });
      }
      for (const id of ["s19-hyperpop-ziggs", "s19-da-mel19-254", "s19-classical-jhin", "s19-da-jinx19-1115", "s19-choreographer-ahri"]) {
        const comp = SET19.comps.find((row) => row.id === id);
        const sections = comp ? playbookFor(comp) : null;
        assert(
          sections != null && sections.some((section) => section.heading === "초반") && sections.some((section) => section.heading === "홀드아웃"),
          `${id} playbook`,
        );
      }
    }
    const fresh = simulateBuildups();
    assert(JSON.stringify(pathSignature(fresh)) === JSON.stringify(pathSignature(STORED_PATHS_19)), "set 19 stored paths are the seeded simulation");
    const matched19 = simulateMatched();
    assert(JSON.stringify(matchedSignature(matched19)) === JSON.stringify(matchedSignature(MATCHED_PATH_19)), "set 19 matched path is the seeded simulation");
    assert(matched19.trials === 400, "set 19 matched trials");
    assert(matched19.hits === matched19.decks.reduce((sum, row) => sum + row.hits, 0), "set 19 matched hits");
    assert(matched19.actions.every((row) => ["reroll", "level", "save", "split"].includes(row.action)), "set 19 matched action");
    if (matched19.hits > 0 && matched19.example) {
      const comp = SET19.comps.find((entry) => entry.id === matched19.example?.compId);
      const finish = SET19_FINISHES.find((row) => row.compId === matched19.example?.compId);
      assert(comp && finish && matched19.example.stage === finish.stage, "set 19 matched example stage");
      if (comp && matched19.example) {
        const gear = finishGear(comp, matched19.example.units, matched19.example.itemIds);
        assert(gear.ok && gear.itemIds.join() === matched19.example.itemIds.join(), "set 19 matched example items");
      }
    }
    console.log(
      `matched 19 ${matched19.hits}/${matched19.trials} ${matched19.decks.map((row) => `${row.compName} ${row.hits}`).join(" · ")}`,
    );
    assert(STORED_PATHS_19.length === SET19_FINISHES.length, "one set 19 path per published finish");
    for (const path of STORED_PATHS_19) {
      const comp = SET19.comps.find((entry) => entry.id === path.compId);
      const finish = SET19_FINISHES.find((row) => row.compId === path.compId);
      assert(comp && finish, path.compId);
      if (!comp || !finish) continue;
      assert(path.guide.stage === finish.stage && path.guide.level === finish.level, `${comp.name} guide stage`);
      assert(path.guide.readOn === "2026-12-03" && path.guide.url === finish.url, `${comp.name} guide source`);
      assert(actionsCover(comp.id, path.actions), `${comp.name} actions`);
      assert(!path.actions.some((row) => !["reroll", "level", "save", "split"].includes(row.action)), `${comp.name} action`);
      const finalStep = path.milestones[path.milestones.length - 1];
      assert(finalStep?.kind === "final" && finalStep.stage === finish.stage, `${comp.name} final stage`);
      const unlockIds = comp.units.filter((id) => unlocks.has(id));
      assert((path.unlocks ?? []).map((step) => step.championId).join() === unlockIds.join(), `${comp.name} unlock steps`);
      for (const step of path.unlocks ?? []) {
        const def = SET19_UNLOCK_DEFS.find((row) => row.championId === step.championId);
        assert(def && step.text === def.text && step.english === def.english, `${step.championId} unlock text`);
        assert(step.readOn === "2026-12-03" && unlocks.has(step.championId), `${step.championId} unlock date`);
      }
      const carryUnlock = (path.unlocks ?? []).find((step) => step.championId === comp.carryId);
      if (carryUnlock && carryUnlock.hits === 0) {
        assert(path.chainHits === 0, `${comp.name} unlock carry was not reached`);
      } else {
        assert(path.chainHits === finalStep?.hitsGivenPrior, `${comp.name} chain`);
      }
      assert(path.trials === 400, `${comp.name} trials`);
      assert(path.unitHits >= path.itemHits && path.itemHits >= path.chainHits, `${comp.name} unit ${path.unitHits} item ${path.itemHits} finish ${path.chainHits}`);
      const boardLevels = path.milestones.filter((step) => step.kind === "board").map((step) => step.level);
      assert(boardLevels.join() === Array.from({ length: finish.level - 4 }, (_, index) => index + 4).join(), `${comp.name} levels`);
      for (const step of path.milestones) {
        const score = fieldScore(step.units, step.itemIds);
        assert(Math.round(score.strength * 1000) === Math.round(step.strength * 1000), `${comp.name} ${step.level} score`);
        if (step.units.length === 0) continue;
        const slots = step.kind === "final" ? finish.level : step.level;
        assert(milestoneBoardOk(comp, step.units, step.itemIds, slots), `${comp.name} ${step.level} example`);
        for (const unit of step.units) {
          if (!unit.temporary) continue;
          const traits = new Set(comp.units.flatMap((id) => seasonUnit(id).traits));
          assert(seasonUnit(unit.championId).traits.some((trait) => traits.has(trait)), `${unit.championId} shares no trait`);
        }
      }
      const carry = finalStep?.units.find((unit) => unit.championId === comp.carryId);
      if (path.chainHits > 0) {
        assert(carry && carry.copies >= finish.carryCopies, `${comp.name} carry copies ${carry?.copies}`);
        const gear = finishGear(comp, finalStep?.units ?? [], finalStep?.itemIds ?? []);
        assert(gear.ok && gear.itemIds.join() === (finalStep?.itemIds ?? []).join(), `${comp.name} finish items ${gear.itemIds.join()}`);
        const wanted = storedTankItems(comp);
        if (wanted.length === 0) {
          const allowed = new Set([...comp.carryItems, ...carryFallbackIds(comp)]);
          assert((finalStep?.itemIds ?? []).every((id) => allowed.has(id)), `${comp.name} invented a tank item`);
        } else {
          const tank = finishTankId(comp);
          assert(tank && finalStep?.units.some((unit) => unit.championId === tank), `${comp.name} tank unit ${tank}`);
        }
      }
    }
  },
);
selectGuide("18");
assert(poolCountsMatch(), "set 18 pool restored");
for (const key of Object.keys(SHOP_RULES) as (keyof typeof SHOP_RULES)[]) {
  assert(HOLDOUT_RULES[key] === SHOP_RULES[key], `holdout card flag ${key}`);
}
assert(holdoutCard("s19-classical-jhin")?.itemAt51.hits === 2664, "jhin card uses the craft-save item count");
assert(holdoutCard("s19-classical-jhin")?.itemAt42.hits === 873, "jhin card 4-2");
assert(holdoutCard("da-brambleback18-12222be6")?.unit.hits === 1500, "bramble card unit count");
assert(formatRate(2664, 3000) === "2664/3000 (88.8%, 87.6–89.9)", `rate format ${formatRate(2664, 3000)}`);
const brambleGuideComp = COMPS.find((comp) => comp.id === "da-brambleback18-12222be6");
assert(brambleGuideComp, "bramble playbook comp");
if (brambleGuideComp) {
  const brambleGuide = playbookText(brambleGuideComp);
  assert(brambleGuide.includes("1500/3000 (50.0%, 48.2–51.8)"), "bramble unit rate");
  assert(brambleGuide.includes("2033/3000") && brambleGuide.includes("2743/3000") && brambleGuide.includes("2949/3000"), "bramble item rates");
  assert(!brambleGuide.includes("룰루"), "set 18 guide has no hyperpop unlock");
  assert(playbookFor(brambleGuideComp)?.every((section) => section.paragraphs.length > 0), "bramble sections");
}
assert(currentGuide().id === "18", "set 18 stays the default after set 19");
console.log(
  STORED_PATHS_19.map(
    (path) => `${path.compName} ${path.guide.stage} unit ${path.unitHits}/${path.trials} item ${path.itemHits}/${path.trials} finish ${path.chainHits}/${path.trials}`,
  ).join(" · "),
);
const { BEST_ACTIONS } = await import("../data/bestActions.ts");
const { measureSeed } = await import("./buildupSim.ts");
const measureBramble = COMPS.find((comp) => comp.id === "da-brambleback18-12222be6");
const brambleActions = BEST_ACTIONS["da-brambleback18-12222be6"];
assert(measureBramble && brambleActions, "bramble measure deck");
if (measureBramble && brambleActions) {
  assert(measureSeed("eval", measureBramble.id, 0) !== measureSeed("tune", measureBramble.id, 0), "eval and tune seeds differ");
  assert(measureSeed("tune", measureBramble.id, 0) !== measureSeed("holdout", measureBramble.id, 0), "tune and holdout seeds differ");
  const traced = measureTrials(measureBramble, brambleActions, [0, 1], "tune");
  assert(traced.length === 2, "two traced trials");
  const diagnosed = diagnoseTrials(measureBramble, brambleActions, [0], "holdout");
  const plain = measureTrials(measureBramble, brambleActions, [0], "holdout");
  assert(diagnosed[0] && plain[0], "one diagnosed trial");
  if (diagnosed[0] && plain[0]) {
    assert(diagnosed[0].metrics.unitOk === plain[0].unitOk && diagnosed[0].metrics.itemOk === plain[0].itemOk, "diagnosis does not change the gates");
    assert(diagnosed[0].metrics.unitRound === plain[0].unitRound && diagnosed[0].metrics.itemRound === plain[0].itemRound, "diagnosis does not change the finish round");
    assert(Boolean(diagnosed[0].miss) === !plain[0].itemOk, "only an item miss has a cause");
  }
  for (const row of traced) {
    assert(row.legacyItemOk ? row.unitOk : true, "the guide-stage item gate includes the unit gate");
    if (row.unitOk) assert(row.unitRound != null && row.unitSpent >= 0 && row.unitRerolls >= 0, "unit finish records a round");
    if (row.itemOk) assert(row.itemRound != null, "item finish records a round");
    if (!row.unitOk) assert(row.unitRound == null, "a missed unit gate has no finish round");
    assert(row.unlocks.length === 0, "set 18 has no unlock quest");
  }
  setShopRules({ itemAtFiveOne: false, looseTank: false });
  try {
    const coupled = measureTrials(measureBramble, brambleActions, [0, 1], "holdout");
    for (const row of coupled) {
      assert(row.itemOk === row.legacyItemOk && row.strictOk === row.legacyStrictOk, "flags off keep the guide-stage item gate");
      assert(!row.itemOk || row.unitOk, "flags off item gate includes the unit");
    }
  } finally {
    setShopRules({ itemAtFiveOne: true, looseTank: true });
  }
  setShopRules({ unlockShop: false });
  try {
    const off = measureTrials(measureBramble, brambleActions, [0, 1, 2, 3], "holdout");
    setShopRules({ unlockShop: true });
    const on = measureTrials(measureBramble, brambleActions, [0, 1, 2, 3], "holdout");
    const key = (rows: typeof off) => rows.map((row) => [row.unitOk, row.itemOk, row.unitRound, row.itemRound, row.unitSpent, row.itemRerolls].join()).join(";");
    assert(key(off) === key(on), "unlock flag does not change a set 18 trial");
  } finally {
    setShopRules({ unlockShop: true });
  }
}

assert(starPoints(850, 2, "hp") === 1530 && starPoints(850, 3, "hp") === 2754, "Ahri health stars");
assert(starPoints(40, 2, "ad") === 60 && starPoints(40, 3, "ad") === 90, "Ahri attack stars");
assert(starPoints(804, 2, "hp") === 1447, "Jhin two-star health");
assert(starPoints(null, 2, "hp") === null, "missing health stays empty");
const split = combatSplit(COMBAT_DECK_IDS);
assert(split.calibration.includes("da-18-ahri-21947260") && split.validation.includes("da-18-alune"), "alphabetical combat split");
assert(split.calibration.length === 4 && split.validation.length === 4, "four calibration and four validation decks");
assert(publicBoard("da-brambleback18-12222be6") === null && publicBoard("s19-choreographer-ahri") === null, "plain public rows that are not the board stay empty");
assert(publicBoard("s19-classical-jhin")?.games === 4363, "Jhin public games");
assert(spearman([1, 2, 3], [3, 2, 1]) === -1 && spearman([1, 2, 3], [1, 2, 3]) === 1, "spearman");
{
  const set18 = { champions: CHAMPIONS, traits: TRAITS, traitSide: TRAIT_SIDE };
  const set19 = { champions: SET19.champions, traits: SET19.traits, traitSide: SET19.traitSide };
  const ahri = COMPS.find((comp) => comp.id === "da-18-ahri-21947260");
  const mel = SET19.comps.find((comp) => comp.id === "s19-da-mel19-254");
  const jinx = SET19.comps.find((comp) => comp.id === "s19-da-jinx19-1115");
  const jhin = SET19.comps.find((comp) => comp.id === "s19-classical-jhin");
  const alune = COMPS.find((comp) => comp.id === "da-18-alune");
  if (!ahri || !mel || !jinx || !jhin || !alune) throw new Error("combat decks");
  const ahriBoard = completedBoard(ahri, set18);
  const melBoard = completedBoard(mel, set19);
  const jinxBoard = completedBoard(jinx, set19);
  const jhinBoard = completedBoard(jhin, set19);
  const aluneBoard = completedBoard(alune, set18);
  assert(ahriBoard.level === 8 && ahriBoard.coreItems === 5 && ahriBoard.secondaryItems === 0 && ahriBoard.wrongItems === 0, "stored finish items are core");
  assert(ahriBoard.hp != null && ahriBoard.ad != null, "Ahri body is published");
  assert(jhinBoard.hp != null && jhinBoard.ad != null, "Jhin body is published");
  assert(melBoard.hp === null && melBoard.missingHp.includes("DA_Locke19"), "Locke health is not a body");
  assert(jinxBoard.hp === null && jinxBoard.missingHp.includes("DA_Shyvana19"), "Shyvana health is not a body");
  assert(aluneBoard.hp != null && aluneBoard.activeTraits.length > 0, "Alune has an active trait");
  assert(itemFit(ahri, ahri.carryId, "DA_BlueBuff") === "secondary", "Ahri blue buff is the named substitute");
  assert(itemFit(ahri, ahri.carryId, "DA_WarmogsArmor") === "wrong", "a tank item on Ahri is wrong");
  assert(pairCall(ahriBoard, aluneBoard).winRate === null && pairCall(ahriBoard, aluneBoard).remainingUnits === null, "a score gap is not a win rate");
  const ahriPlace = publicBoard(ahri.id)?.avgPlace;
  const jhinPlace = publicBoard(jhin.id)?.avgPlace;
  if (ahriBoard.hp == null || ahriBoard.ad == null || jhinBoard.hp == null || jhinBoard.ad == null) throw new Error("calibration bodies");
  if (ahriPlace == null || jhinPlace == null) throw new Error("calibration places");
  const weight = searchHpWeight([
    { id: ahri.id, hp: ahriBoard.hp, ad: ahriBoard.ad, place: ahriPlace },
    { id: jhin.id, hp: jhinBoard.hp, ad: jhinBoard.ad, place: jhinPlace },
  ]);
  assert(weight.stored === null && weight.usable.length === 2 && weight.bestRho != null && weight.bestRho < 0, "two calibration bodies do not store a health weight");
  const line = leastSquares([1, 3, 5], [[0, 1, 2]]);
  assert(line?.[0] === 1 && line[1] === 2, "least squares recovers a line");
  assert(SET19_STATS.DA_Jhin19?.hp === 804 && SET19_STATS.DA_Jhin19.damage === 30, "Jhin one-star body");
  assert(scaledBody(804, 2, "hp") === 1447, "public health star matches the stored rule");
  assert(COMBAT_ROWS.length === 58 && COMBAT_WEIGHT_SEED === 20261205, "public board rows and the fixed seed");
  const deckKeys = COMBAT_DECK_IDS.map((id) => {
    const comp = COMPS.find((row) => row.id === id) ?? SET19.comps.find((row) => row.id === id);
    if (!comp) throw new Error(id);
    return unitKey(comp.units);
  });
  const placeFit = publicPlaceFit(deckKeys);
  assert(placeFit.usable === 55 && placeFit.excluded === 3 && placeFit.dropped === 0, "public rows left after the eight decks");
  assert(placeFit.calibration.length === 28 && placeFit.validation.length === 27, "fixed-seed split");
  const fitted = new Set([...placeFit.calibration, ...placeFit.validation]);
  assert(deckKeys.every((key) => ![...fitted].some((id) => id.endsWith(key))), "stored decks are not in the fit");
  assert(placeFit.validationSpearman != null && Math.abs(placeFit.validationSpearman - 0.4474969474969475) < 1e-12, "validation spearman");
  assert(placeFit.validationMae != null && Math.abs(placeFit.validationMae - 0.8286842675861928) < 1e-9, "validation place error");
  assert(placeFit.top4 === null && placeFit.winRateCoefficient === null, "top 4 and the win-rate coefficient stay empty");
  assert(placeFit.placePerUnit.hp != null && placeFit.placePerUnit.hp < 0, "health weight points toward a better place");
}
assert(LOBBY_START_HP === 100, "a lobby starts at 100 life");
assert(LOBBY_SCALE_GRID.length === 10 && LOBBY_SCALE_GRID[0] === 0.25 && LOBBY_SCALE_GRID[5] === 8 && LOBBY_SCALE_GRID[9] === 32, "the scale grid extends past 8 before the lobby is measured");
assert(playerDamage(2, 3) === 5, "stage 2 with three survivors is 5 damage");
assert(playerDamage(7, 8) === 25, "stage 7 with eight survivors");
assert(playerDamage(1, 0) === 1, "a loss is at least 1 damage");
assert(playerDamage(8, 1) === null, "stage 8 is not in the cited table");
assert(winProbability(1, 1, 1) === 0.5, "equal scores are even");
assert(winProbability(null, 1, 1) === null, "a missing score has no win chance");
{
  const even = 1 / (1 + Math.exp(-1));
  const chance = winProbability(1, 0, 1);
  assert(chance != null && Math.abs(chance - even) < 1e-12, "logistic of a one-point gap");
  const zeros = () => 0;
  const three = pairAlive([0, 1, 2], [10, 80, 40], zeros);
  assert(three.length === 2 && three[0]?.left === 1 && three[0].right === null && three[0].ghostSource === 0, "three players: highest life faces a ghost");
  assert(three[1]?.left === 0 && three[1].right === 2 && three[1].ghostSource === null, "the other two fight");
  const duo = pairAlive([0, 1], [100, 100], zeros);
  assert(duo.length === 1 && duo[0]?.right != null && duo[0].ghostSource === null, "two players fight each other");
  assert(pairAlive([0], [100], zeros).length === 0, "one player is not paired");
  const order = eliminationOrder(
    [
      { index: 3, hp: -8, prevHp: 90 },
      { index: 4, hp: -1, prevHp: 20 },
    ],
    zeros,
  );
  assert(order[0] === 4 && order[1] === 3, "least-negative life places higher");
  const scored = liveScore({
    units: [
      { id: "DA_Elise19", star: 2, itemIds: [] },
      { id: "DA_Katarina19", star: 2, itemIds: ["DA_Deathblade"] },
    ],
    activeTraits: 0,
  });
  assert(scored != null && Number.isFinite(scored), "a complete set-19 board has a score");
  assert(liveScore({ units: [{ id: "DA_Locke19", star: 2, itemIds: [] }], activeTraits: 0 }) === null, "Locke leaves the stat score empty");
  assert(liveScore({ units: [{ id: "DA_18_Ahri", star: 2, itemIds: ["DA_BlueBuff"] }], activeTraits: 1 }) === null, "a set-18 board has no published role, so the stat score stays empty");
  assert(shrunkDelta(3, 100, 100, 4.5) === 0.75, "shrinkage pulls a place toward the baseline by n/(n+n0)");
  assert(MATCH_MIN_UNITS === 7 && LATE_STAGE === 4, "comp match is 7 units from stage 4");
  assert(SHRINK_GRID.includes(PSEUDO_FIT.n0 as (typeof SHRINK_GRID)[number]), "shrinkage is one of the predeclared values");
  assert(MIN_PAIR_GAMES.includes(PSEUDO_FIT.minPairGames as (typeof MIN_PAIR_GAMES)[number]), "pair minimum is one of the predeclared values");
  const best = PSEUDO_FIT.search.reduce((pick, row) => {
    if (row.calibrationMae < pick.calibrationMae - 1e-12) return row;
    if (pick.calibrationMae < row.calibrationMae - 1e-12) return pick;
    if (row.n0 !== pick.n0) return row.n0 > pick.n0 ? row : pick;
    return row.minPairGames > pick.minPairGames ? row : pick;
  });
  assert(best.n0 === PSEUDO_FIT.n0 && best.minPairGames === PSEUDO_FIT.minPairGames, "shrinkage was locked on calibration error");
  assert(PSEUDO_FIT.split.calibration === 28 && PSEUDO_FIT.split.validation === 27, "the place split stays 28 and 27");
  const ahri = pseudoPlace(
    { set: "18", level: 8, stage: 5, units: [{ id: "DA_18_Ahri", star: 2, itemIds: ["DA_BlueBuff"] }], traits: [] },
    "main",
  );
  assert(Number.isFinite(ahri.place) && ahri.matched === false, "set 18 scores from its own published place");
  const locke = pseudoPlace(
    { set: "19", level: 8, stage: 5, units: [{ id: "DA_Locke19", star: 2, itemIds: [] }], traits: [] },
    "main",
  );
  assert(Number.isFinite(locke.place), "Locke has a published place, so the pseudo-score is a number");
  const early = pseudoPlace(
    { set: "19", level: 4, stage: 2, units: [{ id: "DA_Jhin19", star: 1, itemIds: [] }], traits: [] },
    "full",
  );
  const before = pseudoPlace(
    { set: "19", level: 3, stage: 2, units: [{ id: "DA_Jhin19", star: 1, itemIds: [] }], traits: [] },
    "full",
  );
  const set18Early = pseudoPlace(
    { set: "18", level: 4, stage: 2, units: [{ id: "DA_18_Ahri", star: 2, itemIds: [] }], traits: [] },
    "full",
  );
  assert(early.table === "early" && early.matched === false, "a stage-2 level-4 board uses the early table and does not match a comp");
  assert(before.table === "final", "level 3 has no early table");
  assert(set18Early.table === "final" && set18Early.matched === false, "set 18 has no early table");
  const published = PSEUDO_PUBLIC.s19.comps.find((comp) => {
    if (comp.u.length < MATCH_MIN_UNITS) return false;
    const mine = new Set(comp.u);
    return PSEUDO_PUBLIC.s19.comps.every((other) => {
      if (other === comp) return true;
      let overlap = 0;
      for (const id of other.u) if (mine.has(id)) overlap += 1;
      return overlap < MATCH_MIN_UNITS;
    });
  });
  assert(published != null, "set 19 has a published comp");
  if (published) {
    const units = published.u.map((id) => ({ id, star: 2 as const, itemIds: [] as string[] }));
    const late = pseudoPlace({ set: "19", level: 8, stage: 5, units, traits: [] }, "full");
    const mid = pseudoPlace({ set: "19", level: 8, stage: 3, units, traits: [] }, "full");
    const hidden = pseudoPlace({ set: "19", level: 8, stage: 5, units, traits: [] }, "full", unitKey(published.u));
    assert(late.matched === true, "a late board that shares 7 units uses that comp");
    assert(mid.matched === false, "stage 3 does not use comp match");
    assert(hidden.matched === false, "an excluded unit set is not looked up");
  }
  assert(lobbyExcludeKey("s19-hyperpop-ziggs", ["DA_Ziggs19"]) != null, "a validation deck is removed from comp match");
  assert(lobbyExcludeKey("s19-classical-jhin", ["DA_Jhin19"]) === null, "a calibration deck may match its own comp");
  assert((PSEUDO_FIT.main.unit ?? 0) <= 0 && (PSEUDO_FIT.main.item ?? 0) <= 0 && (PSEUDO_FIT.main.trait ?? 0) <= 0, "main slopes stay non-positive");
  assert(
    (PSEUDO_FIT.pairs.unit ?? 0) <= 0 &&
      (PSEUDO_FIT.pairs.item ?? 0) <= 0 &&
      (PSEUDO_FIT.pairs.trait ?? 0) <= 0 &&
      (PSEUDO_FIT.pairs.pair ?? 0) <= 0,
    "pair slopes stay non-positive",
  );
  assert(PSEUDO_FIT.ensemble.w >= 0 && PSEUDO_FIT.ensemble.w <= 1, "ensemble weight stays in [0, 1]");
  const ensFallback = ensemblePlace(null, { set: "18", level: 8, stage: 5, units: [{ id: "DA_18_Ahri", star: 2, itemIds: ["DA_BlueBuff"] }], traits: [] });
  assert(Number.isFinite(ensFallback.score), "ensemble falls back cleanly when stat score is null");
  const earlyAluneBis = rankComps({
    units: [{ championId: "DA_Karma18", stars: 1 }],
    items: { DA_JeweledGauntlet: 1, DA_SpearOfShojin: 1, DA_ArchangelsStaff: 1 },
    stage: "2-1",
    boardCount: 4,
  });
  assert(earlyAluneBis[0]?.comp.pattern === "item-holder", "3 completed carry items at 2-1 stay ahead of a 1-star reroll");
  const aluneVariant = COMPS.find((comp) => comp.id === "da-18-alune-99635e95");
  if (aluneVariant) {
    assert(pickHolder(aluneVariant, new Set()) !== null, "dynamic evidenceHolders backs pickHolder on non-snapshot comps");
  }
  assert(poolChampionCount(5) === 10, "set 18 keeps 10 5-cost pool champions");
  selectGuide("15");
  assert(poolChampionCount(5) === champions().filter((unit) => unit.cost === 5).length, "set 15 uses its own 5-cost pool size");
  selectGuide("18");

  const shiftedMse = centeredPlaceMse([
    { compId: "s19-da-mel19-254", set: "19", meanPlace: 4.04, publicPlace: 4.44 },
    { compId: "s19-classical-jhin", set: "19", meanPlace: 4.96, publicPlace: 5.36 },
    { compId: "da-18-ahri-21947260", set: "18", meanPlace: 3.6, publicPlace: 5.46 },
  ]);
  const collapsedMse = centeredPlaceMse([
    { compId: "s19-da-mel19-254", set: "19", meanPlace: 4.48, publicPlace: 4.44 },
    { compId: "s19-classical-jhin", set: "19", meanPlace: 4.52, publicPlace: 5.36 },
    { compId: "da-18-ahri-21947260", set: "18", meanPlace: 4.5, publicPlace: 5.46 },
  ]);
  assert(shiftedMse < 1e-12 && collapsedMse > 0.1, "centeredPlaceMse removes lobby offset and penalizes collapsed spread");
  assert(
    selectLobbyScale([
      { scale: 2, centeredMse: shiftedMse },
      { scale: 32, centeredMse: collapsedMse },
    ]).scale === 2,
    "selectLobbyScale picks the spread-matching interior scale over boundary 32",
  );

  const aluneComp = COMPS.find((comp) => comp.id === "da-18-alune");
  assert(aluneComp != null, "alune comp for live combat advice");
  if (aluneComp) {
    const emptyReport = liveCombatReport([], [], {}, "2-1", aluneComp);
    assert(!emptyReport.hasBoard && emptyReport.stageCurve.length === 4, "empty board still builds 4-stage target curve");
    const midReport = liveCombatReport(
      [
        { championId: "DA_Karma18", stars: 1 },
        { championId: "DA_18_Leona", stars: 1 },
        { championId: "DA_18_Diana", stars: 1 },
      ],
      [{ championId: "DA_18_Rakan", stars: 2 }],
      { DA_Component_NeedlesslyLargeRod: 1, DA_Component_SparringGloves: 1 },
      "2-1",
      aluneComp,
    );
    assert(midReport.hasBoard && midReport.predictedPlace != null && midReport.upgrades.length > 0, "live 2-1 board produces predicted place and upgrades");
    assert(midReport.upgrades.every((u) => u.deltaScore > 0), "every suggested upgrade improves combat score");
    assert(midReport.upgrades.some((u) => u.kind === "craft"), "held rod + gloves recommends crafting jeweled gauntlet");
  }

  const s18Gates = holderSampleGates();
  assert(s18Gates.minCount === 800 && s18Gates.earlyMinCount === 3000, "set 18 keeps 800 and 3000 holder sample gates");

  selectGuide("19");
  const s19Gates = holderSampleGates();
  assert(
    s19Gates.minCount >= 20 && s19Gates.minCount < 800 && s19Gates.earlyMinCount >= 50 && s19Gates.earlyMinCount < 3000,
    "set 19 scales holder sample gates proportionally to its published item sample volume",
  );
  for (const comp of SET19.comps) {
    const holder = pickHolder(comp, new Set());
    if (comp.pattern === "reroll") {
      assert(holder === null, `${comp.id} reroll stays without a holder`);
    } else {
      assert(holder !== null, `${comp.id} item-holder comp finds a Set 19 holder`);
      if (holder) {
        assert(!comp.units.includes(holder.championId), `${comp.id} holder is off the final board`);
        assert(!unlocks.has(holder.championId), `${comp.id} unowned holder is shop-rollable`);
        assert(holder.cost <= 3 && holder.traitShare >= 1 && holder.items.length === 3, `${comp.id} holder stats`);
        for (const row of holder.items) {
          assert(row.rank <= 12 && row.count >= s19Gates.minCount, `${comp.id} holder item ${row.itemId} rank/count`);
        }
      }
    }
    const route = buildRoute(comp, []);
    for (const step of route) {
      for (const unit of step.units) {
        if (unit.temporary) {
          assert(!unlocks.has(unit.championId), `${comp.id} ${step.stage} unowned temp ${unit.championId} is not unlock-gated`);
        }
      }
    }
  }
  const jinx19 = SET19.comps.find((comp) => comp.id === "s19-da-jinx19-1115");
  if (jinx19) {
    const ownedTris = pickHolder(jinx19, new Set(["DA_Tristana19"]));
    assert(ownedTris?.championId === "DA_Tristana19", "an already-owned Set 19 unlock unit can still be chosen as holder");
  }

  const melComp = SET19.comps.find((comp) => comp.id === "s19-da-mel19-254");
  assert(melComp != null, "set 19 mel comp");
  if (melComp) {
    const mel1Star = melComp.units.map((championId) => ({ championId, stars: 1 as const }));
    const mel2Star = melComp.units.map((championId) => ({ championId, stars: 2 as const }));
    const core5Bag = {
      DA_VoidStaff: 1,
      DA_Morellonomicon: 1,
      DA_SpearOfShojin: 1,
      DA_GargoyleStoneplate: 1,
      DA_SunfireCape: 1,
    };
    const spare7Bag = {
      ...core5Bag,
      DA_WarmogsArmor: 1,
      DA_GiantSlayer: 1,
    };
    const rep1Star5 = liveCombatReport(mel1Star, [], core5Bag, "5-1", melComp);
    const rep1Star7 = liveCombatReport(mel1Star, [], spare7Bag, "5-1", melComp);
    const rep2Star7 = liveCombatReport(mel2Star, [], spare7Bag, "5-1", melComp);
    assert(
      rep1Star5.predictedPlace != null &&
        rep1Star7.predictedPlace != null &&
        rep2Star7.predictedPlace != null &&
        rep1Star7.predictedPlace < rep1Star5.predictedPlace &&
        rep2Star7.predictedPlace < rep1Star7.predictedPlace - 0.5,
      "spare completed items and 1★->2★ core upgrades both improve 5-1 matched board score",
    );
  }

  // Board-size (4..9) and early 1★->2★ monotonicity in ensemblePlace
  const jhinComp19 = SET19.comps.find((comp) => comp.id === "s19-classical-jhin");
  if (jhinComp19) {
    const unitPool = [...jhinComp19.units, "DA_Swain19"];
    for (const [stageNum, roundId] of [
      [3, "3-2"],
      [4, "4-2"],
    ] as const) {
      let prevScore = -Infinity;
      for (const n of [4, 5, 6, 7, 8, 9]) {
        const units = unitPool.slice(0, n).map((id, idx) => ({
          id,
          star: (stageNum >= 4 && idx < 4 ? 2 : 1) as 1 | 2,
          itemIds: id === "DA_KSante19" ? ["DA_GargoyleStoneplate"] : [],
        }));
        const st = liveScore({ units, activeTraits: 2, level: n });
        const ens = ensemblePlace(st, { set: "19", level: n, stage: stageNum, roundId, units, traits: [] });
        assert(ens.score > prevScore, `ensemblePlace score strictly increases from ${n - 1} to ${n} fielded units at ${roundId}`);
        prevScore = ens.score;
      }
    }
    let prevStarScore = -Infinity;
    for (const twoStars of [0, 2, 4, 6]) {
      const units = unitPool.slice(0, 6).map((id, idx) => ({
        id,
        star: (idx < twoStars ? 2 : 1) as 1 | 2,
        itemIds: id === "DA_KSante19" ? ["DA_GargoyleStoneplate"] : [],
      }));
      const st = liveScore({ units, activeTraits: 2, level: 6 });
      const ens = ensemblePlace(st, { set: "19", level: 6, stage: 2, roundId: "2-5", units, traits: [] });
      assert(ens.score > prevStarScore, `early 2-5 1★->2★ upgrade (${twoStars}x2★) strictly improves ensemblePlace score`);
      prevStarScore = ens.score;
    }
  }

  for (const [compId, rows] of Object.entries(BEST_ACTIONS)) {
    const comp = COMPS.find((c) => c.id === compId);
    if (comp?.pattern === "item-holder") {
      assert(
        rows.every((r) => !r.stage.startsWith("2-") || r.action !== "reroll"),
        `${compId} item-holder schedule avoids Stage-2 rerolling`,
      );
    }
  }
  for (const [compId, rows] of Object.entries(BEST_ACTIONS_19)) {
    const comp = SET19.comps.find((c) => c.id === compId);
    if (comp?.pattern === "item-holder") {
      assert(
        rows.every((r) => !r.stage.startsWith("2-") || r.action !== "reroll"),
        `${compId} item-holder schedule avoids Stage-2 rerolling`,
      );
    }
  }

  for (const finisherId of ["DA_BaronNashor19", "DA_Rakan19", "DA_Smeech19", "DA_Sona19"]) {
    const unit = SET19.champions.find((c) => c.id === finisherId);
    assert(unit != null && unit.cost === 5 && unit.shopGold === 7, `${finisherId} restored as 7-gold tier-5 unlock finisher`);
    assert(unlocks.has(finisherId), `${finisherId} stays excluded from initial un-unlocked shop pool`);
  }
  if (jhinComp19) {
    const jhinBag = {
      DA_InfinityEdge: 1,
      DA_LastWhisper: 1,
      DA_Deathblade: 1,
      DA_GargoyleStoneplate: 1,
      DA_SpiritVisage: 1,
    };
    const finished8 = jhinComp19.units.map((championId) => ({
      championId,
      stars: (championId === "DA_Vladimir19" ? 1 : 2) as 1 | 2,
    }));
    const rep8Vlad1 = liveCombatReport(finished8, [], jhinBag, "5-1", jhinComp19);
    const finished8Vlad2 = finished8.map((u) => (u.championId === "DA_Vladimir19" ? { ...u, stars: 2 as const } : u));
    const rep8Vlad2 = liveCombatReport(finished8Vlad2, [], jhinBag, "5-1", jhinComp19);
    assert(rep8Vlad2.lateCap != null && rep8Vlad2.lateCap.capOptions.length > 0, "Set 19 finished comp exposes lateCap plan");
    assert(
      rep8Vlad2.upgrades.some((u) => u.id.startsWith("cap:9:")) &&
        rep8Vlad2.upgrades.some((u) => u.id.startsWith("star:") && u.id.endsWith(":3")),
      "completed 8-unit 2★ board at 5-1 recommends Lv9 cap additions and 4-cost 3★ outs",
    );
    const rep9Smeech = liveCombatReport(
      [...finished8Vlad2, { championId: "DA_Smeech19", stars: 2 }],
      [],
      jhinBag,
      "5-1",
      jhinComp19,
    );
    const rep10Cap = liveCombatReport(
      [...finished8Vlad2, { championId: "DA_Smeech19", stars: 2 }, { championId: "DA_Rakan19", stars: 2 }],
      [],
      jhinBag,
      "5-1",
      jhinComp19,
    );
    const rep8Jhin3 = liveCombatReport(
      finished8Vlad2.map((u) => (u.championId === "DA_Jhin19" ? { ...u, stars: 3 as const } : u)),
      [],
      jhinBag,
      "5-1",
      jhinComp19,
    );
    assert(
      (rep8Vlad1.score ?? -9) < (rep8Vlad2.score ?? -9) &&
        (rep8Vlad2.score ?? -9) < (rep9Smeech.score ?? -9) &&
        (rep9Smeech.score ?? -9) < (rep10Cap.score ?? -9) &&
        (rep8Vlad2.score ?? -9) + 0.8 < (rep8Jhin3.score ?? -9),
      "post-8 progression strictly increases across 5-cost 2★, Lv9 Smeech, Lv10 Smeech+Rakan, and 4-cost 3★",
    );
  }
  selectGuide("18");
}
