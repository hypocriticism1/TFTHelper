import { useMemo, useState, useSyncExternalStore } from "react";
import { ChampionTray } from "./components/ChampionTray.tsx";
import { DeckView } from "./components/DeckView.tsx";
import { StoredPaths } from "./components/StoredPaths.tsx";
import { HexBoard, ItemTray } from "./components/HexBoard.tsx";
import { emblemGapLine } from "./data/emblems.ts";
import { comps, currentGuide, guideId, items, selectGuide, seasons, subscribeGuide } from "./data/guide.ts";
import "./data/seasons/index.ts";
import type { StageId, Star, UnitInstance, Zone } from "./data/types.ts";
import { rankComps, type RankedComp } from "./search/recommend.ts";

const BOARD_SLOTS = 28;
const BENCH_SLOTS = 9;
const ITEM_SLOTS = 20;

const STAGES: readonly StageId[] = ["2-1", "3-2", "4-1", "4-2", "5-1"];

type Draft = {
  board: (UnitInstance | null)[];
  bench: (UnitInstance | null)[];
  itemSlots: (string | null)[];
  stage: StageId;
};

const INITIAL: Draft = {
  board: blank(BOARD_SLOTS),
  bench: blank(BENCH_SLOTS),
  itemSlots: blankItems(),
  stage: "2-1",
};

type Built = {
  ranked: RankedComp[];
  boardUnits: { championId: string; stars: Star }[];
  benchUnits: { championId: string; stars: Star }[];
  ownedUnits: { championId: string; stars: Star }[];
  ownedIds: string[];
  boardCount: number;
  items: Record<string, number>;
  stage: StageId;
};

