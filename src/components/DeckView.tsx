import type { ReactNode } from "react";
import { artifacts, champion, emblems, itemOf, traitOf } from "../data/guide.ts";
import { deckRoll, formatRollCount } from "../data/shop.ts";
import type { Comp, Star } from "../data/types.ts";
import { balanceReport } from "../search/balance.ts";
import { adviceLabel, finalBoardGear, itemAdvice, knownItemName, type CraftStep } from "../search/gear.ts";
import { buildRoute, isTankUnit, pickHolder, whyHere, type PlannedUnit } from "../search/plan.ts";
import { Playbook } from "./Playbook.tsx";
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
  const carryArtifacts = (artifacts()[comp.id] ?? []).filter((row) => row.unitId === comp.carryId);
  const seenArtifact = new Set<string>();
  const neededArtifacts = carryArtifacts.filter((row) => {
    if (seenArtifact.has(row.itemId)) return false;
    seenArtifact.add(row.itemId);
    return true;
  });
  const advice = itemAdvice(comp, itemCounts, pickHolder(comp, new Set(ownedIds))?.championId ?? null);
  const useless = [...advice.spareComponents, ...advice.spareCompleted];
  const report = balanceReport(comp);
  const board = report.board;
  const gear = finalBoardGear(comp, itemCounts);

  return (
    <div className="deck">
      <div className="plan-head">
        <h3>{comp.name}</h3>
        <p className="comp-place">
          {comp.avgPlace.toFixed(2)}
          <small>평균 등수</small>
        </p>
      </div>
      <Playbook comp={comp} note="이 글은 상점 시뮬이 이 덱만 고정해 따르는 규칙이다. 아래 빌드업 그림은 그 시뮬의 단계가 아니다." />

      <div className="deck-board" aria-label="최종 덱">
        <UnitRow ids={orderedBack} comp={comp} boardCount={boardCount} owned={ownedUnits} gear={gear} />
        <UnitRow ids={front} comp={comp} boardCount={boardCount} owned={ownedUnits} gear={gear} />
      </div>

      <h4>필요 아이템</h4>
      <ItemStrip ids={[...comp.carryItems, ...comp.tankItems, ...neededArtifacts.map((row) => row.itemId)]} />

      {advice.crafts.length > 0 && (
        <>
          <h4>지금 조합 가능한 아이템</h4>
          <CraftStrip steps={advice.crafts} />
        </>
      )}

      <h4>안 쓰는 아이템</h4>
      {useless.length === 0 ? <p>없음</p> : <ItemStrip ids={useless} />}

      <h4>피해와 수비</h4>
      <p>
        {board.damage.toFixed(1)} : {board.tank.toFixed(1)} · 비율 {board.ratio.toFixed(2)}
        {report.reference.ratio > 0 ? ` (메타 상위 평균 ${report.reference.ratio.toFixed(2)})` : ""}
      </p>

      <h4 className="route-title">빌드업</h4>
      <ol className="route">
        {route.map((step) => (
          <li key={step.stage}>
            <div className="route-stage">{step.stage}</div>
            <p className="muted">{step.note}</p>
            {step.sells.length > 0 && <p className="sells">판매 {step.sells.map((id) => champion(id).name).join(", ")}</p>}
            <div className="route-units">
              {step.units.map((unit) => (
                <RouteUnit key={unit.championId} comp={comp} unit={unit} gear={step.items.find((row) => row.championId === unit.championId)?.itemIds ?? []} />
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
  gear,
}: {
  ids: readonly string[];
  comp: Comp;
  boardCount: number;
  owned: readonly { championId: string; stars: Star }[];
  gear: ReadonlyMap<string, string[]>;
}) {
  return (
    <div className="hex-row deck-row">
      {ids.map((id) => (
        <DeckUnit key={id} comp={comp} id={id} boardCount={boardCount} owned={owned} gear={gear.get(id) ?? []} />
      ))}
    </div>
  );
}

function DeckUnit({
  comp,
  id,
  boardCount,
  owned,
  gear,
}: {
  comp: Comp;
  id: string;
  boardCount: number;
  owned: readonly { championId: string; stars: Star }[];
  gear: readonly string[];
}) {
  const unit = champion(id);
  const stars = comp.threeStar.includes(id) ? 3 : 2;
  const planned: PlannedUnit = {
    championId: id,
    stars,
    temporary: false,
    role: id === comp.carryId ? "carry" : id === comp.tankId ? "tank" : comp.threeStar.includes(id) ? "core" : isTankUnit(id) ? "tank" : "unit",
  };
  const roll = deckRoll(comp, id, boardCount, owned);
  return (
    <div className="deck-unit">
      <TipButton comp={comp} unit={planned} label={`${unit.name}, ${unit.cost}코스트, ${stars}성`}>
        <span className="slot-art">
          <Portrait src={unit.icon} alt={unit.name} />
        </span>
        <Pips stars={stars} />
      </TipButton>
      {gear.length > 0 && (
        <span className="carry-gear">
          {gear.map((itemId) => {
            const face = itemFace(itemId);
            return <Portrait key={itemId} src={face.icon} alt={face.name} />;
          })}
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

function itemFace(id: string): { name: string; icon: string } {
  try {
    const item = itemOf(id);
    return { name: item.name, icon: item.icon };
  } catch {
    const emblem = emblems().find((entry) => entry.id === id);
    if (emblem) return { name: emblem.name, icon: emblem.icon };
    const row = Object.values(artifacts()).flat().find((artifact) => artifact.itemId === id);
    return { name: row?.name ?? knownItemName(id), icon: row?.icon ?? "" };
  }
}

function CraftStrip({ steps }: { steps: readonly CraftStep[] }) {
  return (
    <ul className="stat-strip">
      {steps.map((step) => {
        const face = itemFace(step.itemId);
        return (
          <li key={step.itemId}>
            <Portrait src={face.icon} alt={face.name} />
            <div>
              <span>{face.name}</span>
              <small>{adviceLabel(step)}</small>
            </div>
          </li>
        );
      })}
    </ul>
  );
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
