import { COMPS, compById } from "../data/comps.ts";
import { champion, championOrNull } from "../data/champions.ts";
import { traitOf } from "../data/traits.ts";
import type { Comp, Star, TraitId, UnitInstance, Zone } from "../data/types.ts";
import {
  BEAM_WIDTH,
  BENCH_MAX,
  BUY_ODDS_MIN,
  CARRY_ODDS_MIN,
  boardSize,
  sellValue,
  shopOdds,
  typicalLevel,
  xpCost,
  type Stage,
} from "../data/rules.ts";
import { boardObjective, planItems, scorePosition, type Breakdown, type ItemPlanRow } from "./score.ts";

export type UnitRef = { championId: string; stars: Star };

export type Action =
  | { kind: "level"; from: number; to: number; gold: number; shortfall: number }
  | { kind: "buy"; championId: string; count: number; costEach: number; odds: number }
  | { kind: "sell"; championId: string; stars: Star; count: number; goldEach: number; reason: "fund" | "overflow" }
  | { kind: "combine"; championId: string; fromStars: 1 | 2; toStars: 2 | 3; groups: number }
  | { kind: "move"; from: Zone; to: Zone; units: UnitRef[] }
  | { kind: "keep"; zone: Zone; units: UnitRef[] };

export type TraitLine = {
  traitId: string;
  count: number;
  tier: number;
  nextAt: number | null;
};

export type PathStep = {
  level: number;
  goldBefore: number;
  goldAfter: number;
  board: UnitInstance[];
  bench: UnitInstance[];
  actions: Action[];
  traits: TraitLine[];
  score: number;
  breakdown: Breakdown;
  note: string | null;
};

export type CompRank = {
  comp: Comp;
  breakdown: Breakdown;
};

export type SearchInput = {
  level: number;
  gold: number;
  stage: Stage | null;
  board: UnitInstance[];
  bench: UnitInstance[];
  items: Record<string, number>;
};

export type SearchResult = {
  ranking: CompRank[];
  followed: Comp;
  forced: boolean;
  steps: PathStep[];
  itemPlan: ItemPlanRow[];
  notes: string[];
};

type SimUnit = UnitInstance;

type Beam = {
  level: number;
  gold: number;
  units: SimUnit[];
  board: SimUnit[];
  bench: SimUnit[];
  spentOnUnits: number;
  steps: PathStep[];
  score: number;
  breakdown: Breakdown;
};

type DraftBeam = Beam & { pending: { actions: Action[]; goldBefore: number } };

type BuyPlan = { championId: string; count: number; cost: number; odds: number };

function cloneUnits(units: readonly SimUnit[]): SimUnit[] {
  return units.map((unit) => ({ ...unit }));
}

function copyCount(units: readonly SimUnit[], championId: string): number {
  let total = 0;
  for (const unit of units) {
    if (unit.championId !== championId) continue;
    total += unit.stars === 1 ? 1 : unit.stars === 2 ? 3 : 9;
  }
  return total;
}

function refs(units: readonly SimUnit[]): UnitRef[] {
  return units.map((unit) => ({ championId: unit.championId, stars: unit.stars }));
}

function mergeCombines(
  events: { championId: string; fromStars: 1 | 2; toStars: 2 | 3 }[],
): Action[] {
  const map = new Map<string, { championId: string; fromStars: 1 | 2; toStars: 2 | 3; groups: number }>();
  for (const event of events) {
    const key = `${event.championId}:${event.fromStars}`;
    const prev = map.get(key);
    if (prev) prev.groups += 1;
    else map.set(key, { ...event, groups: 1 });
  }
  return [...map.values()].map((event) => ({ kind: "combine", ...event }));
}

