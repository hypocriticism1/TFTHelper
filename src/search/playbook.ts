/**
 * Korean playbook for the eight measured decks.
 * Sentences are built from the shop rules, stored actions, unlock defs, and holdout cards.
 * A flag flip changes the sentence. The holdout numbers stay the measured snapshot.
 */
import { BEST_ACTIONS } from "../data/bestActions.ts";
import { BEST_ACTIONS_19 } from "../data/bestActions19.ts";
import { HOLDOUT_RULES, HOLDOUT_SEEDS, JHIN_GLOVE_BOW_ITEM, holdoutCard, type HoldoutCard } from "../data/holdoutCards.ts";
import { champion, itemOf, items, traitOf } from "../data/guide.ts";
import {
  CAROUSEL_STAGE_2_TO_4,
  GUIDE_FINISHES,
  ITEM_BENCH,
  REROLL_GOLD,
  XP_BUY_AMOUNT,
  XP_BUY_GOLD,
  roundList,
  type GuideFinish,
} from "../data/published.ts";
import { SET19_FINISHES } from "../data/set19Guides.ts";
import { SET19_UNLOCK_DEFS } from "../data/set19Unlocks.ts";
import type { Comp } from "../data/types.ts";
import { altPlan } from "./altItems.ts";
import { carryFallbackIds, storedTankItems, tankItemUnit } from "./gear.ts";
import { REFORGE_ON_UNIT, reforgeSurplus } from "./itemTools.ts";
import { wilson } from "./shopStats.ts";
import { ANVIL_OFFERS, JHIN_PART_ROUNDS, SHOP_RULES, craftSaveFor } from "./shopRules.ts";
import type { RoundAction, ShopAction, UnlockDef } from "./buildupSim.ts";
import { hyperpopAction, hyperpopPins, hyperpopPlan, openersFor } from "./unlockPlan.ts";
import {
  LULU_CASTS,
  LULU_TRAIT_COMBATS,
  SERAPHINE_DEADLINE,
  SERAPHINE_REROLLS,
  TEEMO_HYPE,
  TEEMO_TRAIT_COMBATS,
  THRESH_CAPTIVATE_SECONDS,
  THRESH_TRAIT_COMBATS,
  TRISTANA_KILLS,
  TRISTANA_TRAIT_COMBATS,
  UNOWNED_SHOP_WEIGHT,
  nthPlayerCombat,
} from "./unlockProgress.ts";

const JHIN = "s19-classical-jhin";
const GLOVE = "DA_Component_SparringGloves";
const BOW = "DA_Component_RecurveBow";
const CLASSICAL = "DA_Virtuosos19";
const HYPERPOP = "DA_GlitterBomb19";

export type PlaybookSection = { heading: string; paragraphs: string[] };

export function formatRate(hits: number, n: number): string {
  const row = wilson(hits, n);
  const pct = (value: number) => (value * 100).toFixed(1);
  return `${row.hits}/${row.n} (${pct(row.p)}%, ${pct(row.low)}–${pct(row.high)})`;
}

export function playbookFor(comp: Comp): PlaybookSection[] | null {
  const actions = BEST_ACTIONS[comp.id] ?? BEST_ACTIONS_19[comp.id];
  const guide = [...GUIDE_FINISHES, ...SET19_FINISHES].find((row) => row.compId === comp.id);
  const card = holdoutCard(comp.id);
  if (!actions || !guide || !card) return null;
  const played = playedActions(comp.id, actions);
  const sections: PlaybookSection[] = [
    { heading: "초반", paragraphs: earlyParagraphs(comp) },
    { heading: "골드", paragraphs: goldParagraphs(comp, guide, actions, played) },
    { heading: "아이템", paragraphs: itemParagraphs(comp) },
    { heading: "완성", paragraphs: finishParagraphs(comp, guide, card) },
    { heading: "홀드아웃", paragraphs: rateParagraphs(card) },
  ];
  const notes = caveatParagraphs(comp, card);
  if (notes.length > 0) sections.push({ heading: "주의", paragraphs: notes });
  return sections;
}

export function playbookText(comp: Comp): string {
  return (playbookFor(comp) ?? []).flatMap((section) => [section.heading, ...section.paragraphs]).join("\n");
}

