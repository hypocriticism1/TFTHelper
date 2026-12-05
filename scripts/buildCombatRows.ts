/**
 * Turn the fetched MetaTFT comp details into the rows the weight fit reads.
 *
 *   node --experimental-strip-types scripts/buildCombatRows.ts
 *
 * Inputs are the files fetched on 2026-12-05 KST:
 *   /tmp/comp_details/{cluster}.json
 *   /tmp/s19-data.js
 * The shop is not involved.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const DETAILS = "/tmp/comp_details";
const DATA_JS = "/tmp/s19-data.js";
const MIN_GAMES = 300;

type Role = "tank" | "dealer" | "open";
type UnitStat = { hp: number | null; damage: number | null; role: Role };

const raw = readFileSync(DATA_JS, "utf8");
const parsed = JSON.parse(raw.match(/JSON\.parse\(`(.*)`\)\s*;?\s*$/s)?.[1] ?? "") as {
  units: Record<string, { stats: { hp: number; damage: number }; itemization: string }>;
};

function roleOf(itemization: string): Role {
  if (itemization.includes("tank")) return "tank";
  if (/assassin|fighter|caster|marksman/.test(itemization)) return "dealer";
  return "open";
}

const stats: Record<string, UnitStat> = {};
const byLower = new Map<string, string>();
for (const [id, unit] of Object.entries(parsed.units)) {
  stats[id] = {
    hp: unit.stats.hp > 0 ? unit.stats.hp : null,
    damage: unit.stats.damage > 0 ? unit.stats.damage : null,
    role: roleOf(unit.itemization),
  };
  byLower.set(id.toLowerCase(), id);
}

type Detail = {
  cluster: string;
  unit_stats: { unit: string; tiers: { tier: number; count: number }[] }[];
  builds: { unit: string; buildName: string[]; count: number }[];
  options: Record<string, { units_list: string; traits_list: string; avg: number; count: number }[]>;
};

type Built = {
  id: string;
  cluster: string;
  games: number;
  place: number;
  units: { id: string; star: 1 | 2 | 3 }[];
  items: { unitId: string; itemIds: string[] }[];
  traits: string[];
};

function modalStar(tiers: { tier: number; count: number }[]): 1 | 2 | 3 | null {
  if (tiers.length === 0) return null;
  const best = Math.max(...tiers.map((tier) => tier.count));
  const winners = tiers.filter((tier) => tier.count === best);
  if (winners.length !== 1) return null;
  const star = winners[0]?.tier;
  if (star !== 1 && star !== 2 && star !== 3) return null;
  return star;
}

function traitId(token: string): string {
  return token.replace(/_\d+$/, "");
}

const built: Built[] = [];
for (const file of readdirSync(DETAILS).filter((name) => name.endsWith(".json")).sort()) {
  const detail = JSON.parse(readFileSync(`${DETAILS}/${file}`, "utf8")).results as Detail;
  const stars = new Map<string, 1 | 2 | 3>();
  for (const unit of detail.unit_stats) {
    const star = modalStar(unit.tiers);
    if (star != null) stars.set(unit.unit.toLowerCase(), star);
  }
  const builds = new Map<string, { itemIds: string[]; count: number }>();
  for (const build of detail.builds) {
    const key = build.unit.toLowerCase();
    const prev = builds.get(key);
    if (!prev || build.count > prev.count) builds.set(key, { itemIds: build.buildName, count: build.count });
  }
  for (const option of detail.options["8"] ?? []) {
    if (option.count < MIN_GAMES) continue;
    const listed = option.units_list.split("&").filter(Boolean);
    if (listed.length !== 8 || new Set(listed.map((id) => id.toLowerCase())).size !== 8) continue;
    const units: Built["units"] = [];
    let keep = true;
    for (const rawId of listed) {
      const id = byLower.get(rawId.toLowerCase());
      const star = stars.get(rawId.toLowerCase());
      const body = id ? stats[id] : undefined;
      if (!id || star == null || body?.hp == null || body.damage == null) {
        keep = false;
        break;
      }
      units.push({ id, star });
    }
    if (!keep) continue;
    units.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const traits = [...new Set(option.traits_list.split("&").filter(Boolean).map(traitId))].sort();
    const items = units
      .map((unit) => {
        const build = builds.get(unit.id.toLowerCase());
        return build ? { unitId: unit.id, itemIds: [...build.itemIds] } : null;
      })
      .filter((item): item is { unitId: string; itemIds: string[] } => item != null);
    built.push({
      id: `${detail.cluster}:${units.map((unit) => unit.id).join("&")}`,
      cluster: detail.cluster,
      games: option.count,
      place: option.avg,
      units,
      items,
      traits,
    });
  }
}

const kept = new Map<string, Built>();
for (const row of built) {
  const key = row.units.map((unit) => unit.id).join("&");
  const prev = kept.get(key);
  if (!prev || row.games > prev.games || (row.games === prev.games && row.cluster < prev.cluster)) kept.set(key, row);
}
const rows = [...kept.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

const statsText = `/**
 * One-star health, attack damage, and the published itemization role.
 * tactics.tools set 19 unit file, read 2026-12-05 KST:
 * https://ap.tft.tools/static/s19/data.js
 * A stored 0 is not a body. Tank is an itemization name containing "tank".
 * Dealer is assassin, fighter, caster, or marksman. Anything else is open.
 */
