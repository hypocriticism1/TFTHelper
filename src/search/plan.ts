import { CHAMPIONS, champion } from "../data/catalog.ts";
import { HOLDERS, TRAIT_SIDE, type HolderCandidate } from "../data/snapshot.ts";
import type { Comp, Star } from "../data/types.ts";

export type UnitRole = "carry" | "holder" | "tank" | "core" | "front" | "unit";

export type PlannedUnit = {
  championId: string;
  stars: Star;
  temporary: boolean;
  role: UnitRole;
};

export type ItemPlan = {
  championId: string;
  itemIds: readonly string[];
};

export type StageStep = {
  stage: string;
  level: number;
  units: PlannedUnit[];
  items: ItemPlan[];
  sells: string[];
  note: string;
};

const STAGES: readonly { stage: string; level: number; slots: number }[] = [
  { stage: "2-1", level: 4, slots: 4 },
  { stage: "3-2", level: 6, slots: 6 },
  { stage: "4-1", level: 7, slots: 7 },
  { stage: "5-1", level: 8, slots: 8 },
];

export function patternLabel(pattern: Comp["pattern"]): string {
  return pattern === "reroll" ? "리롤 · 처음부터 3성" : "아이템 홀더 · 나중에 팔고 고코스트 캐리에게 넘김";
}

export function isTankUnit(id: string): boolean {
  return champion(id).traits.some((trait) => TRAIT_SIDE[trait] === "tank");
}

function holderSort(a: HolderCandidate, b: HolderCandidate): number {
  return a.worstRank - b.worstRank || b.minCount - a.minCount || b.traitShare - a.traitShare || a.cost - b.cost || a.championId.localeCompare(b.championId);
}

/** A 1–3 cost unit whose own item table shows all three carry items in the top 12. */
export function pickHolder(comp: Comp, owned: ReadonlySet<string>): HolderCandidate | null {
  if (comp.pattern !== "item-holder") return null;
  const list = HOLDERS[comp.id] ?? [];
  if (list.length === 0) return null;
  const ownedHits = list.filter((holder) => owned.has(holder.championId)).slice().sort(holderSort);
  if (ownedHits[0]) return ownedHits[0];
  const bestWorst = Math.min(...list.map((holder) => holder.worstRank));
  const pool = list.filter((holder) => holder.worstRank <= bestWorst + 2);
  const early = pool.filter((holder) => holder.cost <= 2 && holder.minCount >= 3000);
  const ranked = (early.length > 0 ? early : pool).slice().sort(holderSort);
  return ranked[0] ?? null;
}

function sharedTraits(comp: Comp, id: string): number {
  const board = new Set(comp.units.flatMap((unit) => champion(unit).traits));
  return champion(id).traits.filter((trait) => board.has(trait)).length;
}

/** A cheap frontliner who shares a trait, used only when the stage has no tank trait yet. */
export function pickFrontTemp(comp: Comp, owned: ReadonlySet<string>, banned: ReadonlySet<string>): string | null {
  const tankTraits = new Set(champion(comp.tankId).traits.filter((trait) => TRAIT_SIDE[trait] === "tank"));
  const ranked = championPool().filter((id) => {
    const unit = champion(id);
    return unit.cost <= 2 && !comp.units.includes(id) && !banned.has(id) && isTankUnit(id) && sharedTraits(comp, id) > 0;
  });
  ranked.sort((a, b) => {
    const aTank = champion(a).traits.some((trait) => tankTraits.has(trait)) ? 1 : 0;
    const bTank = champion(b).traits.some((trait) => tankTraits.has(trait)) ? 1 : 0;
    return bTank - aTank || sharedTraits(comp, b) - sharedTraits(comp, a) || champion(a).cost - champion(b).cost || a.localeCompare(b);
  });
  return ranked.find((id) => owned.has(id)) ?? ranked[0] ?? null;
}

function championPool(): string[] {
  return CHAMPIONS.map((unit) => unit.id);
}

function canPlay(id: string, level: number, owned: ReadonlySet<string>): boolean {
  if (owned.has(id)) return true;
  const cost = champion(id).cost;
  if (cost <= 2) return true;
  if (cost === 3) return level >= 6;
  if (cost === 4) return level >= 7;
  return level >= 8;
}

function keepScore(comp: Comp, id: string, owned: ReadonlySet<string>, carryReady: boolean, holderOn: boolean, holderId: string | null): number {
  let score = champion(id).cost;
  if (carryReady && id === comp.carryId) score += 100;
  if (holderOn && id === holderId) score += 90;
  if (isTankUnit(id)) score += 40;
  if (owned.has(id)) score += 25;
  if (comp.threeStar.includes(id)) score += 20;
  if (comp.units.includes(id)) score += 10;
  return score;
}

function roleFor(comp: Comp, id: string, holderId: string | null, frontId: string | null): UnitRole {
  if (id === comp.carryId) return "carry";
  if (id === holderId) return "holder";
  if (id === comp.tankId || (isTankUnit(id) && comp.units.includes(id))) return "tank";
  if (comp.threeStar.includes(id)) return "core";
  if (id === frontId) return "front";
  return "unit";
}

function starsFor(comp: Comp, id: string, level: number, temporary: boolean): Star {
  if (!temporary && comp.threeStar.includes(id)) {
    if (level >= comp.spikeLevel) return 3;
    if (level >= 6) return 2;
    return 1;
  }
  if (temporary) return level >= 6 ? 2 : 1;
  if (champion(id).cost >= 4) return 2;
  if (level >= 7) return 2;
  return 1;
}