function earlyParagraphs(comp: Comp): string[] {
  const traits = traitNames(comp);
  const carry = champion(comp.carryId).name;
  const firstCopy = unlockDefs(comp).length > 0 ? "최종 덱 기물과 해금 오프너의 첫 장" : "최종 덱 기물의 첫 장";
  const lines = [
    `1단계에 이름 정해 둔 구매·판매 목록은 없다. 1-1부터 상점을 보고, ${traits.join(", ")} 중 하나가 있는 기물만 산다. 그 특성이 없으면 판다.`,
    `캐리는 ${carry}, ${copyWord(guideCopies(comp))}까지 산다. 다른 기물은 3장(2성)까지 산다. 순서는 캐리, 탱커 아이템 기물, ${firstCopy}, 빈 칸의 첫 장이다. 같으면 더 싼 쪽을 먼저 산다. 칸이 다 차고 피해·수비·특성 분기점이 있으며 최종 덱과 특성이 겹치는 기물이 2명 이상이면, 최종 덱과 캐리와 탱커가 아닌 대기 기물을 판다. 리롤 중에는 그 보드를 다른 기물로 채우지 않고 캐리와 탱커 아이템 기물만 더 산다.`,
  ];
  const starred = comp.threeStar.filter((id) => id !== comp.carryId);
  if (starred.length > 0) {
    lines.push(
      `3성 코어로 적힌 기물: ${starred.map((id) => champion(id).name).join(", ")}. 캐리가 아니면 상점은 3장에서 멈추고, 이미 더 있으면 9장까지 남긴다.`,
    );
  }
  const pin = pinParagraph(comp);
  if (pin) lines.push(pin);
  const defs = unlockDefs(comp);
  for (const def of defs) lines.push(unlockParagraph(comp, def));
  if (defs.length > 0) lines.push(unlockShopLine(defs.some((def) => def.check == null)));
  return lines;
}

function guideCopies(comp: Comp): number {
  const guide = [...GUIDE_FINISHES, ...SET19_FINISHES].find((row) => row.compId === comp.id);
  return guide?.carryCopies ?? 1;
}

function goldParagraphs(comp: Comp, guide: GuideFinish, stored: readonly RoundAction[], played: readonly RoundAction[]): string[] {
  const changed = played.some((row, index) => row.action !== stored[index]?.action);
  const planNote = hyperpopPins(comp.id)
    ? changed
      ? "하이퍼팝 계획이 일부 라운드의 선택을 바꿨다."
      : "하이퍼팝 계획은 저장된 골드 선택을 바꾸지 않는다."
    : "";
  const carousels = roundList()
    .filter((step) => step.kind === "carousel" && step.stage >= 2 && step.stage <= 4)
    .map((step) => step.id);
  const holes = missingShops(played, guide.stage);
  const holeText = holes.length > 0 ? `저장된 선택이 없는 상점 라운드(${groupIds(holes).join(", ")})는 50골드 이자다.` : "";
  return [
    [actionLine(played), `${carousels.join(", ")}는 돌림판이라 이 선택이 없다.`, holeText, planNote].filter(Boolean).join(" "),
    goldRules(guide, played, unlockDefs(comp).length > 0),
  ];
}

function itemParagraphs(comp: Comp): string[] {
  const carry = comp.carryItems.map(recipeName).join(", ");
  const tanks = storedTankItems(comp).map(recipeName);
  const tank = tankOf(comp);
  const tankLine = tank && tanks.length > 0 ? `탱커 ${champion(tank).name}: ${tanks.join(", ")}.` : "저장된 탱커 아이템은 없다.";
  const fallbacks = carryFallbackIds(comp).map((id) => itemOf(id).name);
  const shown = fallbacks.slice(0, 4);
  const rest = fallbacks.length - shown.length;
  const fallbackLine =
    shown.length === 0
      ? "이 캐리 표의 다음 아이템은 없다."
      : `차선은 ${shown.join(", ")}${rest > 0 ? ` 순이고, 표에 ${rest}개가 더 있다` : ""}. 캐리 칸이 3칸보다 적을 때만 앞에서부터 넣는다.`;
  const lines = [
    `캐리 ${champion(comp.carryId).name}: ${carry}. ${tankLine}`,
    craftLine(comp),
    fallbackLine,
  ];
  const alt = altLine(comp);
  if (alt) lines.push(alt);
  lines.push(carouselLine(comp));
  lines.push(toolsLine());
  return lines;
}

