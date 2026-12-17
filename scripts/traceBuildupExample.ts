/**
 * One-off read-only buildup replay tracer for a representative Set 19 deck (`s19-da-mel19-254`, 락 · 멜).
 * Uses the exact unmodified simulation & live-advice modules on the current branch via Node's in-memory `registerHooks`.
 *
 *   node --experimental-strip-types scripts/traceBuildupExample.ts --scan
 *   node --experimental-strip-types scripts/traceBuildupExample.ts --seed=402
 */
import { registerHooks } from "node:module";

// Expose a read-only instrumented mirror of `playHealthLobby` inside `buildupSim.ts` at module load time
// without modifying any source file on disk.
const TRACE_HOOK_SNIPPET = `
export function __traceHealthLobbyGame(comp, guide, actions, trialSeed, mode, same, scale, scoreMode) {
  const pool = { ...initialPool };
  const weights = storedDecks().map((row) => ({ id: row.id, games: row.games }));
  const rivalIds = assignRivals(mode, comp.id, same, weights, mulberry32(hashSeed(\`lobby-deck\\0\${trialSeed}\`)));
  const seats = [makeSeat(comp, guide, actions, freshState(pool), mulberry32(trialSeed), false, true, false, true)];
  rivalIds.forEach((id, slot) => {
    const rival = storedDecks().find((row) => row.id === id);
    if (!rival) throw new Error(\`missing lobby deck \${id}\`);
    seats.push(
      makeSeat(
        rival,
        guideFor(id),
        storedActions(id),
        freshState(pool),
        mulberry32(hashSeed(\`lobby-rival\\0\${trialSeed}\\0\${slot}\`)),
        false,
        false,
        false,
        false,
        false,
      ),
    );
  });
  if (scoreMode === "stat" || scoreMode === "ensemble") lockedPlaceFit();
  const pairRng = mulberry32(hashSeed(\`lobby-pair\\0\${trialSeed}\`));
  const matchRng = mulberry32(hashSeed(\`lobby-match\\0\${trialSeed}\`));
  const placeRng = mulberry32(hashSeed(\`lobby-place\\0\${trialSeed}\`));
  const health = seats.map(() => ({ hp: LOBBY_START_HP, prevHp: LOBBY_START_HP, place: null }));
  let scoredFights = 0;
  let unscoredFights = 0;
  const stages = [];
  const marked = new Set(STAGE_MARKS);
  const roundSnapshots = [];

  const captureFocus = (step, phaseTag, extra = {}) => {
    const seat = seats[0];
    const row = health[0];
    const field = fieldBoard(seat.state, seat.comp, seat.guide);
    const heldMap = itemHolders(seat.comp, field.units, seat.state.completed);
    const lb = liveBoard(seat);
    const simScore = boardPower(lb, step.stage, step.id, seat.comp.id, seat.comp.units, scoreMode);
    const heldObj = {};
    for (const [k, v] of heldMap.entries()) heldObj[k] = [...v];
    return {
      roundId: step.id,
      stageNum: step.stage,
      kind: step.kind,
      phaseTag,
      actionPlanned: step.kind === "carousel" ? "carousel" : playedAction(seat.comp.id, step.id, seat.actionAt.get(step.id) ?? "save"),
      level: seat.state.level,
      xp: seat.state.xp,
      cheaper: seat.state.cheaper,
      gold: seat.state.gold,
      spent: seat.state.spent,
      rerolls: seat.state.rerolls,
      hp: row.hp,
      prevHp: row.prevHp,
      winStreak: seat.state.winStreak,
      lossStreak: seat.state.lossStreak,
      owned: { ...seat.state.owned },
      fieldUnits: field.units.map((u) => ({ championId: u.championId, copies: u.copies })),
      equippedByUnit: heldObj,
      components: [...seat.state.components],
      completed: [...seat.state.completed],
      away: [...seat.state.away],
      heldAnvils: seat.state.held.map((h) => h.kind),
      unlockedStage: { ...seat.state.unlockedStage },
      promiseShops: seat.state.promiseShops.map((p) => ({ ...p })),
      simScore,
      aliveCount: health.filter((h) => h.place == null && h.hp > 0).length,
      ...extra,
    };
  };

  const note = (stepId, aliveAtStart, precomputed) => {
    if (!marked.has(stepId)) return;
    const row = health[0];
    const seat = seats[0];
    if (!row || !seat) return;
    const played = aliveAtStart.includes(0);
    const board = played ? precomputed ?? liveBoard(seat) : null;
    const step = ROUNDS.find((round) => round.id === stepId);
    const score = board && step ? boardPower(board, step.stage, step.id, seat.comp.id, seat.comp.units, scoreMode) : null;
    const twoStarCount = board ? board.units.filter((u) => u.star >= 2).length : 0;
    const carryTwoStar = board ? board.units.some((u) => u.id === seat.comp.carryId && u.star >= 2) : false;
    stages.push({ id: stepId, score, hp: row.hp, twoStarCount, carryTwoStar });
  };

  for (const seat of seats) {
    seat.state.inLobby = true;
    openSeat(seat);
  }

  for (let index = 0; index < ROUNDS.length && health[0]?.place == null; index += 1) {
    const step = ROUNDS[index];
    if (!step) break;
    const alive = health.flatMap((row, seatIndex) => (row.place == null && row.hp > 0 ? [seatIndex] : []));
    if (alive.length <= 1) {
      const last = health[alive[0] ?? -1];
      if (last && last.place == null) last.place = 1;
      break;
    }
    if (!dealsPlayerDamage(step)) {
      for (const seatIndex of alive) {
        const seat = seats[seatIndex];
        const hp = health[seatIndex]?.hp;
        if (seat) stepSeat(seat, step, index, "all", undefined, hp);
      }
      note(step.id, alive, null);
      if (alive.includes(0)) {
        roundSnapshots.push(captureFocus(step, "end", { foughtRival: null, win: null, damageTaken: 0, fightChance: null }));
      }
      continue;
    }
    for (const seatIndex of alive) {
      const seat = seats[seatIndex];
      const hp = health[seatIndex]?.hp;
      if (seat) stepSeat(seat, step, index, "shop", undefined, hp);
    }
    const shopSnap = alive.includes(0) ? captureFocus(step, "post-shop") : null;
    const boards = seats.map((seat) => liveBoard(seat));
    for (const seatIndex of alive) {
      const row = health[seatIndex];
      if (row) row.prevHp = row.hp;
    }
    const wins = new Map();
    let focusFight = { foughtRival: null, win: null, damageTaken: 0, fightChance: null };
    for (const pair of pairAlive(alive, health.map((row) => row.hp), pairRng)) {
      const rightIndex = pair.right ?? pair.ghostSource;
      const leftBoard = boards[pair.left];
      const rightBoard = rightIndex == null ? undefined : boards[rightIndex];
      if (!leftBoard || !rightBoard || rightIndex == null) throw new Error("pair is missing a board");
      const leftSeat = seats[pair.left];
      const rightSeat = seats[rightIndex];
      if (!leftSeat || !rightSeat) throw new Error("pair is missing a board");
      const leftPower = boardPower(leftBoard, step.stage, step.id, leftSeat.comp.id, leftSeat.comp.units, scoreMode);
      const rightPower = boardPower(rightBoard, step.stage, step.id, rightSeat.comp.id, rightSeat.comp.units, scoreMode);
      const chance = winProbability(leftPower, rightPower, scale);
      const roll = matchRng();
      const leftWins = chance == null ? roll < 0.5 : roll < chance;
      if (pair.left === 0 || pair.right === 0) {
        if (chance == null) unscoredFights += 1;
        else scoredFights += 1;
      }
      wins.set(pair.left, leftWins);
      if (pair.right != null) wins.set(pair.right, !leftWins);
      const loser = leftWins ? pair.right : pair.left;
      let dmg = 0;
      if (loser != null) {
        const damage = playerDamage(step.stage, (leftWins ? leftBoard : rightBoard).units.length);
        if (damage == null) throw new Error(\`no published player damage for stage \${step.stage}\`);
        const row = health[loser];
        if (!row) throw new Error("missing health");
        row.hp -= damage;
        dmg = damage;
      }
      if (pair.left === 0) {
        focusFight = {
          foughtRival: rightSeat.comp.name + (pair.right == null ? " (분신)" : ""),
          win: leftWins,
          damageTaken: leftWins ? 0 : dmg,
          fightChance: chance,
        };
      } else if (pair.right === 0) {
        focusFight = {
          foughtRival: leftSeat.comp.name,
          win: !leftWins,
          damageTaken: !leftWins ? 0 : dmg,
          fightChance: chance == null ? null : 1 - chance,
        };
      }
    }
    for (const seatIndex of alive) {
      const win = wins.get(seatIndex);
      const seat = seats[seatIndex];
      const hp = health[seatIndex]?.hp;
      if (win == null || !seat) throw new Error(\`seat \${seatIndex} was not paired\`);
      stepSeat(seat, step, index, "after", win, hp);
    }
    const dead = alive.flatMap((seatIndex) => {
      const row = health[seatIndex];
      if (!row || row.hp > 0) return [];
      return [{ index: seatIndex, hp: row.hp, prevHp: row.prevHp }];
    });
    const firstPlace = alive.length - dead.length + 1;
    eliminationOrder(dead, placeRng).forEach((seatIndex, offset) => {
      const row = health[seatIndex];
      if (row) row.place = firstPlace + offset;
    });
    const still = health.filter((row) => row.place == null && row.hp > 0);
    if (still.length === 1 && still[0]) still[0].place = 1;
    note(step.id, alive, boards[0] ?? null);
    if (alive.includes(0)) {
      roundSnapshots.push(
        captureFocus(step, "end", {
          shopGoldAfterRoll: shopSnap?.gold ?? null,
          shopSimScore: shopSnap?.simScore ?? null,
          hpBeforeFight: shopSnap?.hp ?? rowHpFallback(health[0]),
          ...focusFight,
        }),
      );
    }
  }
  function rowHpFallback(r) { return r ? r.prevHp : 100; }
  const unplaced = health.flatMap((row, seatIndex) => (row.place == null ? [{ index: seatIndex, hp: row.hp, prevHp: row.prevHp }] : []));
  eliminationOrder(unplaced, placeRng).forEach((seatIndex, offset) => {
    const row = health[seatIndex];
    if (row) row.place = offset + 1;
  });
  const place = health[0]?.place;
  if (place == null) throw new Error(\`\${comp.id} finished without a place\`);
  return {
    place,
    finalHp: health[0].hp,
    rivalComps: rivalIds.map((id) => storedDecks().find((d) => d.id === id)?.name ?? id),
    augmentTiers: seats[0].state.augmentTiers,
    cheaperEncounter: seats[0].state.cheaper,
    scoredFights,
    unscoredFights,
    stages,
    roundSnapshots,
  };
}
`;

