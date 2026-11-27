import { useMemo, useState } from "react";
import { CHAMPIONS, champion } from "../data/champions.ts";
import { traitOf } from "../data/traits.ts";
import type { Star, UnitInstance, Zone } from "../data/types.ts";
import { BENCH_MAX, boardSize } from "../data/rules.ts";

type DraftUnits = {
  level: number;
  board: UnitInstance[];
  bench: UnitInstance[];
};

type Props = {
  draft: DraftUnits;
  onChange: (next: Pick<DraftUnits, "board" | "bench">) => void;
  nextUid: () => string;
};

export function UnitEditor({ draft, onChange, nextUid }: Props) {
  const [cost, setCost] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("karma");
  const [stars, setStars] = useState<Star>(1);
  const slots = boardSize(draft.level);
  const selected = champion(selectedId);

  const visible = useMemo(() => {
    const q = query.trim();
    return CHAMPIONS.filter((unit) => (cost === 0 || unit.cost === cost) && (q === "" || unit.name.includes(q)));
  }, [cost, query]);

  function add(zone: Zone) {
    const unit = { uid: nextUid(), championId: selected.id, stars };
    if (zone === "board") onChange({ board: [...draft.board, unit], bench: draft.bench });
    else onChange({ board: draft.board, bench: [...draft.bench, unit] });
  }

  function remove(uid: string) {
    onChange({
      board: draft.board.filter((unit) => unit.uid !== uid),
      bench: draft.bench.filter((unit) => unit.uid !== uid),
    });
  }

  function move(uid: string, zone: Zone) {
    const found = [...draft.board, ...draft.bench].find((unit) => unit.uid === uid);
    if (!found) return;
    const board = draft.board.filter((unit) => unit.uid !== uid);
    const bench = draft.bench.filter((unit) => unit.uid !== uid);
    if (zone === "board") onChange({ board: [...board, found], bench });
    else onChange({ board, bench: [...bench, found] });
  }

  return (
    <div className="stack">
      <ZoneList
        title="보드"
        hint={`이 레벨의 칸은 ${slots}개입니다. 같은 챔피언도 성급별로 따로 둡니다.`}
        units={draft.board}
        capacity={slots}
        emptyLabel="보드가 비어 있습니다."
        moveLabel="대기석으로"
        onMove={(uid) => move(uid, "bench")}
        onRemove={remove}
      />
      <ZoneList
        title="대기석"
        hint={`대기석은 최대 ${BENCH_MAX}칸으로 계산합니다.`}
        units={draft.bench}
        capacity={BENCH_MAX}
        emptyLabel="대기석이 비어 있습니다."
        moveLabel="보드로"
        onMove={(uid) => move(uid, "board")}
        onRemove={remove}
      />

      <div className="picker">
        <div className="picker-head">
          <h3>기물 추가</h3>
          <label className="search">
            <span className="sr-only">챔피언 검색</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="이름 검색" />
          </label>
        </div>
        <div className="filters" role="group" aria-label="코스트 필터">
          {[0, 1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              className={cost === value ? "chip is-on" : "chip"}
              aria-pressed={cost === value}
              onClick={() => setCost(value as 0 | 1 | 2 | 3 | 4 | 5)}
            >
              {value === 0 ? "전체" : `${value}코`}
            </button>
          ))}
        </div>
        <div className="pick-grid">
          {visible.map((unit) => (
            <button
              key={unit.id}
              type="button"
              className={`pick cost-${unit.cost}`}
              aria-pressed={unit.id === selected.id}
              onClick={() => setSelectedId(unit.id)}
            >
              <span>{unit.name}</span>
              <small>{unit.cost}코</small>
            </button>
          ))}
          {visible.length === 0 && <p className="muted">해당하는 챔피언이 없습니다.</p>}
        </div>
        <div className="picker-detail">
          <div>
            <strong className={`cost-${selected.cost}`}>{selected.name}</strong>
            <span className="muted"> {selected.cost}코스트</span>
            <div className="trait-row">
              {selected.traits.map((traitId) => (
                <span key={traitId} className={`trait trait--${traitId}`}>
                  {traitOf(traitId).name}
                </span>
              ))}
              {selected.extra.map((name) => (
                <span key={name} className="trait trait--extra" title="이 부분집합은 점수를 매기지 않습니다">
                  {name} · 점수 제외
                </span>
              ))}
            </div>
          </div>
          <div className="star-row" role="group" aria-label="성급">
            {([1, 2, 3] as const).map((value) => (
              <button
                key={value}
                type="button"
                className={stars === value ? "chip is-on" : "chip"}
                aria-pressed={stars === value}
                onClick={() => setStars(value)}
              >
                {value}성
              </button>
            ))}
          </div>
          <div className="row-actions">
            <button type="button" className="button button--gold" onClick={() => add("board")}>
              보드에 추가
            </button>
            <button type="button" className="button" onClick={() => add("bench")}>
              대기석에 추가
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ZoneList({
  title,
  hint,
  units,
  capacity,
  emptyLabel,
  moveLabel,
  onMove,
  onRemove,
}: {
  title: string;
  hint: string;
  units: UnitInstance[];
  capacity: number;
  emptyLabel: string;
  moveLabel: string;
  onMove: (uid: string) => void;
  onRemove: (uid: string) => void;
}) {
  const overflow = units.length > capacity;
  return (
    <section className="zone" aria-label={title}>
      <div className="zone-head">
        <h3>
          {title} <span className="count">{units.length}/{capacity}</span>
        </h3>
        <p className="muted">{hint}</p>
      </div>
      {overflow && (
        <p className="warn" role="status">
          {capacity}칸을 넘겼습니다. 경로를 찾으면 넘치는 기물을 옮기거나 팝니다. 입력은 지우지 않습니다.
        </p>
      )}
      {units.length === 0 ? (
        <p className="empty">{emptyLabel}</p>
      ) : (
        <ul className="unit-list">
          {units.map((unit, index) => {
            const data = champion(unit.championId);
            const over = index >= capacity;
            return (
              <li key={unit.uid} className={over ? `unit cost-${data.cost} is-over` : `unit cost-${data.cost}`}>
                <div>
                  <strong>{data.name}</strong>
                  <span className="unit-star">{unit.stars}성</span>
                  <span className="muted">{data.cost}코</span>
                </div>
                <div className="trait-row">
                  {data.traits.map((traitId) => (
                    <span key={traitId} className={`trait trait--${traitId}`}>
                      {traitOf(traitId).name}
                    </span>
                  ))}
                </div>
                <div className="row-actions">
                  <button type="button" onClick={() => onMove(unit.uid)}>
                    {moveLabel}
                  </button>
                  <button type="button" onClick={() => onRemove(unit.uid)}>
                    빼기
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