function finishParagraphs(comp: Comp, guide: GuideFinish, card: HoldoutCard): string[] {
  const tank = tankOf(comp);
  const before = pinParagraph(comp) ? "캐리와 해금 고정 기물 다음으로" : "캐리 다음으로";
  const place = tank
    ? `레벨 ${guide.level}부터 가지고 있는 ${josa(champion(tank).name)} 필드에 넣는다. 그 전에는 ${before}, 피해와 수비가 있고 최종 덱 특성을 켜는 기물을 고른다. 앞뒤 칸은 정하지 않는다.`
    : "저장된 탱커 기물은 없다.";
  const loose = SHOP_RULES.looseTank
    ? "만든 탱커 아이템은 탱커가 필드에 없어도 아이템 판정에 넣는다."
    : "탱커 아이템은 그 탱커가 필드에 있을 때만 아이템 판정에 넣는다.";
  const when = SHOP_RULES.itemAtFiveOne
    ? "아이템 판정은 5-1 상점이 끝난 뒤다. 캐리 핵심 3개가 없으면 표의 다음 아이템으로 빈 칸을 채우고, 저장된 탱커 아이템을 본다."
    : `아이템 판정은 가이드 단계 ${guide.stage}이다.`;
  return [
    `가이드 문장은 "${guide.text}"이다. 기물 조건은 레벨 ${guide.level}, 필드 위의 캐리 ${champion(comp.carryId).name} ${guide.carryCopies}장, 골드 ${guide.minGold} 이상이다. 탱커가 필드에 있는지는 기물 조건에 넣지 않는다. 그 조건을 맞춘 판의 중앙 라운드는 ${card.unitMedianStage}이다.`,
    `${place} ${when} ${loose} 전투는 이길 확률과 질 확률이 같다. 등수와 강함은 이 글의 범위 밖이다.`,
  ];
}

function rateParagraphs(card: HoldoutCard): string[] {
  const timing = HOLDOUT_RULES.itemAtFiveOne
    ? "4-2와 4-5는 그 라운드 처리 직후, 대기 모루를 열기 전이다. 5-1은 대기 모루를 연 뒤라 아이템 판정과 같다."
    : "아이템 수는 측정 파일의 판정 시점이다.";
  return [
    `${card.trials}판, 시드 ${HOLDOUT_SEEDS.replace("-", "–")}, 다른 플레이어 장수는 빼지 않음, Wilson 95%. 기물 ${formatRate(card.unit.hits, card.unit.n)}. 맞춘 판의 중앙 라운드는 ${card.unitMedianStage}이고, 2-1을 1로 세면 ${card.unitMedianRound}이다.`,
    `아이템 4-2 ${formatRate(card.itemAt42.hits, card.itemAt42.n)}. 4-5 ${formatRate(card.itemAt45.hits, card.itemAt45.n)}. 5-1 ${formatRate(card.itemAt51.hits, card.itemAt51.n)}. ${timing}`,
    card.source,
  ];
}

function caveatParagraphs(comp: Comp, card: HoldoutCard): string[] {
  const lines: string[] = [];
  const saved = saveCaveat(comp);
  if (saved) lines.push(saved);
  if (comp.id === JHIN) lines.push(gloveBowCaveat(card));
  return lines;
}

function saveCaveat(comp: Comp): string | null {
  if (!craftSaveFor(comp.id)) return null;
  const top = openingDeficit(comp)[0];
  if (!top) return null;
  const users = carryFallbackIds(comp)
    .filter((id) => itemOf(id).recipe?.includes(top.id))
    .map((id) => itemOf(id).name);
  if (users.length === 0) return null;
  return `${itemOf(top.id).name} 차선(${users.join(", ")})은 서두르지 않는다. 아직 못 만든 핵심이나 탱커 아이템이 그 재료를 쓰면 합치지 않는다.`;
}

