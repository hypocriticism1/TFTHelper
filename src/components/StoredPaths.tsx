import { useSyncExternalStore } from "react";
import { ODDS_READ, ODDS_SOURCES, OMITTED } from "../data/published.ts";
import { STORED_PATHS } from "../data/storedPaths.ts";
import { champion, guideId, itemOf, subscribeGuide } from "../data/guide.ts";
import { Pips } from "./Pips.tsx";
import { Portrait } from "./Portrait.tsx";

function percent(hits: number, trials: number): string {
  if (trials <= 0) return "0%";
  return `${Math.round((100 * hits) / trials)}%`;
}

function starsOf(copies: number): 1 | 2 | 3 {
  if (copies >= 9) return 3;
  if (copies >= 3) return 2;
  return 1;
}

export function StoredPaths() {
  const seasonId = useSyncExternalStore(subscribeGuide, guideId, guideId);
  if (seasonId !== "18") return null;
  const policy = STORED_PATHS[0]?.policy ?? "";
  const compIds = [...new Set(STORED_PATHS.map((path) => path.compId))];

  return (
    <section className="panel stored" aria-label="저장된 빌드업">
      <h2>저장된 빌드업</h2>
      <p>
        200게임 이상인 세트 18 보드 중 평균 등수가 가장 좋은 조합입니다. 중간 보드를 미리 정해 두고, 그 보드를 목표로 상점을 {STORED_PATHS[0]?.trials ?? 0}판 굴린 도달
        비율입니다. 지금 올려 둔 기물에서 최종 덱을 다시 찾지 않습니다.
      </p>
      <p className="muted">{policy}</p>
      {compIds.map((compId) => {
        const paths = STORED_PATHS.filter((path) => path.compId === compId);
        const head = paths[0];
        if (!head) return null;
        return (
          <article key={compId} className="stored-comp">
            <div className="plan-head">
              <h3>{head.compName}</h3>
              <p className="comp-place">
                {head.avgPlace.toFixed(2)}
                <small>{head.games}게임</small>
              </p>
            </div>
            {paths.map((path) => (
              <div key={path.pathId} className="stored-path">
                <h4>
                  {path.label} · 최종까지 {percent(path.chainHits, path.trials)}
                  <small>
                    {path.chainHits}/{path.trials}
                  </small>
                </h4>
                <p>{path.summary}</p>
                <ul className="stored-augments">
                  {path.augments.map((augment) => (
                    <li key={augment.stage}>
                      {augment.stage} {augment.name} · {augment.effect}
                    </li>
                  ))}
                </ul>
                <ol className="route">
                  {path.milestones.map((step) => (
                    <li key={step.stage}>
                      <div className="route-stage">{step.title}</div>
                      <p className="stored-odds">
                        {percent(step.hits, path.trials)}
                        <small>
                          {step.hits}/{path.trials}
                          {step.priorHits !== path.trials ? ` · 앞 칸 통과 ${percent(step.hitsGivenPrior, step.priorHits)}` : ""}
                        </small>
                      </p>
                      <p className="muted">
                        강도 {step.strength.toFixed(1)} · 피해 {step.damage.toFixed(1)} · 수비 {step.tank.toFixed(1)} · 특성 {step.breakpoints}
                      </p>
                      <div className="route-units">
                        {step.units.map((unit) => {
                          const champ = champion(unit.championId);
                          const stars = starsOf(unit.copies);
                          return (
                            <div key={unit.championId} className="deck-unit">
                              <div className={`slot slot--hex cost-${champ.cost}`}>
                                <span className="slot-face" style={{ ["--cost" as string]: costColor(champ.cost) }}>
                                  <span className="slot-art">
                                    <Portrait src={champ.icon} alt={champ.name} />
                                  </span>
                                  <Pips stars={stars} />
                                </span>
                              </div>
                              <span className="stored-name">
                                {champ.name}
                                {unit.temporary ? " · 임시" : ""}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      {step.goalItemId ? <ItemLine id={step.goalItemId} /> : <p className="muted">{itemText(step.itemRule)}</p>}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </article>
        );
      })}
      <details>
        <summary>
          확률표 · {ODDS_READ.readOn} ({ODDS_READ.zone})
        </summary>
        <ul>
          {ODDS_SOURCES.map((source) => (
            <li key={source.id}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.name}
              </a>
              . {source.note}
            </li>
          ))}
        </ul>
        <p>표가 없어 넣지 않은 것</p>
        <ul>
          {OMITTED.map((row) => (
            <li key={row.id}>{row.name}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}

function costColor(cost: number): string {
  if (cost === 1) return "#8b95a1";
  if (cost === 2) return "#1fa85a";
  if (cost === 3) return "#3d8bfd";
  if (cost === 4) return "#c15cff";
  return "#f0b429";
}

function itemText(rule: string): string {
  if (rule === "any") return "재료나 완성 아이템이 하나 붙어 있어야 한다";
  if (rule === "comp") return "캐리·탱커 완성 아이템이 하나 있어야 한다";
  return "아이템 조건 없음";
}

function ItemLine({ id }: { id: string }) {
  const item = itemOf(id);
  return (
    <p className="stored-item">
      <Portrait src={item.icon} alt={item.name} size={28} />
      {item.name}
    </p>
  );
}
