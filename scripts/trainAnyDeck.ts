import { mkdirSync, writeFileSync } from "node:fs";
import { SET19 } from "../src/data/seasons/set19.ts";
import { SET19_FINISHES, SET19_MARKS, SET19_UNLOCKS } from "../src/data/set19Guides.ts";
import { SET19_UNLOCK_DEFS } from "../src/data/set19Unlocks.ts";
import { BEST_ACTIONS_19 } from "../src/data/bestActions19.ts";
import {
  ANY_DECK_INPUTS,
  DECISION_HIDDEN,
  NET_ACTIONS,
  fillAnyInput,
  forwardAny,
  policyFromAnySpec,
  type AnyDeckSpec,
} from "../src/search/decisionNet.ts";
import { anyDeckAtTrial, countAnyDeck, storedTopIds, withRoster, type DecisionPolicy, type DecisionView, type ShopAction, type SimRoster } from "../src/search/buildupSim.ts";

const HIDDEN = DECISION_HIDDEN;
const INPUTS = ANY_DECK_INPUTS;
const MARGINS = [-1, 0, 0.02, 0.05, 0.1, 0.2];
const HOLD_FROM = 400;
const HOLD_COUNT = 160;

type Sample = { x: number[]; returns: [number, number, number] };
type Weights = { w1: number[][]; b1: number[]; w2: number[][]; b2: number[] };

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
  unlocks: SET19_UNLOCK_DEFS,
};

function hintPolicy(force?: { round: number; action: ShopAction }): DecisionPolicy {
  return (view) => (force && view.roundIndex === force.round ? force.action : (view.hint ?? "save"));
}

function countRange(setId: string, policy: DecisionPolicy | null, from: number, count: number): number {
  let hits = 0;
  for (let trial = from; trial < from + count; trial += 1) {
    if (anyDeckAtTrial(setId, trial, policy, null).any) hits += 1;
  }
  return hits;
}

function collect(setId: string, behavior: DecisionPolicy, seeds: number, from: number): Sample[] {
  const samples: Sample[] = [];
  let mixed = 0;
  for (let offset = 0; offset < seeds; offset += 1) {
    const trial = from + offset;
    const seen: DecisionView[] = [];
    const followed = anyDeckAtTrial(setId, trial, (view) => {
      seen.push({ ...view, features: view.features.slice() });
      return behavior(view);
    }, null).any;
    for (const view of seen) {
      const taken = behavior(view);
      const returns: [number, number, number] = [0, 0, 0];
      for (let action = 0; action < NET_ACTIONS.length; action += 1) {
        const name = NET_ACTIONS[action] ?? "save";
        if (name === taken) {
          returns[action] = followed ? 1 : 0;
          continue;
        }
        returns[action] = anyDeckAtTrial(setId, trial, hintPolicy({ round: view.roundIndex, action: name }), null).any ? 1 : 0;
      }
      if (returns[0] !== returns[1] || returns[1] !== returns[2]) mixed += 1;
      const input = new Array<number>(INPUTS);
      fillAnyInput(view.features, view.roundIndex, input);
      samples.push({ x: input, returns });
    }
    if ((offset + 1) % 10 === 0) console.log(`collect ${setId} ${offset + 1}/${seeds} mixed ${mixed}`);
  }
  console.log(`collect ${setId} done ${samples.length} mixed ${mixed}`);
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
  return {
    w1: Array.from({ length: HIDDEN }, () => Array.from({ length: INPUTS }, () => randn(rng) * scale)),
    b1: Array.from({ length: HIDDEN }, () => 0),
    w2: Array.from({ length: 3 }, () => Array.from({ length: HIDDEN }, () => randn(rng) * 0.01)),
    b2: [0, 0, 0],
  };
}

function zero(weights: Weights) {
  for (const row of weights.w1) row.fill(0);
  weights.b1.fill(0);
  for (const row of weights.w2) row.fill(0);
  weights.b2.fill(0);
}

function sigmoid(value: number): number {
  if (value >= 0) return 1 / (1 + Math.exp(-value));
  const z = Math.exp(value);
  return z / (1 + z);
}

function asSpec(setId: "18" | "19", margin: number, weights: Weights): AnyDeckSpec {
  return { setId, margin, w1: weights.w1, b1: weights.b1, w2: weights.w2, b2: weights.b2 };
}

