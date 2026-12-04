/** Summary stats for a fixed list of trial outcomes. No shop decisions live here. */

export function median(values: readonly number[]): number | null {
  if (values.length === 0) return null;
  const sorted = values.slice().sort((left, right) => left - right);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid] ?? null;
  const left = sorted[mid - 1];
  const right = sorted[mid];
  if (left == null || right == null) return null;
  return (left + right) / 2;
}

/** Unbiased sample variance. Null when fewer than two values. */
export function sampleVariance(values: readonly number[]): number | null {
  if (values.length < 2) return null;
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  let square = 0;
  for (const value of values) {
    const delta = value - mean;
    square += delta * delta;
  }
  return square / (values.length - 1);
}

export type Moment = {
  n: number;
  mean: number;
  median: number;
  variance: number | null;
  sd: number | null;
  ci95Low: number | null;
  ci95High: number | null;
};

/** Mean, median, sample variance, and a normal 95% interval for the mean. */
export function moment(values: readonly number[], z = 1.96): Moment | null {
  if (values.length === 0) return null;
  const n = values.length;
  const mean = values.reduce((sum, value) => sum + value, 0) / n;
  const mid = median(values);
  if (mid == null) return null;
  const variance = sampleVariance(values);
  if (variance == null) {
    return { n, mean, median: mid, variance: null, sd: null, ci95Low: null, ci95High: null };
  }
  const sd = Math.sqrt(variance);
  const margin = (z * sd) / Math.sqrt(n);
  return { n, mean, median: mid, variance, sd, ci95Low: mean - margin, ci95High: mean + margin };
}

export type RateInterval = { hits: number; n: number; p: number; low: number; high: number };

/** Wilson score interval for a completion count. */
export function wilson(hits: number, n: number, z = 1.96): RateInterval {
  if (n <= 0) return { hits: 0, n: 0, p: 0, low: 0, high: 0 };
  const p = hits / n;
  const z2 = z * z;
  const denom = 1 + z2 / n;
  const center = (p + z2 / (2 * n)) / denom;
  const margin = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / denom;
  return { hits, n, p, low: Math.max(0, center - margin), high: Math.min(1, center + margin) };
}