function combineAll(units: SimUnit[], nextUid: () => string): { units: SimUnit[]; actions: Action[] } {
  let pool = units;
  const events: { championId: string; fromStars: 1 | 2; toStars: 2 | 3 }[] = [];
  for (let guard = 0; guard < 40; guard += 1) {
    const groups = new Map<string, SimUnit[]>();
    for (const unit of pool) {
      if (unit.stars >= 3) continue;
      const key = `${unit.championId}:${unit.stars}`;
      const list = groups.get(key) ?? [];
      list.push(unit);
      groups.set(key, list);
    }
    let combined = false;
    for (const list of groups.values()) {
      if (list.length < 3) continue;
      const used = new Set(list.slice(0, 3).map((unit) => unit.uid));
      const fromStars = list[0].stars as 1 | 2;
      const toStars = (fromStars + 1) as 2 | 3;
      pool = pool.filter((unit) => !used.has(unit.uid));
      pool.push({ uid: nextUid(), championId: list[0].championId, stars: toStars });
      events.push({ championId: list[0].championId, fromStars, toStars });
      combined = true;
      break;
    }
    if (!combined) break;
  }
  return { units: pool, actions: mergeCombines(events) };
}

function keepScore(unit: SimUnit, comp: Comp): number {
  const index = comp.priority.indexOf(unit.championId);
  const star = unit.stars;
  if (unit.championId === comp.carryId) return 10_000 + star;
  if (index >= 0) return 1_000 - index * 10 + star * 3;
  const overlap = champion(unit.championId).traits.some((trait) => comp.focusTraits.includes(trait)) ? 40 : 0;
  return overlap + star + champion(unit.championId).cost;
}

function fillBoard(pool: readonly SimUnit[], slots: number, comp: Comp, forceCarry: boolean): SimUnit[] {
  const bestByChamp = new Map<string, SimUnit>();
  for (const unit of pool) {
    const prev = bestByChamp.get(unit.championId);
    if (!prev || unit.stars > prev.stars) bestByChamp.set(unit.championId, unit);
  }
  const options = [...bestByChamp.values()];
  const chosen: SimUnit[] = [];
  if (forceCarry) {
    const carry = bestByChamp.get(comp.carryId);
    if (carry) chosen.push(carry);
  }
  while (chosen.length < slots) {
    let best: SimUnit | null = null;
    let bestDelta = -Infinity;
    const base = boardObjective(chosen, comp);
    for (const unit of options) {
      if (chosen.some((picked) => picked.championId === unit.championId)) continue;
      const delta = boardObjective([...chosen, unit], comp) - base;
      const index = comp.priority.indexOf(unit.championId);
      const bias = index === -1 ? -0.02 : (comp.priority.length - index) * 0.0001;
      if (delta + bias > bestDelta) {
        bestDelta = delta + bias;
        best = unit;
      }
    }
    if (!best) break;
    chosen.push(best);
  }
  for (let pass = 0; pass < 6; pass += 1) {
    let improved = false;
    const current = boardObjective(chosen, comp);
    for (let i = 0; i < chosen.length; i += 1) {
      for (const alt of options) {
        if (chosen[i]?.uid === alt.uid) continue;
        if (chosen.some((picked, index) => index !== i && picked.championId === alt.championId)) continue;
        const trial = chosen.slice();
        trial[i] = alt;
        if (boardObjective(trial, comp) > current + 1e-9) {
          chosen[i] = alt;
          improved = true;
          break;
        }
      }
      if (improved) break;
    }
    if (!improved) break;
  }
  return chosen;
}

function assignZones(
  pool: readonly SimUnit[],
  slots: number,
  comp: Comp,
): { board: SimUnit[]; bench: SimUnit[]; sold: SimUnit[] } {
  const open = fillBoard(pool, slots, comp, false);
  const forced = fillBoard(pool, slots, comp, true);
  const board = boardObjective(open, comp) >= boardObjective(forced, comp) ? open : forced;
  const boardUids = new Set(board.map((unit) => unit.uid));
  const rest = pool.filter((unit) => !boardUids.has(unit.uid));
  rest.sort((a, b) => keepScore(b, comp) - keepScore(a, comp) || a.championId.localeCompare(b.championId));
  return { board, bench: rest.slice(0, BENCH_MAX), sold: rest.slice(BENCH_MAX) };
}

function sortUnits(units: readonly SimUnit[], comp: Comp): SimUnit[] {
  return units.slice().sort((a, b) => {
    const pa = comp.priority.indexOf(a.championId);
    const pb = comp.priority.indexOf(b.championId);
    const ia = pa === -1 ? 1000 : pa;
    const ib = pb === -1 ? 1000 : pb;
    if (ia !== ib) return ia - ib;
    if (b.stars !== a.stars) return b.stars - a.stars;
    return a.championId.localeCompare(b.championId);
  });
}

