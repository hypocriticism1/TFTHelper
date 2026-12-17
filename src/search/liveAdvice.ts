import {
  artifacts,
  champion,
  champions,
  emblemHolderOnBoard,
  emblems,
  guideId,
  itemOf,
  items,
  itemSide,
  traitOf,
  unitItems,
} from "../data/guide.ts";
import { lateCapFor, type CompLateCap } from "../data/lateCaps.ts";
import { SET19_UNLOCKS } from "../data/set19Guides.ts";
import type { Comp, StageId, Star } from "../data/types.ts";
import { liveScore, winProbability, type LiveBoard } from "./lobbyHealth.ts";
import { buildRoute, isTankUnit, pickHolder } from "./plan.ts";
import { ensemblePlace, type ScoreBoard, type ScoreSet } from "./pseudoScore.ts";

export type FieldUnit = {
  championId: string;
  stars: Star;
};

export type ActiveSynergy = {
  id: string;
  name: string;
  count: number;
  breakpoint: number;
};

export type UpgradeKind = "craft" | "star" | "synergy";

export type UpgradeOption = {
  id: string;
  kind: UpgradeKind;
  kindLabel: string;
  title: string;
  detail: string;
  iconIds: readonly string[];
  championId?: string;
  deltaScore: number;
  nextPlace: number;
};

export type StageCurvePoint = {
  stage: string;
  units: number;
  score: number;
  predictedPlace: number;
};

export type CombatTier = "strong" | "average" | "weak";

export type LiveCombatReport = {
  stage: StageId;
  expectedSlots: number;
  fieldedCount: number;
  hasBoard: boolean;
  score: number | null;
  predictedPlace: number | null;
  targetPlace: number;
  gapScore: number | null;
  winChance: number | null;
  tier: CombatTier | null;
  tierLabel: string;
  summary: string;
  activeTraits: ActiveSynergy[];
  stageCurve: StageCurvePoint[];
  upgrades: UpgradeOption[];
  lateCap: CompLateCap | null;
};

const STAGE_SLOTS: Readonly<Record<StageId, number>> = {
  "2-1": 4,
  "3-2": 6,
  "4-1": 7,
  "4-2": 8,
  "5-1": 8,
};

const DEFAULT_LOBBY_SCALE = 2;

export function expectedSlotsForStage(stage: StageId): number {
  return STAGE_SLOTS[stage] ?? 8;
}

function stageMajor(stage: StageId): number {
  return Number(stage.split("-")[0]) || 2;
}

function canPlayAtStage(championId: string, stage: StageId): boolean {
  const cost = champion(championId).cost;
  if (stage === "2-1") return cost <= 2;
  if (stage === "3-2") return cost <= 3;
  if (stage === "4-1") return cost <= 4;
  return true;
}

function collapseField(units: readonly FieldUnit[]): FieldUnit[] {
  const byId = new Map<string, Star>();
  for (const unit of units) {
    const prev = byId.get(unit.championId);
    if (!prev || unit.stars > prev) byId.set(unit.championId, unit.stars);
  }
  return [...byId.entries()].map(([championId, stars]) => ({ championId, stars }));
}

function activeSynergiesFor(units: readonly FieldUnit[]): {
  active: ActiveSynergy[];
  rawCounts: { id: string; count: number }[];
} {
  const unique = collapseField(units);
  const counts = new Map<string, number>();
  for (const unit of unique) {
    for (const t of champion(unit.championId).traits) {
      counts.set(t, (counts.get(t) ?? 0) + 1);
    }
  }
  const active: ActiveSynergy[] = [];
  for (const [id, count] of counts) {
    let def;
    try {
      def = traitOf(id);
    } catch {
      continue;
    }
    let hit = 0;
    for (const bp of def.breakpoints) {
      if (count >= bp) hit = bp;
    }
    if (hit > 0) active.push({ id, name: def.name, count, breakpoint: hit });
  }
  active.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "ko"));
  return {
    active,
    rawCounts: [...counts.entries()].map(([id, count]) => ({ id, count })),
  };
}

