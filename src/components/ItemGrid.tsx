import { ITEMS, itemOf } from "../data/catalog.ts";
import { EMBLEMS } from "../data/emblems.ts";
import { Portrait } from "./Portrait.tsx";

export function ItemGrid({ counts, onCycle }: { counts: Readonly<Record<string, number>>; onCycle: (id: string) => void }) {
  const components = ITEMS.filter((item) => item.kind === "component");
  const completed = ITEMS.filter((item) => item.kind === "completed");
  return (
    <section className="panel">
      <div className="panel-head">
        <h2>아이템</h2>
        <p className="muted">아이콘을 누를 때마다 개수가 0에서 3까지 바뀝니다. 추천은 완성 아이템과 상징을 보고, 재료는 세지 않습니다.</p>
      </div>
      <h3 className="grid-label">재료</h3>
      <div className="item-grid item-grid--components">
        {components.map((item) => (
          <ItemButton key={item.id} id={item.id} count={counts[item.id] ?? 0} onCycle={onCycle} />
        ))}
      </div>
      <h3 className="grid-label">완성 아이템</h3>
      <div className="item-grid">
        {completed.map((item) => (
          <ItemButton key={item.id} id={item.id} count={counts[item.id] ?? 0} onCycle={onCycle} />
        ))}
      </div>
      <h3 className="grid-label">상징</h3>
      <p className="muted">팀 구성 피드에 그 상징이 올라간 보드가 있는 것만 둡니다. 누르면 그 상징 조합을 올립니다.</p>
      <div className="item-grid">
        {EMBLEMS.map((emblem) => {
          const count = counts[emblem.id] ?? 0;
          return (
            <button
              key={emblem.id}
              type="button"
              className={`item-btn${count > 0 ? " is-on" : ""}`}
              onClick={() => onCycle(emblem.id)}
              aria-label={`${emblem.name}, ${count}개`}
            >
              <span className="item-art">
                <Portrait src={emblem.icon} alt={emblem.name} />
              </span>
              <span className="item-name">{emblem.name}</span>
              <span className="item-count">{count}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function ItemButton({ id, count, onCycle }: { id: string; count: number; onCycle: (id: string) => void }) {
  const item = itemOf(id);
  const recipe = item.recipe ? `${itemOf(item.recipe[0]).name} + ${itemOf(item.recipe[1]).name}` : "재료";
  return (
    <button type="button" className={`item-btn${count > 0 ? " is-on" : ""}`} onClick={() => onCycle(id)} aria-label={`${item.name}, ${count}개. ${recipe}`}>
      <span className="item-art">
        <Portrait src={item.icon} alt={item.name} />
      </span>
      <span className="item-name">{item.name}</span>
      <span className="item-count">{count}</span>
    </button>
  );
}