export function buildRoute(comp: Comp, ownedIds: readonly string[]): StageStep[] {
  const owned = new Set(ownedIds);
  const holder = pickHolder(comp, owned);
  const holderId = holder?.championId ?? null;
  const frontId = pickFrontTemp(comp, owned, new Set(holderId ? [holderId] : []));
  const steps: StageStep[] = [];
  let previousTemps: string[] = [];

  for (const column of STAGES) {
    const carryReady = comp.pattern === "reroll" ? true : canPlay(comp.carryId, column.level, owned);
    const holderOn = holderId !== null && !carryReady && canPlay(holderId, column.level, owned);
    const ids: string[] = [];
    if (holderOn && holderId) ids.push(holderId);
    const pool = comp.units.filter((id) => {
      if (id === comp.carryId) return carryReady;
      if (comp.pattern === "reroll" && comp.threeStar.includes(id)) return true;
      return canPlay(id, column.level, owned);
    });
    pool.sort((a, b) => keepScore(comp, b, owned, carryReady, holderOn, holderId) - keepScore(comp, a, owned, carryReady, holderOn, holderId) || a.localeCompare(b));
    for (const id of pool) {
      if (!ids.includes(id)) ids.push(id);
    }
    const tempCount = () => ids.filter((id) => id === holderId || id === frontId).length;
    if (frontId && !ids.some((id) => isTankUnit(id)) && canPlay(frontId, column.level, owned) && tempCount() < 3 && !ids.includes(frontId)) {
      ids.push(frontId);
    }
    while (ids.length > column.slots) {
      let drop = -1;
      let worst = Infinity;
      ids.forEach((id, index) => {
        const lastTank = isTankUnit(id) && ids.filter((unit) => isTankUnit(unit)).length === 1;
        if ((carryReady && id === comp.carryId) || (holderOn && id === holderId) || lastTank) return;
        const score = keepScore(comp, id, owned, carryReady, holderOn, holderId);
        if (score < worst) {
          worst = score;
          drop = index;
        }
      });
      if (drop < 0) break;
      ids.splice(drop, 1);
    }

    const present = new Set(ids);
    const sells = previousTemps.filter((id) => !present.has(id));
    const items: ItemPlan[] = [];
    if (present.has(comp.carryId)) items.push({ championId: comp.carryId, itemIds: comp.carryItems });
    else if (holderOn && holderId && present.has(holderId)) items.push({ championId: holderId, itemIds: comp.carryItems });

    steps.push({
      stage: column.stage,
      level: column.level,
      units: ids.map((id) => {
        const temporary = (id === holderId && holderOn) || id === frontId;
        return { championId: id, stars: starsFor(comp, id, column.level, temporary && !comp.units.includes(id)), temporary: temporary && !comp.units.includes(id), role: roleFor(comp, id, holderOn ? holderId : null, frontId) };
      }),
      items,
      sells,
      note: stageNote(comp, column.level, holderOn, carryReady, holderId),
    });
    previousTemps = ids.filter((id) => !comp.units.includes(id));
  }
  return steps;
}

function stageNote(comp: Comp, level: number, holderOn: boolean, carryReady: boolean, holderId: string | null): string {
  if (comp.pattern === "reroll" && level < comp.spikeLevel) {
    return "3성 코어를 처음부터 모읍니다. 리롤 조합은 아이템 홀더를 두지 않습니다.";
  }
  if (comp.pattern === "reroll" && level === comp.spikeLevel) {
    return "3성 타이밍입니다. 코어를 3성으로 둡니다.";
  }
  if (comp.pattern === "item-holder" && holderOn && holderId) {
    return `세 코어 아이템은 ${champion(holderId).name}에게 있습니다. 이 기물 통계에 그 아이템이 있습니다.`;
  }
  if (comp.pattern === "item-holder" && !holderId && !carryReady) {
    return "이 캐리 아이템을 상위 아이템으로 가진 임시 기물이 통계에 없습니다.";
  }
  if (comp.pattern === "item-holder" && !holderOn && !carryReady) {
    return "이 스테이지에는 통계로 확인된 홀더가 아직 없습니다. 앞라인만 먼저 둡니다.";
  }
  if (comp.pattern === "item-holder" && carryReady && level === comp.spikeLevel) {
    return "홀더를 팔고 세 코어 아이템을 캐리에게 넘깁니다.";
  }
  return "스냅샷의 최종 보드입니다.";
}

export function whyHere(comp: Comp, unit: PlannedUnit): string {
  if (unit.role === "carry" && comp.pattern === "reroll") return "리롤 코어입니다. 처음부터 모으고, 홀더에게 아이템을 맡기지 않습니다.";
  if (unit.role === "carry") return "최종 딜러입니다. 홀더에게 있던 세 코어 아이템을 받습니다.";
  if (unit.role === "holder") return "이 기물의 아이템 통계에 캐리의 세 아이템이 있습니다. 캐리가 나오면 팝니다.";
  if (unit.role === "front") return "최종 조합과 특성이 겹치는 앞라인입니다. 탱커 특성 기물이 나오면 팝니다.";
  if (unit.role === "tank" && comp.threeStar.includes(unit.championId)) return "3성으로 모으는 앞라인입니다.";
  if (unit.role === "tank") return "탱커 특성으로 앞라인을 섭니다.";
  if (unit.role === "core") return "3성으로 모으는 코어입니다.";
  return "최종 보드에 남는 기물입니다.";
}