registerHooks({
  load(url, context, nextLoad) {
    const loaded = nextLoad(url, context);
    if (url.endsWith("/src/search/buildupSim.ts") && loaded.source != null) {
      const srcText =
        typeof loaded.source === "string"
          ? loaded.source
          : Buffer.from(loaded.source as Uint8Array).toString("utf8");
      return {
        ...loaded,
        source: `${srcText}\n${TRACE_HOOK_SNIPPET}`,
      };
    }
    return loaded;
  },
});

const { BEST_ACTIONS_19 } = await import("../src/data/bestActions19.ts");
const { champion, itemOf, selectGuide } = await import("../src/data/guide.ts");
await import("../src/data/seasons/index.ts");
const { adviceLabel, itemAdvice, knownItemName } = await import("../src/search/gear.ts");
const { liveCombatReport } = await import("../src/search/liveAdvice.ts");
const { pickHolder } = await import("../src/search/plan.ts");
const { rankComps } = await import("../src/search/recommend.ts");
const simMod = (await import("../src/search/buildupSim.ts")) as typeof import("../src/search/buildupSim.ts") & {
  __traceHealthLobbyGame: (
    comp: import("../src/data/types.ts").Comp,
    guide: unknown,
    actions: readonly import("../src/search/buildupSim.ts").RoundAction[],
    trialSeed: number,
    mode: "meta" | "fixed",
    same: number,
    scale: number,
    scoreMode: import("../src/search/buildupSim.ts").LobbyScoreMode,
  ) => TraceResult;
};
const { findComp, set19Roster } = await import("./decks.ts");