function groupSells(units: readonly SimUnit[], reason: "fund" | "overflow"): Action[] {
  const map = new Map<string, { championId: string; stars: Star; count: number; goldEach: number }>();
  for (const unit of units) {
    const cost = champion(unit.championId).cost;
    const key = `${unit.championId}:${unit.stars}`;
    const prev = map.get(key);
    if (prev) prev.count += 1;
    else map.set(key, { championId: unit.championId, stars: unit.stars, count: 1, goldEach: sellValue(cost, unit.stars) });
  }
  return [...map.values()].map((group) => ({ kind: "sell", reason, ...group }));
}

function zoneMap(board: readonly SimUnit[], bench: readonly SimUnit[]): Map<string, Zone> {
  const zones = new Map<string, Zone>();
  for (const unit of board) zones.set(unit.uid, "board");
  for (const unit of bench) zones.set(unit.uid, "bench");
  return zones;
}

function placementActions(
  beforeBoard: readonly SimUnit[],
  beforeBench: readonly SimUnit[],
  afterBoard: readonly SimUnit[],
  afterBench: readonly SimUnit[],
  comp: Comp,
): Action[] {
  const before = zoneMap(beforeBoard, beforeBench);
  const moves = new Map<string, SimUnit[]>();
  const keeps = new Map<Zone, SimUnit[]>();
  const place = (unit: SimUnit, zone: Zone) => {
    const prev = before.get(unit.uid);
    if (!prev) return;
    if (prev === zone) {
      const list = keeps.get(zone) ?? [];
      list.push(unit);
      keeps.set(zone, list);
    } else {
      const key = `${prev}->${zone}`;
      const list = moves.get(key) ?? [];
      list.push(unit);
      moves.set(key, list);
    }
  };
  for (const unit of afterBoard) place(unit, "board");
  for (const unit of afterBench) place(unit, "bench");
  const actions: Action[] = [];
  for (const [key, units] of moves) {
    const [from, to] = key.split("->") as [Zone, Zone];
    actions.push({ kind: "move", from, to, units: refs(sortUnits(units, comp)) });
  }
  for (const zone of ["board", "bench"] as const) {
    const units = keeps.get(zone);
    if (units && units.length > 0) actions.push({ kind: "keep", zone, units: refs(sortUnits(units, comp)) });
  }
  return actions;
}

function traitLines(board: readonly SimUnit[], comp: Comp): TraitLine[] {
  const counts = new Map<TraitId, number>();
  const seen = new Set<string>();
  for (const unit of board) {
    if (seen.has(unit.championId)) continue;
    seen.add(unit.championId);
    for (const traitId of champion(unit.championId).traits) {
      counts.set(traitId, (counts.get(traitId) ?? 0) + 1);
    }
  }
  const focus = new Set<string>(comp.focusTraits);
  return [...counts.entries()]
    .map(([traitId, count]) => {
      const breakpoints = traitOf(traitId).breakpoints;
      let tier = 0;
      for (let i = 0; i < breakpoints.length; i += 1) {
        if (count >= breakpoints[i]) tier = i + 1;
      }
      const nextAt = breakpoints.find((point) => point > count) ?? null;
      return { traitId, count, tier, nextAt };
    })
    .sort((a, b) => {
      const af = focus.has(a.traitId) ? 0 : 1;
      const bf = focus.has(b.traitId) ? 0 : 1;
      if (af !== bf) return af - bf;
      if (b.tier !== a.tier) return b.tier - a.tier;
      return b.count - a.count;
    });
}

function cleanUnits(units: readonly UnitInstance[]): SimUnit[] {
  const clean: SimUnit[] = [];
  for (const unit of units) {
    if (!championOrNull(unit.championId)) continue;
    if (unit.stars !== 1 && unit.stars !== 2 && unit.stars !== 3) continue;
    clean.push({ uid: unit.uid, championId: unit.championId, stars: unit.stars });
  }
  return clean;
}

