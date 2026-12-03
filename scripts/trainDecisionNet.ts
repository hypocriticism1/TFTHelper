import { mkdirSync, writeFileSync } from "node:fs";
import { BEST_ACTIONS } from "../src/data/bestActions.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import { COMPS } from "../src/data/comps.ts";
import type { Comp } from "../src/data/types.ts";
import { SET19 } from "../src/data/seasons/set19.ts";
import { SET19_FINISHES, SET19_MARKS, SET19_UNLOCKS } from "../src/data/set19Guides.ts";
import { STORED_PATHS } from "../src/data/storedPaths.ts";
import { STORED_PATHS_19 } from "../src/data/storedPaths19.ts";
import {
  DECISION_HIDDEN,
  DECISION_INPUTS,
  NET_ACTIONS,
  fillInput,
  forwardQ,
  policyFromSpec,
  type DecisionNetSpec,
} from "../src/search/decisionNet.ts";
import {
  chainAtTrial,
  countChain,
  countChainWithPolicy,
  withRoster,
  type DecisionPolicy,
  type DecisionView,
  type RoundAction,
  type ShopAction,
  type SimRoster,
} from "../src/search/buildupSim.ts";

const HIDDEN = DECISION_HIDDEN;
const INPUTS = DECISION_INPUTS;
const MARGINS = [-1, 0, 0.01, 0.02, 0.04, 0.06, 0.08, 0.12, 0.2];
const HOLD_FROM = 400;
const HOLD_COUNT = 300;
const TRAIN_FROM = 2000;

type Sample = { x: number[]; returns: [number, number, number] };

type Weights = {
  w1: number[][];
  b1: number[];
  w2: number[][];
  b2: number[];
};

const unlocks = new Set(SET19_UNLOCKS);
const roster19: SimRoster = {
  champions: SET19.champions,
  traits: SET19.traits,
  items: SET19.items,
  traitSide: SET19.traitSide,
  itemSide: SET19.itemSide,
  poolChampions: SET19.champions.filter((unit) => !unlocks.has(unit.id)),
  comps: SET19.comps.filter((comp) => SET19_FINISHES.some((row) => row.compId === comp.id)),
  guides: SET19_FINISHES,
  actions: BEST_ACTIONS_19,
  poolKey: (id) => id,
  marks: (compId) => SET19_MARKS[compId] ?? {},
};

function scriptOf(compId: string): readonly RoundAction[] {
  return BEST_ACTIONS[compId] ?? BEST_ACTIONS_19[compId] ?? [];
}

function compOf(compId: string): Comp {
  const comp = COMPS.find((row) => row.id === compId) ?? roster19.comps.find((row) => row.id === compId);
  if (!comp) throw new Error(`unknown comp ${compId}`);
  return comp;
}

function storedHits(compId: string): number {
  const path = STORED_PATHS.find((row) => row.compId === compId) ?? STORED_PATHS_19.find((row) => row.compId === compId);
  if (!path) throw new Error(`no stored path ${compId}`);
  return path.chainHits;
}

function scriptPolicy(actions: readonly RoundAction[]): DecisionPolicy {
  return (view) => actions[view.roundIndex]?.action ?? "save";
}

function forced(behavior: DecisionPolicy, roundIndex: number, action: ShopAction): DecisionPolicy {
  return (view) => (view.roundIndex === roundIndex ? action : behavior(view));
}

function countRange(comp: Comp, policy: DecisionPolicy, from: number, count: number): number {
  let hits = 0;
  for (let trial = from; trial < from + count; trial += 1) {
    if (chainAtTrial(comp, policy, trial)) hits += 1;
  }
  return hits;
}