type FieldCopy = { championId: string; copies: number };

type RoundSnapshot = {
  roundId: string;
  stageNum: number;
  kind: string;
  phaseTag: string;
  actionPlanned: string;
  level: number;
  xp: number;
  cheaper: boolean;
  gold: number;
  shopGoldAfterRoll?: number | null;
  spent: number;
  rerolls: number;
  hp: number;
  prevHp: number;
  hpBeforeFight?: number;
  winStreak: number;
  lossStreak: number;
  owned: Record<string, number>;
  fieldUnits: FieldCopy[];
  equippedByUnit: Record<string, string[]>;
  components: string[];
  completed: string[];
  away: string[];
  heldAnvils: string[];
  unlockedStage: Record<string, string>;
  promiseShops: { stage: string; id: string; bought: boolean; reason: string }[];
  simScore: number | null;
  shopSimScore?: number | null;
  aliveCount: number;
  foughtRival: string | null;
  win: boolean | null;
  damageTaken: number;
  fightChance: number | null;
};

type TraceResult = {
  place: number;
  finalHp: number;
  rivalComps: string[];
  augmentTiers: readonly string[] | null;
  cheaperEncounter: boolean;
  scoredFights: number;
  unscoredFights: number;
  stages: { id: string; score: number | null; hp: number }[];
  roundSnapshots: RoundSnapshot[];
};

