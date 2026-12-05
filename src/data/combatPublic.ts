/**
 * Diamond+ place and top-4 counts for the eight measured boards.
 * Read 2026-12-05 KST from the tactics.tools composition feeds:
 * set 18 https://api.tft.tools/team-compositions/1/16230 (331176 games, mean place 4.490844747203903)
 * set 19 https://api.tft.tools/team-compositions/1/16240 (148364 games, mean place 4.4998988973066245)
 * Page: https://tactics.tools/team-compositions
 * A row is kept only when its unit multiset is the stored board, spatItems is empty,
 * and extraTraits is empty. Several plain rows: the largest count is kept.
 * Jinx also had plain rows of 4741 games (place 5.3153991238, top4 1557)
 * and 54 games (place 5.8630272127, top4 10). Those counts are not used.
 * Brambleback's only unit match carried extra traits DA_18_Brawler and DA_Riftbeast18.
 * Choreographer Ahri's only unit match carried extra trait DA_KDA19.
 * Those two boards have no plain row.
 */

export const COMBAT_PUBLIC_SOURCE = {
  readOn: "2026-12-05",
  zone: "KST",
  page: "https://tactics.tools/team-compositions",
  set18: "https://api.tft.tools/team-compositions/1/16230",
  set19: "https://api.tft.tools/team-compositions/1/16240",
} as const;

export type PublicBoard = {
  games: number;
  avgPlace: number;
  top4: number;
  wins: number;
};

export const PUBLIC_BOARDS: Readonly<Record<string, PublicBoard | null>> = {
  "da-brambleback18-12222be6": null,
  "da-18-ahri-21947260": { games: 463, avgPlace: 5.4559504249, top4: 141, wins: 17 },
  "da-18-alune": { games: 2694, avgPlace: 3.5664183348, top4: 1745, wins: 792 },
  "s19-hyperpop-ziggs": { games: 1529, avgPlace: 4.5968828466, top4: 766, wins: 143 },
  "s19-da-mel19-254": { games: 1359, avgPlace: 4.4239228952, top4: 730, wins: 122 },
  "s19-classical-jhin": { games: 4363, avgPlace: 5.343458193, top4: 1447, wins: 113 },
  "s19-da-jinx19-1115": { games: 4794, avgPlace: 5.3215386927, top4: 1567, wins: 95 },
  "s19-choreographer-ahri": null,
};

export function publicBoard(compId: string): PublicBoard | null {
  return PUBLIC_BOARDS[compId] ?? null;
}

export function top4Rate(row: PublicBoard): number {
  return row.top4 / row.games;
}