function collect(comp: Comp, behavior: DecisionPolicy, seeds: number, from: number): Sample[] {
  const samples: Sample[] = [];
  let mixed = 0;
  for (let offset = 0; offset < seeds; offset += 1) {
    const trial = from + offset;
    const seen: DecisionView[] = [];
    const record: DecisionPolicy = (view) => {
      seen.push({ features: view.features.slice(), roundIndex: view.roundIndex, roundCount: view.roundCount, stage: view.stage });
      return behavior(view);
    };
    const followed = chainAtTrial(comp, record, trial);
    for (const view of seen) {
      const taken = behavior(view);
      const returns: [number, number, number] = [0, 0, 0];
      for (let action = 0; action < NET_ACTIONS.length; action += 1) {
        const name = NET_ACTIONS[action] ?? "save";
        if (name === taken) {
          returns[action] = followed ? 1 : 0;
          continue;
        }
        returns[action] = chainAtTrial(comp, forced(behavior, view.roundIndex, name), trial) ? 1 : 0;
      }
      if (returns[0] !== returns[1] || returns[1] !== returns[2]) mixed += 1;
      const input = new Array<number>(INPUTS);
      fillInput(view.features, view.roundIndex, input);
      samples.push({ x: input, returns });
    }
    if ((offset + 1) % 20 === 0) console.log(`collect ${comp.id} ${offset + 1}/${seeds} samples ${samples.length} mixed ${mixed}`);
  }
  console.log(`collect ${comp.id} done ${samples.length} mixed ${mixed}`);
  return samples;
}

function randn(rng: () => number): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = rng();
  while (v === 0) v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(Math.PI * 2 * v);
}

