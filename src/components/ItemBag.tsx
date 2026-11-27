import { useMemo, useState } from "react";
import { COMPLETED_ITEMS, COMPONENTS, EMBLEMS, recipeLabel } from "../data/items.ts";
import type { ItemDef } from "../data/types.ts";
import { MAX_ITEM_COUNT } from "../data/rules.ts";

type Props = {
  items: Record<string, number>;
  onChange: (items: Record<string, number>) => void;
};

export function ItemBag({ items, onChange }: Props) {
  const [tab, setTab] = useState<"component" | "completed" | "emblem">("component");
  const [query, setQuery] = useState("");

  function bump(id: string, delta: number) {
    const next = { ...items };
    const count = Math.min(MAX_ITEM_COUNT, Math.max(0, (next[id] ?? 0) + delta));
    if (count === 0) delete next[id];
    else next[id] = count;
    onChange(next);
  }

  const filtered = useMemo(() => {
    const source = tab === "component" ? COMPONENTS : tab === "completed" ? COMPLETED_ITEMS : EMBLEMS;
    const q = query.trim();
    return source.filter((item) => q === "" || item.name.includes(q) || recipeLabel(item).includes(q));
  }, [query, tab]);

  return (
    <section className="panel" aria-label="보유 아이템">
      <div className="panel-head">
        <h2>보유 아이템</h2>
        <p className="muted">조합템과 완성템의 개수만 셉니다. 누가 장착했는지는 구분하지 않습니다. 최대 {MAX_ITEM_COUNT}개.</p>
      </div>
      <div className="filters" role="tablist" aria-label="아이템 종류">
        <button type="button" className={tab === "component" ? "chip is-on" : "chip"} aria-pressed={tab === "component"} onClick={() => setTab("component")}>
          조합템
        </button>
        <button type="button" className={tab === "completed" ? "chip is-on" : "chip"} aria-pressed={tab === "completed"} onClick={() => setTab("completed")}>
          완성템
        </button>
        <button type="button" className={tab === "emblem" ? "chip is-on" : "chip"} aria-pressed={tab === "emblem"} onClick={() => setTab("emblem")}>
          상징
        </button>
      </div>
      {tab !== "component" && (
        <label className="search">
          <span className="sr-only">아이템 검색</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="이름 또는 재료 검색" />
        </label>
      )}
      {tab === "emblem" && (
        <p className="muted">뒤집개 조합만 넣었습니다. 프라이팬 상징은 없고, 상징을 갖고 있어도 특성 숫자에는 더하지 않습니다.</p>
      )}
      <ul className={tab === "component" ? "item-grid item-grid--components" : "item-grid"}>
        {filtered.map((item) => (
          <ItemTile key={item.id} item={item} count={items[item.id] ?? 0} onBump={bump} />
        ))}
      </ul>
      {filtered.length === 0 && <p className="empty">해당하는 아이템이 없습니다.</p>}
    </section>
  );
}

function ItemTile({
  item,
  count,
  onBump,
}: {
  item: ItemDef;
  count: number;
  onBump: (id: string, delta: number) => void;
}) {
  const recipe = recipeLabel(item);
  return (
    <li className={count > 0 ? "item is-held" : "item"}>
      <button type="button" className="item-add" onClick={() => onBump(item.id, 1)} aria-label={`${item.name} 하나 추가`}>
        <span className="item-name">{item.name}</span>
        {recipe && <span className="item-recipe">{recipe}</span>}
      </button>
      <div className="item-count">
        <button type="button" onClick={() => onBump(item.id, -1)} disabled={count === 0} aria-label={`${item.name} 하나 빼기`}>
          −
        </button>
        <span aria-live="polite">{count}</span>
        <button type="button" onClick={() => onBump(item.id, 1)} aria-label={`${item.name} 하나 더`}>
          +
        </button>
      </div>
    </li>
  );
}
