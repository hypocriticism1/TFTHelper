import { DECISION_FEATURE_COUNT, type DecisionPolicy, type DecisionView, type ShopAction } from "./buildupSim.ts";
import { TRAINED_SPECS } from "./decisionNetSpecs.ts";

/**
 * Small MLP that scores the three shop actions already in the buildup sim.
 * It does not replace BEST_ACTIONS or BEST_ACTIONS_19. `simulateBuildups` is unchanged.
 *
 * `trainedPolicy(compId)` returns a policy for a comp whose network matched or
 * beat that comp's stored script on trials 0–399. It returns null for the
 * other stored comps; keep their stored action list. Set 19 comps have to be
 * scored inside `withRoster` (the same roster as the set 19 self-check).
 *
 * `countChainWithPolicy(comp, trainedPolicy(comp.id), 400)` uses the stored
 * path's seeds: hash(comp id) + trial * 997. The network keeps the stored
 * action unless its action score is higher by that comp's margin.
 */

export const MAX_SHOP_ROUNDS = 19;
export const DECISION_HIDDEN = 16;
export const DECISION_INPUTS = DECISION_FEATURE_COUNT + MAX_SHOP_ROUNDS;
export const NET_ACTIONS = ["reroll", "level", "save"] as const;

export type DecisionNetSpec = {
  compId: string;
  script: readonly ShopAction[];
  /** Below 0, pick the highest score. Otherwise leave the script unless a score clears it by this much. */
  margin: number;
  w1: readonly (readonly number[])[];
  b1: readonly number[];
  w2: readonly (readonly number[])[];
  b2: readonly number[];
};

export function fillInput(features: readonly number[], roundIndex: number, dest: number[]) {
  if (features.length !== DECISION_FEATURE_COUNT) throw new Error("decision feature width");
  if (roundIndex < 0 || roundIndex >= MAX_SHOP_ROUNDS) throw new Error(`round ${roundIndex}`);
  for (let index = 0; index < DECISION_FEATURE_COUNT; index += 1) dest[index] = features[index] ?? 0;
  for (let index = 0; index < MAX_SHOP_ROUNDS; index += 1) dest[DECISION_FEATURE_COUNT + index] = index === roundIndex ? 1 : 0;
}

export function forwardQ(spec: DecisionNetSpec, input: readonly number[]): [number, number, number] {
  const hidden = DECISION_HIDDEN;
  const width = DECISION_INPUTS;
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

export function chooseAction(spec: DecisionNetSpec, view: DecisionView): ShopAction {
  const input = new Array<number>(DECISION_INPUTS);
  fillInput(view.features, view.roundIndex, input);
  const scores = forwardQ(spec, input);
  const script = spec.script[view.roundIndex] ?? "save";
  const scriptIndex = NET_ACTIONS.indexOf(script);
  let best = scriptIndex >= 0 ? scriptIndex : 2;
  let bestScore = scores[best] ?? 0;
  const margin = spec.margin;
  for (let action = 0; action < 3; action += 1) {
    const score = scores[action] ?? 0;
    const clears = margin < 0 ? score > bestScore : score > bestScore + margin;
    if (clears) {
      best = action;
      bestScore = score;
    }
  }
  return NET_ACTIONS[best] ?? "save";
}

export function policyFromSpec(spec: DecisionNetSpec): DecisionPolicy {
  return (view) => chooseAction(spec, view);
}

const TRAINED_BY_COMP = new Map(TRAINED_SPECS.map((spec) => [spec.compId, spec]));

/** Shop policy for one stored comp, or null when that comp keeps its stored script. */
export function trainedPolicy(compId: string): DecisionPolicy | null {
  const spec = TRAINED_BY_COMP.get(compId);
  return spec ? policyFromSpec(spec) : null;
}
