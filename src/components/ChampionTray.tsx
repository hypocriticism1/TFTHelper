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
  return (
    <div className="tray">
      <div className="panel-head">
        <h2>기물</h2>
        <p className="muted">초상화를 고른 뒤 육각 칸이나 대기석을 누르세요. 이미 올린 칸을 누르면 성급이 바뀝니다.</p>
      </div>
      {COSTS.map((cost) => (
        <div key={cost} className="tray-cost">
          <h3>{cost}코스트</h3>
          <div className="tray-grid">
            {CHAMPIONS.filter((champion) => champion.cost === cost).map((champion) => {
              const armed = armedId === champion.id;
              const traits = champion.traits.map((id) => traitOf(id).name).join(", ");
              return (
                <button
                  key={champion.id}
                  type="button"
                  className={`champ${armed ? " is-armed" : ""}${placed.has(champion.id) ? " is-placed" : ""}`}
                  style={{ ["--cost" as string]: costColor(cost) }}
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
      ))}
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
