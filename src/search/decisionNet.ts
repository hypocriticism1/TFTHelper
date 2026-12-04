import { ANY_DECK_FEATURE_COUNT, type DecisionPolicy, type DecisionView, type ShopAction } from "./buildupSim.ts";
import { ANY_DECK_SPECS } from "./decisionNetSpecs.ts";

/**
 * 한 조합을 고정하지 않는다.
 * 레벨마다 그때 사던 덱의 강한 보드를 이정표로 본다. 강한 보드는 조합 특성이 켜지고 피해와 수비가 모두 있는 보드이며, 정해 둔 한 판 배치가 아니다.
 * 상점에 나온 기물, 특히 캐리를 보고 목표 덱을 바꾼다. 그 덱의 가이드 단계까지 저장된 상위 덱 중 아무거나 끝나면 성공이다.
 * 행동은 리롤, 레벨, 50골드 이자뿐이다.
 *
 * 세트 18: countAnyDeck("18", anyDeckPolicy("18"), 400)
 * 세트 19: 셀프체크와 같은 withRoster 안에서 countAnyDeck("19", anyDeckPolicy("19"), 400)
 * 정책이 null이면 상점 목표의 저장 행동만 따른다.
 * 시드는 anyDeckSeed(세트, 판)이고, 고정 목표도 같은 시드다.
 * 네트워크는 그 저장 행동을 두고, 점수 차가 margin보다 클 때만 다른 행동을 고른다.
 */

export const MAX_SHOP_ROUNDS = 19;
export const DECISION_HIDDEN = 16;
export const ANY_DECK_INPUTS = ANY_DECK_FEATURE_COUNT + MAX_SHOP_ROUNDS;
export const NET_ACTIONS = ["reroll", "level", "save"] as const;

export type AnyDeckSpec = {
  setId: "18" | "19";
  /** 0 미만이면 최고 점수. 그 외에는 힌트 행동보다 이 값 이상 높을 때만 바꾼다. */
  margin: number;
  w1: readonly (readonly number[])[];
  b1: readonly number[];
  w2: readonly (readonly number[])[];
  b2: readonly number[];
};

export function fillAnyInput(features: readonly number[], roundIndex: number, dest: number[]) {
  if (features.length !== ANY_DECK_FEATURE_COUNT) throw new Error("any-deck feature width");
  if (roundIndex < 0 || roundIndex >= MAX_SHOP_ROUNDS) throw new Error(`round ${roundIndex}`);
  for (let index = 0; index < ANY_DECK_FEATURE_COUNT; index += 1) dest[index] = features[index] ?? 0;
  for (let index = 0; index < MAX_SHOP_ROUNDS; index += 1) dest[ANY_DECK_FEATURE_COUNT + index] = index === roundIndex ? 1 : 0;
}

export function forwardAny(spec: AnyDeckSpec, input: readonly number[]): [number, number, number] {
  const hidden = DECISION_HIDDEN;
  const width = ANY_DECK_INPUTS;
  const activity = new Array<number>(hidden);
  for (let row = 0; row < hidden; row += 1) {
    const weights = spec.w1[row];
    let sum = spec.b1[row] ?? 0;
    for (let column = 0; column < width; column += 1) sum += (weights?.[column] ?? 0) * (input[column] ?? 0);
    activity[row] = sum > 0 ? sum : 0;
  }
  const scores: [number, number, number] = [spec.b2[0] ?? 0, spec.b2[1] ?? 0, spec.b2[2] ?? 0];
  for (let action = 0; action < 3; action += 1) {
    const weights = spec.w2[action];
    for (let row = 0; row < hidden; row += 1) scores[action] += (weights?.[row] ?? 0) * (activity[row] ?? 0);
  }
  return scores;
}

export function chooseAnyAction(spec: AnyDeckSpec, view: DecisionView): ShopAction {
  const input = new Array<number>(ANY_DECK_INPUTS);
  fillAnyInput(view.features, view.roundIndex, input);
  const scores = forwardAny(spec, input);
  const hint = view.hint ?? "save";
  const hintIndex = NET_ACTIONS.indexOf(hint);
  let best = hintIndex >= 0 ? hintIndex : 2;
  let bestScore = scores[best] ?? 0;
  for (let action = 0; action < 3; action += 1) {
    const score = scores[action] ?? 0;
    const clears = spec.margin < 0 ? score > bestScore : score > bestScore + spec.margin;
    if (clears) {
      best = action;
      bestScore = score;
    }
  }
  return NET_ACTIONS[best] ?? "save";
}

export function policyFromAnySpec(spec: AnyDeckSpec): DecisionPolicy {
  return (view) => chooseAnyAction(spec, view);
}

const ANY_BY_SET = new Map(ANY_DECK_SPECS.map((spec) => [spec.setId, spec]));

/** 세트 18 또는 19. 학습 가중치가 없으면 null이고, 그때는 상점 목표의 저장 행동을 쓴다. */
export function anyDeckPolicy(setId: "18" | "19"): DecisionPolicy | null {
  const spec = ANY_BY_SET.get(setId);
  return spec ? policyFromAnySpec(spec) : null;
}
