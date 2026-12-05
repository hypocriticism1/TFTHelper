import { useSyncExternalStore } from "react";
import { GUIDE_READ, ODDS_READ, ODDS_SOURCES, OMITTED } from "../data/published.ts";
import { MATCHED_PATH } from "../data/matchedPath.ts";
import { MATCHED_PATH_19 } from "../data/matchedPath19.ts";
import { STORED_PATHS } from "../data/storedPaths.ts";
import { STORED_PATHS_19 } from "../data/storedPaths19.ts";
import type { BuildPath, MatchedPath, UnlockStep } from "../search/buildupSim.ts";
import { champion, comps, guideId, itemOf, subscribeGuide } from "../data/guide.ts";
import type { Comp } from "../data/types.ts";
import { carryFallbackIds, knownItemName, storedTankItems, tankItemUnit } from "../search/gear.ts";
import { HOLDOUT_TRIALS } from "../data/holdoutCards.ts";
import { Playbook } from "./Playbook.tsx";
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

/** Korean finish line for the stored deck. Names only items the comp already stores. */
function itemFinishLine(comp: Comp): string {
  const carry = carryFallbackIds(comp).length
    ? "캐리는 공개된 핵심 아이템 3개를 맞춘다. 핵심을 못 구하면 그 기물 표의 다음 완성 아이템으로 빈 칸을 채운다."
    : "캐리는 공개된 핵심 아이템 3개를 맞춘다. 이 캐리의 다음 완성 아이템은 표에 없다.";
  const wanted = storedTankItems(comp);
  const tankUnit = tankItemUnit(comp);
  if (wanted.length === 0 || !tankUnit) return `${carry} 이 조합의 탱커 아이템은 데이터에 없다.`;
  const names = wanted.map((id) => knownItemName(id)).join(", ");
  return `${carry} 탱커는 ${champion(tankUnit).name}에게 ${names}.`;
}

