import { champion, champions, guideId, holders, traitSide, unitItems } from "../data/guide.ts";
import { SET19_UNLOCKS } from "../data/set19Guides.ts";
import { UNIT_ITEMS, type HolderCandidate, type ItemStat } from "../data/snapshot.ts";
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
  { stage: "4-1", level: 7, slots: 8 },
  { stage: "5-1", level: 8, slots: 8 },
];

const SET18_BASE_MIN_COUNT = 800;
const SET18_EARLY_MIN_COUNT = 3000;
const MIN_HOLDER_GAMES_FLOOR = 20;
const MIN_EARLY_HOLDER_GAMES_FLOOR = 50;
const UNLOCK_EXCLUDED_19: ReadonlySet<string> = new Set(SET19_UNLOCKS);

function meanUnitItemGames(table: Readonly<Record<string, readonly ItemStat[]>>): number {
  const entries = Object.values(table).filter((rows) => rows.length > 0);
  if (entries.length === 0) return 0;
  let total = 0;
  for (const rows of entries) {
    for (const row of rows) total += row.count;
  }
  return total / entries.length;
}

const SET18_PER_UNIT_GAMES = meanUnitItemGames(UNIT_ITEMS);
const gatesBySeason = new Map<string, { minCount: number; earlyMinCount: number }>();

/**
 * Scale Set 18's 800 / 3,000 item-table sample gates proportionally to the active season's
 * per-unit published item sample volume (capped at 800 / 3,000 and floored at 20 / 50 games).
 */
export function holderSampleGates(): { minCount: number; earlyMinCount: number } {
  const id = guideId();
  const cached = gatesBySeason.get(id);
  if (cached) return cached;
  const perUnit = meanUnitItemGames(unitItems());
  const scale = SET18_PER_UNIT_GAMES > 0 && perUnit > 0 ? Math.min(1, perUnit / SET18_PER_UNIT_GAMES) : 1;
  const gates = {
    minCount: Math.max(MIN_HOLDER_GAMES_FLOOR, Math.min(SET18_BASE_MIN_COUNT, Math.round(SET18_BASE_MIN_COUNT * scale))),
    earlyMinCount: Math.max(
      MIN_EARLY_HOLDER_GAMES_FLOOR,
      Math.min(SET18_EARLY_MIN_COUNT, Math.round(SET18_EARLY_MIN_COUNT * scale)),
    ),
  };
  gatesBySeason.set(id, gates);
  return gates;
}

function isRollableTemp(id: string, owned: ReadonlySet<string>): boolean {
  if (owned.has(id)) return true;
  if (guideId() === "19" && UNLOCK_EXCLUDED_19.has(id)) return false;
  return true;
}

export function patternLabel(pattern: Comp["pattern"]): string {
  return pattern === "reroll" ? "리롤 · 처음부터 3성" : "아이템 홀더 · 나중에 팔고 고코스트 캐리에게 넘김";
}

export function isTankUnit(id: string): boolean {
  return champion(id).traits.some((trait) => traitSide()[trait] === "tank");
}

function holderSort(a: HolderCandidate, b: HolderCandidate): number {
  return a.worstRank - b.worstRank || b.minCount - a.minCount || b.traitShare - a.traitShare || a.cost - b.cost || a.championId.localeCompare(b.championId);
}

/** A 1–3 cost unit whose own item table shows all three carry items in the top 12. */
export function pickHolder(comp: Comp, owned: ReadonlySet<string>): HolderCandidate | null {
  if (comp.pattern !== "item-holder") return null;
  const list = evidenceHolders(comp, owned);
  if (list.length === 0) return null;
  const ownedHits = list.filter((holder) => owned.has(holder.championId)).slice().sort(holderSort);
  if (ownedHits[0]) return ownedHits[0];
  const { earlyMinCount } = holderSampleGates();
  const bestWorst = Math.min(...list.map((holder) => holder.worstRank));
  const pool = list.filter((holder) => holder.worstRank <= bestWorst + 2);
  const early = pool.filter((holder) => holder.cost <= 2 && holder.minCount >= earlyMinCount);
  const ranked = (early.length > 0 ? early : pool).slice().sort(holderSort);
  return ranked[0] ?? null;
}