function assignGearToField(
  units: readonly FieldUnit[],
  itemCounts: Readonly<Record<string, number>>,
  comp: Comp,
): Map<string, string[]> {
  const gear = new Map<string, string[]>();
  if (units.length === 0) return gear;
  const unique = collapseField(units);
  const ids = unique.map((u) => u.championId);
  const holderId = pickHolder(comp, new Set(ids))?.championId ?? null;

  const canTake = (uid: string) => (gear.get(uid)?.length ?? 0) < 3;
  const give = (uid: string, itemId: string) => {
    const cur = gear.get(uid) ?? [];
    if (cur.length >= 3) return false;
    cur.push(itemId);
    gear.set(uid, cur);
    return true;
  };

  const damageOrder = [...unique]
    .sort((a, b) => {
      const aPri = a.championId === comp.carryId ? 3 : a.championId === holderId ? 2 : !isTankUnit(a.championId) ? 1 : 0;
      const bPri = b.championId === comp.carryId ? 3 : b.championId === holderId ? 2 : !isTankUnit(b.championId) ? 1 : 0;
      return bPri - aPri || b.stars - a.stars || champion(b.championId).cost - champion(a.championId).cost;
    })
    .map((u) => u.championId);

  const tankOrder = [...unique]
    .sort((a, b) => {
      const aPri = a.championId === comp.tankId ? 3 : isTankUnit(a.championId) ? 2 : 0;
      const bPri = b.championId === comp.tankId ? 3 : isTankUnit(b.championId) ? 2 : 0;
      return bPri - aPri || b.stars - a.stars || champion(b.championId).cost - champion(a.championId).cost;
    })
    .map((u) => u.championId);

  const emblemIds = new Set(emblems().map((e) => e.id));
  const artifactIds = new Set(Object.values(artifacts()).flat().map((a) => a.itemId));

  type PendingItem = {
    itemId: string;
    kind: "emblem" | "completed" | "artifact";
    priority: number;
    subOrder: number;
  };
  const queue: PendingItem[] = [];

  for (const [itemId, count] of Object.entries(itemCounts)) {
    if (count <= 0) continue;
    let kind: "component" | "completed" | "emblem" | "artifact" | "skip" = "skip";
    if (emblemIds.has(itemId)) kind = "emblem";
    else if (artifactIds.has(itemId)) kind = "artifact";
    else {
      try {
        kind = itemOf(itemId).kind;
      } catch {
        kind = "skip";
      }
    }
    if (kind === "component" || kind === "skip") continue;

    const carryIdx = comp.carryItems.indexOf(itemId);
    const tankIdx = comp.tankItems.indexOf(itemId);
    const priority = kind === "emblem" ? 0 : carryIdx >= 0 ? 1 : tankIdx >= 0 ? 2 : 3;
    const subOrder = carryIdx >= 0 ? carryIdx : tankIdx >= 0 ? tankIdx : 99;
    for (let copy = 0; copy < count; copy += 1) {
      queue.push({ itemId, kind, priority, subOrder });
    }
  }

  queue.sort((a, b) => a.priority - b.priority || a.subOrder - b.subOrder || a.itemId.localeCompare(b.itemId));

  for (const entry of queue) {
    const { itemId, kind, priority } = entry;
    if (kind === "emblem") {
      const holder = emblemHolderOnBoard(itemId, ids);
      const target = (holder && canTake(holder.unitId) ? holder.unitId : null) ?? damageOrder.find(canTake) ?? tankOrder.find(canTake);
      if (target) give(target, itemId);
      continue;
    }
    const side = itemSide()[itemId];
    const isTankItem = side === "tank" || comp.tankItems.includes(itemId);
    const order = isTankItem ? tankOrder : damageOrder;
    const subCarries = guideId() === "19" ? lateCapFor(comp.id)?.subCarries ?? [] : [];
    let bestTarget: string | null = null;
    let bestStat = -Infinity;
    for (const candidate of order) {
      if (!canTake(candidate)) continue;
      const stat = (unitItems()[candidate] ?? []).find((r) => r.itemId === itemId);
      const alreadyHasSame = (gear.get(candidate) ?? []).includes(itemId);
      const roleAligned = isTankItem ? isTankUnit(candidate) : !isTankUnit(candidate) || candidate === comp.carryId || candidate === holderId;
      const avoidMismatch =
        priority === 3 &&
        ((isTankItem && (candidate === comp.carryId || candidate === holderId)) ||
          (!isTankItem && candidate === comp.tankId));
      const subRow = roleAligned ? subCarries.find((row) => row.unitId === candidate && row.items.includes(itemId)) : undefined;
      const subBonus = subRow ? 150_000 : 0;
      const score =
        (candidate === comp.carryId && comp.carryItems.includes(itemId) ? 1_000_000 : 0) +
        (candidate === comp.tankId && comp.tankItems.includes(itemId) ? 900_000 : 0) +
        (candidate === holderId && comp.carryItems.includes(itemId) ? 800_000 : 0) +
        subBonus +
        (roleAligned ? 50_000 : 0) -
        (avoidMismatch ? 100_000 : 0) -
        (alreadyHasSame ? 20_000 : 0) +
        (stat?.count ?? 0);
      if (score > bestStat) {
        bestStat = score;
        bestTarget = candidate;
      }
    }
    const chosen = bestTarget ?? order.find(canTake);
    if (chosen) give(chosen, itemId);
  }
  return gear;
}