function gloveBowCaveat(card: HoldoutCard): string {
  const rounds = [...JHIN_PART_ROUNDS].join(", ");
  const glove = itemOf(GLOVE).name;
  const bow = itemOf(BOW).name;
  const measured = formatRate(JHIN_GLOVE_BOW_ITEM.hits, JHIN_GLOVE_BOW_ITEM.n);
  const current = formatRate(card.itemAt51.hits, card.itemAt51.n);
  const measuredRow = wilson(JHIN_GLOVE_BOW_ITEM.hits, JHIN_GLOVE_BOW_ITEM.n);
  const currentRow = wilson(card.itemAt51.hits, card.itemAt51.n);
  const gap = measuredRow.high < currentRow.low ? " 두 구간은 겹치지 않는다." : "";
  if (SHOP_RULES.jhinGloveBow) {
    return `${rounds}에는 아직 못 만든 핵심이나 탱커 아이템이 ${glove}나 ${josa(bow)} 필요로 하면 ${glove}, 그다음 ${bow} 순으로 집는다. 돌림판의 고르기와, 제안에 그 재료가 있을 때의 재료 모루가 해당된다. 균등 줄과 이 구간 밖은 부족한 재료 규칙을 쓴다. 이 우선만 켠 홀드아웃의 5-1 아이템은 ${measured}이다.`;
  }
  return `지금은 가장 부족한 재료를 집는다. ${rounds}에 ${glove} 다음 ${josa(bow)} 우선한 홀드아웃의 5-1 아이템은 ${measured}이다. 그 우선 없이 재료만 아낀 기본값은 ${current}이다.${gap}`;
}

function pinParagraph(comp: Comp): string | null {
  const lines: string[] = [];
  if (SHOP_RULES.unlockPath && comp.units.includes("DA_Thresh19")) {
    const openers = openersFor(comp.id).map((id) => champion(id).name);
    const trait = traitOf(CLASSICAL).name;
    const opener = openers.length > 0 ? `기본 오프너는 ${openers.join(", ")}이고, 한 장씩 산다. ` : "";
    lines.push(
      `${iga(champion("DA_Thresh19").name)} 해금되기 전까지 ${trait} 2명을 필드에 둔다. 특성은 2명부터 켜진다. ${opener}필드에 올릴 기물은 오프너, 최종 덱 기물, 캐리 중 싼 쪽부터다.`,
    );
  }
  if (SHOP_RULES.hyperpopUnlock && SHOP_RULES.unlockPath && hyperpopPins(comp.id)) {
    const waiting = ["DA_Lulu19", "DA_Tristana19", "DA_Teemo19"]
      .filter((id) => comp.units.includes(id))
      .map((id) => champion(id).name);
    lines.push(
      `${waiting.join(", ")} 중 하나라도 해금 전이면 캐리와 ${josa(champion("DA_Kobuko19").name)} 필드에 둔다. ${iga(traitOf(HYPERPOP).name)} 있는 기물만 고정한다.`,
    );
  }
  return lines.length > 0 ? lines.join(" ") : null;
}