function buyCandidates(units: readonly SimUnit[], level: number, comp: Comp): BuyPlan[] {
  const plans: BuyPlan[] = [];
  for (const championId of comp.priority) {
    const unit = champion(championId);
    const odds = shopOdds(level, unit.cost);
    const isCarry = championId === comp.carryId;
    if (odds <= 0) continue;
    if (isCarry && odds < CARRY_ODDS_MIN) continue;
    if (!isCarry && odds < BUY_ODDS_MIN) continue;
    const have = copyCount(units, championId);
    const need = isCarry ? (comp.carryStars === 3 ? 9 : 3) : 1;
    if (have >= need) continue;
    const missing = need - have;
    const count = isCarry && comp.reroll ? Math.min(3, missing) : 1;
    plans.push({ championId, count, cost: unit.cost, odds });
  }
  plans.sort((a, b) => {
    const carryA = a.championId === comp.carryId ? 1 : 0;
    const carryB = b.championId === comp.carryId ? 1 : 0;
    if (carryA !== carryB) return carryB - carryA;
    if (b.odds !== a.odds) return b.odds - a.odds;
    return comp.priority.indexOf(a.championId) - comp.priority.indexOf(b.championId);
  });
  return plans.slice(0, 4);
}

function fundable(units: readonly SimUnit[], comp: Comp): SimUnit[] {
  return units.filter((unit) => unit.stars === 1 && !comp.priority.includes(unit.championId));
}

type Decision = { sell: boolean; buys: BuyPlan[] };

