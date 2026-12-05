import { COMPS } from "../src/data/comps.ts";
import { SET19 } from "../src/data/seasons/set19.ts";
import { SET19_FINISHES, SET19_MARKS, SET19_UNLOCKS } from "../src/data/set19Guides.ts";
import { SET19_UNLOCK_DEFS } from "../src/data/set19Unlocks.ts";
import type { Comp } from "../src/data/types.ts";
import type { RoundAction, SimRoster } from "../src/search/buildupSim.ts";

/** Stored decks, in the order the measurement table prints them. */
export const MEASURE_DECKS = [
  "da-brambleback18-12222be6",
  "da-18-ahri-21947260",
  "da-18-alune",
  "s19-hyperpop-ziggs",
  "s19-da-mel19-254",
  "s19-classical-jhin",
  "s19-da-jinx19-1115",
  "s19-choreographer-ahri",
] as const;

export type MeasureDeckId = (typeof MEASURE_DECKS)[number];

const SET19_IDS = new Set<string>([
  "s19-hyperpop-ziggs",
  "s19-da-mel19-254",
  "s19-classical-jhin",
  "s19-da-jinx19-1115",
  "s19-choreographer-ahri",
]);

export function isSet19(compId: string): boolean {
  return SET19_IDS.has(compId);
}

export function set19Roster(actions: Readonly<Record<string, readonly RoundAction[]>>): SimRoster {
  const unlocks = new Set(SET19_UNLOCKS);
  return {
    champions: SET19.champions,
    traits: SET19.traits,
    items: SET19.items,
    traitSide: SET19.traitSide,
    itemSide: SET19.itemSide,
    poolChampions: SET19.champions.filter((unit) => !unlocks.has(unit.id)),
    comps: SET19.comps.filter((comp) => SET19_FINISHES.some((row) => row.compId === comp.id)),
    guides: SET19_FINISHES,
    actions,
    poolKey: (id) => id,
    marks: (compId) => SET19_MARKS[compId] ?? {},
    unlocks: SET19_UNLOCK_DEFS,
  };
}

export function findComp(compId: string): Comp {
  const comp = isSet19(compId) ? SET19.comps.find((row) => row.id === compId) : COMPS.find((row) => row.id === compId);
  if (!comp) throw new Error(`missing deck ${compId}`);
  return comp;
}