function unlockParagraph(comp: Comp, def: UnlockDef): string {
  const name = champion(def.championId).name;
  const head = `${name}. 공개 문장은 "${def.text}".`;
  if (def.championId === "DA_Lulu19" || def.championId === "DA_Tristana19" || def.championId === "DA_Teemo19") {
    if (SHOP_RULES.unlockPath && SHOP_RULES.hyperpopUnlock) {
      const count = def.championId === "DA_Teemo19" ? TEEMO_TRAIT_COMBATS : def.championId === "DA_Lulu19" ? LULU_TRAIT_COMBATS : TRISTANA_TRAIT_COMBATS;
      return `${head} ${assumedCombats(HYPERPOP, count)}`;
    }
    const published =
      def.championId === "DA_Lulu19"
        ? `하이퍼팝 스킬 ${LULU_CASTS}회`
        : def.championId === "DA_Tristana19"
          ? `하이퍼팝이 켜진 승리 전투의 처치 ${TRISTANA_KILLS}회. 한 승리는 1로 센다`
          : `별 열광 ${TEEMO_HYPE}. 처치 열광은 더하지 않는다`;
    return `${head} 전투 수 가정이 꺼져 있으면 ${published}로 센다.`;
  }
  if (def.championId === "DA_Thresh19") {
    if (SHOP_RULES.unlockPath) return `${head} ${assumedCombats(CLASSICAL, THRESH_TRAIT_COMBATS)}`;
    return `${head} 전투 수 가정이 꺼져 있으면 매료 ${THRESH_CAPTIVATE_SECONDS}초를 센다.`;
  }
  if (def.championId === "DA_Seraphine19_Indie") {
    const plan = hyperpopPlan();
    const moved = comp.id === "s19-hyperpop-ziggs" && plan.rerollStages.length > 0;
    const planLine = moved
      ? `하이퍼팝 계획이 ${plan.rerollStages.join(", ")}를 리롤로 바꾼다.`
      : "이 덱의 계획은 그 새로고침을 앞당기지 않는다. 저장된 리롤에서 실제로 낸 유료 새로고침만 세고, 무료 상점은 세지 않는다.";
    return `${head} 유료 새로고침 ${SERAPHINE_REROLLS}회를 ${SERAPHINE_DEADLINE} 전에만 센다. ${planLine}`;
  }
  if (!def.check) return `${head} 이 문장은 표시만 하고 시뮬은 굴리지 않는다.`;
  const level = def.level != null ? `레벨 ${def.level} 이상. ` : "";
  if (def.check.kind === "holder") {
    const unit = champion(def.check.unitId).name;
    return `${head} ${level}${unit} ${def.check.copies}장과 재료 또는 완성 아이템 ${def.check.items}개면, 그 아이템을 ${unit}에게 장착한 것으로 본다.`;
  }
  if (def.check.kind === "trait-items") {
    const traits = def.check.traits.map((id) => traitOf(id).name).join(" 또는 ");
    return `${head} ${level}${traits} 기물을 가지고 재료와 완성 아이템이 합쳐 ${def.check.items}개 이상이면 해금한다. 장착 칸은 옮기지 않는다.`;
  }
  if (def.check.kind === "component") {
    return `${head} ${level}가방에 아직 조합하지 않은 ${iga(itemOf(def.check.componentId).name)} 있고, 문장에 적힌 기물을 가지고 있으면 해금한다. 그 재료를 기물 칸에 옮기지는 않는다.`;
  }
  if (def.check.kind === "gold") {
    return `${head} ${level}전투가 끝난 직후 골드가 ${def.check.gold} 이상이면 해금한다. 이자는 그 골드에 더하지 않는다.`;
  }
  return `${head} ${level}가정: 전방 2열 배치는 칸을 옮기지 않는다. 레벨만 되면 해금한 것으로 본다.`;
}

function assumedCombats(traitId: string, count: number): string {
  const trait = traitOf(traitId);
  const need = trait.breakpoints[0] ?? 2;
  const at = nthPlayerCombat("2-2", count);
  const mapped = at ? ` 2-2부터 켜져 있으면 ${count}회째는 ${at}이다.` : "";
  return `가정: ${trait.name} ${need}명을 필드에 둔 플레이어 전투 ${count}회로 센다. 승리는 요구하지 않는다.${mapped} 증강, 돌림판, 크립은 세지 않는다.`;
}

function unlockShopLine(hasQuest: boolean): string {
  if (!SHOP_RULES.unlockShop) {
    return hasQuest
      ? "해금 상점이 꺼져 있으면 전투 수 퀘스트는 풀에 들어가지 않는다. 조건이 있는 해금은 벤치에 1장을 준다."
      : "해금 상점이 꺼져 있으면 조건을 채울 때 벤치에 1장을 준다.";
  }
  const pct = Math.round(UNOWNED_SHOP_WEIGHT * 100);
  const bypass = SHOP_RULES.unlockPath ? " 그 칸은 50골드, 다음 레벨 값, 최소 골드를 넘어서도 산다." : "";
  return `해금되면 벤치에 주지 않고 상점 풀에 넣은 뒤, 다음 상점의 가장 오른쪽 칸에 1장을 띄운다. 아직 없으면 가중치는 남은 장수의 ${pct}%이고, 한 장을 사면 보통 가중치다.${bypass}`;
}