/**
 * Evaluate a fielded board at a given stage, returning `place` (lower = stronger) and `score = -place`.
 */
export function evaluateFieldAtStage(
  units: readonly FieldUnit[],
  itemCounts: Readonly<Record<string, number>>,
  stage: StageId,
  comp: Comp,
): { place: number; score: number; activeTraits: ActiveSynergy[] } {
  const unique = collapseField(units);
  const { active, rawCounts } = activeSynergiesFor(unique);
  const expectedSlots = expectedSlotsForStage(stage);
  const missingSlots = Math.max(0, expectedSlots - unique.length);
  const slotPenalty = missingSlots * 0.28;

  const id = guideId();
  if (id === "18" || id === "19") {
    const set: ScoreSet = id;
    const gear = assignGearToField(unique, itemCounts, comp);
    const liveUnits = unique.map((u) => ({
      id: u.championId,
      star: u.stars,
      itemIds: gear.get(u.championId) ?? [],
    }));
    const liveBoard: LiveBoard = {
      units: liveUnits,
      activeTraits: active.length,
      traits: rawCounts,
      level: Math.max(1, unique.length),
    };
    const scoreBoard: ScoreBoard = {
      set,
      level: Math.max(1, unique.length),
      stage: stageMajor(stage),
      roundId: stage,
      units: liveUnits,
      traits: rawCounts,
    };
    const stat = liveScore(liveBoard);
    const ens = ensemblePlace(stat, scoreBoard, null);
    const place = Math.min(7.8, Math.max(1.2, ens.place));
    return { place, score: -place, activeTraits: active };
  }

  // Fallback for historical seasons (Set 15–17) using guide unit/trait/item metadata
  const gear = assignGearToField(unique, itemCounts, comp);
  let points = 0;
  for (const u of unique) {
    const cost = champion(u.championId).cost;
    const starMult = u.stars === 3 ? 2.4 : u.stars === 2 ? 1.55 : 1.0;
    points += (0.08 + cost * 0.035) * starMult;
    for (const it of gear.get(u.championId) ?? []) {
      const stat = (unitItems()[u.championId] ?? []).find((r) => r.itemId === it);
      points += stat && stat.rank <= 6 ? 0.22 : 0.14;
    }
  }
  points += active.length * 0.16;
  const expectedPoints = expectedSlots * 0.24;
  const place = Math.min(7.8, Math.max(1.4, 4.5 - (points - expectedPoints) + slotPenalty * 0.6));
  return { place, score: -place, activeTraits: active };
}

function syntheticStageItems(comp: Comp, stage: StageId): Record<string, number> {
  const bag: Record<string, number> = {};
  const add = (itemId: string | undefined) => {
    if (!itemId) return;
    bag[itemId] = (bag[itemId] ?? 0) + 1;
  };
  if (stage === "2-1") {
    add(comp.carryItems[0]);
  } else if (stage === "3-2") {
    add(comp.carryItems[0]);
    add(comp.carryItems[1]);
    add(comp.tankItems[0]);
  } else if (stage === "4-1" || stage === "4-2") {
    for (const id of comp.carryItems) add(id);
    add(comp.tankItems[0]);
  } else {
    for (const id of comp.carryItems) add(id);
    for (const id of comp.tankItems) add(id);
  }
  return bag;
}

