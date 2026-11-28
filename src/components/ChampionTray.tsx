import { useState } from "react";
import { CHAMPIONS, traitOf } from "../data/catalog.ts";
import { Portrait } from "./Portrait.tsx";

const COSTS = [1, 2, 3, 4, 5] as const;

export function ChampionTray({
  armedId,
  placed,
  onArm,
}: {
  armedId: string | null;
  placed: ReadonlySet<string>;
  onArm: (id: string) => void;
}) {
  const [cost, setCost] = useState<(typeof COSTS)[number]>(1);
  const shown = CHAMPIONS.filter((champion) => champion.cost === cost);
  return (
    <div className="tray">
      <div className="panel-head">
        <h2>기물</h2>
        <p className="muted">코스트를 고르면 그 칸만 보입니다. 초상화를 고른 뒤 육각 칸이나 대기석을 누르세요.</p>
      </div>
      <div className="cost-tabs" role="group" aria-label="코스트">
        {COSTS.map((page) => (
          <button key={page} type="button" className={page === cost ? "is-on" : ""} aria-pressed={page === cost} onClick={() => setCost(page)}>
            {page}
          </button>
        ))}
      </div>
      <div className="tray-grid">
        {shown.map((champion) => {
          const armed = armedId === champion.id;
          const traits = champion.traits.map((id) => traitOf(id).name).join(", ");
          return (
            <button
              key={champion.id}
              type="button"
              className={`champ${armed ? " is-armed" : ""}${placed.has(champion.id) ? " is-placed" : ""}`}
              style={{ ["--cost" as string]: costColor(champion.cost) }}
              aria-pressed={armed}
              title={`${champion.name} · ${traits}`}
              onClick={() => onArm(champion.id)}
            >
              <span className="champ-art">
                <Portrait src={champion.icon} alt={champion.name} />
              </span>
              <span className="champ-name">{champion.name}</span>
            </button>
          );
        })}
      </div>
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