const CHECKPOINTS = ["2-1", "2-5", "3-2", "3-5", "4-2", "4-5", "5-1"] as const;
const TARGET_COMP_ID = "s19-da-mel19-254";
const LOBBY_SCALE = 2;

function copiesToStar(copies: number): 1 | 2 | 3 {
  if (copies >= 9) return 3;
  if (copies >= 3) return 2;
  return 1;
}

function uiStageForCheckpoint(roundId: string, level: number): import("../src/data/types.ts").StageId {
  if (roundId === "2-1") return "2-1";
  if (roundId === "2-5") return level <= 4 ? "2-1" : "3-2";
  if (roundId === "3-2") return "3-2";
  if (roundId === "3-5") return level <= 6 ? "3-2" : "4-1";
  if (roundId === "4-2") return "4-2";
  if (roundId === "4-5") return "4-2";
  return "5-1";
}

function buildItemCountMap(components: readonly string[], completed: readonly string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const id of [...components, ...completed]) {
    counts[id] = (counts[id] ?? 0) + 1;
  }
  return counts;
}

function unitLabel(id: string, copies: number): string {
  const c = champion(id);
  const star = copiesToStar(copies);
  return `${c.name} ${star}★(${c.cost}코, ${copies}장)`;
}

function itemName(id: string): string {
  try {
    return itemOf(id).name;
  } catch {
    return knownItemName(id);
  }
}

selectGuide("19");
const comp = findComp(TARGET_COMP_ID);
const actions = BEST_ACTIONS_19[TARGET_COMP_ID];
if (!actions) throw new Error(`Missing actions for ${TARGET_COMP_ID}`);
const roster = set19Roster(BEST_ACTIONS_19);

function runSeed(seedIndex: number): { seedIndex: number; trialSeed: number; trace: TraceResult } {
  return simMod.withRoster(roster, () => {
    const guide = simMod.guideFor(comp.id);
    const trialSeed = simMod.lobbyHealthSeed(comp.id, seedIndex);
    const official = simMod.measureLobbyHealth(comp, actions, [seedIndex], "meta", 0, LOBBY_SCALE, "ensemble")[0]!;
    const trace = simMod.__traceHealthLobbyGame(comp, guide, actions, trialSeed, "meta", 0, LOBBY_SCALE, "ensemble");
    if (
      trace.place !== official.place ||
      trace.scoredFights !== official.scoredFights ||
      JSON.stringify(trace.stages) !== JSON.stringify(official.stages)
    ) {
      throw new Error(`Trace mismatch on seedIndex=${seedIndex}`);
    }
    return { seedIndex, trialSeed, trace };
  });
}