export function buildStagePowerCurve(comp: Comp, ownedIds: readonly string[]): StageCurvePoint[] {
  const route = buildRoute(comp, ownedIds);
  const marks: readonly { mark: StageId; routeStage: string }[] = [
    { mark: "2-1", routeStage: "2-1" },
    { mark: "3-2", routeStage: "3-2" },
    { mark: "4-2", routeStage: "4-1" },
    { mark: "5-1", routeStage: "5-1" },
  ];
  return marks.map(({ mark, routeStage }) => {
    const step = route.find((r) => r.stage === routeStage) ?? route[route.length - 1]!;
    const units: FieldUnit[] = step.units.map((u) => ({ championId: u.championId, stars: u.stars }));
    const evaled = evaluateFieldAtStage(units, syntheticStageItems(comp, mark), mark, comp);
    return {
      stage: mark,
      units: units.length,
      score: evaled.score,
      predictedPlace: evaled.place,
    };
  });
}

function candidateUpgrades(
  boardUnits: readonly FieldUnit[],
  benchUnits: readonly FieldUnit[],
  itemCounts: Readonly<Record<string, number>>,
  stage: StageId,
  comp: Comp,
  baseScore: number,
): UpgradeOption[] {
  const uniqueBoard = collapseField(boardUnits);
  const boardIds = new Set(uniqueBoard.map((u) => u.championId));
  const expectedSlots = expectedSlotsForStage(stage);
  const options: UpgradeOption[] = [];

  // 1) Craftable completed items from held components
  const componentBag = new Map<string, number>();
  for (const [id, count] of Object.entries(itemCounts)) {
    if (count <= 0) continue;
    try {
      const def = itemOf(id);
      if (def.kind === "component") componentBag.set(id, count);
    } catch {
      // Non-catalog item
    }
  }
  if (componentBag.size > 0 && uniqueBoard.length > 0) {
    for (const item of items()) {
      if (item.kind !== "completed" || !item.recipe) continue;
      const [left, right] = item.recipe;
      const canMake =
        left === right
          ? (componentBag.get(left) ?? 0) >= 2
          : (componentBag.get(left) ?? 0) >= 1 && (componentBag.get(right) ?? 0) >= 1;
      if (!canMake) continue;
      const nextBag: Record<string, number> = { ...itemCounts };
      nextBag[left] = (nextBag[left] ?? 0) - 1;
      nextBag[right] = (nextBag[right] ?? 0) - 1;
      nextBag[item.id] = (nextBag[item.id] ?? 0) + 1;

      const evaled = evaluateFieldAtStage(uniqueBoard, nextBag, stage, comp);
      const compBonus =
        comp.carryItems.includes(item.id) ? 0.08 : comp.tankItems.includes(item.id) ? 0.05 : 0;
      const delta = evaled.score - baseScore + compBonus;
      if (delta <= 0.01) continue;

      const assigned = assignGearToField(uniqueBoard, nextBag, comp);
      const wearerId =
        [...assigned.entries()].find(([, eq]) => eq.includes(item.id))?.[0] ?? uniqueBoard[0]!.championId;
      const wearerName = champion(wearerId).name;
      const leftName = itemOf(left).name;
      const rightName = itemOf(right).name;
      const tag = comp.carryItems.includes(item.id)
        ? "캐리 코어템"
        : comp.tankItems.includes(item.id)
          ? "탱커 코어템"
          : "즉시 전력템";
      options.push({
        id: `craft:${item.id}`,
        kind: "craft",
        kindLabel: "아이템 제작",
        title: `${item.name} 제작 → ${wearerName} 장착`,
        detail: `${leftName} + ${rightName} (${tag})`,
        iconIds: [item.id],
        championId: wearerId,
        deltaScore: delta,
        nextPlace: Math.max(1.2, evaled.place - compBonus),
      });
    }
  }

  // 2) Star upgrades (1★ → 2★ on fielded units, 2★ → 3★ on reroll cores from 3-2+, and uncontested 4-cost core 3★ out at 5-1)
  const lateCap = guideId() === "19" ? lateCapFor(comp.id) : null;
  for (const unit of uniqueBoard) {
    const isFourCostCoreOut =
      stage === "5-1" &&
      unit.stars === 2 &&
      !comp.threeStar.includes(unit.championId) &&
      (unit.championId === comp.carryId || unit.championId === comp.tankId) &&
      champion(unit.championId).cost === 4;
    const nextStars: Star | null =
      unit.stars === 1
        ? 2
        : unit.stars === 2 && stage !== "2-1" && (comp.threeStar.includes(unit.championId) || isFourCostCoreOut)
          ? 3
          : null;
    if (!nextStars) continue;
    const nextBoard = uniqueBoard.map((u) =>
      u.championId === unit.championId ? { ...u, stars: nextStars } : u,
    );
    const evaled = evaluateFieldAtStage(nextBoard, itemCounts, stage, comp);
    const delta = evaled.score - baseScore;
    if (delta <= 0.01) continue;
    const champ = champion(unit.championId);
    const roleTag = isFourCostCoreOut
      ? "비경합(로비 0명) & 5장+ 보유 시 1등 승리 플랜"
      : unit.championId === comp.carryId
        ? "메인 캐리"
        : unit.championId === comp.tankId
          ? "메인 탱커"
          : isTankUnit(unit.championId)
            ? "앞라인 내구도 강화"
            : "보드 체급 강화";
    options.push({
      id: `star:${unit.championId}:${nextStars}`,
      kind: "star",
      kindLabel: isFourCostCoreOut ? "4코 3성 각" : `${nextStars}성 업그레이드`,
      title: `${champ.name} ${unit.stars}성 → ${nextStars}성`,
      detail: `${champ.cost}코스트 · ${roleTag}`,
      iconIds: [],
      championId: unit.championId,
      deltaScore: delta,
      nextPlace: evaled.place,
    });
  }

  // 3) Synergy / unit additions (or 1-for-1 synergy swap if board is already at stage cap)
  const routeIds = buildRoute(comp, [...boardIds, ...benchUnits.map((b) => b.championId)]).flatMap((s) =>
    s.units.map((u) => u.championId),
  );
  const benchMap = new Map<string, Star>();
  for (const b of benchUnits) {
    const prev = benchMap.get(b.championId);
    if (!prev || b.stars > prev) benchMap.set(b.championId, b.stars);
  }
  const poolIds = new Set<string>([
    ...benchMap.keys(),
    ...comp.units.filter((id) => canPlayAtStage(id, stage)),
    ...routeIds.filter((id) => canPlayAtStage(id, stage)),
  ]);
  // Also include cheap trait-completing champions when field is small
  const boardTraits = new Set(uniqueBoard.flatMap((u) => champion(u.championId).traits));
  if (uniqueBoard.length > 0) {
    for (const c of champions()) {
      if (c.cost <= 3 && canPlayAtStage(c.id, stage) && c.traits.some((t) => boardTraits.has(t))) {
        poolIds.add(c.id);
      }
    }
  }

  const baseTraitCount = activeSynergiesFor(uniqueBoard).active.reduce((s, t) => s + t.breakpoint, 0);
  for (const candId of poolIds) {
    if (boardIds.has(candId)) continue;
    const candStars: Star = benchMap.get(candId) ?? 1;
    const onBench = benchMap.has(candId);

    if (uniqueBoard.length < expectedSlots) {
      const nextBoard = [...uniqueBoard, { championId: candId, stars: candStars }];
      const evaled = evaluateFieldAtStage(nextBoard, itemCounts, stage, comp);
      const delta = evaled.score - baseScore;
      if (delta <= 0.01) continue;
      const newTraits = evaled.activeTraits.filter(
        (t) => !activeSynergiesFor(uniqueBoard).active.some((old) => old.id === t.id && old.breakpoint === t.breakpoint),
      );
      const champ = champion(candId);
      const where = onBench ? "대기석 보유 중 · 즉시 투입" : "상점 확보 시 투입";
      const synNote =
        newTraits.length > 0
          ? `${newTraits.map((t) => `${t.name}(${t.breakpoint})`).join(", ")} 활성화 · ${where}`
          : `빈 슬롯 채우기 (${uniqueBoard.length}→${nextBoard.length}기물) · ${where}`;
      options.push({
        id: `add:${candId}`,
        kind: "synergy",
        kindLabel: newTraits.length > 0 ? "시너지 추가" : "기물 투입",
        title: `${champ.name}${candStars > 1 ? ` (${candStars}성)` : ""} 투입`,
        detail: synNote,
        iconIds: [],
        championId: candId,
        deltaScore: delta,
        nextPlace: evaled.place,
      });
    } else if (uniqueBoard.length > 0) {
      // Find weakest replaceable non-carry unit when swapping activates a stronger trait breakpoint
      const replaceable = uniqueBoard
        .filter((u) => u.championId !== comp.carryId && u.championId !== comp.tankId && u.stars === 1 && !comp.units.includes(u.championId))
        .sort((a, b) => champion(a.championId).cost - champion(b.championId).cost)[0];
      if (!replaceable) continue;
      const nextBoard = uniqueBoard.map((u) =>
        u.championId === replaceable.championId ? { championId: candId, stars: candStars } : u,
      );
      const nextTraitCount = activeSynergiesFor(nextBoard).active.reduce((s, t) => s + t.breakpoint, 0);
      if (nextTraitCount <= baseTraitCount) continue;
      const evaled = evaluateFieldAtStage(nextBoard, itemCounts, stage, comp);
      const delta = evaled.score - baseScore;
      if (delta <= 0.02) continue;
      const newTraits = evaled.activeTraits.filter(
        (t) => !activeSynergiesFor(uniqueBoard).active.some((old) => old.id === t.id && old.breakpoint === t.breakpoint),
      );
      options.push({
        id: `swap:${replaceable.championId}:${candId}`,
        kind: "synergy",
        kindLabel: "시너지 교체",
        title: `${champion(replaceable.championId).name} → ${champion(candId).name} 교체`,
        detail: `${newTraits.map((t) => `${t.name}(${t.breakpoint})`).join(", ")} 활성화${onBench ? " · 대기석 보유" : ""}`,
        iconIds: [],
        championId: candId,
        deltaScore: delta,
        nextPlace: evaled.place,
      });
    }
  }

  // 4) Post-completion Level 9 / Level 10 1st-place cap expansions (when 8-9 units are already fielded at 4-2 / 5-1)
  if ((stage === "4-2" || stage === "5-1") && uniqueBoard.length >= 8 && uniqueBoard.length < 10) {
    const nextLv = (uniqueBoard.length + 1) as 9 | 10;
    const unlockSet = guideId() === "19" ? new Set(SET19_UNLOCKS) : new Set<string>();
    const capCandidates = new Map<string, { pubAvg: number | null; needsUnlock: boolean }>();
    if (lateCap && lateCap.capOptions.length > 0) {
      for (const opt of lateCap.capOptions) {
        if (opt.level < nextLv) continue;
        for (const id of opt.addIds) {
          if (boardIds.has(id)) continue;
          const prev = capCandidates.get(id);
          if (!prev || (prev.pubAvg ?? 9) > opt.avgPlace) {
            capCandidates.set(id, { pubAvg: opt.avgPlace, needsUnlock: unlockSet.has(id) });
          }
        }
      }
    } else {
      for (const c of champions()) {
        if (c.cost === 5 && !boardIds.has(c.id) && c.traits.some((t) => boardTraits.has(t))) {
          capCandidates.set(c.id, { pubAvg: null, needsUnlock: unlockSet.has(c.id) });
        }
      }
    }
    for (const [candId, meta] of capCandidates) {
      let champ;
      try {
        champ = champion(candId);
      } catch {
        continue;
      }
      const candStars: Star = benchMap.get(candId) ?? 1;
      const nextBoard = [...uniqueBoard, { championId: candId, stars: candStars }];
      const evaled = evaluateFieldAtStage(nextBoard, itemCounts, stage, comp);
      const delta = evaled.score - baseScore;
      if (delta <= 0.03) continue;
      const newTraits = evaled.activeTraits.filter(
        (t) => !activeSynergiesFor(uniqueBoard).active.some((old) => old.id === t.id && old.breakpoint === t.breakpoint),
      );
      const traitText = newTraits.length > 0 ? `${newTraits.map((t) => `${t.name}(${t.breakpoint})`).join(", ")} · ` : "";
      const unlockText = meta.needsUnlock ? "해금 후 " : "";
      const pubText = meta.pubAvg != null ? ` · 공개 평균 ${meta.pubAvg.toFixed(2)}등` : "";
      options.push({
        id: `cap:${nextLv}:${candId}`,
        kind: "synergy",
        kindLabel: `${nextLv}레벨 고점`,
        title: `${nextLv}레벨 ${champ.name}${candStars > 1 ? ` (${candStars}성)` : ""} 추가`,
        detail: `${traitText}${unlockText}1등 밸류업 피스${pubText}`,
        iconIds: [],
        championId: candId,
        deltaScore: delta,
        nextPlace: evaled.place,
      });
    }
  }

  options.sort((a, b) => b.deltaScore - a.deltaScore || a.id.localeCompare(b.id));

  // Keep diverse high-impact recommendations: best per kind first if competitive, then next highest delta
  const picked: UpgradeOption[] = [];
  const usedIds = new Set<string>();
  const topDelta = options[0]?.deltaScore ?? 0;
  for (const kind of ["craft", "synergy", "star"] as const) {
    const bestOfKind = options.find((o) => o.kind === kind && o.deltaScore >= topDelta * 0.45);
    if (bestOfKind && !usedIds.has(bestOfKind.id)) {
      picked.push(bestOfKind);
      usedIds.add(bestOfKind.id);
    }
  }
  for (const opt of options) {
    if (picked.length >= 3) break;
    if (!usedIds.has(opt.id)) {
      picked.push(opt);
      usedIds.add(opt.id);
    }
  }
  picked.sort((a, b) => b.deltaScore - a.deltaScore);
  return picked.slice(0, 3);
}