function mulberry(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let next = Math.imul(value ^ (value >>> 15), 1 | value);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function initWeights(seed: number): Weights {
  const rng = mulberry(seed);
  const scale = Math.sqrt(2 / INPUTS);
  const w1 = Array.from({ length: HIDDEN }, () => Array.from({ length: INPUTS }, () => randn(rng) * scale));
  const b1 = Array.from({ length: HIDDEN }, () => 0);
  const w2 = Array.from({ length: 3 }, () => Array.from({ length: HIDDEN }, () => randn(rng) * 0.01));
  const b2 = [0, 0, 0];
  return { w1, b1, w2, b2 };
}

function sigmoid(value: number): number {
  if (value >= 0) {
    const z = Math.exp(-value);
    return 1 / (1 + z);
  }
  const z = Math.exp(value);
  return z / (1 + z);
}

function fit(samples: readonly Sample[], seed: number): Weights {
  const weights = initWeights(seed);
  const mom1 = initWeights(seed + 1);
  const mom2 = initWeights(seed + 2);
  zero(mom1);
  zero(mom2);
  const grad = initWeights(seed + 3);
  const order = samples.map((_, index) => index);
  const rng = mulberry(seed + 9);
  const rate = 0.003;
  const epochs = 30;
  const batch = 64;
  let step = 0;
  for (let epoch = 0; epoch < epochs; epoch += 1) {
    for (let index = order.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(rng() * (index + 1));
      const left = order[index] ?? 0;
      const right = order[swap] ?? 0;
      order[index] = right;
      order[swap] = left;
    }
    for (let start = 0; start < order.length; start += batch) {
      zero(grad);
      const end = Math.min(order.length, start + batch);
      const size = end - start;
      for (let cursor = start; cursor < end; cursor += 1) {
        const sample = samples[order[cursor] ?? 0];
        if (!sample) continue;
        addSampleGrad(weights, grad, sample);
      }
      step += 1;
      adam(weights, grad, mom1, mom2, rate, step, size);
    }
  }
  return weights;
}

function zero(weights: Weights) {
  for (const row of weights.w1) row.fill(0);
  weights.b1.fill(0);
  for (const row of weights.w2) row.fill(0);
  weights.b2.fill(0);
}

function addSampleGrad(weights: Weights, grad: Weights, sample: Sample) {
  const spec = asSpec("fit", [], 0, weights);
  const scores = forwardQ(spec, sample.x);
  const hidden = new Array<number>(HIDDEN);
  for (let row = 0; row < HIDDEN; row += 1) {
    let sum = weights.b1[row] ?? 0;
    const rowWeights = weights.w1[row] ?? [];
    for (let column = 0; column < INPUTS; column += 1) sum += (rowWeights[column] ?? 0) * (sample.x[column] ?? 0);
    hidden[row] = sum > 0 ? sum : 0;
  }
  const dq = [0, 0, 0];
  for (let action = 0; action < 3; action += 1) dq[action] = (scores[action] ?? 0) - (sample.returns[action] ?? 0);
  for (let left = 0; left < 3; left += 1) {
    for (let right = left + 1; right < 3; right += 1) {
      const gap = (sample.returns[left] ?? 0) - (sample.returns[right] ?? 0);
      if (gap === 0) continue;
      const target = gap > 0 ? 1 : -1;
      const margin = (scores[left] ?? 0) - (scores[right] ?? 0);
      const pull = -target * sigmoid(-target * margin);
      dq[left] = (dq[left] ?? 0) + pull;
      dq[right] = (dq[right] ?? 0) - pull;
    }
  }
  for (let action = 0; action < 3; action += 1) {
    const signal = dq[action] ?? 0;
    grad.b2[action] = (grad.b2[action] ?? 0) + signal;
    const row = grad.w2[action];
    if (!row) continue;
    for (let unit = 0; unit < HIDDEN; unit += 1) row[unit] = (row[unit] ?? 0) + signal * (hidden[unit] ?? 0);
  }
  for (let unit = 0; unit < HIDDEN; unit += 1) {
    if ((hidden[unit] ?? 0) <= 0) continue;
    let signal = 0;
    for (let action = 0; action < 3; action += 1) signal += (weights.w2[action]?.[unit] ?? 0) * (dq[action] ?? 0);
    grad.b1[unit] = (grad.b1[unit] ?? 0) + signal;
    const row = grad.w1[unit];
    if (!row) continue;
    for (let column = 0; column < INPUTS; column += 1) row[column] = (row[column] ?? 0) + signal * (sample.x[column] ?? 0);
  }
}

function adam(weights: Weights, grad: Weights, mom1: Weights, mom2: Weights, rate: number, step: number, size: number) {
  const b1 = 0.9;
  const b2 = 0.999;
  const fix1 = 1 - b1 ** step;
  const fix2 = 1 - b2 ** step;
  const l2 = 1e-5;
  const apply = (value: number, g: number, m: number[], v: number[], index: number, decay: number) => {
    const signal = g / size + decay * value;
    const nextM = b1 * (m[index] ?? 0) + (1 - b1) * signal;
    const nextV = b2 * (v[index] ?? 0) + (1 - b2) * signal * signal;
    m[index] = nextM;
    v[index] = nextV;
    const stepSize = rate * Math.sqrt(fix2) / fix1;
    return value - (stepSize * nextM) / (Math.sqrt(nextV) + 1e-8);
  };
  for (let row = 0; row < HIDDEN; row += 1) {
    for (let column = 0; column < INPUTS; column += 1) {
      weights.w1[row]![column] = apply(weights.w1[row]?.[column] ?? 0, grad.w1[row]?.[column] ?? 0, mom1.w1[row]!, mom2.w1[row]!, column, l2);
    }
    weights.b1[row] = apply(weights.b1[row] ?? 0, grad.b1[row] ?? 0, mom1.b1, mom2.b1, row, 0);
  }
  for (let action = 0; action < 3; action += 1) {
    for (let unit = 0; unit < HIDDEN; unit += 1) {
      weights.w2[action]![unit] = apply(weights.w2[action]?.[unit] ?? 0, grad.w2[action]?.[unit] ?? 0, mom1.w2[action]!, mom2.w2[action]!, unit, l2);
    }
    weights.b2[action] = apply(weights.b2[action] ?? 0, grad.b2[action] ?? 0, mom1.b2, mom2.b2, action, 0);
  }
}

function asSpec(compId: string, script: readonly ShopAction[], margin: number, weights: Weights): DecisionNetSpec {
  return { compId, script, margin, w1: weights.w1, b1: weights.b1, w2: weights.w2, b2: weights.b2 };
}

function trainComp(compId: string, seeds: number) {
  const comp = compOf(compId);
  const actions = scriptOf(compId);
  if (!actions.length) throw new Error(`no actions ${compId}`);
  const fileHits = storedHits(compId);
  const script = scriptPolicy(actions);
  const probeScript = countChain(comp, actions, 40);
  const probePolicy = countChainWithPolicy(comp, script, 40);
  if (probeScript !== probePolicy) throw new Error(`${compId} policy replay ${probePolicy} != script ${probeScript}`);
  console.log(`${comp.name} replay 40 ok (${probeScript}) stored file ${fileHits}/400`);

  let behavior: DecisionPolicy = script;
  let samples: Sample[] = [];
  let bestHeld = countRange(comp, script, HOLD_FROM, HOLD_COUNT);
  const scriptHeld = bestHeld;
  let bestMargin = 99;
  let bestWeights: Weights | null = null;
  console.log(`${comp.name} script held-out ${scriptHeld}/${HOLD_COUNT}`);

  for (let iteration = 0; iteration < 2; iteration += 1) {
    const fresh = collect(comp, behavior, seeds, TRAIN_FROM + iteration * 1000);
    samples = samples.concat(fresh);
    const weights = fit(samples, 1000 + iteration * 17 + actions.length);
    for (const margin of MARGINS) {
      const policy = policyFromSpec(asSpec(compId, actions.map((row) => row.action), margin, weights));
      const held = countRange(comp, policy, HOLD_FROM, HOLD_COUNT);
      const better = held > bestHeld || (held === bestHeld && bestWeights && margin > bestMargin);
      console.log(`${comp.name} iter ${iteration + 1} margin ${margin} held ${held}/${HOLD_COUNT}`);
      if (better && held >= scriptHeld) {
        bestHeld = held;
        bestMargin = margin;
        bestWeights = weights;
      }
    }
    if (bestWeights && bestHeld > scriptHeld) {
      behavior = policyFromSpec(asSpec(compId, actions.map((row) => row.action), bestMargin, bestWeights));
    }
  }

  const measuredScript = countChain(comp, actions, 400);
  if (measuredScript !== fileHits) {
    console.log(`${comp.name} stored file ${fileHits} rerun ${measuredScript}`);
  }
  let trained = measuredScript;
  let margin = 99;
  let weights: Weights | null = null;
  let deviate = 0;
  if (bestWeights && bestHeld > scriptHeld) {
    margin = bestMargin;
    weights = bestWeights;
    let changes = 0;
    let decisions = 0;
    const policy = policyFromSpec(asSpec(compId, actions.map((row) => row.action), margin, weights));
    const counted: DecisionPolicy = (view) => {
      const action = policy(view);
      decisions += 1;
      if (action !== (actions[view.roundIndex]?.action ?? "save")) changes += 1;
      return action;
    };
    trained = countChainWithPolicy(comp, counted, 400);
    deviate = decisions === 0 ? 0 : changes / decisions;
  }
  const result = {
    compId,
    compName: comp.name,
    stored: measuredScript,
    fileHits,
    trained,
    trials: 400,
    margin,
    heldOutScript: scriptHeld,
    heldOutTrained: bestHeld,
    holdFrom: HOLD_FROM,
    holdCount: HOLD_COUNT,
    seeds,
    deviate,
    script: actions.map((row) => row.action),
    weights,
  };
  mkdirSync("/tmp/decision-net", { recursive: true });
  writeFileSync(`/tmp/decision-net/${compId}.json`, JSON.stringify(result));
  console.log(`${comp.name} RESULT stored ${measuredScript}/400 trained ${trained}/400 margin ${margin} deviate ${deviate.toFixed(3)}`);
}

const compId = process.argv[2] ?? "";
const seeds = Number(process.argv[3] ?? 80);
if (!compId) throw new Error("comp id required");

if (compId.startsWith("s19-")) withRoster(roster19, () => trainComp(compId, seeds));
else trainComp(compId, seeds);
