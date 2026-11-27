import { useRef, useState } from "react";
import { ItemBag } from "./components/ItemBag.tsx";
import { PathResult } from "./components/PathResult.tsx";
import { RulesPanel, WeightTable } from "./components/RulesPanel.tsx";
import { UnitEditor } from "./components/UnitEditor.tsx";
import type { UnitInstance } from "./data/types.ts";
import { boardSize, interestOf, parseStage } from "./data/rules.ts";
import { search, type SearchResult } from "./search/pathfinder.ts";

type Draft = {
  level: number;
  stage: string;
  gold: number;
  board: UnitInstance[];
  bench: UnitInstance[];
  items: Record<string, number>;
};

const INITIAL: Draft = {
  level: 6,
  stage: "3-2",
  gold: 20,
  board: [],
  bench: [],
  items: {},
};

export function App() {
  const [draft, setDraft] = useState<Draft>(INITIAL);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const seq = useRef(0);
  const resultRef = useRef<HTMLDivElement>(null);
  const stage = parseStage(draft.stage);
  const interest = interestOf(draft.gold);

  function nextUid() {
    seq.current += 1;
    return `u${seq.current}`;
  }

  function update(patch: Partial<Draft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setResult(null);
    setError(null);
  }

  function run(forceCompId?: string) {
    const parsed = parseStage(draft.stage);
    if (!parsed) {
      setError("스테이지는 3-2처럼, 1에서 7 사이 숫자로 입력합니다.");
      setResult(null);
      return;
    }
    const found = search(
      {
        level: draft.level,
        gold: draft.gold,
        stage: parsed,
        board: draft.board,
        bench: draft.bench,
        items: draft.items,
      },
      forceCompId,
    );
    setResult(found);
    setError(null);
    window.setTimeout(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      resultRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, 30);
  }

  function loadExample() {
    seq.current = 100;
    const make = (championId: string, stars: 1 | 2 | 3): UnitInstance => {
      seq.current += 1;
      return { uid: `e${seq.current}`, championId, stars };
    };
    update({
      level: 6,
      stage: "3-2",
      gold: 46,
      board: [
        make("karma", 2),
        make("yorick", 1),
        make("yunara", 1),
        make("veigar", 1),
        make("leblanc", 1),
        make("ornn", 1),
      ],
      bench: [make("masteryi", 1)],
      items: { rod: 3, tear: 1, glove: 1 },
    });
  }

  function clearUnits() {
    update({ board: [], bench: [], items: {} });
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
        <p className="set-chip">세트 18 신비의 숲 · 기물 24 · 특성 8</p>
      </header>

      <aside className="notice" aria-label="안내">
        <p>
          <strong>근사 결과입니다.</strong> 아래 가중치로 계산한 점수이며, 승률이나 전투력, 모든 경우를 뒤진 최적을 뜻하지
          않습니다.
        </p>
        <p>
          경기 중 현재 보드와 아이템을 보고 추천하는 기능은{" "}
          <a href="https://developer.riotgames.com/docs/tft" target="_blank" rel="noreferrer">
            Riot Games TFT 개발자 정책
          </a>
          과 충돌할 수 있습니다. 이 앱은 라이브 게임을 읽지 않습니다. 칸에 직접 넣은 값만 사용합니다.
        </p>
      </aside>

      <section className="panel meta">
        <div className="meta-grid">
          <div>
            <span className="field-label" id="level-label">
              레벨
            </span>
            <div className="stepper" role="group" aria-labelledby="level-label">
              <button type="button" onClick={() => update({ level: Math.max(1, draft.level - 1) })} aria-label="레벨 낮추기">
                −
              </button>
              <strong>{draft.level}</strong>
              <button type="button" onClick={() => update({ level: Math.min(10, draft.level + 1) })} aria-label="레벨 높이기">
                +
              </button>
            </div>
            <p className="muted">보드 {boardSize(draft.level)}칸</p>
          </div>
          <label>
            <span className="field-label">스테이지</span>
            <input
              value={draft.stage}
              onChange={(event) => update({ stage: event.target.value })}
              inputMode="text"
              placeholder="3-2"
              aria-invalid={draft.stage.trim() !== "" && !stage}
              autoComplete="off"
            />
          </label>
          <div>
            <label htmlFor="gold">
              <span className="field-label">골드</span>
            </label>
            <div className="gold-line">
              <button type="button" onClick={() => update({ gold: Math.max(0, draft.gold - 1) })} aria-label="골드 1 감소">
                −
              </button>
              <input
                id="gold"
                inputMode="numeric"
                value={draft.gold}
                onChange={(event) => {
                  const parsed = Number(event.target.value.replace(/[^\d]/g, ""));
                  update({ gold: Number.isFinite(parsed) ? Math.min(999, parsed) : 0 });
                }}
              />
              <button type="button" onClick={() => update({ gold: Math.min(999, draft.gold + 1) })} aria-label="골드 1 증가">
                +
              </button>
              <button type="button" onClick={() => update({ gold: Math.min(999, draft.gold + 10) })}>
                +10
              </button>
            </div>
            <p className="muted">이자 안내 {interest}골드. 경로 골드에는 이자를 더하지 않습니다.</p>
          </div>
        </div>
        <div className="row-actions">
          <button type="button" onClick={loadExample}>
            예시 채우기
          </button>
          <button type="button" onClick={clearUnits}>
            기물·아이템 비우기
          </button>
        </div>
      </section>

      <div className="work">
        <section className="panel">
          <div className="panel-head">
            <h2>보드와 대기석</h2>
            <p className="muted">같은 챔피언의 1성, 2성, 3성을 각각 넣을 수 있습니다.</p>
          </div>
          <UnitEditor
            draft={draft}
            nextUid={nextUid}
            onChange={(zones) => update(zones)}
          />
        </section>
        <ItemBag items={draft.items} onChange={(items) => update({ items })} />
      </div>

      <section className="panel weights-preview">
        <h2>점수 가중치</h2>
        <WeightTable />
        <p className="muted">합 100. 이 숫자로 나눈 근사 점수이며 승률이 아닙니다.</p>
      </section>

      <RulesPanel />

      <div className="find-bar">
        <button type="button" className="button button--gold button--find" onClick={() => run()}>
          빌드업 경로 찾기
        </button>
        {error && (
          <p className="warn" role="alert">
            {error}
          </p>
        )}
      </div>

      <div ref={resultRef}>{result && <PathResult result={result} onFollow={(compId) => run(compId)} />}</div>

      <footer className="foot">
        <p>
          챔피언·아이템 부분집합과 가중치는 이 로컬 실험용으로 적어 둔 것이며, 외부에서 수집하거나 확인한 날짜는 없습니다.
          기물 24명과 특성 8개뿐이고, 세트 전체 데이터베이스가 아닙니다. 계정이 없습니다.
        </p>
      </footer>
    </div>
  );
}