export function App() {
  const seasonId = useSyncExternalStore(subscribeGuide, guideId, guideId);
  const guide = currentGuide();
  const [draft, setDraft] = useState<Draft>(INITIAL);
  const [armed, setArmed] = useState<string | null>(null);
  const [seq, setSeq] = useState(0);
  const [built, setBuilt] = useState<Built | null>(null);
  const [picked, setPicked] = useState<string | null>(null);

  const placed = useMemo(() => new Set(held(draft).map((unit) => unit.championId)), [draft]);

  function touch(next: Draft) {
    setDraft(next);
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

  function addItem(id: string) {
    const index = draft.itemSlots.indexOf(null);
    if (index < 0) return;
    const itemSlots = draft.itemSlots.slice();
    itemSlots[index] = id;
    touch({ ...draft, itemSlots });
  }

  function removeItem(index: number) {
    const itemSlots = draft.itemSlots.slice();
    itemSlots[index] = null;
    touch({ ...draft, itemSlots });
  }

  function pickSeason(id: string) {
    if (id === seasonId) return;
    selectGuide(id);
    setArmed(null);
    setBuilt(null);
    setPicked(null);
    setDraft(INITIAL);
  }

  function loadExample() {
    const comp = comps().find((entry) => entry.pattern === "reroll") ?? comps()[0];
    if (!comp) return;
    const ids = [comp.carryId, ...comp.threeStar.filter((id) => id !== comp.carryId)].slice(0, 4);
    const board = blank(BOARD_SLOTS);
    ids.forEach((id, index) => {
      board[index] = { uid: `ex${index + 1}`, championId: id, stars: 2 };
    });
    const itemSlots = blankItems();
    const recipe = items().find((item) => item.id === comp.carryItems[0])?.recipe;
    if (recipe) {
      itemSlots[0] = recipe[0];
      itemSlots[1] = recipe[1];
    }
    setSeq(ids.length);
    setArmed(null);
    setDraft({ board, bench: blank(BENCH_SLOTS), itemSlots, stage: draft.stage });
  }

  function clearAll() {
    setArmed(null);
    setBuilt(null);
    setDraft(INITIAL);
  }

  function build() {
    const boardUnits = draft.board.flatMap((unit) => (unit ? [{ championId: unit.championId, stars: unit.stars }] : []));
    const benchUnits = draft.bench.flatMap((unit) => (unit ? [{ championId: unit.championId, stars: unit.stars }] : []));
    const ownedUnits = [...boardUnits, ...benchUnits];
    const boardCount = boardUnits.length;
    const items = itemCounts(draft.itemSlots);
    const ranked = rankComps({ units: ownedUnits, items, stage: draft.stage, boardCount }).slice(0, 10);
    setPicked(ranked[0]?.comp.id ?? null);
    setBuilt({
      ranked,
      boardUnits,
      benchUnits,
      ownedUnits,
      ownedIds: ownedUnits.map((unit) => unit.championId),
      boardCount,
      items,
      stage: draft.stage,
    });
  }

  const selected = built?.ranked.find((row) => row.comp.id === picked) ?? built?.ranked[0] ?? null;
  const gap = built ? emblemGapLine(built.items) : "";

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
        <div className="season-picker" role="group" aria-label="시즌">
          {seasons().map((entry) => (
            <button
              key={entry.id}
              type="button"
              className={entry.id === seasonId ? "is-on" : ""}
              aria-pressed={entry.id === seasonId}
              onClick={() => pickSeason(entry.id)}
            >
              {entry.source.setLabel}
            </button>
          ))}
        </div>
      </header>

      <aside className="notice" aria-label="안내">
        <p>
          <strong>메타 스냅샷입니다.</strong> 이 로비의 승률이 아니고, 진행 중인 게임을 읽지 않습니다. 칸에 직접 올린 기물과
          아이템만 봅니다.
        </p>
        <p>
          {guide.source.setLabel} 조합 {guide.comps.length}개는{" "}
          <a href={guide.source.url} target="_blank" rel="noreferrer">
            {guide.source.name} 팀 구성
          </a>
          에서 읽었습니다. 패치 {guide.source.patch}, {guide.source.readOn} ({guide.source.zone}). 평균 등수는 그 페이지의 집계이며, 이 판의 결과가 아닙니다.
        </p>
      </aside>

      <StoredPaths />

      <div className="stage">
        <section className="panel board-panel">
          <div className="panel-head">
            <h2>보드와 대기석</h2>
            <div className="cost-tabs" role="group" aria-label="현재 스테이지">
              {STAGES.map((stage) => (
                <button
                  key={stage}
                  type="button"
                  className={draft.stage === stage ? "is-on" : ""}
                  aria-pressed={draft.stage === stage}
                  onClick={() => touch({ ...draft, stage })}
                >
                  {stage}
                </button>
              ))}
            </div>
          </div>
          <p className="muted">같은 챔피언을 다시 두면 한 장이 더 올라갑니다. 추천은 빌드업 만들기를 누를 때만 계산합니다.</p>
          <HexBoard board={draft.board} bench={draft.bench} onSlot={clickSlot} onRemove={removeSlot} />
          <ItemTray slots={draft.itemSlots} onRemove={removeItem} />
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
          <ChampionTray armedId={armed} placed={placed} onArm={arm} onAddItem={addItem} />
        </section>
      </div>

      <div className="row-actions build-action">
        <button type="button" onClick={build}>
          빌드업 만들기
        </button>
      </div>

      {built && selected && (
        <section className="results" aria-label="추천 조합">
          <h2>추천 조합</h2>
          {gap && <p className="muted">{gap}</p>}
          <div className="comp-names" role="listbox" aria-label="상위 10개 조합">
            {built.ranked.map((row, index) => (
              <button
                key={row.comp.id}
                type="button"
                role="option"
                className={row.comp.id === selected.comp.id ? "comp-name is-on" : "comp-name"}
                aria-selected={row.comp.id === selected.comp.id}
                onClick={() => setPicked(row.comp.id)}
              >
                <span className="comp-rank">{index + 1}</span>
                {row.comp.name}
                <small>{row.comp.avgPlace.toFixed(2)}</small>
              </button>
            ))}
          </div>
          <section className="panel deck-panel">
            <DeckView
              comp={selected.comp}
              boardUnits={built.boardUnits}
              benchUnits={built.benchUnits}
              ownedIds={built.ownedIds}
              ownedUnits={built.ownedUnits}
              boardCount={built.boardCount}
              itemCounts={built.items}
              stage={built.stage}
            />
          </section>
        </section>
      )}

      <footer className="foot">
        <p>
          {guide.source.setLabel} 출처{" "}
          <a href={guide.source.url} target="_blank" rel="noreferrer">
            {guide.source.url}
          </a>
          {guide.source.compFeed ? (
            <>
              {" "}
              · 피드{" "}
              <a href={guide.source.compFeed} target="_blank" rel="noreferrer">
                {guide.source.compFeed}
              </a>
            </>
          ) : null}
          {guide.source.names ? (
            <>
              {" "}
              · 이름{" "}
              <a href={guide.source.names} target="_blank" rel="noreferrer">
                {guide.source.names}
              </a>
            </>
          ) : null}
          . 읽은 날 {guide.source.readOn} ({guide.source.zone}). 메타 스냅샷이며 이 로비의 승률이 아니고, 라이브 게임을 읽지 않습니다.
        </p>
      </footer>
    </div>
  );
}

function blank(count: number): (UnitInstance | null)[] {
  return Array.from({ length: count }, () => null);
}

function blankItems(): (string | null)[] {
  return Array.from({ length: ITEM_SLOTS }, () => null);
}

function itemCounts(slots: readonly (string | null)[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const id of slots) {
    if (!id) continue;
    counts[id] = (counts[id] ?? 0) + 1;
  }
  return counts;
}

function held(draft: Draft): { championId: string; stars: Star }[] {
  return [...draft.board, ...draft.bench].flatMap((unit) => (unit ? [{ championId: unit.championId, stars: unit.stars }] : []));
}

function placeOrCycle(draft: Draft, zone: Zone, index: number, armed: string | null, nextUid: () => string): Draft {
  const slots = (zone === "board" ? draft.board : draft.bench).slice();
  const current = slots[index];
  if (armed) {
    if (current) return draft;
    slots[index] = { uid: nextUid(), championId: armed, stars: 1 };
    return zone === "board" ? { ...draft, board: slots } : { ...draft, bench: slots };
  }
  if (!current) return draft;
  const stars: Star = current.stars === 3 ? 1 : ((current.stars + 1) as Star);
  slots[index] = { ...current, stars };
  return zone === "board" ? { ...draft, board: slots } : { ...draft, bench: slots };
}