function decisionsFor(units: readonly SimUnit[], gold: number, level: number, comp: Comp): Decision[] {
  const candidates = buyCandidates(units, level, comp);
  const canFund = fundable(units, comp).length > 0;
  const raw: Decision[] = [{ sell: false, buys: [] }];
  if (candidates[0]) raw.push({ sell: false, buys: [candidates[0]] });
  if (candidates[1]) raw.push({ sell: false, buys: [candidates[0], candidates[1]] });
  const carryPlan = candidates.find((plan) => plan.championId === comp.carryId && plan.count > 1);
  if (carryPlan) raw.push({ sell: false, buys: [carryPlan] });
  if (canFund) {
    raw.push({ sell: true, buys: [] });
    if (candidates[0]) raw.push({ sell: true, buys: [candidates[0]] });
    if (candidates[1]) raw.push({ sell: true, buys: [candidates[0], candidates[1]] });
  }
  const seen = new Set<string>();
  const unique: Decision[] = [];
  for (const decision of raw) {
    const affordable = affordableBuys(decision.buys, goldAfterSell(units, gold, decision.sell, comp));
    const key = `${decision.sell ? 1 : 0}|${affordable.map((plan) => `${plan.championId}x${plan.count}`).join(",")}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push({ sell: decision.sell, buys: affordable });
  }
  return unique;
}

function goldAfterSell(units: readonly SimUnit[], gold: number, sell: boolean, comp: Comp): number {
  if (!sell) return gold;
  return gold + fundable(units, comp).reduce((sum, unit) => sum + sellValue(champion(unit.championId).cost, unit.stars), 0);
}

function affordableBuys(plans: readonly BuyPlan[], gold: number): BuyPlan[] {
  let left = gold;
  const bought: BuyPlan[] = [];
  for (const plan of plans) {
    const count = Math.min(plan.count, Math.floor(left / plan.cost));
    if (count <= 0) continue;
    bought.push({ ...plan, count });
    left -= count * plan.cost;
  }
  return bought;
}

function applyDecision(beam: Beam, decision: Decision, comp: Comp, nextUid: () => string): DraftBeam {
  const actions: Action[] = [];
  let gold = beam.gold;
  let spent = beam.spentOnUnits;
  let units = cloneUnits(beam.units);
  const goldBefore = gold;

  if (decision.sell) {
    const sold = fundable(units, comp);
    if (sold.length > 0) {
      const soldIds = new Set(sold.map((unit) => unit.uid));
      units = units.filter((unit) => !soldIds.has(unit.uid));
      const gained = sold.reduce((sum, unit) => sum + sellValue(champion(unit.championId).cost, unit.stars), 0);
      gold += gained;
      spent -= gained;
      actions.push(...groupSells(sold, "fund"));
    }
  }

  const buys = affordableBuys(decision.buys, gold);
  for (const plan of buys) {
    for (let i = 0; i < plan.count; i += 1) {
      units.push({ uid: nextUid(), championId: plan.championId, stars: 1 });
    }
    const paid = plan.cost * plan.count;
    gold -= paid;
    spent += paid;
    actions.push({
      kind: "buy",
      championId: plan.championId,
      count: plan.count,
      costEach: plan.cost,
      odds: plan.odds,
    });
  }

  const combined = combineAll(units, nextUid);
  units = combined.units;
  actions.push(...combined.actions);

  const placed = assignZones(units, boardSize(beam.level), comp);
  const soldIds = new Set(placed.sold.map((unit) => unit.uid));
  if (placed.sold.length > 0) {
    const gained = placed.sold.reduce((sum, unit) => sum + sellValue(champion(unit.championId).cost, unit.stars), 0);
    gold += gained;
    spent -= gained;
    actions.push(...groupSells(placed.sold, "overflow"));
  }
  units = units.filter((unit) => !soldIds.has(unit.uid));

  const board = sortUnits(placed.board, comp);
  const bench = sortUnits(placed.bench, comp);
  actions.push(...placementActions(beam.board, beam.bench, board, bench, comp));

  const breakdown = scorePosition(board, bench, {}, comp, spent);
  const draft: DraftBeam = {
    level: beam.level,
    gold,
    units,
    board,
    bench,
    spentOnUnits: spent,
    steps: beam.steps,
    score: breakdown.total,
    breakdown,
    pending: { actions, goldBefore },
  };
  return draft;
}

function finishStep(beam: DraftBeam, items: Record<string, number>, comp: Comp, note: string | null): Beam {
  const pending = beam.pending ?? { actions: [], goldBefore: beam.gold };
  const breakdown = scorePosition(beam.board, beam.bench, items, comp, beam.spentOnUnits);
  const step: PathStep = {
    level: beam.level,
    goldBefore: pending.goldBefore,
    goldAfter: beam.gold,
    board: cloneUnits(beam.board),
    bench: cloneUnits(beam.bench),
    actions: pending.actions,
    traits: traitLines(beam.board, comp),
    score: breakdown.total,
    breakdown,
    note,
  };
  return {
    level: beam.level,
    gold: beam.gold,
    units: cloneUnits(beam.units),
    board: cloneUnits(beam.board),
    bench: cloneUnits(beam.bench),
    spentOnUnits: beam.spentOnUnits,
    steps: [...beam.steps, step],
    score: breakdown.total,
    breakdown,
  };
}

function payLevel(beam: Beam): { beam: Beam; action: Action; note: string | null } {
  const from = beam.level;
  const to = from + 1;
  const cost = xpCost(from);
  const paid = Math.min(beam.gold, cost);
  const shortfall = cost - paid;
  const note =
    shortfall > 0
      ? `경험치 ${cost}골드 중 ${shortfall}골드가 모자랍니다. 기본 경험치와 이자로 메우는 금액은 넣지 않았습니다.`
      : null;
  return {
    beam: { ...beam, level: to, gold: beam.gold - paid, board: cloneUnits(beam.board), bench: cloneUnits(beam.bench), units: cloneUnits(beam.units), steps: beam.steps.slice() },
    action: { kind: "level", from, to, gold: cost, shortfall },
    note,
  };
}

function rankComps(input: SearchInput): CompRank[] {
  const level = clampLevel(input.level);
  let seq = 0;
  const units = combineAll(cleanUnits([...input.board, ...input.bench]), () => {
    seq += 1;
    return `r${seq}`;
  }).units;
  const ranks = COMPS.map((comp) => {
    const placed = assignZones(units, boardSize(level), comp);
    const breakdown = scorePosition(placed.board, [...placed.bench, ...placed.sold], input.items, comp, 0);
    return { comp, breakdown };
  });
  ranks.sort((a, b) => {
    if (b.breakdown.total !== a.breakdown.total) return b.breakdown.total - a.breakdown.total;
    if (b.breakdown.item !== a.breakdown.item) return b.breakdown.item - a.breakdown.item;
    return a.comp.id.localeCompare(b.comp.id);
  });
  return ranks;
}

function clampLevel(level: number): number {
  if (!Number.isFinite(level)) return 1;
  return Math.min(10, Math.max(1, Math.floor(level)));
}

function expandLevel(
  beams: readonly Beam[],
  comp: Comp,
  items: Record<string, number>,
  nextUid: () => string,
  prefixFor: (beam: Beam) => { actions: Action[]; goldBefore: number; note: string | null },
): Beam[] {
  const expanded: Beam[] = [];
  for (const beam of beams) {
    const prefix = prefixFor(beam);
    const options = decisionsFor(beam.units, beam.gold, beam.level, comp);
    for (const decision of options) {
      const applied = applyDecision(beam, decision, comp, nextUid);
      expanded.push(
        finishStep(
          {
            ...applied,
            pending: {
              actions: [...prefix.actions, ...applied.pending.actions],
              goldBefore: prefix.goldBefore,
            },
          },
          items,
          comp,
          prefix.note,
        ),
      );
    }
  }
  expanded.sort((a, b) => b.score - a.score || b.gold - a.gold || a.units.length - b.units.length);
  return expanded.slice(0, BEAM_WIDTH);
}

function planPath(input: SearchInput, comp: Comp): PathStep[] {
  const level = clampLevel(input.level);
  const gold = Math.max(0, Math.floor(Number.isFinite(input.gold) ? input.gold : 0));
  let seq = 0;
  const nextUid = () => {
    seq += 1;
    return `g${seq}`;
  };
  const units = cleanUnits([...input.board, ...input.bench]);
  const board = cleanUnits(input.board);
  const bench = cleanUnits(input.bench);
  const zero = scorePosition(board, bench, input.items, comp, 0);
  const initial: Beam = {
    level,
    gold,
    units,
    board,
    bench,
    spentOnUnits: 0,
    steps: [],
    score: zero.total,
    breakdown: zero,
  };
  const above = level > comp.targetLevel;
  let beams = expandLevel([initial], comp, input.items, nextUid, (beam) => ({
    actions: [],
    goldBefore: beam.gold,
    note: above ? "이미 이 덱의 목표 레벨 이상이라 레벨을 내리지 않습니다." : null,
  }));
  const target = Math.max(level, comp.targetLevel);
  for (let next = level + 1; next <= target; next += 1) {
    const leveled = beams.map((beam) => {
      const paid = payLevel(beam);
      return { beam: { ...paid.beam, level: next }, action: paid.action, note: paid.note, goldBefore: beam.gold };
    });
    const expanded: Beam[] = [];
    for (const row of leveled) {
      expanded.push(
        ...expandLevel([row.beam], comp, input.items, nextUid, () => ({
          actions: [row.action],
          goldBefore: row.goldBefore,
          note: row.note,
        })),
      );
    }
    expanded.sort((a, b) => b.score - a.score || b.gold - a.gold || a.units.length - b.units.length);
    beams = expanded.slice(0, BEAM_WIDTH);
    if (beams.length === 0) break;
  }
  return beams[0]?.steps ?? [];
}

export function search(input: SearchInput, forceCompId?: string): SearchResult {
  const ranking = rankComps(input);
  const forcedComp = forceCompId ? compById(forceCompId) : null;
  const followed = forcedComp ?? ranking[0]?.comp ?? COMPS[0];
  const steps = planPath(input, followed);
  const notes: string[] = [];
  const best = ranking[0]?.breakdown.total ?? 0;
  const second = ranking[1]?.breakdown.total ?? 0;
  if (best - second < 0.05) {
    notes.push("상위 후보 점수가 거의 같습니다. 같으면 장비 적합이 높은 쪽, 그래도 같으면 덱 이름 순입니다.");
  }
  if (input.stage && input.level + 1 < typicalLevel(input.stage)) {
    notes.push(
      `입력한 ${input.stage.major}-${input.stage.minor}에서 자주 보는 레벨은 대략 ${typicalLevel(input.stage)}입니다. 템포 메모일 뿐, 점수에는 넣지 않습니다.`,
    );
  }
  if (steps.some((step) => step.actions.some((action) => action.kind === "level" && action.shortfall > 0))) {
    notes.push("경험치가 부족한 구간이 있습니다. 라운드마다 들어오는 경험치 2와 이자, 전투 골드는 경로에 더하지 않았습니다.");
  }
  return {
    ranking,
    followed,
    forced: Boolean(forcedComp && forcedComp.id !== ranking[0]?.comp.id),
    steps,
    itemPlan: planItems(input.items, followed.bis).rows,
    notes,
  };
}