function sharedTraits(comp: Comp, id: string): number {
  const board = new Set(comp.units.flatMap((unit) => champion(unit).traits));
  return champion(id).traits.filter((trait) => board.has(trait)).length;
}

/** A cheap frontliner who shares a trait, used only when the stage has no tank trait yet. */
export function pickFrontTemp(comp: Comp, owned: ReadonlySet<string>, banned: ReadonlySet<string>): string | null {
  const tankTraits = new Set(champion(comp.tankId).traits.filter((trait) => traitSide()[trait] === "tank"));
  const ranked = championPool().filter((id) => {
    const unit = champion(id);
    return (
      unit.cost <= 2 &&
      !comp.units.includes(id) &&
      !banned.has(id) &&
      isRollableTemp(id, owned) &&
      isTankUnit(id) &&
      sharedTraits(comp, id) > 0
    );
  });
  ranked.sort((a, b) => {
    const aTank = champion(a).traits.some((trait) => tankTraits.has(trait)) ? 1 : 0;
    const bTank = champion(b).traits.some((trait) => tankTraits.has(trait)) ? 1 : 0;
    return bTank - aTank || sharedTraits(comp, b) - sharedTraits(comp, a) || champion(a).cost - champion(b).cost || a.localeCompare(b);
  });
  return ranked.find((id) => owned.has(id)) ?? ranked[0] ?? null;
}