const args = process.argv.slice(2);
if (args.includes("--scan")) {
  console.log("Scanning validation seeds 400..449 for s19-da-mel19-254...");
  for (let idx = 400; idx < 450; idx += 1) {
    const { trace } = runSeed(idx);
    const byId = new Map(trace.roundSnapshots.map((s) => [s.roundId, s]));
    const hasAll = CHECKPOINTS.every((cp) => byId.has(cp));
    if (!hasAll || trace.place > 4) continue;
    const s21 = byId.get("2-1")!;
    const s32 = byId.get("3-2")!;
    const s35 = byId.get("3-5")!;
    const s42 = byId.get("4-2")!;
    const s51 = byId.get("5-1")!;
    const mel42 = (s42.owned["DA_Mel19"] ?? 0) > 0 && s42.fieldUnits.some((u) => u.championId === "DA_Mel19");
    const melBefore42 = (s35.owned["DA_Mel19"] ?? 0) > 0;
    const mel51 = s51.owned["DA_Mel19"] ?? 0;
    const galio51 = s51.owned["DA_Galio19"] ?? 0;
    if (!mel42 || melBefore42) continue;
    console.log(
      JSON.stringify({
        seedIndex: idx,
        place: trace.place,
        hp21: s21.hp,
        hp32: s32.hp,
        hp42: s42.hp,
        hp51: s51.hp,
        finalHp: trace.finalHp,
        lv21: s21.level,
        lv32: s32.level,
        lv35: s35.level,
        lv42: s42.level,
        melCopies42: s42.owned["DA_Mel19"] ?? 0,
        melCopies51: mel51,
        galioCopies51: galio51,
        completed42: s42.completed.length,
        completed51: s51.completed.length,
        unlocks: trace.roundSnapshots.at(-1)?.unlockedStage ?? {},
      }),
    );
  }
  process.exit(0);
}

const seedArg = args.find((a) => a.startsWith("--seed="));
const chosenIndex = seedArg ? Number(seedArg.split("=")[1]) : 420;
const { trialSeed, trace } = runSeed(chosenIndex);
selectGuide("19");

console.log(`=== TRACE SEED INDEX: ${chosenIndex} (trialSeed=${trialSeed}) ===`);
console.log(`Target Comp: ${comp.name} (${comp.id})`);
console.log(`Carry: ${champion(comp.carryId).name} | Carry Items: ${comp.carryItems.map(itemName).join(", ")}`);
console.log(`Tank: ${champion(comp.tankId).name} | Tank Items: ${comp.tankItems.map(itemName).join(", ")}`);
console.log(`Final Place: ${trace.place}등 (최종 라운드 ${trace.roundSnapshots.at(-1)?.roundId}, 종료 시 체력 ${trace.finalHp})`);
console.log(`Augment Tiers: ${(trace.augmentTiers ?? []).join(" -> ")} | Cheaper XP Encounter: ${trace.cheaperEncounter}`);
console.log(`Rival Comps (7명): ${trace.rivalComps.join(", ")}`);
console.log("");

const snaps = trace.roundSnapshots;
const snapIndexById = new Map(snaps.map((s, i) => [s.roundId, i]));