export type UnitRole = "tank" | "dealer" | "open";

export const SET19_STATS_SOURCE = {
  name: "tactics.tools",
  url: "https://ap.tft.tools/static/s19/data.js",
  path: "units[id].stats and units[id].itemization",
  readOn: "2026-12-05",
  zone: "KST",
} as const;

export const SET19_STATS: Readonly<Record<string, { hp: number | null; damage: number | null; role: UnitRole }>> = ${JSON.stringify(stats, null, 2)};
`;

const rowsText = `/**
 * Level-8 boards from MetaTFT set 19, queue 1100, cluster 430.
 * Collected 2026-12-05 KST.
 * List: https://api-hc.metatft.com/tft-comps-api/comps_data
 * Row: https://api-hc.metatft.com/tft-comps-api/comp_details?comp={cluster}&cluster_id=430
 * Live patch at collection, from https://api-hc.metatft.com/tft-stat-api/games?days=1
 * current_patch: 19.1b, started 2026-12-03T04:05:55.530Z.
 * The cluster record was published 2026-12-03T21:01:37.024Z, after that patch started.
 * tactics.tools comp rows do not carry a star or an item list, so these rows are MetaTFT.
 *
 * A row is options["8"] with at least ${MIN_GAMES} games and eight distinct units.
 * Star is that cluster's unique modal tier for the unit, and only tiers 1, 2, and 3.
 * The option itself does not publish a star. Four-star attack damage is not in the
 * published curve, so a four-star modal drops the row.
 * Health and attack damage come from the tactics.tools unit file. A 0 is dropped.
 * Items are that cluster's most common build for the unit. The option does not
 * publish items. Traits are the option's traits_list with the trailing tier removed.
 * The same eight units keep the row with the most games.
 * Top 4 is not on these records.
 */
export const COMBAT_ROW_SOURCE = {
  name: "MetaTFT",
  listUrl: "https://api-hc.metatft.com/tft-comps-api/comps_data",
  rowUrl: "https://api-hc.metatft.com/tft-comps-api/comp_details?comp={cluster}&cluster_id=430",
  patchUrl: "https://api-hc.metatft.com/tft-stat-api/games?days=1",
  patch: "19.1b",
  patchStartedAt: "2026-12-03T04:05:55.530Z",
  clusterPublishedAt: "2026-12-03T21:01:37.024Z",
  set: "TFTSet19",
  queue: 1100,
  clusterId: 430,
  readOn: "2026-12-05",
  zone: "KST",
  minGames: ${MIN_GAMES},
  level: 8,
} as const;

export type CombatPublicRow = {
  id: string;
  cluster: string;
  games: number;
  place: number;
  units: readonly { id: string; star: 1 | 2 | 3 }[];
  items: readonly { unitId: string; itemIds: readonly string[] }[];
  traits: readonly string[];
};

export const COMBAT_ROWS: readonly CombatPublicRow[] = ${JSON.stringify(rows, null, 2)};
`;

writeFileSync("src/data/set19Stats.ts", statsText);
writeFileSync("src/data/combatRows.ts", rowsText);
console.log("rows", rows.length, "from", built.length, "before dedupe");
console.log("games", Math.min(...rows.map((row) => row.games)), Math.max(...rows.map((row) => row.games)));