function championPool(): string[] {
  return champions().map((unit) => unit.id);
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

function roleFor(comp: Comp, id: string, holderIds: ReadonlySet<string>, frontId: string | null): UnitRole {
  if (id === comp.carryId) return "carry";
  if (holderIds.has(id)) return "holder";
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

/** 2-1 is about 4 units. 3-2 is about 6. 4-1 is about 8. 5-1 stays the final board. */
const STAGE_TARGET: Readonly<Record<string, number>> = { "2-1": 4, "3-2": 6, "4-1": 8 };

function tempCap(stage: string): number {
  return STAGE_TARGET[stage] ?? 3;
}

/**
 * Item holders already stored for this comp, or the same rule applied to the unit item table:
 * a 1–3 cost unit who is not on the final board, shares a trait, and has all three carry items
 * inside the stored ranks above the season-proportional sample threshold.
 */
function evidenceHolders(comp: Comp, owned: ReadonlySet<string> = new Set()): HolderCandidate[] {
  if (comp.pattern !== "item-holder") return [];
  const stored = holders()[comp.id];
  if (stored && stored.length > 0) return [...stored];
  const { minCount } = holderSampleGates();
  const found: HolderCandidate[] = [];
  for (const [id, rows] of Object.entries(unitItems())) {
    if (comp.units.includes(id) || !isRollableTemp(id, owned) || !champions().some((unit) => unit.id === id)) continue;
    const unit = champion(id);
    if (unit.cost > 3) continue;
    const hits: ItemStat[] = [];
    for (const itemId of comp.carryItems) {
      const row = rows.find((stat) => stat.itemId === itemId && stat.rank <= 12 && stat.count >= minCount);
      if (!row) break;
      hits.push(row);
    }
    if (hits.length !== comp.carryItems.length) continue;
    const traitShare = sharedTraits(comp, id);
    if (traitShare <= 0) continue;
    found.push({
      championId: id,
      traitShare,
      worstRank: Math.max(...hits.map((row) => row.rank)),
      minCount: Math.min(...hits.map((row) => row.count)),
      cost: unit.cost,
      page: `https://tactics.tools/units/${id}`,
      items: hits,
    });
  }
  return found;
}

/** A unit whose item table shows at least two of the three carry items. Used only to keep 2-1 from stopping at a pair. */
function partialFillers(
  comp: Comp,
  holders: readonly HolderCandidate[],
  owned: ReadonlySet<string>,
): { championId: string; hits: number; traitShare: number }[] {
  const taken = new Set(holders.map((holder) => holder.championId));
  const { minCount } = holderSampleGates();
  const found: { championId: string; hits: number; traitShare: number }[] = [];
  for (const [id, rows] of Object.entries(unitItems())) {
    if (taken.has(id) || comp.units.includes(id) || !isRollableTemp(id, owned) || !champions().some((unit) => unit.id === id)) continue;
    if (champion(id).cost > 3) continue;
    const traitShare = sharedTraits(comp, id);
    if (traitShare <= 0) continue;
    const hits = comp.carryItems.filter((itemId) => rows.some((stat) => stat.itemId === itemId && stat.rank <= 12 && stat.count >= minCount)).length;
    if (hits < 2) continue;
    found.push({ championId: id, hits, traitShare });
  }
  return found;
}

/** The holder who can actually be fielded at this level. A 3-cost row waits until 3-2. */
function activeHolder(comp: Comp, owned: ReadonlySet<string>, level: number, holders: readonly HolderCandidate[]): HolderCandidate | null {
  const preferred = pickHolder(comp, owned);
  if (preferred && canPlay(preferred.championId, level, owned)) return preferred;
  const playable = holders.filter((holder) => canPlay(holder.championId, level, owned));
  const ownedHits = playable.filter((holder) => owned.has(holder.championId)).slice().sort(holderSort);
  if (ownedHits[0]) return ownedHits[0];
  return playable.slice().sort(holderSort)[0] ?? null;
}

export function buildRoute(comp: Comp, ownedIds: readonly string[]): StageStep[] {
  const owned = new Set(ownedIds);
  const holders = evidenceHolders(comp, owned);
  const frontId = pickFrontTemp(comp, owned, new Set(holders.map((holder) => holder.championId)));
  const steps: StageStep[] = [];
  let previousTemps: string[] = [];

  for (const column of STAGES) {
    const carryReady = comp.pattern === "reroll" ? true : canPlay(comp.carryId, column.level, owned);
    const active = carryReady ? null : activeHolder(comp, owned, column.level, holders);
    const holderId = active?.championId ?? null;
    const holderOn = holderId !== null;
    const holderIds = new Set(holderOn ? holders.map((holder) => holder.championId) : []);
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
    const cap = tempCap(column.stage);
    const offBoard = () => ids.filter((id) => !comp.units.includes(id)).length;
    const separateTank = () => ids.some((id) => id !== holderId && isTankUnit(id));
    if (frontId && !separateTank() && canPlay(frontId, column.level, owned) && offBoard() < cap && !ids.includes(frontId)) {
      ids.push(frontId);
    }
    const target = STAGE_TARGET[column.stage] ?? 0;
    if (target > ids.length) {
      const extras = holders
        .filter((holder) => holder.championId !== holderId && canPlay(holder.championId, column.level, owned))
        .slice()
        .sort((a, b) => Number(owned.has(b.championId)) - Number(owned.has(a.championId)) || holderSort(a, b));
      for (const extra of extras) {
        if (ids.length >= target || offBoard() >= cap) break;
        if (!ids.includes(extra.championId)) ids.push(extra.championId);
      }
    }
    if (target > ids.length) {
      const fillers = partialFillers(comp, holders, owned)
        .filter((row) => canPlay(row.championId, column.level, owned) && !ids.includes(row.championId))
        .sort((a, b) => Number(owned.has(b.championId)) - Number(owned.has(a.championId)) || b.hits - a.hits || b.traitShare - a.traitShare || champion(a.championId).cost - champion(b.championId).cost || a.championId.localeCompare(b.championId));
      for (const filler of fillers) {
        if (ids.length >= target || offBoard() >= cap) break;
        ids.push(filler.championId);
      }
    }
    if (target > ids.length) {
      const bodies = champions()
        .filter(
          (unit) =>
            !ids.includes(unit.id) &&
            !comp.units.includes(unit.id) &&
            isRollableTemp(unit.id, owned) &&
            canPlay(unit.id, column.level, owned) &&
            sharedTraits(comp, unit.id) > 0,
        )
        .sort((a, b) => {
          const own = Number(owned.has(b.id)) - Number(owned.has(a.id));
          const documented = Number(Boolean(unitItems()[b.id])) - Number(Boolean(unitItems()[a.id]));
          return own || documented || sharedTraits(comp, b.id) - sharedTraits(comp, a.id) || a.cost - b.cost || a.id.localeCompare(b.id);
        });
      for (const unit of bodies) {
        if (ids.length >= target || offBoard() >= cap) break;
        ids.push(unit.id);
      }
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
        const temporary = !comp.units.includes(id);
        return { championId: id, stars: starsFor(comp, id, column.level, temporary), temporary, role: roleFor(comp, id, holderIds, frontId) };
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
