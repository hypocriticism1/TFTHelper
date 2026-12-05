/**
 * Who the other seven players are.
 * Weights are published game counts. A deck with no games is not drawn.
 * Fixed mode locks `same` seats to one deck and draws the rest from the other weights,
 * so the same-deck count is exactly `same`.
 */

export const LOBBY_PLAYERS = 8;
export const LOBBY_RIVALS = LOBBY_PLAYERS - 1;

export type DeckWeight = { id: string; games: number };

export type LobbyMode = "solo" | "meta" | "fixed";

export function drawWeighted(rng: () => number, rows: readonly DeckWeight[]): string {
  let total = 0;
  for (const row of rows) total += row.games;
  if (total <= 0) throw new Error("lobby weights are empty");
  let roll = rng() * total;
  for (const row of rows) {
    roll -= row.games;
    if (roll < 0) return row.id;
  }
  const last = rows[rows.length - 1];
  if (!last) throw new Error("lobby weights are empty");
  return last.id;
}

/**
 * Rival deck ids, length 7, or empty when the lobby is solo.
 * `same` is only read for fixed mode.
 */
export function assignRivals(
  mode: LobbyMode,
  sameDeck: string,
  same: number,
  weights: readonly DeckWeight[],
  rng: () => number,
): string[] {
  if (mode === "solo") return [];
  const playable = weights.filter((row) => row.games > 0);
  if (!playable.some((row) => row.id === sameDeck)) throw new Error(`lobby deck ${sameDeck} has no weight`);
  if (mode === "meta") {
    return Array.from({ length: LOBBY_RIVALS }, () => drawWeighted(rng, playable));
  }
  if (!Number.isInteger(same) || same < 0 || same > LOBBY_RIVALS) {
    throw new Error(`lobby same-deck count must be 0..${LOBBY_RIVALS}`);
  }
  const others = playable.filter((row) => row.id !== sameDeck);
  if (same < LOBBY_RIVALS && others.length === 0) throw new Error(`no other lobby deck besides ${sameDeck}`);
  const locked = Array.from({ length: same }, () => sameDeck);
  const rest = Array.from({ length: LOBBY_RIVALS - same }, () => drawWeighted(rng, others));
  return [...locked, ...rest];
}
