import type { ReactNode } from "react";
import { champion, itemOf, traitOf } from "../data/catalog.ts";
import { META_SOURCE } from "../data/comps.ts";
import { EMBLEMS } from "../data/emblems.ts";
import { formatRollCount, deckRoll } from "../data/shop.ts";
import { COMP_ARTIFACTS, STAT_PAGES, type ArtifactStat } from "../data/snapshot.ts";
import type { Comp, Star } from "../data/types.ts";
import { balanceReport, itemLabel } from "../search/balance.ts";
import { adviceLabel, fallbackItems, itemAdvice, knownItemName, placeExtraItem, roleLabel } from "../search/gear.ts";
import { buildRoute, isTankUnit, patternLabel, pickHolder, whyHere, type PlannedUnit } from "../search/plan.ts";
import { Pips } from "./Pips.tsx";
import { Portrait } from "./Portrait.tsx";

export function DeckView({
  comp,
  ownedIds,
  ownedUnits,
  boardCount,
  itemCounts,
  onCycleItem,
}: {
  comp: Comp;
  ownedIds: readonly string[];
  ownedUnits: readonly { championId: string; stars: Star }[];
  boardCount: number;
  itemCounts: Readonly<Record<string, number>>;
  onCycleItem: (id: string) => void;
}) {
  const owned = new Set(ownedIds);
  const holder = pickHolder(comp, owned);
  const route = buildRoute(comp, ownedIds);
  const carry = champion(comp.carryId);
  const back = comp.units.filter((id) => !isTankUnit(id));
  const front = comp.units.filter((id) => isTankUnit(id));
  const orderedBack = orderCarry(back, comp.carryId);
  const artifacts = (COMP_ARTIFACTS[comp.id] ?? []).filter((row) => row.unitId === comp.carryId).slice(0, 4);
  const anvils = uniqueAnvils(comp.id).slice(0, 6);
  const advice = itemAdvice(comp, itemCounts, holder?.championId ?? null);
  const heldSomething = Object.values(itemCounts).some((count) => count > 0);
  const extras = Object.entries(itemCounts).flatMap(([id, count]) => {
    if (count <= 0 || comp.carryItems.includes(id)) return [];
    const completed = isCompleted(id) || id.includes("Artifact") || id.includes("Radiant");
    if (!completed) return [];
    return [{ id, count, placement: placeExtraItem(comp, id, holder?.championId ?? null) }];
  });

  return (
    <div className="deck">
      <div className="plan-head">
        <h3>{comp.name}</h3>
        <p className="pattern">{patternLabel(comp.pattern)}</p>
        <p className="muted">
          평균 등수 {comp.avgPlace.toFixed(2)} · {comp.games.toLocaleString("ko-KR")}게임. 이 숫자는 스냅샷의 평균 등수입니다. 이 로비의 승률이 아닙니다.
        </p>
        {comp.emblems?.map((line) => {
          const emblem = EMBLEMS.find((entry) => entry.id === line.itemId);
          return (
            <p key={line.itemId} className="muted">
              {emblem?.name ?? "상징"}이 올라간 판 {line.games.toLocaleString("ko-KR")}게임, 평균 등수 {line.avgPlace.toFixed(2)}.{" "}
              <a href={META_SOURCE.url} target="_blank" rel="noreferrer">
                {META_SOURCE.url}
              </a>
            </p>
          );
        })}
      </div>

      <div className="deck-board" aria-label="최종 덱">
        <UnitRow ids={orderedBack} comp={comp} boardCount={boardCount} owned={ownedUnits} />
        <UnitRow ids={front} comp={comp} boardCount={boardCount} owned={ownedUnits} />
      </div>
      <p className="muted deck-caption">
        초상 아래 세 칸은 {carry.name}의 코어 아이템만 둡니다. 이름과 성급 글자는 보드에 쓰지 않고, 칸에 올리면 보입니다.
      </p>

      <div className="gear-block">
        <h4>다음에 맞출 재료</h4>
        <p className="muted">
          가진 재료로 맞출 수 있는 완성 아이템만 적습니다. 순서는 이 보드의 캐리·탱커 아이템, 그다음 유닛 표에 저장된 순위입니다.
        </p>
        {!heldSomething ? (
          <p className="muted">재료나 완성 아이템을 올리면 여기에 나옵니다.</p>
        ) : advice.crafts.length === 0 ? (
          <p className="muted">지금 가진 재료로는 그 목록의 완성 아이템을 맞출 수 없습니다.</p>
        ) : (
          <ul className="assign-list">
            {advice.crafts.map((step) => (
              <li key={step.itemId}>
                <strong>{knownItemName(step.itemId)}</strong>
                <span>
                  {knownItemName(step.components[0])} + {knownItemName(step.components[1])}
                </span>
                <span>{adviceLabel(step)}</span>
              </li>
            ))}
          </ul>
        )}
        <h4>이 조합에 안 중요한 보유 아이템</h4>
        <p className="muted">같은 목록에 없는 완성 아이템과, 그 목록의 조합법에 쓰이지 않는 재료입니다.</p>
        {!heldSomething ? null : advice.spareComponents.length === 0 && advice.spareCompleted.length === 0 ? (
          <p className="muted">올린 재료와 완성 아이템은 모두 이 목록에 있습니다.</p>
        ) : (
          <ul className="assign-list">
            {advice.spareComponents.map((id) => (
              <li key={id}>
                <strong>{knownItemName(id)}</strong>
                <span>재료 · 이 목록의 조합법에 없음</span>
              </li>
            ))}
            {advice.spareCompleted.map((id) => (
              <li key={id}>
                <strong>{knownItemName(id)}</strong>
                <span>완성 아이템 · 이 보드와 유닛 표에 없음</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="gear-block">
        <h4>필요 아이템</h4>
        <ItemStrip ids={[...comp.carryItems, ...comp.tankItems]} />
        <h4>캐리 차선</h4>
        <p className="muted">코어 세 개 다음으로 이 기물 통계에 많이 나온 완성 아이템입니다.</p>
        <StatStrip rows={fallbackItems(comp.carryId, comp.carryItems, 3)} />
        <h4>탱커 차선</h4>
        <StatStrip rows={fallbackItems(comp.tankId, comp.tankItems, 3)} />
        <h4>홀더 차선</h4>
        {holder ? (
          <>
            <p className="muted">
              {champion(holder.championId).name} ·{" "}
              <a href={holder.page} target="_blank" rel="noreferrer">
                유닛 통계
              </a>
              . 세 코어 아이템 순위 {holder.items.map((row) => row.rank).join(", ")}.
            </p>
            <StatStrip rows={fallbackItems(holder.championId, comp.carryItems, 3)} />
          </>
        ) : (
          <p className="muted">{comp.pattern === "reroll" ? "리롤 조합은 아이템 홀더를 두지 않습니다." : "통계에서 확인된 홀더가 없습니다."}</p>
        )}
      </div>

      <div className="gear-block">
        <h4>유물</h4>
        {artifacts.length > 0 ? (
          <ul className="stat-strip">
            {artifacts.map((row) => (
              <li key={row.itemId}>
                <Portrait src={row.icon} alt={row.name} />
                <span>
                  {row.name}
                  <small>
                    {row.count.toLocaleString("ko-KR")}게임 · 평균 {row.place.toFixed(2)}
                  </small>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">이 클러스터의 캐리 유물 행이 비어 있습니다.</p>
        )}
        {anvils.length > 0 && (
          <div className="anvil-row">
            {anvils.map((row) => {
              const count = itemCounts[row.itemId] ?? 0;
              return (
                <button key={row.itemId} type="button" className={count > 0 ? "anvil is-on" : "anvil"} onClick={() => onCycleItem(row.itemId)}>
                  <Portrait src={row.icon} alt={row.name} />
                  <span>{row.name}</span>
                  <span className="item-count">{count}</span>
                </button>
              );
            })}
          </div>
        )}
        <p className="muted">모루에서 나온 유물을 누르면 보유로 칩니다. 코어 세 개와 다르면 아래 칸에 누구 아이템인지 적습니다.</p>
      </div>

      <div className="gear-block">
        <h4>가진 아이템을 둘 곳</h4>
        {extras.length === 0 ? (
          <p className="muted">코어 세 개가 아닌 완성 아이템이나 유물을 보유로 표시하면, 통계에 있는 기물만 골라 보여 줍니다.</p>
        ) : (
          <ul className="assign-list">
            {extras.map((row) => (
              <li key={row.id}>
                <strong>{knownItemName(row.id)}</strong>
                {row.placement ? (
                  <span>
                    {champion(row.placement.unitId).name} · {roleLabel(row.placement.role)}
                    {row.placement.count > 0 ? ` · ${row.placement.count.toLocaleString("ko-KR")}게임` : " · 이 조합의 탱커 아이템"}
                  </span>
                ) : (
                  <span>이 스냅샷의 아이템 표에는 없습니다.</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="gear-block">
        <h4>증강체</h4>
        <p className="muted">
          <a href={STAT_PAGES.augments} target="_blank" rel="noreferrer">
            증강체 통계
          </a>
          와 팀 구성 피드의 증강체 배열이 {STAT_PAGES.readOn} ({STAT_PAGES.zone})에 비어 있었습니다. 이름을 만들지 않았습니다.
        </p>
      </div>

      <BalanceBlock comp={comp} />

      <h4 className="route-title">스테이지 경로</h4>
      <ol className="route">
        {route.map((step) => (
          <li key={step.stage}>
            <div className="route-stage">{step.stage}</div>
            <p>{step.note}</p>
            {step.sells.length > 0 && <p className="sells">판매 {step.sells.map((id) => champion(id).name).join(", ")}</p>}
            <div className="route-units">
              {step.units.map((unit) => (
                <RouteUnit key={unit.championId} comp={comp} unit={unit} gear={step.items.find((row) => row.championId === unit.championId)?.itemIds ?? []} />
              ))}
            </div>
          </li>
        ))}
      </ol>

      <p className="muted">
        홀더와 아이템 순위는{" "}
        <a href={STAT_PAGES.comps} target="_blank" rel="noreferrer">
          {STAT_PAGES.comps}
        </a>{" "}
        와 각 유닛 페이지. 읽은 날 {STAT_PAGES.readOn} ({STAT_PAGES.zone}).
      </p>
    </div>
  );
}

function BalanceBlock({ comp }: { comp: Comp }) {
  const report = balanceReport(comp);
  const board = report.board;
  const ref = report.reference;
  return (
    <div className="gear-block">
      <h4>피해와 수비</h4>
      <p>
        기준 {ref.damage.toFixed(1)} : {ref.tank.toFixed(1)} (비율 {ref.ratio.toFixed(2)}). 이 보드 {board.damage.toFixed(1)} : {board.tank.toFixed(1)} (비율{" "}
        {board.ratio.toFixed(2)}).
      </p>
      <p className="muted">
        기준은 평균 등수 {ref.medianPlace.toFixed(2)} 이하인 조합 {ref.compIds.length}개를 게임 수로 가중 평균한 값입니다. 유닛 점수는 코스트이고, 이 조합에서 3성 비율이 잡힌 코어만 ×3 입니다. 그 외 성급은 출처의 두 번째 숫자가 평균 별이 아니라서 곱하지 않았습니다. 아이템은 피해 또는 수비 한쪽으로만 읽히는 코어·탱템만 1점입니다. 증강체는 표가 비어 넣지 않았습니다.
      </p>
      {board.omittedItems.length > 0 && <p className="muted">뺀 아이템: {board.omittedItems.map((id) => itemLabel(id)).join(", ")}.</p>}
      <p className="muted">
        출처{" "}
        <a href={STAT_PAGES.comps} target="_blank" rel="noreferrer">
          {STAT_PAGES.comps}
        </a>
        . {STAT_PAGES.readOn} ({STAT_PAGES.zone}).
      </p>
    </div>
  );
}

function UnitRow({
  ids,
  comp,
  boardCount,
  owned,
}: {
  ids: readonly string[];
  comp: Comp;
  boardCount: number;
  owned: readonly { championId: string; stars: Star }[];
}) {
  return (
    <div className="hex-row deck-row">
      {ids.map((id) => (
        <DeckUnit key={id} comp={comp} id={id} boardCount={boardCount} owned={owned} />
      ))}
    </div>
  );
}

function DeckUnit({
  comp,
  id,
  boardCount,
  owned,
}: {
  comp: Comp;
  id: string;
  boardCount: number;
  owned: readonly { championId: string; stars: Star }[];
}) {
  const unit = champion(id);
  const stars = comp.threeStar.includes(id) ? 3 : 2;
  const planned: PlannedUnit = {
    championId: id,
    stars,
    temporary: false,
    role: id === comp.carryId ? "carry" : id === comp.tankId ? "tank" : comp.threeStar.includes(id) ? "core" : isTankUnit(id) ? "tank" : "unit",
  };
  const gear = id === comp.carryId ? comp.carryItems : [];
  const roll = deckRoll(comp, id, boardCount, owned);
  return (
    <div className="deck-unit">
      <TipButton comp={comp} unit={{ ...planned, role: planned.role }} label={`${unit.name}, ${unit.cost}코스트, ${stars}성`}>
        <span className="slot-art">
          <Portrait src={unit.icon} alt={unit.name} />
        </span>
        <Pips stars={stars} />
      </TipButton>
      {gear.length > 0 && (
        <span className="carry-gear">
          {gear.map((itemId) => (
            <Portrait key={itemId} src={itemOf(itemId).icon} alt={itemOf(itemId).name} />
          ))}
        </span>
      )}
      {roll && (
        <span className="hit-odds">
          <span className="hit-main" title={roll.halfTitle}>
            {formatRollCount(roll.half)}
          </span>
          {roll.contest && (
            <span className="hit-contest" title={roll.contestTitle ?? undefined}>
              {roll.contest.map((row) => (
                <span key={row.held}>
                  {row.held}장 {formatRollCount(row.expected)}
                </span>
              ))}
            </span>
          )}
        </span>
      )}
    </div>
  );
}

function RouteUnit({ comp, unit, gear }: { comp: Comp; unit: PlannedUnit; gear: readonly string[] }) {
  const champ = champion(unit.championId);
  return (
    <div className="deck-unit">
      <TipButton comp={comp} unit={unit} label={`${champ.name}, ${champ.cost}코스트, ${unit.stars}성`}>
        <span className="slot-art">
          <Portrait src={champ.icon} alt={champ.name} />
        </span>
        <Pips stars={unit.stars} />
      </TipButton>
      {gear.length > 0 && (
        <span className="carry-gear">
          {gear.map((itemId) => (
            <Portrait key={itemId} src={itemOf(itemId).icon} alt={itemOf(itemId).name} />
          ))}
        </span>
      )}
    </div>
  );
}

function TipButton({ comp, unit, label, children }: { comp: Comp; unit: PlannedUnit; label: string; children: ReactNode }) {
  const champ = champion(unit.championId);
  return (
    <div className={`slot slot--hex cost-${champ.cost} deck-slot`}>
      <button type="button" className="slot-face" style={{ ["--cost" as string]: costColor(champ.cost) }} aria-label={label}>
        {children}
      </button>
      <span className="tip" role="tooltip">
        <strong>{champ.name}</strong>
        <span>
          {champ.cost}코스트 · {unit.stars}성
        </span>
        <span>{champ.traits.map((id) => traitOf(id).name).join(" · ")}</span>
        <span>{whyHere(comp, unit)}</span>
      </span>
    </div>
  );
}

function ItemStrip({ ids }: { ids: readonly string[] }) {
  const unique = [...new Set(ids)];
  return (
    <ul className="stat-strip">
      {unique.map((id) => (
        <li key={id}>
          <Portrait src={itemOf(id).icon} alt={itemOf(id).name} />
          <span>{itemLabel(id)}</span>
        </li>
      ))}
    </ul>
  );
}

function StatStrip({ rows }: { rows: readonly { itemId: string; count: number; place: number; rank: number }[] }) {
  if (rows.length === 0) return <p className="muted">이 기물 표에 더 적을 완성 아이템이 없습니다.</p>;
  return (
    <ul className="stat-strip">
      {rows.map((row) => (
        <li key={row.itemId}>
          <Portrait src={itemOf(row.itemId).icon} alt={itemOf(row.itemId).name} />
          <span>
            {itemOf(row.itemId).name}
            <small>
              순위 {row.rank} · {row.count.toLocaleString("ko-KR")}게임 · 평균 {row.place.toFixed(2)}
            </small>
          </span>
        </li>
      ))}
    </ul>
  );
}

function orderCarry(ids: readonly string[], carryId: string): string[] {
  if (!ids.includes(carryId)) return [...ids];
  const rest = ids.filter((id) => id !== carryId);
  const mid = Math.ceil(rest.length / 2);
  return [...rest.slice(0, mid), carryId, ...rest.slice(mid)].filter((id, index, all) => all.indexOf(id) === index);
}

function uniqueAnvils(compId: string): ArtifactStat[] {
  const seen = new Set<string>();
  const rows: ArtifactStat[] = [];
  for (const row of COMP_ARTIFACTS[compId] ?? []) {
    if (seen.has(row.itemId)) continue;
    seen.add(row.itemId);
    rows.push(row);
  }
  return rows.sort((a, b) => b.count - a.count);
}

function isCompleted(id: string): boolean {
  try {
    return itemOf(id).kind === "completed";
  } catch {
    return false;
  }
}

function costColor(cost: number): string {
  if (cost === 1) return "#8b95a1";
  if (cost === 2) return "#1fa85a";
  if (cost === 3) return "#3d8bfd";
  if (cost === 4) return "#c15cff";
  return "#f0b429";
}