function addSampleGrad(weights: Weights, grad: Weights, sample: Sample) {
  const spec = asSpec("18", 0, weights);
  const scores = forwardAny(spec, sample.x);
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
    return value - ((rate * Math.sqrt(fix2)) / fix1) * nextM / (Math.sqrt(nextV) + 1e-8);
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

function fit(samples: readonly Sample[], seed: number): Weights {
  const weights = initWeights(seed);
  const mom1 = initWeights(seed + 1);
  const mom2 = initWeights(seed + 2);
  zero(mom1);
  zero(mom2);
  const grad = initWeights(seed + 3);
  const order = samples.map((_, index) => index);
  const rng = mulberry(seed + 9);
  let step = 0;
  for (let epoch = 0; epoch < 24; epoch += 1) {
    for (let index = order.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(rng() * (index + 1));
      const left = order[index] ?? 0;
      order[index] = order[swap] ?? 0;
      order[swap] = left;
    }
    for (let start = 0; start < order.length; start += 64) {
      zero(grad);
      const end = Math.min(order.length, start + 64);
      for (let cursor = start; cursor < end; cursor += 1) {
        const sample = samples[order[cursor] ?? 0];
        if (sample) addSampleGrad(weights, grad, sample);
      }
      step += 1;
      adam(weights, grad, mom1, mom2, 0.003, step, end - start);
    }
  }
  return weights;
}

function train(setId: "18" | "19", seeds: number) {
  const scriptHeld = countRange(setId, null, HOLD_FROM, HOLD_COUNT);
  console.log(`${setId} script held ${scriptHeld}/${HOLD_COUNT}`);
  let behavior: DecisionPolicy = hintPolicy();
  let samples: Sample[] = [];
  let bestHeld = scriptHeld;
  let bestMargin = 99;
  let bestWeights: Weights | null = null;
  for (let iteration = 0; iteration < 2; iteration += 1) {
    samples = samples.concat(collect(setId, behavior, seeds, 2000 + iteration * 500));
    const weights = fit(samples, 50 + iteration * 13 + setId.charCodeAt(0));
    for (const margin of MARGINS) {
      const policy = policyFromAnySpec(asSpec(setId, margin, weights));
      const held = countRange(setId, policy, HOLD_FROM, HOLD_COUNT);
      console.log(`${setId} iter ${iteration + 1} margin ${margin} held ${held}/${HOLD_COUNT}`);
      if (held > bestHeld || (held === bestHeld && bestWeights && margin > bestMargin && held >= scriptHeld)) {
        bestHeld = held;
        bestMargin = margin;
        bestWeights = weights;
      }
    }
    if (bestWeights && bestHeld > scriptHeld) behavior = policyFromAnySpec(asSpec(setId, bestMargin, bestWeights));
  }
  const scriptOfficial = countAnyDeck(setId, null, 400, null);
  let trained = scriptOfficial;
  let margin: number | null = null;
  let weights: Weights | null = null;
  if (bestWeights && bestHeld > scriptHeld) {
    margin = bestMargin;
    weights = bestWeights;
    trained = countAnyDeck(setId, policyFromAnySpec(asSpec(setId, bestMargin, bestWeights)), 400, null);
  }
  const fixed: { compId: string; any: number }[] = [];
  for (const compId of storedTopIds()) {
    fixed.push({ compId, any: countAnyDeck(setId, null, 400, compId) });
  }
  const result = {
    setId,
    trials: 400,
    seed: `any-deck:${setId} + trial * 997`,
    switchingScript: scriptOfficial,
    trained,
    margin,
    heldOutScript: scriptHeld,
    heldOutTrained: bestHeld,
    fixed,
    weights,
  };
  mkdirSync("/tmp/decision-net", { recursive: true });
  writeFileSync(`/tmp/decision-net/any-${setId}.json`, JSON.stringify(result));
  console.log(`${setId} RESULT script ${scriptOfficial}/400 trained ${trained}/400 fixed ${fixed.map((row) => `${row.compId}:${row.any}`).join(" ")}`);
}

const setId = process.argv[2] === "19" ? "19" : "18";
const seeds = Number(process.argv[3] ?? 40);
if (setId === "19") withRoster(roster19, () => train("19", seeds));
else train("18", seeds);
