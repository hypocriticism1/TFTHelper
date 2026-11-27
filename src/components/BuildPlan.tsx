import { champion, itemOf } from "../data/catalog.ts";
import type { Comp } from "../data/types.ts";
import { buildPlan, patternLabel, type LevelStep } from "../search/plan.ts";
import { Portrait } from "./Portrait.tsx";

export function BuildPlan({ comp, focusLevel }: { comp: Comp; focusLevel: number }) {
  const steps = buildPlan(comp);
  return (
    <div className="plan">
      <div className="plan-head">
        <h3>{comp.name}</h3>
        <p className="pattern">{patternLabel(comp.pattern)}</p>
        <p className="muted">
          평균 등수 {comp.avgPlace.toFixed(2)} · {comp.games.toLocaleString("ko-KR")}게임. 이 숫자는 스냅샷의 평균 등수입니다. 이 로비의 승률이 아닙니다.
        </p>
      </div>
      <ol className="steps">
        {steps.map((step) => (
          <li key={step.level} className={step.level === focusLevel ? "step is-focus" : "step"}>
            <div className="step-title">
              <strong>레벨 {step.level}</strong>
              <span>{stepNote(comp, step)}</span>
            </div>
            {step.sells.length > 0 && (
              <p className="sells">이 레벨에 팜: {step.sells.map((id) => champion(id).name).join(", ")}</p>
            )}
            <ul className="step-units">
              {step.units.map((unit) => {
                const champ = champion(unit.championId);
                const gear = step.items.find((row) => row.championId === unit.championId);
                return (
                  <li key={unit.championId} className={unit.temporary ? "is-temp" : ""}>
                    <span className="mini-art" style={{ ["--cost" as string]: costColor(champ.cost) }}>
                      <Portrait src={champ.icon} alt={champ.name} />
                    </span>
                    <span className="step-copy">
                      <span className="step-name">
                        {champ.name} {unit.stars}성
                        {unit.championId === comp.carryId ? " · 캐리" : ""}
                        {unit.temporary ? " · 임시" : ""}
                      </span>
                      {gear && (
                        <span className="step-items">
                          {gear.itemIds.map((id) => (
                            <span key={id} className="mini-item" title={itemOf(id).name}>
                              <Portrait src={itemOf(id).icon} alt={itemOf(id).name} />
                              <span>{itemOf(id).name}</span>
                            </span>
                          ))}
                        </span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

function stepNote(comp: Comp, step: LevelStep): string {
  if (comp.pattern === "reroll" && step.level < comp.spikeLevel) {
    return "3성으로 모을 코어를 처음부터 들고 갑니다. 임시 기물은 칸만 채웁니다.";
  }
  if (comp.pattern === "reroll" && step.level === comp.spikeLevel) {
    return "3성 타이밍입니다. 임시 기물을 팔고 코어를 3성으로 둡니다.";
  }
  if (comp.pattern === "item-holder" && step.level < comp.spikeLevel) {
    return "임시 기물이 캐리 장비를 들고 있습니다.";
  }
  if (comp.pattern === "item-holder" && step.level === comp.spikeLevel) {
    return "임시 기물을 팔고 장비를 고코스트 캐리에게 넘깁니다.";
  }
  return "스냅샷에 나온 최종 보드입니다.";
}

function costColor(cost: number): string {
  if (cost === 1) return "#8b95a1";
  if (cost === 2) return "#1fa85a";
  if (cost === 3) return "#3d8bfd";
  if (cost === 4) return "#c15cff";
  return "#f0b429";
}