function craftLine(comp: Comp): string {
  if (!SHOP_RULES.stagedCraft) return "단계 조합이 꺼져 있으면 캐리와 탱커 아이템이 한 번에 전부 가능할 때만 합친다.";
  const save = craftSaveFor(comp.id)
    ? "재료 아끼기가 켜져 있어, 핵심도 탱커 아이템도 아닌 조합이 아직 못 만든 핵심이나 탱커 아이템의 재료를 가져가면 그 조합을 미룬다."
    : "재료 아끼기가 꺼져 있어 차선도 재료가 되면 합친다. 대체 칸을 채우는 조합만, 그 칸이 아닌 핵심의 재료를 가져가면 미룬다.";
  return `재료는 받자마자 전부 합치지 않는다. 순서는 캐리 핵심, 캐리 칸이 3칸보다 적으면 차선, 그다음 탱커 아이템이다. 한 번에 하나고, 같은 완성 아이템은 한 개만 만든다. ${save}`;
}

function altLine(comp: Comp): string | null {
  if (!SHOP_RULES.altItems) return null;
  const plan = altPlan(comp.id);
  if (!plan) return null;
  const bits = [...plan.carry, ...plan.tank].map(
    (row) => `${itemOf(row.insteadOf).name} 칸은 ${row.accept.map((id) => itemOf(id).name).join(", ")}도 된다`,
  );
  return `대체: ${bits.join(". ")}. 대체를 만들면 그 칸의 원래 아이템은 더 만들지 않는다.`;
}

function carouselLine(comp: Comp): string {
  const picks = roundList()
    .filter((step) => step.kind === "carousel" && step.stage >= 2 && step.stage <= 4)
    .map((step) => step.id);
  const choose = CAROUSEL_STAGE_2_TO_4.filter((row) => row.grant === "choose").map((row) => String(row.weight));
  const random = CAROUSEL_STAGE_2_TO_4.filter((row) => row.grant === "random").map((row) => String(row.weight));
  const later = roundList()
    .filter((step) => step.kind === "carousel" && step.stage > 4)
    .map((step) => step.id);
  const chooseText = choose.join("·");
  const randomText = random.join("·");
  const head = `고르는 돌림판은 ${picks.join(", ")}이다. 가중치 ${chooseText}${eun(chooseText)} 재료를 고르고, 가중치 ${randomText}${eun(randomText)} ${componentCount()}종을 균등하게 집는다. ${later.join(", ")}는 고르지 않는다.`;
  const top = openingDeficit(comp)[0];
  const empty = top ? ` 빈 가방에서는 ${iga(itemOf(top.id).name)} ${top.count}장으로 가장 부족하다.` : "";
  if (comp.id === JHIN && SHOP_RULES.jhinGloveBow) {
    const rounds = [...JHIN_PART_ROUNDS].join(", ");
    return `${head} ${rounds}에는 ${itemOf(GLOVE).name}, 그다음 ${josa(itemOf(BOW).name)} 먼저 본다. 그 밖에는 ${gapOrCore()}${empty}`;
  }
  return `${head} ${gapOrCore()}${SHOP_RULES.gapCarousel ? empty : ""}`;
}

function gapOrCore(): string {
  if (SHOP_RULES.gapCarousel) return "고르는 줄은 아직 못 만든 캐리 핵심과 저장된 탱커 아이템 중 가장 부족한 재료를 집는다. 부족분이 같으면 재료 아이디 순으로 앞선 쪽이다.";
  if (SHOP_RULES.coreCarousel) return "고르는 줄은 캐리 핵심에 없는 재료, 빈 칸의 차선, 탱커 재료 순이다.";
  return "고르는 줄은 완성 진행이 가장 나아지는 재료다.";
}

