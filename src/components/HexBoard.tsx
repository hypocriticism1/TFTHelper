import { champion, itemOf, traitOf } from "../data/catalog.ts";
import { EMBLEMS } from "../data/emblems.ts";
import { COMP_ARTIFACTS } from "../data/snapshot.ts";
import type { UnitInstance, Zone } from "../data/types.ts";
import { Pips } from "./Pips.tsx";
import { Portrait } from "./Portrait.tsx";

const COLS = 7;
const ROWS = 4;

export function HexBoard({
  board,
  bench,
  onSlot,
  onRemove,
}: {
  board: readonly (UnitInstance | null)[];
  bench: readonly (UnitInstance | null)[];
  onSlot: (zone: Zone, index: number) => void;
  onRemove: (zone: Zone, index: number) => void;
}) {
  return (
    <div className="arena">
      <div className="hex-board" role="group" aria-label="육각 보드">
        {Array.from({ length: ROWS }, (_, row) => (
          <div className="hex-row" key={row}>
            {Array.from({ length: COLS }, (_, col) => {
              const index = row * COLS + col;
              return (
                <Slot
                  key={index}
                  shape="hex"
                  unit={board[index] ?? null}
                  label={`보드 ${row + 1}행 ${col + 1}칸`}
                  onClick={() => onSlot("board", index)}
                  onRemove={() => onRemove("board", index)}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="bench" role="group" aria-label="대기석">
        {bench.map((unit, index) => (
          <Slot
            key={index}
            shape="bench"
            unit={unit}
            label={`대기석 ${index + 1}`}
            onClick={() => onSlot("bench", index)}
            onRemove={() => onRemove("bench", index)}
          />
        ))}
      </div>
    </div>
  );
}

function Slot({
  shape,
  unit,
  label,
  onClick,
  onRemove,
}: {
  shape: "hex" | "bench";
  unit: UnitInstance | null;
  label: string;
  onClick: () => void;
  onRemove: () => void;
}) {
  const champ = unit ? champion(unit.championId) : null;
  const text = champ ? `${label}, ${champ.name} ${unit?.stars}성` : `${label}, 비어 있음`;
  return (
    <div className={`slot slot--${shape}${champ ? ` cost-${champ.cost}` : ""}`}>
      <button type="button" className="slot-face" style={champ ? { ["--cost" as string]: costColor(champ.cost) } : undefined} onClick={onClick} aria-label={text}>
        {champ && unit ? (
          <>
            <span className="slot-art">
              <Portrait src={champ.icon} alt={champ.name} size={48} />
            </span>
            <Pips stars={unit.stars} />
          </>
        ) : (
          <span className="slot-empty" />
        )}
      </button>
      {champ && unit && (
        <span className="tip" role="tooltip">
          <strong>{champ.name}</strong>
          <span>
            {champ.cost}코스트 · {unit.stars}성
          </span>
          <span>{champ.traits.map((id) => traitOf(id).name).join(" · ")}</span>
        </span>
      )}
      {unit && (
        <button type="button" className="slot-remove" onClick={onRemove} aria-label={`${champ?.name ?? "기물"} 빼기`}>
          ×
        </button>
      )}
    </div>
  );
}

export function ItemTray({ slots, onRemove }: { slots: readonly (string | null)[]; onRemove: (index: number) => void }) {
  return (
    <div className="item-slots" role="group" aria-label="가진 아이템">
      {slots.map((id, index) => {
        const face = id ? itemFace(id) : null;
        return (
          <div key={index} className={`item-slot${face ? " is-on" : ""}`}>
            {face ? (
              <>
                <Portrait src={face.icon} alt={face.name} size={32} />
                <button type="button" className="slot-remove" onClick={() => onRemove(index)} aria-label={`${face.name} 빼기`}>
                  ×
                </button>
              </>
            ) : (
              <span className="item-slot-empty" />
            )}
          </div>
        );
      })}
    </div>
  );
}

function itemFace(id: string): { name: string; icon: string } {
  try {
    const item = itemOf(id);
    return { name: item.name, icon: item.icon };
  } catch {
    const emblem = EMBLEMS.find((entry) => entry.id === id);
    if (emblem) return { name: emblem.name, icon: emblem.icon };
    const artifact = Object.values(COMP_ARTIFACTS)
      .flat()
      .find((entry) => entry.itemId === id);
    return { name: artifact?.name ?? id, icon: artifact?.icon ?? "" };
  }
}

function costColor(cost: number): string {
  if (cost === 1) return "#8b95a1";
  if (cost === 2) return "#1fa85a";
  if (cost === 3) return "#3d8bfd";
  if (cost === 4) return "#c15cff";
  return "#f0b429";
}
