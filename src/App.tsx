import { useMemo, useState } from "react";
import { BuildPlan } from "./components/BuildPlan.tsx";
import { ChampionTray } from "./components/ChampionTray.tsx";
import { HexBoard } from "./components/HexBoard.tsx";
import { ItemGrid } from "./components/ItemGrid.tsx";
import { itemOf } from "./data/catalog.ts";
import { COMPS, META_SOURCE } from "./data/comps.ts";
import type { Star, UnitInstance, Zone } from "./data/types.ts";
import { patternLabel } from "./search/plan.ts";
import { rankComps, type Roster } from "./search/recommend.ts";

const BOARD_SLOTS = 28;
const BENCH_SLOTS = 9;

type Draft = {
  board: (UnitInstance | null)[];
  bench: (UnitInstance | null)[];
  items: Record<string, number>;
  focusLevel: number;
};

const INITIAL: Draft = {
  board: blank(BOARD_SLOTS),
  bench: blank(BENCH_SLOTS),
  items: {},
  focusLevel: 6,
};

export function App() {
  const [draft, setDraft] = useState<Draft>(INITIAL);
  const [armed, setArmed] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [seq, setSeq] = useState(0);

  const roster = useMemo<Roster>(() => ({ units: held(draft), items: draft.items }), [draft]);
  const ranked = useMemo(() => rankComps(roster), [roster]);
  const selected = ranked.find((row) => row.comp.id === pinned)?.comp ?? ranked[0]?.comp ?? COMPS[0];
  const placed = useMemo(() => new Set(held(draft).map((unit) => unit.championId)), [draft]);

  function touch(next: Draft) {
    setDraft(next);
    setPinned(null);
  }

  function arm(id: string) {
    setArmed((current) => (current === id ? null : id));
  }

  function clickSlot(zone: Zone, index: number) {
    const next = placeOrCycle(draft, zone, index, armed, () => {
      setSeq((value) => value + 1);
      return `u${seq + 1}`;
    });
    if (next === draft) return;
    if (armed) setArmed(null);
    touch(next);
  }

  function removeSlot(zone: Zone, index: number) {
    const slots = zone === "board" ? draft.board : draft.bench;
    const nextSlots = slots.map((unit, slot) => (slot === index ? null : unit));
    touch(zone === "board" ? { ...draft, board: nextSlots } : { ...draft, bench: nextSlots });
  }

  function cycleItem(id: string) {
    const count = ((draft.items[id] ?? 0) + 1) % 4;
    const items = { ...draft.items };
    if (count === 0) delete items[id];
    else items[id] = count;
    touch({ ...draft, items });
  }

  function loadExample() {
    const comp = COMPS.find((entry) => entry.pattern === "reroll") ?? COMPS[0];
    if (!comp) return;
    const ids = [comp.carryId, ...comp.threeStar.filter((id) => id !== comp.carryId)].slice(0, 4);
    const board = blank(BOARD_SLOTS);
    ids.forEach((id, index) => {
      board[index] = { uid: `ex${index + 1}`, championId: id, stars: 2 };
    });
    const items: Record<string, number> = {};
    const recipe = itemOf(comp.carryItems[0] ?? "").recipe;
    if (recipe) {
      items[recipe[0]] = 1;
      items[recipe[1]] = (items[recipe[1]] ?? 0) + 1;
    }
    setSeq(ids.length);
    setArmed(null);
    setPinned(comp.id);
    setDraft({ board, bench: blank(BENCH_SLOTS), items, focusLevel: comp.spikeLevel });
  }

  function clearAll() {
    setArmed(null);
    setPinned(null);
    setDraft(INITIAL);
  }

  return (
    <div className="shell">
      <header className="top">
        <div className="brand">
          <span className="mark" aria-hidden="true" />
          <div>
            <p className="eyebrow">TFTHelper</p>
            <h1>롤체 빌드업</h1>
          </div>
        </div>
        <p className="set-chip">
          {META_SOURCE.setLabel} · 패치 {META_SOURCE.patch}
        </p>
      </header>

      <aside className="notice" aria-label="안내">
        <p>
          <strong>메타 스냅샷입니다.</strong> 이 로비의 승률이 아니고, 진행 중인 게임을 읽지 않습니다. 칸에 직접 올린 기물과
          아이템만 봅니다.
        </p>
        <p>
          조합 {COMPS.length}개는{" "}
          <a href={META_SOURCE.url} target="_blank" rel="noreferrer">
            {META_SOURCE.name} 팀 구성
          </a>
          을 {META_SOURCE.readOn} ({META_SOURCE.zone})에 읽은 것입니다. 평균 등수는 그 페이지의 집계이며, 이 판의 결과가 아닙니다.
        </p>
      </aside>

      <div className="stage">
        <section className="panel board-panel">
          <div className="panel-head">
            <h2>보드와 대기석</h2>
            <p className="muted">같은 챔피언은 한 칸만 둡니다. 성급으로 몇 성인지 표시합니다.</p>
          </div>
          <HexBoard board={draft.board} bench={draft.bench} onSlot={clickSlot} onRemove={removeSlot} />
          <div className="row-actions">
            <button type="button" onClick={loadExample}>
              예시 채우기
            </button>
            <button type="button" onClick={clearAll}>
              비우기
            </button>
          </div>
        </section>
        <section className="panel tray-panel">
          <ChampionTray armedId={armed} placed={placed} onArm={arm} />
        </section>
      </div>

      <ItemGrid counts={draft.items} onCycle={cycleItem} />

      <section className="panel">
        <div className="panel-head">
          <h2>추천 조합</h2>
          <p className="muted">
            겹치는 기물과 캐리 아이템만 점수로 둡니다. 골드, 경험치, 상점 확률, 골드 효율은 보지 않습니다.
            {roster.units.length === 0 ? " 보드가 비어 있으면 스냅샷 평균 등수 순입니다." : ""}
          </p>
        </div>
        <div className="comp-list">
          {ranked.map((row, index) => (
            <button
              key={row.comp.id}
              type="button"
              className={row.comp.id === selected?.id ? "comp-card is-on" : "comp-card"}
              onClick={() => setPinned(row.comp.id)}
            >
              <span className="comp-rank">{index + 1}</span>
              <span>
                <strong>{row.comp.name}</strong>
                <span className="comp-pattern">{patternLabel(row.comp.pattern)}</span>
              </span>
              <span className="comp-place">
                {row.comp.avgPlace.toFixed(2)}
                <small>평균 등수</small>
              </span>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <section className="panel">
          <div className="panel-head">
            <h2>레벨별 빌드업</h2>
            <div className="level-picks" role="group" aria-label="강조할 레벨">
              {[4, 5, 6, 7, 8].map((level) => (
                <button
                  key={level}
                  type="button"
                  className={draft.focusLevel === level ? "is-on" : ""}
                  aria-pressed={draft.focusLevel === level}
                  onClick={() => setDraft((current) => ({ ...current, focusLevel: level }))}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
          <BuildPlan comp={selected} focusLevel={draft.focusLevel} />
        </section>
      )}

      <footer className="foot">
        <p>
          출처{" "}
          <a href={META_SOURCE.url} target="_blank" rel="noreferrer">
            {META_SOURCE.url}
          </a>
          . 읽은 날 {META_SOURCE.readOn} ({META_SOURCE.zone}). 메타 스냅샷이며 이 로비의 승률이 아니고, 라이브 게임을 읽지 않습니다.
        </p>
      </footer>
    </div>
  );
}

function blank(count: number): (UnitInstance | null)[] {
  return Array.from({ length: count }, () => null);
}

function held(draft: Draft): { championId: string; stars: Star }[] {
  return [...draft.board, ...draft.bench].flatMap((unit) => (unit ? [{ championId: unit.championId, stars: unit.stars }] : []));
}

function placeOrCycle(draft: Draft, zone: Zone, index: number, armed: string | null, nextUid: () => string): Draft {
  const slots = (zone === "board" ? draft.board : draft.bench).slice();
  const current = slots[index];
  if (armed) {
    const board = draft.board.map((unit) => (unit?.championId === armed ? null : unit));
    const bench = draft.bench.map((unit) => (unit?.championId === armed ? null : unit));
    const target = (zone === "board" ? board : bench).slice();
    const previous = [...draft.board, ...draft.bench].find((unit) => unit?.championId === armed);
    target[index] = {
      uid: previous?.uid ?? nextUid(),
      championId: armed,
      stars: current?.championId === armed ? current.stars : (previous?.stars ?? 1),
    };
    return zone === "board" ? { ...draft, board: target, bench } : { ...draft, board, bench: target };
  }
  if (!current) return draft;
  const stars: Star = current.stars === 3 ? 1 : ((current.stars + 1) as Star);
  slots[index] = { ...current, stars };
  return zone === "board" ? { ...draft, board: slots } : { ...draft, bench: slots };
}