export function StoredPaths() {
  const seasonId = useSyncExternalStore(subscribeGuide, guideId, guideId);
  const paths: readonly BuildPath[] | null = seasonId === "18" ? STORED_PATHS : seasonId === "19" ? STORED_PATHS_19 : null;
  if (!paths) return null;
  const policy = paths[0]?.policy ?? "";
  const compIds = [...new Set(paths.map((path) => path.compId))];
  const readOn = seasonId === "19" ? (paths[0]?.guide.readOn ?? GUIDE_READ.readOn) : GUIDE_READ.readOn;

  return (
    <section className="panel stored" aria-label="저장된 빌드업">
      <h2>저장된 빌드업</h2>
      <p>
        {seasonId === "19"
          ? "세트 19에서 같은 8인 보드의 마무리 단계가 공개된 조합입니다. 해금 기물은 조건을 채운 뒤 그 비용의 상점에 들어오고, 다음 상점의 가장 오른쪽 칸에 1장이 뜹니다. 게임 수와 평균 등수는 그 8인 보드의 표이고, "
          : "200게임 이상인 세트 18 보드 중 평균 등수가 가장 좋은 조합입니다. "}
        가이드를 읽은 날은 {readOn} ({GUIDE_READ.zone})이고, 같은 {paths[0]?.trials ?? 0}판에서 기물과 아이템을 따로 센다. 기물은 그 단계의 레벨,
        핵심 기물, 골드, 별이다. 아이템은 그 기물을 맞춘 판 중에서 캐리 핵심 3개(없으면 그 기물 표의 다음 완성 아이템)와 저장된 탱커 아이템까지
        맞은 판이다. 레벨마다 미리 정한 보드 하나가 아니라, 특성이 켜지고 피해와 수비가 있는 강한 보드면 통과입니다. 최종 덱은 가이드 단계가 남은
        저장 조합 중에서, 그때 가진 완성 아이템이 캐리와 탱커 아이템에 가장 많이 맞는 조합입니다. 아래 각 조합의 두 수는 그 조합만 고정했을 때입니다.
      </p>
      <p className="muted">{policy}</p>
      <MatchedReach path={seasonId === "19" ? MATCHED_PATH_19 : MATCHED_PATH} />
      {compIds.map((compId) => {
        const pathsForComp = paths.filter((path) => path.compId === compId);
        const head = pathsForComp[0];
        const comp = comps().find((row) => row.id === compId);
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
            <p>
              <a href={head.guide.url} target="_blank" rel="noreferrer">
                {head.guide.text}
              </a>
            </p>
            {comp ? <p className="muted">{itemFinishLine(comp)}</p> : null}
            {comp ? (
              <Playbook
                comp={comp}
                note={`이 글은 시뮬레이터 규칙에서 만든다. 아래 퍼센트는 저장된 ${head.trials}판 재현이고, 공략의 완성률은 홀드아웃 ${HOLDOUT_TRIALS}판이다.`}
              />
            ) : null}
            {pathsForComp.map((path) => (
              <div key={path.pathId} className="stored-path">
                <h4>이 덱만 고정</h4>
                <div className="stored-gates">
                  <p className="stored-odds">
                    기물 {percent(path.unitHits, path.trials)}
                    <small>
                      {path.unitHits}/{path.trials} · 레벨, 핵심 기물, 골드, 별
                    </small>
                  </p>
                  <p className="stored-odds">
                    아이템 {percent(path.itemHits, path.trials)}
                    <small>
                      {path.itemHits}/{path.trials} · 기물을 맞춘 판 중 캐리 핵심 3개(없으면 표의 다음 완성 아이템)와 저장된 탱커 아이템
                    </small>
                  </p>
                </div>
                <p>{path.summary}</p>
                {(path.unlocks ?? []).length > 0 ? <UnlockList steps={path.unlocks ?? []} trials={path.trials} /> : null}
                <ol className="route">
                  {path.milestones.map((step) => (
                    <li key={step.stage}>
                      <div className="route-stage">{step.title}</div>
                      <p className="muted">{step.note}</p>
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
                      {step.units.length === 0 ? (
                        <p className="muted">이 400판에서 이 칸을 통과한 예시 보드가 없다.</p>
                      ) : (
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
                      )}
                      {step.units.length === 0 ? null : step.itemIds.length > 0 ? (
                        step.itemIds.map((id) => <ItemLine key={id} id={id} />)
                      ) : (
                        <p className="muted">이 예시에 올라간 완성 아이템 없음</p>
                      )}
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

function MatchedReach({ path }: { path: MatchedPath }) {
  return (
    <article className="stored-comp">
      <div className="stored-path">
        <h4>
          {path.label} · 최종까지 {percent(path.hits, path.trials)}
          <small>
            {path.hits}/{path.trials}
          </small>
        </h4>
        <p>{path.summary}</p>
        <p className="muted">{path.decks.map((row) => `${row.compName} ${row.hits}/${path.trials}`).join(" · ")}</p>
        {path.example ? (
          <>
            <p>
              <a href={path.example.url} target="_blank" rel="noreferrer">
                {path.example.compName} · {path.example.text}
              </a>
            </p>
            <p className="muted">
              강도 {path.example.strength.toFixed(1)} · 피해 {path.example.damage.toFixed(1)} · 수비 {path.example.tank.toFixed(1)} · 특성{" "}
              {path.example.breakpoints}
            </p>
            <div className="route-units">
              {path.example.units.map((unit) => {
                const champ = champion(unit.championId);
                return (
                  <div key={unit.championId} className="deck-unit">
                    <div className={`slot slot--hex cost-${champ.cost}`}>
                      <span className="slot-face" style={{ ["--cost" as string]: costColor(champ.cost) }}>
                        <span className="slot-art">
                          <Portrait src={champ.icon} alt={champ.name} />
                        </span>
                        <Pips stars={starsOf(unit.copies)} />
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
            {path.example.itemIds.length > 0 ? (
              path.example.itemIds.map((id) => <ItemLine key={id} id={id} />)
            ) : (
              <p className="muted">이 예시에 올라간 완성 아이템 없음</p>
            )}
          </>
        ) : (
          <p className="muted">이 {path.trials}판에서 아이템까지 끝난 저장 덱이 없다.</p>
        )}
      </div>
    </article>
  );
}

function UnlockList({ steps, trials }: { steps: readonly UnlockStep[]; trials: number }) {
  return (
    <div>
      <h4>해금</h4>
      <ul className="route">
        {steps.map((step) => {
          const champ = champion(step.championId);
          return (
            <li key={step.championId}>
              <div className="route-stage">{champ.name}</div>
              <p>{step.text}</p>
              <p className="muted">{step.english}</p>
              {step.levelText ? <p className="muted">{step.levelText}</p> : null}
              <p className="muted">
                <a href={step.textUrl} target="_blank" rel="noreferrer">
                  한국어 문장
                </a>
                {" · "}
                <a href={step.englishUrl} target="_blank" rel="noreferrer">
                  영어 문장
                </a>
                {" · "}
                {step.readOn}
              </p>
              <p className="stored-odds">
                {step.hits == null ? "이 400판에 넣지 않음" : percent(step.hits, trials)}
                {step.hits == null ? null : (
                  <small>
                    {step.hits}/{trials}
                  </small>
                )}
              </p>
              <p className="muted">{step.note}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function costColor(cost: number): string {
  if (cost === 1) return "#8b95a1";
  if (cost === 2) return "#1fa85a";
  if (cost === 3) return "#3d8bfd";
  if (cost === 4) return "#c15cff";
  return "#f0b429";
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