function toolsLine(): string {
  const bits: string[] = [];
  if (SHOP_RULES.itemReforge) {
    const surplus = reforgeSurplus ? "자리가 남으면 더 이상 필요 없는 재료도 같이 바꾼다." : "재료는 바꾸지 않는다.";
    bits.push(
      `조합기는 저장된 칸에 안 맞는 완성 아이템을 같은 종류에서 균등하게 바꾼다. 한 번에 최대 ${REFORGE_ON_UNIT}개다. ${surplus} 방금 바꾼 것은 다음 한 번에 빠지고, 뒤집개와 프라이팬은 빼 둔다.`,
    );
  }
  if (SHOP_RULES.itemRemover) {
    bits.push("제거기는 캐리나 탱커를 사기 전에 만들어 치워 둔 아이템을, 그 기물을 산 뒤에 옮긴다. 옮기면 제거기 1개를 쓴다.");
  }
  if (SHOP_RULES.holdAnvil) {
    bits.push(
      `모루는 다음 돌림판이나 크립까지 열지 않는다. 대기석이 ${ITEM_BENCH}칸이면 가장 오래된 모루부터 연다. 재료 모루는 ${componentCount()}종 중 ${ANVIL_OFFERS}개, 완성 모루는 완성 아이템 ${ANVIL_OFFERS}개 중에서 캐리 칸이 더 차고 그다음 탱커 칸이 더 차는 제안을 고른다.`,
    );
  } else {
    bits.push(`모루는 받는 즉시 연다. 제시는 ${ANVIL_OFFERS}개다.`);
  }
  if (SHOP_RULES.itemGrants) {
    const focus = SHOP_RULES.focusComponents
      ? "핵심 재료 집중이 켜져 있으면 완성 아이템이 덜 모인 동안 탱커 재료도 같이 본다."
      : "증강 제안은 캐리 핵심에 필요한 재료가 많은 쪽을 고른다.";
    bits.push(`증강은 재료, 완성 아이템, 모루를 주는 문장만 받는다. ${focus}`);
  }
  return bits.join(" ");
}

function goldRules(guide: GuideFinish, played: readonly RoundAction[], hasUnlock: boolean): string {
  const floor = guide.minGold > 0 ? `가이드 레벨 뒤에는 ${guide.minGold}골드를 리롤과 구매로 남긴다.` : "최소 골드는 0이다.";
  const split = played.some((row) => row.action === "split")
    ? " 리롤 후 레벨은 레벨 값을 남기고 리롤한 다음 그 레벨을 산다."
    : "";
  const essential = hasUnlock ? "최종 덱 기물과 해금 오프너의 첫 장" : "최종 덱 기물의 첫 장";
  return `이자 라운드에서는 골드가 50 이상일 때 50 아래로 내리지 않는다. 가이드 레벨 전에는 그 라운드만 다음 레벨 값(${XP_BUY_GOLD}골드에 경험치 ${XP_BUY_AMOUNT})을 필수 기물 외의 구매에 쓰지 않는다. 필수 기물은 부족한 캐리, 탱커 아이템 기물의 첫 장, ${essential}, 빈 칸의 첫 장이다. 리롤은 ${REROLL_GOLD}골드이고, 칸이 다 차고 피해·수비·특성 분기점이 있으며 최종 덱과 특성이 겹치는 기물이 2명 이상이고 캐리 장수가 찼거나 그 레벨에 캐리 비용이 없으면 멈춘다. ${floor} 레벨 라운드는 이미 오르지 않았으면 한 단계를 산 뒤 상점을 본다.${split}`;
}

function playedActions(compId: string, actions: readonly RoundAction[]): RoundAction[] {
  return actions.map((row) => ({
    stage: row.stage,
    action: SHOP_RULES.hyperpopUnlock && SHOP_RULES.unlockPath ? hyperpopAction(compId, row.stage, row.action) : row.action,
  }));
}

function missingShops(actions: readonly RoundAction[], guideStage: string): string[] {
  const have = new Set(actions.map((row) => row.stage));
  const endId = SHOP_RULES.itemAtFiveOne ? "5-1" : guideStage;
  const index = new Map(roundList().map((step, at) => [step.id, at]));
  const end = index.get(endId) ?? -1;
  const holes: string[] = [];
  for (const step of roundList()) {
    const at = index.get(step.id) ?? -1;
    if (at < 0 || at > end) continue;
    if (step.kind === "carousel") continue;
    if (!have.has(step.id)) holes.push(step.id);
  }
  return holes;
}

