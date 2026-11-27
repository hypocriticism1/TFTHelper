import { champion } from "./data/champions.ts";
import { itemOf } from "./data/items.ts";
import { traitOf } from "./data/traits.ts";
import type { TraitId } from "./data/types.ts";
import type { ItemPlanRow } from "./search/score.ts";
import type { Action, TraitLine, UnitRef } from "./search/pathfinder.ts";

export function unitLabel(ref: UnitRef): string {
  return `${champion(ref.championId).name} ${ref.stars}성`;
}

export function formatAction(action: Action): string {
  switch (action.kind) {
    case "level":
      if (action.shortfall > 0) {
        return `레벨 ${action.from} → ${action.to}. 경험치 ${action.gold}골드가 필요한데, ${action.shortfall}골드가 모자랍니다.`;
      }
      return `레벨 ${action.from} → ${action.to}. 경험치 ${action.gold}골드를 사용합니다.`;
    case "buy": {
      const unit = champion(action.championId);
      const total = action.costEach * action.count;
      return `구매: ${unit.name} 1성 ${action.count}장, ${total}골드. 이 레벨 ${unit.cost}코스트 단순 확률 ${action.odds}%. 상점에 그 기물이 있다는 뜻은 아닙니다.`;
    }
    case "sell": {
      const name = champion(action.championId).name;
      const why = action.reason === "fund" ? "이 덱 우선순위 밖의 1성을 팔아 구매 골드를 만듭니다." : "대기석 9칸을 넘겨 팝니다.";
      return `판매: ${name} ${action.stars}성 ${action.count}장, +${action.goldEach * action.count}골드. ${why}`;
    }
    case "combine": {
      const name = champion(action.championId).name;
      return `합성: ${name} ${action.fromStars}성 ${action.groups * 3}장 → ${action.toStars}성 ${action.groups}장.`;
    }
    case "move": {
      const from = action.from === "board" ? "보드" : "대기석";
      const to = action.to === "board" ? "보드" : "대기석";
      return `이동: ${action.units.map(unitLabel).join(", ")}. ${from} → ${to}.`;
    }
    case "keep": {
      const where = action.zone === "board" ? "보드 유지" : "대기석 유지";
      return `${where}: ${action.units.map(unitLabel).join(", ")}.`;
    }
    default:
      return "";
  }
}

export function formatTrait(line: TraitLine): string {
  const name = traitOf(line.traitId as TraitId).name;
  if (line.tier === 0) {
    return line.nextAt ? `${name} ${line.count} · 미발동 · ${line.nextAt}명 필요` : `${name} ${line.count} · 미발동`;
  }
  return line.nextAt ? `${name} ${line.count} · ${line.tier}구간 · 다음 ${line.nextAt}` : `${name} ${line.count} · ${line.tier}구간`;
}

export function formatItemStatus(row: ItemPlanRow): string {
  const name = itemOf(row.itemId).name;
  if (row.status === "owned") return `${name}: 완성템을 이미 갖고 있습니다.`;
  if (row.status === "craftable") {
    return `${name}: 재료가 맞습니다 (${row.held.map((id) => itemOf(id).short).join("+")}).`;
  }
  if (row.status === "partial") {
    const held = row.held.map((id) => itemOf(id).short).join(", ");
    const missing = row.missing.map((id) => itemOf(id).short).join(", ");
    return `${name}: 가진 재료 ${held}. 없는 재료 ${missing}.`;
  }
  const missing = row.missing.map((id) => itemOf(id).short).join("+");
  return `${name}: 재료가 없습니다${missing ? ` (${missing})` : ""}.`;
}

export function formatScore(value: number): string {
  return value.toFixed(1);
}
