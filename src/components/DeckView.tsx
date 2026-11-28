import type { ReactNode } from "react";
import { champion, itemOf, traitOf } from "../data/catalog.ts";
import { EMBLEMS } from "../data/emblems.ts";
import { EMBLEM_HOLDER_SOURCE, emblemHolder } from "../data/emblemHolders.ts";
import { deckRoll, formatRollCount } from "../data/shop.ts";
import { COMP_ARTIFACTS } from "../data/snapshot.ts";
import type { Comp, Star } from "../data/types.ts";
import { scoreBoard } from "../search/balance.ts";
import { itemAdvice, knownItemName } from "../search/gear.ts";
import { buildRoute, isTankUnit, pickHolder, type PlannedUnit } from "../search/plan.ts";
import { Pips } from "./Pips.tsx";
import { Portrait } from "./Portrait.tsx";

export function DeckView({
  comp,
  ownedIds,
  ownedUnits,
  boardCount,
  itemCounts,
}: {
  comp: Comp;
  ownedIds: readonly string[];
  ownedUnits: readonly { championId: string; stars: Star }[];
  boardCount: number;
  itemCounts: Readonly<Record<string, number>>;
}) {
  const route = buildRoute(comp, ownedIds);
  const back = comp.units.filter((id) => !isTankUnit(id));
  const front = comp.units.filter((id) => isTankUnit(id));
  const orderedBack = orderCarry(back, comp.carryId);
  const artifacts = (COMP_ARTIFACTS[comp.id] ?? []).filter((row) => row.unitId === comp.carryId);
  const seenArtifact = new Set<string>();
  const neededArtifacts = artifacts.filter((row) => {
    if (seenArtifact.has(row.itemId)) return false;
    seenArtifact.add(row.itemId);
    return true;
  });
  const advice = itemAdvice(comp, itemCounts, pickHolder(comp, new Set(ownedIds))?.championId ?? null);
  const useless = [...advice.spareComponents, ...advice.spareCompleted];
  const board = scoreBoard(comp);
  const heldEmblems = EMBLEMS.filter((emblem) => (itemCounts[emblem.id] ?? 0) > 0);

  return (
    <div className="deck">
      <div className="plan-head">
        <h3>{comp.name}</h3>
        <p className="comp-place">
          {comp.avgPlace.toFixed(2)}
          <small>평균 등수</small>
        </p>
      </div>

      <div className="deck-board" aria-label="최종 덱">
        <UnitRow ids={orderedBack} comp={comp} boardCount={boardCount} owned={ownedUnits} />
        <UnitRow ids={front} comp={comp} boardCount={boardCount} owned={ownedUnits} />
      </div>

      <h4>필요 아이템</h4>
      <ItemStrip ids={[...comp.carryItems, ...comp.tankItems, ...neededArtifacts.map((row) => row.itemId)]} />
      {heldEmblems.length > 0 && (
        <>
          <h4>상징을 올릴 기물</h4>
          <ul className="emblem-holders">
            {heldEmblems.map((emblem) => {
              const holder = emblemHolder(emblem.id);
              if (!holder) return <li key={emblem.id}>이 상징을 올릴 기물을 이 표에서 찾지 못했습니다.</li>;
              const unit = champion(holder.unitId);
              return (
                <li key={emblem.id}>
                  <Portrait src={emblem.icon} alt={emblem.name} />
                  <span>
                    {emblem.name} → {unit.name}
                  </span>
                  <Portrait src={unit.icon} alt={unit.name} />
                </li>
              );
            })}
          </ul>
          <p className="muted">
            <a href={EMBLEM_HOLDER_SOURCE.page} target="_blank" rel="noreferrer">
              {EMBLEM_HOLDER_SOURCE.name} 아이템 표
            </a>
            {" · "}
            {EMBLEM_HOLDER_SOURCE.readOn} ({EMBLEM_HOLDER_SOURCE.zone})
          </p>
        </>
      )}

      <h4>안 쓰는 아이템</h4>
      {useless.length === 0 ? <p>없음</p> : <ItemStrip ids={useless} />}

      <h4>피해와 수비</h4>
      <p>
        {board.damage.toFixed(1)} : {board.tank.toFixed(1)} · {board.ratio.toFixed(2)}
      </p>

      <h4 className="route-title">빌드업</h4>
      <ol className="route">
        {route.map((step) => (
          <li key={step.stage}>
            <div className="route-stage">{step.stage}</div>
            {step.sells.length > 0 && <p className="sells">판매 {step.sells.map((id) => champion(id).name).join(", ")}</p>}
            <div className="route-units">
              {step.units.map((unit) => (
                <RouteUnit key={unit.championId} unit={unit} gear={step.items.find((row) => row.championId === unit.championId)?.itemIds ?? []} />
              ))}
            </div>
          </li>
        ))}
      </ol>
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
      <TipButton unit={planned} label={`${unit.name}, ${unit.cost}코스트, ${stars}성`}>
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

function RouteUnit({ unit, gear }: { unit: PlannedUnit; gear: readonly string[] }) {
  const champ = champion(unit.championId);
  return (
    <div className="deck-unit">
      <TipButton unit={unit} label={`${champ.name}, ${champ.cost}코스트, ${unit.stars}성`}>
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

function TipButton({ unit, label, children }: { unit: PlannedUnit; label: string; children: ReactNode }) {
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
      </span>
    </div>
  );
}

function itemFace(id: string): { name: string; icon: string } {
  try {
    const item = itemOf(id);
    return { name: item.name, icon: item.icon };
  } catch {
    const row = Object.values(COMP_ARTIFACTS).flat().find((artifact) => artifact.itemId === id);
    return { name: row?.name ?? knownItemName(id), icon: row?.icon ?? "" };
  }
}

function ItemStrip({ ids }: { ids: readonly string[] }) {
  const unique = [...new Set(ids)];
  return (
    <ul className="stat-strip">
      {unique.map((id) => {
        const face = itemFace(id);
        return (
          <li key={id}>
            <Portrait src={face.icon} alt={face.name} />
            <span>{face.name}</span>
          </li>
        );
      })}
    </ul>
  );
}

function orderCarry(ids: readonly string[], carryId: string): string[] {
  if (!ids.includes(carryId)) return [...ids];
  const rest = ids.filter((id) => id !== carryId);
  const mid = Math.ceil(rest.length / 2);
  return [...rest.slice(0, mid), carryId, ...rest.slice(mid)].filter((id, index, all) => all.indexOf(id) === index);
}

function costColor(cost: number): string {
  if (cost === 1) return "#8b95a1";
  if (cost === 2) return "#1fa85a";
  if (cost === 3) return "#3d8bfd";
  if (cost === 4) return "#c15cff";
  return "#f0b429";
}