function actionLine(actions: readonly RoundAction[]): string {
  const index = new Map(roundList().map((step, at) => [step.id, at]));
  const label: Record<ShopAction, string> = {
    save: "50골드 이자",
    level: "레벨",
    reroll: "리롤",
    split: "리롤 후 레벨",
  };
  const runs: { action: ShopAction; from: string; to: string }[] = [];
  for (const row of actions) {
    const last = runs.at(-1);
    const adjacent = last != null && (index.get(row.stage) ?? -1) === (index.get(last.to) ?? -2) + 1;
    if (last && last.action === row.action && adjacent) last.to = row.stage;
    else runs.push({ action: row.action, from: row.stage, to: row.stage });
  }
  return (
    runs
      .map((run) => (run.from === run.to ? `${run.from} ${label[run.action]}` : `${run.from}~${run.to} ${label[run.action]}`))
      .join(". ") + "."
  );
}

function groupIds(ids: readonly string[]): string[] {
  const order = roundList().map((step) => step.id);
  const index = new Map(order.map((id, at) => [id, at]));
  const sorted = [...ids].sort((left, right) => (index.get(left) ?? 0) - (index.get(right) ?? 0));
  const groups: string[] = [];
  let from = sorted[0];
  let prev = sorted[0];
  if (!from || !prev) return groups;
  for (const id of sorted.slice(1)) {
    if ((index.get(id) ?? -1) === (index.get(prev) ?? -2) + 1) {
      prev = id;
      continue;
    }
    groups.push(from === prev ? from : `${from}~${prev}`);
    from = id;
    prev = id;
  }
  groups.push(from === prev ? from : `${from}~${prev}`);
  return groups;
}

function openingDeficit(comp: Comp): { id: string; count: number }[] {
  const need = new Map<string, number>();
  const ids = [...comp.carryItems, ...storedTankItems(comp).filter((id) => !comp.carryItems.includes(id))];
  for (const id of ids) {
    const recipe = itemOf(id).recipe;
    if (!recipe) continue;
    for (const part of recipe) {
      if (!isEight(part)) continue;
      need.set(part, (need.get(part) ?? 0) + 1);
    }
  }
  return [...need.entries()]
    .map(([id, count]) => ({ id, count }))
    .sort((left, right) => right.count - left.count || left.id.localeCompare(right.id));
}

function isEight(id: string): boolean {
  const item = itemOf(id);
  return item.kind === "component" && !id.includes("Spatula") && !id.includes("FryingPan");
}

function componentCount(): number {
  return items().filter((item) => item.kind === "component" && !item.id.includes("Spatula") && !item.id.includes("FryingPan")).length;
}

function tankOf(comp: Comp): string | null {
  if (!SHOP_RULES.stagedCraft) return tankItemUnit(comp);
  return comp.tankId ? comp.tankId : null;
}

function unlockDefs(comp: Comp): UnlockDef[] {
  return comp.units.flatMap((id) => {
    const def = SET19_UNLOCK_DEFS.find((row) => row.championId === id);
    return def ? [def] : [];
  });
}

function traitNames(comp: Comp): string[] {
  const seen = new Set<string>();
  const names: string[] = [];
  for (const id of comp.units) {
    for (const trait of champion(id).traits) {
      if (seen.has(trait)) continue;
      seen.add(trait);
      names.push(traitOf(trait).name);
    }
  }
  return names;
}

function recipeName(id: string): string {
  const item = itemOf(id);
  if (!item.recipe) return item.name;
  return `${item.name}(${item.recipe.map((part) => itemOf(part).name).join("+")})`;
}

function copyWord(copies: number): string {
  if (copies >= 9) return `${copies}장(3성)`;
  if (copies >= 3) return `${copies}장(2성)`;
  return `${copies}장`;
}

function batchim(name: string): boolean {
  const last = name.charCodeAt(name.length - 1);
  return last >= 0xac00 && last <= 0xd7a3 && (last - 0xac00) % 28 !== 0;
}

function eun(text: string): string {
  const last = text.at(-1) ?? "";
  if ("013678".includes(last)) return "은";
  if ("2459".includes(last)) return "는";
  return batchim(text) ? "은" : "는";
}

function josa(name: string): string {
  return `${name}${batchim(name) ? "을" : "를"}`;
}

function iga(name: string): string {
  return `${name}${batchim(name) ? "이" : "가"}`;
}
