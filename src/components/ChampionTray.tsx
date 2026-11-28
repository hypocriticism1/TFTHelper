import { useEffect, useState } from "react";
import { CHAMPIONS, ITEMS, traitOf } from "../data/catalog.ts";
import { EMBLEMS } from "../data/emblems.ts";
import { COMP_ARTIFACTS } from "../data/snapshot.ts";
import { warmIcon } from "../icons.ts";
import { Portrait } from "./Portrait.tsx";

const COSTS = [1, 2, 3, 4, 5] as const;
const PAGES = [
  { id: "component", label: "재료" },
  { id: "completed", label: "완성" },
  { id: "artifact", label: "유물" },
  { id: "emblem", label: "상징" },
] as const;

type ItemPage = (typeof PAGES)[number]["id"];

type Pick = { id: string; name: string; icon: string };

const ARTIFACTS: readonly Pick[] = uniqueArtifacts();

export function ChampionTray({
  armedId,
  placed,
  onArm,
  onAddItem,
}: {
  armedId: string | null;
  placed: ReadonlySet<string>;
  onArm: (id: string) => void;
  onAddItem: (id: string) => void;
}) {
  const [cost, setCost] = useState<(typeof COSTS)[number]>(1);
  const [itemsOpen, setItemsOpen] = useState(false);
  const [page, setPage] = useState<ItemPage>("completed");
  const shown = CHAMPIONS.filter((champion) => champion.cost === cost);
  const picks = itemPage(page);

  useEffect(() => {
    for (const champion of CHAMPIONS) {
      if (champion.cost === cost) warmIcon(champion.icon, 48);
    }
  }, [cost]);

  useEffect(() => {
    if (!itemsOpen) return;
    for (const item of itemPage(page)) warmIcon(item.icon, 32);
  }, [itemsOpen, page]);

  return (
    <div className="tray">
      <div className="panel-head">
        <h2>기물</h2>
        <p className="muted">코스트를 고르면 그 칸만 보입니다. 초상화를 고른 뒤 빈 칸을 누르세요.</p>
      </div>
      <div className="cost-tabs" role="group" aria-label="코스트">
        {COSTS.map((value) => (
          <button key={value} type="button" className={value === cost ? "is-on" : ""} aria-pressed={value === cost} onClick={() => setCost(value)}>
            {value}
          </button>
        ))}
      </div>
      <button type="button" className={`item-toggle${itemsOpen ? " is-on" : ""}`} aria-pressed={itemsOpen} onClick={() => setItemsOpen((open) => !open)}>
        아이템
      </button>
      {itemsOpen && (
        <div className="item-picker">
          <div className="cost-tabs" role="group" aria-label="아이템 종류">
            {PAGES.map((entry) => (
              <button key={entry.id} type="button" className={page === entry.id ? "is-on" : ""} aria-pressed={page === entry.id} onClick={() => setPage(entry.id)}>
                {entry.label}
              </button>
            ))}
          </div>
          <div className="item-grid item-grid--picker">
            {picks.map((item) => (
              <button key={item.id} type="button" className="item-btn" title={item.name} aria-label={item.name} onClick={() => onAddItem(item.id)}>
                <span className="item-art">
                  <Portrait src={item.icon} alt={item.name} size={32} />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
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
                <Portrait src={champion.icon} alt={champion.name} size={48} />
              </span>
              <span className="champ-name">{champion.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function itemPage(page: ItemPage): readonly Pick[] {
  if (page === "artifact") return ARTIFACTS;
  if (page === "emblem") return EMBLEMS.map((emblem) => ({ id: emblem.id, name: emblem.name, icon: emblem.icon }));
  return ITEMS.filter((item) => item.kind === page).map((item) => ({ id: item.id, name: item.name, icon: item.icon }));
}

function uniqueArtifacts(): Pick[] {
  const seen = new Map<string, Pick>();
  for (const rows of Object.values(COMP_ARTIFACTS)) {
    for (const row of rows) {
      if (!seen.has(row.itemId)) seen.set(row.itemId, { id: row.itemId, name: row.name, icon: row.icon });
    }
  }
  return [...seen.values()].sort((a, b) => a.name.localeCompare(b.name, "ko"));
}

function costColor(cost: number): string {
  if (cost === 1) return "#8b95a1";
  if (cost === 2) return "#1fa85a";
  if (cost === 3) return "#3d8bfd";
  if (cost === 4) return "#c15cff";
  return "#f0b429";
}