for (let cIdx = 0; cIdx < CHECKPOINTS.length; cIdx += 1) {
  const cp = CHECKPOINTS[cIdx]!;
  const sIdx = snapIndexById.get(cp);
  if (sIdx == null) {
    console.log(`### Checkpoint ${cp}: ELIMINATED BEFORE THIS ROUND`);
    continue;
  }
  const snap = snaps[sIdx]!;
  const fieldedSet = new Set(snap.fieldUnits.map((u) => u.championId));
  const boardUnits = snap.fieldUnits.map((u) => ({
    championId: u.championId,
    stars: copiesToStar(u.copies),
  }));
  const benchEntries = Object.entries(snap.owned)
    .filter(([id, copies]) => copies > 0 && !fieldedSet.has(id))
    .map(([championId, copies]) => ({
      championId,
      copies,
      stars: copiesToStar(copies),
    }));
  const allOwnedIds = new Set(Object.entries(snap.owned).filter(([, c]) => c > 0).map(([id]) => id));
  const itemCounts = buildItemCountMap(snap.components, snap.completed);
  const uiStage = uiStageForCheckpoint(cp, snap.level);

  const report = liveCombatReport(
    boardUnits,
    benchEntries.map((b) => ({ championId: b.championId, stars: b.stars })),
    itemCounts,
    uiStage,
    comp,
  );
  const holder = pickHolder(comp, allOwnedIds);
  const gearAdvice = itemAdvice(comp, itemCounts, holder?.championId ?? null);
  const ranked = rankComps({
    units: [...boardUnits, ...benchEntries.map((b) => ({ championId: b.championId, stars: b.stars }))],
    items: itemCounts,
    stage: uiStage,
    boardCount: boardUnits.length,
  });
  const melRankIdx = ranked.findIndex((r) => r.comp.id === comp.id);
  const topRec = ranked[0]!;

  console.log(`================================================================`);
  console.log(`[CHECKPOINT ${cp}] (UI Stage 기준: ${uiStage}, kind=${snap.kind}, 상점액션=${snap.actionPlanned})`);
  console.log(
    `1. 기본 상태: Lv.${snap.level} (XP ${snap.xp}) | 골드 ${snap.gold}G (상점 직후 ${snap.shopGoldAfterRoll ?? "-"}G, 누적 지출 ${snap.spent}G, 유료 리롤 ${snap.rerolls}회) | 체력 ${snap.hp} (전투 전 ${snap.hpBeforeFight ?? snap.prevHp}, 연승 ${snap.winStreak} / 연패 ${snap.lossStreak}) | 생존 ${snap.aliveCount}/8명`,
  );
  if (snap.foughtRival) {
    console.log(
      `   이번 라운드 교전: vs ${snap.foughtRival} -> ${snap.win ? "승리" : `패배 (-${snap.damageTaken} HP)`} (시뮬 승률 ${snap.fightChance != null ? `${(snap.fightChance * 100).toFixed(1)}%` : "50% 코인"})`,
    );
  }
  console.log(
    `   추천 엔진(recommend.ts): 1위 '${topRec.comp.name}'(${topRec.breakdown.total.toFixed(1)}점) | 목표 덱 '${comp.name}' 현재 ${melRankIdx + 1}위(${ranked[melRankIdx]?.breakdown.total.toFixed(1)}점)`,
  );

  console.log(`2. 현재 필드 (${snap.fieldUnits.length}/${snap.level}칸):`);
  for (const u of snap.fieldUnits) {
    const eq = (snap.equippedByUnit[u.championId] ?? []).map(itemName);
    console.log(`   - ${unitLabel(u.championId, u.copies)}${eq.length > 0 ? ` | 장착: [${eq.join(", ")}]` : ""}`);
  }
  console.log(
    `   활성 시너지: ${report.activeTraits.length > 0 ? report.activeTraits.map((t) => `${t.name}(${t.breakpoint}/${t.count})`).join(", ") : "없음"}`,
  );
  console.log(
    `   대기석 기물: ${benchEntries.length > 0 ? benchEntries.map((b) => unitLabel(b.championId, b.copies)).join(", ") : "없음"}`,
  );
  const equippedFlat = Object.values(snap.equippedByUnit).flat();
  const unequippedCompleted = snap.completed.filter((id, idx) => {
    const countBefore = snap.completed.slice(0, idx + 1).filter((x) => x === id).length;
    const eqCount = equippedFlat.filter((x) => x === id).length;
    return countBefore > eqCount;
  });
  console.log(
    `   보유 완성템 총합: [${snap.completed.map(itemName).join(", ") || "없음"}]${unequippedCompleted.length > 0 ? ` (미장착 대기: ${unequippedCompleted.map(itemName).join(", ")})` : ""}`,
  );
  console.log(
    `   남은 재료 아이템: [${snap.components.map(itemName).join(", ") || "없음"}]${snap.heldAnvils.length > 0 ? ` | 보류 모루: [${snap.heldAnvils.join(", ")}]` : ""}`,
  );
  if (Object.keys(snap.unlockedStage).length > 0) {
    console.log(
      `   해금된 세트19 기물: ${Object.entries(snap.unlockedStage).map(([id, st]) => `${champion(id).name}(@${st})`).join(", ")}`,
    );
  }

  console.log(`3. 전투력 진단 (liveAdvice.ts):`);
  console.log(
    `   - 예상 등수: ${report.predictedPlace?.toFixed(2)}등 | 전투력 점수: ${report.score?.toFixed(2)}점 | 표준 보드(${report.targetPlace.toFixed(2)}등) 대비 ${report.gapScore != null && report.gapScore >= 0 ? "+" : ""}${report.gapScore?.toFixed(2)}점`,
  );
  console.log(
    `   - 구간 배지: [${report.tierLabel}] | 동일 단계 표준 보드 상대 예상 승률: ${report.winChance != null ? `${(report.winChance * 100).toFixed(1)}%` : "-"}`,
  );
  console.log(
    `   - (참고: buildupSim 실시간 라운드(${cp}) 앙상블 점수: ${snap.simScore != null ? `${snap.simScore.toFixed(2)}점 (예상 ${(-snap.simScore).toFixed(2)}등)` : "미산출"})`,
  );

  console.log(`4. 이 시점의 툴 추천:`);
  console.log(
    `   - 추천 아이템 홀더(pickHolder): ${holder ? `${champion(holder.championId).name} (${holder.cost}코, 코어템 최하순위 ${holder.worstRank}위, 표본 최소 ${holder.minCount}게임, 보유여부=${allOwnedIds.has(holder.championId)})` : "없음"}`,
  );
  console.log(
    `   - 즉시 제작 가능 아이템(gear.ts itemAdvice): ${
      gearAdvice.crafts.length > 0
        ? gearAdvice.crafts
            .map(
              (c) =>
                `${itemName(c.itemId)} [${itemName(c.components[0])} + ${itemName(c.components[1])}] (${adviceLabel(c)})`,
            )
            .join("; ")
        : "즉시 합칠 코어/차선 조합 없음 (핵심 재료 대기 또는 이미 슬램 완료)"
    }`,
  );
  console.log(`   - 최우선 보드 강화 후보 Top 3 (liveAdvice.ts upgrades):`);
  if (report.upgrades.length === 0) {
    console.log(`     (추천 후보 없음 - 보드 완성)`);
  } else {
    report.upgrades.forEach((u, idx) => {
      console.log(
        `     #${idx + 1} [${u.kindLabel}] ${u.title} — ${u.detail} | +${u.deltaScore.toFixed(2)}점 (예상 ${u.nextPlace.toFixed(2)}등)`,
      );
    });
  }

  // Transition summary to next checkpoint
  const nextCp = CHECKPOINTS[cIdx + 1];
  if (nextCp) {
    const nextIdx = snapIndexById.get(nextCp);
    if (nextIdx != null) {
      const between = snaps.slice(sIdx + 1, nextIdx + 1);
      console.log(`5. 다음 체크포인트(${nextCp})까지의 진행 로그:`);
      for (const b of between) {
        const fightTxt =
          b.win == null ? `비전투(${b.kind})` : b.win ? `승(연승${b.winStreak})` : `패(-${b.damageTaken}HP, HP=${b.hp})`;
        console.log(
          `   -> ${b.roundId}(${b.actionPlanned}): Lv.${b.level}, ${b.gold}G, ${fightTxt}, 완성템=[${b.completed.map(itemName).join(",")}], 해금=[${Object.keys(b.unlockedStage).map((id) => champion(id).name).join(",")}]`,
        );
      }
    }
  } else {
    const tail = snaps.slice(sIdx + 1);
    if (tail.length > 0) {
      console.log(`5. 5-1 이후 게임 종료까지의 진행 로그:`);
      for (const b of tail) {
        const fightTxt =
          b.win == null ? `비전투(${b.kind})` : b.win ? `승(HP=${b.hp}, 생존${b.aliveCount})` : `패(-${b.damageTaken}HP, HP=${b.hp}, 생존${b.aliveCount})`;
        console.log(`   -> ${b.roundId}(${b.actionPlanned}): Lv.${b.level}, ${b.gold}G, ${fightTxt}`);
      }
    }
  }
  console.log("");
}

const finalSnap = snaps.at(-1)!;
console.log(`=== FINAL COMPLETED BOARD AT ${finalSnap.roundId} (최종 ${trace.place}등, HP ${trace.finalHp}) ===`);
for (const u of finalSnap.fieldUnits) {
  const eq = (finalSnap.equippedByUnit[u.championId] ?? []).map(itemName);
  console.log(` - ${unitLabel(u.championId, u.copies)}${eq.length > 0 ? ` | 장착: [${eq.join(", ")}]` : ""}`);
}
