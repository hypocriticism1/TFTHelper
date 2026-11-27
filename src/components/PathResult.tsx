import { champion } from "../data/champions.ts";
import { itemOf, recipeLabel } from "../data/items.ts";
import { WEIGHTS } from "../data/rules.ts";
import { formatAction, formatItemStatus, formatScore, formatTrait } from "../format.ts";
import type { SearchResult } from "../search/pathfinder.ts";
import type { Breakdown } from "../search/score.ts";
import { WeightTable } from "./RulesPanel.tsx";

type Props = {
  result: SearchResult;
  onFollow: (compId: string) => void;
};

export function PathResult({ result, onFollow }: Props) {
  const carry = champion(result.followed.carryId);
  const finalStep = result.steps.at(-1);
  const best = result.ranking[0];

  return (
    <section className="result" data-result aria-live="polite">
      <header className="result-head">
        <p className="eyebrow">근사 결과 · 승률 아님</p>
        <h2>
          추천 캐리 {carry.name} · {result.followed.name}
        </h2>
        <p>{result.followed.blurb}</p>
        <p className="muted">
          목표 {result.followed.targetLevel}레벨, 캐리 {result.followed.carryStars}성. 장착 칸은 정하지 않고 가방과의 겹침만
          봅니다.
        </p>
      </header>

      {result.forced && best && (
        <p className="warn">
          지금 기물 기준 1순위는 {best.comp.name}입니다. 아래 경로는 {result.followed.name}만 따라갑니다.
        </p>
      )}

      <div className="result-grid">
        <article className="panel">
          <h3>캐리 장비</h3>
          <ul className="plan-list">
            {result.itemPlan.map((row) => (
              <li key={row.itemId} className={`plan plan--${row.status}`}>
                <strong>{itemOf(row.itemId).name}</strong>
                <span className="muted">{recipeLabel(itemOf(row.itemId))}</span>
                <span>{formatItemStatus(row)}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="panel">
          <h3>마지막 보드의 근사 점수</h3>
          {finalStep ? <ScoreBars breakdown={finalStep.breakdown} /> : <p>경로가 없습니다.</p>}
          <p className="muted">레벨마다 점수가 오르내립니다. 경험치를 사는 골드는 골드 효율 칸에 넣지 않습니다.</p>
        </article>
      </div>

      <article className="panel">
        <h3>지금 기물로 본 후보</h3>
        <p className="muted">구매 없이 지금 보드와 대기석만 다시 배치한 점수입니다. 아래 경로의 마지막 점수와 다를 수 있습니다.</p>
        <ul className="rank-list">
          {result.ranking.map((rank, index) => {
            const active = rank.comp.id === result.followed.id;
            return (
              <li key={rank.comp.id} className={active ? "rank is-on" : "rank"}>
                <div>
                  <strong>
                    {index + 1}. {rank.comp.name}
                  </strong>
                  <span className="muted"> {formatScore(rank.breakdown.total)}점</span>
                  <p>{rank.comp.blurb}</p>
                </div>
                <button type="button" onClick={() => onFollow(rank.comp.id)} disabled={active}>
                  {active ? "이 경로를 보는 중" : "이 덱으로 경로 보기"}
                </button>
              </li>
            );
          })}
        </ul>
      </article>

      <div className="timeline">
        {result.steps.map((step) => (
          <article key={step.level} className="step" data-step={step.level}>
            <header className="step-head">
              <h3>레벨 {step.level}</h3>
              <p>
                근사 점수 {formatScore(step.score)} · 골드 {step.goldBefore} → {step.goldAfter}
              </p>
            </header>
            {step.note && <p className="warn">{step.note}</p>}
            <h4>보드</h4>
            <ul className="mini-board">
              {step.board.map((unit) => {
                const data = champion(unit.championId);
                const carry = unit.championId === result.followed.carryId;
                return (
                  <li key={unit.uid} className={carry ? `mini cost-${data.cost} is-carry` : `mini cost-${data.cost}`}>
                    <strong>{data.name}</strong>
                    <span>
                      {unit.stars}성 · {data.cost}코
                    </span>
                  </li>
                );
              })}
              {step.board.length === 0 && <li className="mini mini--empty">비어 있음</li>}
            </ul>
            <h4>대기석</h4>
            {step.bench.length === 0 ? (
              <p className="muted">대기석이 비어 있습니다.</p>
            ) : (
              <p>{step.bench.map((unit) => `${champion(unit.championId).name} ${unit.stars}성`).join(", ")}</p>
            )}
            <h4>특성</h4>
            {step.traits.length === 0 ? (
              <p className="muted">보드에 기물이 없습니다.</p>
            ) : (
              <ul className="trait-row">
                {step.traits.map((line) => (
                  <li key={line.traitId} className={`trait trait--${line.traitId}`}>
                    {formatTrait(line)}
                  </li>
                ))}
              </ul>
            )}
            <h4>행동</h4>
            {step.actions.length === 0 ? (
              <p>이 레벨에서 바꿀 행동이 없습니다.</p>
            ) : (
              <ul className="actions">
                {step.actions.map((action, index) => (
                  <li key={`${step.level}-${action.kind}-${index}`} className={`action action--${action.kind}`}>
                    {formatAction(action)}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>

      {result.notes.length > 0 && (
        <ul className="note-list">
          {result.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}

      <div className="panel">
        <h3>이 경로에 쓴 가중치</h3>
        <WeightTable />
        <p className="muted">
          특성 {WEIGHTS.trait} · 장비 {WEIGHTS.item} · 성급 {WEIGHTS.star} · 골드 {WEIGHTS.gold}. 합이 근사 점수이며 승률이
          아닙니다.
        </p>
      </div>
    </section>
  );
}

function ScoreBars({ breakdown }: { breakdown: Breakdown }) {
  const rows = [
    ["특성 구간", breakdown.trait, WEIGHTS.trait],
    ["캐리 장비 적합", breakdown.item, WEIGHTS.item],
    ["기물 성급", breakdown.star, WEIGHTS.star],
    ["골드 효율", breakdown.gold, WEIGHTS.gold],
  ] as const;
  return (
    <div className="bars">
      {rows.map(([label, value, max]) => (
        <div key={label} className="bar-row">
          <span>{label}</span>
          <span className="bar" aria-hidden="true">
            <span style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%` }} />
          </span>
          <span>
            {formatScore(value)} / {max}
          </span>
        </div>
      ))}
      <p className="score-total">
        근사 점수 <strong>{formatScore(breakdown.total)}</strong> / 100
      </p>
    </div>
  );
}
