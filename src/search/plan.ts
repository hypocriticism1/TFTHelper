import { CHAMPIONS, champion } from "../data/catalog.ts";
import type { Comp, Star } from "../data/types.ts";

export type PlannedUnit = {
  championId: string;
  stars: Star;
  temporary: boolean;
};

export type ItemPlan = {
  championId: string;
  itemIds: readonly string[];
};

export type LevelStep = {
  level: number;
  units: PlannedUnit[];
  items: ItemPlan[];
  sells: string[];
};

const TEMP_COUNT = 2;

export function patternLabel(pattern: Comp["pattern"]): string {
  return pattern === "reroll" ? "리롤 · 처음부터 3성" : "아이템 홀더 · 나중에 팔고 고코스트 캐리에게 넘김";
}

/** Two early units that share a trait with the snapshot board and are sold later. */
export function temporaryIds(comp: Comp): string[] {
  const weights = new Map<string, number>();
  for (const id of comp.units) {
    for (const trait of champion(id).traits) {
      weights.set(trait, (weights.get(trait) ?? 0) + 1);
    }
  }
  const ranked = CHAMPIONS.filter((unit) => !comp.units.includes(unit.id) && (unit.cost === 1 || unit.cost === 2))
    .map((unit) => ({
      id: unit.id,
      cost: unit.cost,
      share: unit.traits.reduce((sum, trait) => sum + (weights.get(trait) ?? 0), 0),
    }))
    .sort((a, b) => b.share - a.share || a.cost - b.cost || a.id.localeCompare(b.id));
  const shared = ranked.filter((unit) => unit.share > 0);
  const pool = shared.length >= TEMP_COUNT ? shared : ranked;
  return pool.slice(0, TEMP_COUNT).map((unit) => unit.id);
}

export function buildPlan(comp: Comp): LevelStep[] {
  const temps = temporaryIds(comp);
  const steps: LevelStep[] = [];
  let previous: string[] = [];
  for (let level = 4; level <= comp.targetLevel; level += 1) {
    const units = lineup(comp, level, temps);
    const present = new Set(units.map((unit) => unit.championId));
    const sells = previous.filter((id) => temps.includes(id) && !present.has(id));
    steps.push({
      level,
      units,
      items: itemsFor(comp, present, temps),
      sells,
    });
    previous = units.map((unit) => unit.championId);
  }
  return steps;
}

function byCost(ids: readonly string[]): string[] {
  return [...ids].sort((a, b) => champion(a).cost - champion(b).cost || a.localeCompare(b));
}

function lineup(comp: Comp, level: number, temps: readonly string[]): PlannedUnit[] {
  const ids: string[] = [];
  if (level >= comp.targetLevel) {
    ids.push(comp.carryId, ...byCost(comp.units.filter((id) => id !== comp.carryId)));
  } else if (comp.pattern === "reroll" && level < comp.spikeLevel) {
    ids.push(...temps);
    const cores = [comp.carryId, ...comp.threeStar.filter((id) => id !== comp.carryId)];
    for (const id of cores) {
      if (ids.length >= level) break;
      if (!ids.includes(id)) ids.push(id);
    }
    if (level >= 6) {
      for (const id of byCost(comp.units)) {
        if (ids.length >= level) break;
        if (!ids.includes(id) && champion(id).cost <= 3) ids.push(id);
      }
    }
  } else if (comp.pattern === "item-holder" && level < comp.spikeLevel) {
    ids.push(...temps);
    for (const id of byCost(comp.units.filter((id) => id !== comp.carryId))) {
      if (ids.length >= level) break;
      const cost = champion(id).cost;
      if (cost >= 5) continue;
      if (cost === 4 && level < 7) continue;
      if (cost === 3 && level < 5) continue;
      ids.push(id);
    }
  } else {
    const ordered = [
      comp.carryId,
      ...comp.threeStar.filter((id) => id !== comp.carryId),
      ...byCost(comp.units.filter((id) => id !== comp.carryId && !comp.threeStar.includes(id))),
    ];
    for (const id of ordered) {
      if (ids.length >= level) break;
      if (comp.pattern === "item-holder" && id !== comp.carryId && champion(id).cost === 5 && level < 8) continue;
      if (!ids.includes(id)) ids.push(id);
    }
  }

  while (ids.length > level) {
    let drop = -1;
    for (let index = ids.length - 1; index >= 0; index -= 1) {
      const id = ids[index];
      if (id !== comp.carryId && !temps.includes(id)) {
        drop = index;
        break;
      }
    }
    if (drop < 0) {
      for (let index = ids.length - 1; index >= 0; index -= 1) {
        const id = ids[index];
        if (temps.includes(id) && id !== temps[0]) {
          drop = index;
          break;
        }
      }
    }
    if (drop < 0) drop = ids.length - 1;
    ids.splice(drop, 1);
  }

  return ids.map((id) => ({
    championId: id,
    stars: starsFor(comp, id, level, temps),
    temporary: temps.includes(id),
  }));
}

function starsFor(comp: Comp, id: string, level: number, temps: readonly string[]): Star {
  if (temps.includes(id)) return level >= 5 ? 2 : 1;
  if (comp.threeStar.includes(id)) {
    if (level >= comp.spikeLevel) return 3;
    if (level >= 6) return 2;
    return 1;
  }
  if (champion(id).cost >= 4) return 2;
  if (level >= 7) return 2;
  return 1;
}

function itemsFor(comp: Comp, present: ReadonlySet<string>, temps: readonly string[]): ItemPlan[] {
  const rows: ItemPlan[] = [];
  const holder = temps[0];
  if (present.has(comp.carryId)) {
    rows.push({ championId: comp.carryId, itemIds: comp.carryItems });
  } else if (holder && present.has(holder)) {
    rows.push({ championId: holder, itemIds: comp.carryItems });
  }
  if (present.has(comp.tankId) && comp.tankId !== comp.carryId) {
    rows.push({ championId: comp.tankId, itemIds: comp.tankItems });
  }
  return rows;
}