export function liveCombatReport(
  boardUnits: readonly FieldUnit[],
  benchUnits: readonly FieldUnit[],
  itemCounts: Readonly<Record<string, number>>,
  stage: StageId,
  comp: Comp,
): LiveCombatReport {
  const uniqueBoard = collapseField(boardUnits);
  const ownedIds = [...new Set([...uniqueBoard.map((u) => u.championId), ...benchUnits.map((u) => u.championId)])];
  const stageCurve = buildStagePowerCurve(comp, ownedIds);
  const expectedSlots = expectedSlotsForStage(stage);
  const lateCap = guideId() === "19" ? lateCapFor(comp.id) : null;

  const curveStage = stage === "4-1" ? "4-2" : stage;
  const targetPoint = stageCurve.find((p) => p.stage === curveStage) ?? stageCurve[0]!;
  const targetPlace = targetPoint.predictedPlace;

  if (uniqueBoard.length === 0) {
    return {
      stage,
      expectedSlots,
      fieldedCount: 0,
      hasBoard: false,
      score: null,
      predictedPlace: null,
      targetPlace,
      gapScore: null,
      winChance: null,
      tier: null,
      tierLabel: "보드 미입력",
      summary: `육각 보드에 현재 필드의 기물을 올리면 ${stage} 스테이지 예상 전투력과 최우선 업그레이드(Δ)를 계산합니다.`,
      activeTraits: [],
      stageCurve,
      upgrades: [],
      lateCap,
    };
  }

  const current = evaluateFieldAtStage(uniqueBoard, itemCounts, stage, comp);
  const gapScore = current.score - -targetPlace; // positive when stronger than target stage board
  const winChance = winProbability(current.score, -targetPlace, DEFAULT_LOBBY_SCALE);

  let tier: CombatTier;
  let tierLabel: string;
  if (gapScore >= 0.2 || current.place <= 4.15) {
    tier = "strong";
    tierLabel = "상위권 · 연승 구간";
  } else if (gapScore >= -0.35 && current.place <= 4.85) {
    tier = "average";
    tierLabel = "평균권 · 안정 구간";
  } else {
    tier = "weak";
    tierLabel = "위험 구간 · 보드 강화 필요";
  }

  const slotNote =
    uniqueBoard.length < expectedSlots
      ? ` (${stage} 권장 ${expectedSlots}기물 중 ${uniqueBoard.length}기물 배치)`
      : ` (${uniqueBoard.length}기물 배치)`;
  const summary = `현재 ${stage} 보드 예상 등수 ${current.place.toFixed(2)}등${slotNote} · 표준 빌드업 보드(${targetPlace.toFixed(2)}등) 대비 전투력 ${gapScore >= 0 ? "+" : ""}${gapScore.toFixed(2)}점`;

  const upgrades = candidateUpgrades(uniqueBoard, benchUnits, itemCounts, stage, comp, current.score);

  return {
    stage,
    expectedSlots,
    fieldedCount: uniqueBoard.length,
    hasBoard: true,
    score: current.score,
    predictedPlace: current.place,
    targetPlace,
    gapScore,
    winChance,
    tier,
    tierLabel,
    summary,
    activeTraits: current.activeTraits,
    stageCurve,
    upgrades,
    lateCap,
  };
}
