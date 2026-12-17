/**
 * Fetch one tactics.tools guide per TFT set and write src/data/seasons/setN.ts.
 * Set 18 stays the curated snapshot already in the app. A set is skipped when
 * its team-comp feed, roster, or names do not load. Nothing here is invented.
 *
 *   node scripts/fetch-seasons.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "src/data/seasons");
const READ_ON = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

const SETS = [
  { number: 15, setId: 150, probe: [15230, 15231, 15232, 15233, 15220] },
  { number: 16, setId: 160, probe: [16070, 16071, 16072, 16073, 16060] },
  { number: 17, setId: 170, probe: [16160, 16161, 16162, 16163, 16150] },
];

const TANK_TOKENS = ["scalehealth", "scalearmor", "scalemr", "scaledr"];
const DAMAGE_TOKENS = ["scalead", "scaleap", "scaleda", "scaleas", "scalecrit", "scalesv"];

async function getJson(url) {
  const response = await fetch(url, { headers: { "User-Agent": "TFTHelper" } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
}

async function getText(url) {
  const response = await fetch(url, { headers: { "User-Agent": "TFTHelper" } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

function patchLabel(patchId) {
  const major = Math.floor(patchId / 1000);
  const minor = Math.floor((patchId % 1000) / 10);
  const suffix = { 1: "b", 2: "c", 3: "d" }[patchId % 10] ?? "";
  let name = `${major}.${minor}`;
  if (major === 16) {
    if (minor >= 17) name = `18.${minor - 16}`;
    else if (minor >= 8) name = `17.${minor - 7}`;
    else name = `16.${minor + 1}`;
  } else if (major === 15) {
    if (minor >= 24) name = `16.${minor - 23}`;
    else if (minor >= 15) name = `15.${minor - 14}`;
    else if (minor >= 7) name = `14.${minor - 6}`;
    else name = `13.${minor + 2}`;
  }
  return name + suffix;
}

function extractObjectAt(source, brace) {
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = brace; index < source.length; index += 1) {
    const char = source[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') inString = true;
    else if (char === "{") depth += 1;
    else if (char === "}") {
      depth -= 1;
      if (depth === 0) return JSON.parse(source.slice(brace, index + 1));
    }
  }
  throw new Error("unclosed locale object");
}

function parseLocale(source) {
  const merged = {};
  for (const match of source.matchAll(/i18n\s*=\s*\{/g)) {
    Object.assign(merged, extractObjectAt(source, source.indexOf("{", match.index)));
  }
  if (Object.keys(merged).length === 0) throw new Error("locale object missing");
  return merged;
}

function parseData(source) {
  const match = source.match(/JSON\.parse\(`([\s\S]*)`\)\s*;?\s*$/);
  if (!match) throw new Error("data.js payload missing");
  return JSON.parse(match[1]);
}

function parseRoster(source) {
  const roster = new Map();
  const re =
    /([A-Za-z][A-Za-z0-9_]*):\{tier:(\d+)(?:,cost:(\d+))?,traits:\[((?:\[[^\]]*\],?)*)\],sets:\[([0-9,]+)\],code:"[^"]*"(?:,unlock:!0)?\}/g;
  for (const match of source.matchAll(re)) {
    const traits = [...match[4].matchAll(/"([^"]+)"/g)].map((row) => row[1]);
    const sets = match[5].split(",").filter(Boolean).map((value) => Number(value));
    const shopGold = match[3] ? Number(match[3]) : undefined;
    roster.set(match[1], { tier: Number(match[2]), ...(shopGold ? { shopGold } : {}), traits, sets });
  }
  return roster;
}

function loadCatalogItems() {
  const text = fs.readFileSync(path.join(ROOT, "src/data/catalog.ts"), "utf8");
  const items = [];
  const re =
    /"id": "([^"]+)",\s*"name": "([^"]+)",\s*"kind": "([^"]+)",\s*"icon": "([^"]+)"(?:,\s*"recipe": \[\s*"([^"]+)",\s*"([^"]+)"\s*\])?/g;
  for (const match of text.matchAll(re)) {
    items.push({
      id: match[1],
      name: match[2],
      kind: match[3],
      icon: match[4],
      recipe: match[5] ? [match[5], match[6]] : undefined,
    });
  }
  return items;
}

function norm(id) {
  return id
    .replace(/^DA_Component_/, "")
    .replace(/^DA_/, "")
    .replace(/_/g, "")
    .replace(/[^a-z0-9]/gi, "")
    .toLowerCase();
}

function sideOf(text) {
  const lower = text.toLowerCase();
  const tank = TANK_TOKENS.some((token) => lower.includes(token));
  const damage = DAMAGE_TOKENS.some((token) => lower.includes(token));
  if (tank === damage) return null;
  return tank ? "tank" : "damage";
}

function breakpoints(text) {
  return [...new Set([...text.matchAll(/\((\d+)\)/g)].map((row) => Number(row[1])))];
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

function slug(units) {
  let hash = 2166136261;
  const key = units.slice().sort().join("|");
  for (const char of key) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function iconFor(unitId) {
  const file = unitId.toLowerCase();
  return `https://raw.communitydragon.org/latest/game/assets/characters/${file}/hud/${file}_square.png`;
}

async function mapPool(items, worker, size = 6) {
  const out = new Array(items.length);
  let cursor = 0;
  async function run() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      out[index] = await worker(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, () => run()));
  return out;
}

async function latestPatch(set) {
  for (const patchId of set.probe) {
    try {
      const stats = await getJson(`https://d3.tft.tools/stats2/general/1100/${patchId}/1`);
      const unitId = Object.keys(stats.units ?? {})[0] ?? "";
      if ((stats.totalEntries ?? 0) < 1000 || !unitId.includes(String(set.number))) continue;
      return { patchId, stats };
    } catch {
      // This patch id is not a published board for the set.
    }
  }
  return null;
}

async function fetchRosterSource() {
  const html = await getText("https://tactics.tools/team-compositions");
  const src = html.match(/src="(\/_next\/static\/chunks\/pages\/_app-[^"]+\.js)"/);
  if (!src) throw new Error("team-comp page did not name its app script");
  const url = `https://tactics.tools${src[1]}`;
  const script = await getText(url);
  return { url, roster: parseRoster(script) };
}

function componentNumberMap(dataItems) {
  const byNumber = new Map();
  for (const [key, item] of Object.entries(dataItems)) {
    if (!(item.tags ?? []).includes("Component")) continue;
    if (typeof item.id !== "number") continue;
    byNumber.set(item.id + 1, key);
  }
  return byNumber;
}

function itemRecords(dataItems, locale, catalog, usedIds) {
  const byNorm = new Map(catalog.map((item) => [norm(item.id), item]));
  const numbers = componentNumberMap(dataItems);
  const records = [];
  const seen = new Set();
  const push = (key, kind) => {
    if (seen.has(key)) return;
    const raw = dataItems[key];
    if (!raw && kind === "component") return;
    seen.add(key);
    const known = byNorm.get(norm(key)) ?? byNorm.get(norm(raw?.name ?? "")) ?? byNorm.get(norm(locale[key] ?? ""));
    const name = locale[key] || known?.name || raw?.name;
    if (!name) return;
    let recipe;
    if (kind === "completed" && Array.isArray(raw?.from) && raw.from.length === 2) {
      const left = numbers.get(raw.from[0]);
      const right = numbers.get(raw.from[1]);
      if (left && right && (dataItems[left]?.tags ?? []).includes("Component") && (dataItems[right]?.tags ?? []).includes("Component")) {
        recipe = [left, right];
      }
    }
    records.push({
      id: key,
      name,
      kind,
      icon: known?.icon ?? "",
      ...(recipe ? { recipe } : {}),
    });
  };
  for (const [key, item] of Object.entries(dataItems)) {
    if ((item.tags ?? []).includes("Component") && item.id >= 0 && item.id <= 7) push(key, "component");
  }
  for (const id of usedIds) {
    if ((dataItems[id]?.tags ?? []).includes("Component")) continue;
    if (/emblem/i.test(id)) continue;
    push(id, "completed");
  }
  return records;
}

function aggregateItems(groups) {
  const best = new Map();
  for (const group of groups) {
    for (const row of group.full?.unitItems ?? []) {
      if (!row?.unitId || !row?.itemId || !(row.count > 0)) continue;
      const key = `${row.unitId}\0${row.itemId}`;
      const prev = best.get(key);
      if (!prev || row.count > prev.count) best.set(key, row);
    }
  }
  const byUnit = new Map();
  for (const row of best.values()) {
    const list = byUnit.get(row.unitId) ?? [];
    list.push(row);
    byUnit.set(row.unitId, list);
  }
  const ranked = new Map();
  for (const [unitId, rows] of byUnit) {
    rows.sort((a, b) => b.count - a.count || a.place - b.place || a.itemId.localeCompare(b.itemId));
    ranked.set(
      unitId,
      rows.slice(0, 12).map((row, index) => ({
        itemId: row.itemId,
        count: row.count,
        place: round2(row.place),
        rank: index + 1,
      })),
    );
  }
  return ranked;
}

function topItems(ranked, unitId, pred, limit) {
  return (ranked.get(unitId) ?? []).filter(pred).slice(0, limit);
}

function isPlainItem(id) {
  return !/emblem|artifact|radiant|tactician|spatula|fryingpan/i.test(id);
}

function buildComps(set, groups, roster, locale, ranked, itemSide) {
  const regulars = [];
  const seen = new Set();
  for (const group of groups) {
    const rows = [...(group.full?.comps ?? []), ...(group.full?.nonSpatComps ?? [])];
    const boards = rows.filter((row) => (row.units?.length ?? 0) === 8 && (row.spatItems?.length ?? 0) === 0 && row.count >= 200);
    boards.sort((a, b) => b.count - a.count || a.place - b.place);
    const board = boards[0];
    if (!board) continue;
    const key = board.units.slice().sort().join("|");
    if (seen.has(key)) continue;
    const comp = toComp(set, board, null, roster, locale, ranked, itemSide);
    if (!comp) continue;
    seen.add(key);
    regulars.push(comp);
  }

  const bestSpat = new Map();
  for (const group of groups) {
    for (const row of group.full?.spatComps ?? []) {
      if ((row.units?.length ?? 0) !== 8) continue;
      if ((row.extraTraits?.length ?? 0) !== 0) continue;
      if ((row.spatItems?.length ?? 0) !== 1) continue;
      const itemId = row.spatItems[0];
      if (!/emblem/i.test(itemId) || !(row.count > 0)) continue;
      const prev = bestSpat.get(itemId);
      if (!prev || row.count > prev.count) bestSpat.set(itemId, row);
    }
  }
  const emblemBoards = [];
  for (const [itemId, row] of bestSpat) {
    const comp = toComp(set, row, itemId, roster, locale, ranked, itemSide);
    if (!comp) continue;
    emblemBoards.push(comp);
  }
  return { regulars, emblemBoards };
}

function toComp(set, row, emblemId, roster, locale, ranked, itemSide) {
  if (!row.units.every((id) => roster.has(id) && locale[id])) return null;
  const units = [...new Set(row.units)];
  if (units.length !== 8) return null;
  const damageCount = (id) =>
    (ranked.get(id) ?? []).reduce((sum, item) => {
      if (!isPlainItem(item.itemId) || itemSide.items.get(norm(item.itemId)) !== "damage") return sum;
      return sum + item.count;
    }, 0);
  const carryId = [...units].sort((a, b) => {
    return damageCount(b) - damageCount(a) || roster.get(b).tier - roster.get(a).tier || a.localeCompare(b);
  })[0];
  const carryItems = topItems(ranked, carryId, (item) => isPlainItem(item.itemId), 3).map((item) => item.itemId);
  if (carryItems.length < 3) return null;
  const tanks = units
    .filter((id) => id !== carryId && roster.get(id).traits.some((trait) => itemSide.traits.get(trait) === "tank"))
    .sort((a, b) => roster.get(b).tier - roster.get(a).tier || a.localeCompare(b));
  let tankId = null;
  let tankItems = [];
  for (const id of tanks) {
    const picked = topItems(ranked, id, (item) => itemSide.items.get(norm(item.itemId)) === "tank", 2).map((item) => item.itemId);
    if (picked.length === 2) {
      tankId = id;
      tankItems = picked;
      break;
    }
  }
  if (!tankId) return null;
  const carryCost = roster.get(carryId).tier;
  const pattern = carryCost <= 3 ? "reroll" : "item-holder";
  const threeStar = pattern === "reroll" ? units.filter((id) => roster.get(id).tier <= 3) : [];
  const carryName = locale[carryId];
  const others = units
    .filter((id) => id !== carryId)
    .sort((a, b) => roster.get(b).tier - roster.get(a).tier || (ranked.get(b)?.[0]?.count ?? 0) - (ranked.get(a)?.[0]?.count ?? 0));
  const name = emblemId
    ? `${locale[emblemId] ?? emblemId} · ${carryName}`
    : [carryName, locale[others[0]], locale[others[1]]].filter(Boolean).join(" · ");
  const id = `s${set.number}-${norm(carryId)}-${slug(units)}${emblemId ? `-${norm(emblemId)}` : ""}`;
  return {
    id,
    name,
    pattern,
    targetLevel: 8,
    spikeLevel: pattern === "reroll" ? 7 : 8,
    avgPlace: round2(row.place),
    games: row.count,
    units,
    carryId,
    threeStar,
    carryItems,
    tankId,
    tankItems,
    ...(emblemId ? { emblems: [{ itemId: emblemId, games: row.count, avgPlace: round2(row.place) }] } : {}),
  };
}

function holdersFor(comp, roster, ranked) {
  const found = [];
  for (const [unitId, rows] of ranked) {
    if (comp.units.includes(unitId) || !roster.has(unitId)) continue;
    const unit = roster.get(unitId);
    if (unit.tier > 3) continue;
    const hits = [];
    for (const itemId of comp.carryItems) {
      const row = rows.find((stat) => stat.itemId === itemId && stat.rank <= 12 && stat.count >= 800);
      if (!row) break;
      hits.push(row);
    }
    if (hits.length !== comp.carryItems.length) continue;
    const boardTraits = new Set(comp.units.flatMap((id) => roster.get(id)?.traits ?? []));
    const traitShare = unit.traits.filter((trait) => boardTraits.has(trait)).length;
    if (traitShare <= 0) continue;
    found.push({
      championId: unitId,
      traitShare,
      worstRank: Math.max(...hits.map((row) => row.rank)),
      minCount: Math.min(...hits.map((row) => row.count)),
      cost: unit.tier,
      page: `https://tactics.tools/units/${unitId}`,
      items: hits,
    });
  }
  return found;
}

function artifactsFor(comps, ranked, locale, dataItems) {
  const out = {};
  for (const comp of comps) {
    const rows = [];
    const homes = new Set([comp.carryId, comp.tankId]);
    for (const unitId of homes) {
      for (const item of ranked.get(unitId) ?? []) {
        if (!/artifact|radiant/i.test(item.itemId)) continue;
        const name = locale[item.itemId] || dataItems[item.itemId]?.name;
        if (!name) continue;
        rows.push({ itemId: item.itemId, count: item.count, place: item.place, name, icon: "", unitId });
      }
    }
    if (rows.length > 0) out[comp.id] = rows;
  }
  return out;
}

async function buildSet(set, rosterSource) {
  const live = await latestPatch(set);
  if (!live) return null;
  const { patchId, stats } = live;
  const [localeSource, dataSource, comps] = await Promise.all([
    getText(`https://ap.tft.tools/static/s${set.number}/ko.js`),
    getText(`https://ap.tft.tools/static/s${set.number}/data.js`),
    getJson(`https://api.tft.tools/team-compositions/1/${patchId}`),
  ]);
  const locale = parseLocale(localeSource);
  const data = parseData(dataSource);
  const roster = new Map();
  for (const [id, unit] of rosterSource.roster) {
    if (!unit.sets.includes(set.setId) || unit.tier < 1 || unit.tier > 5) continue;
    if (!locale[id] && !data.units?.[id]?.name) continue;
    roster.set(id, unit);
  }
  if (roster.size < 20) return null;
  const catalog = loadCatalogItems();
  const baseSide = new Map();
  const sideText = fs.readFileSync(path.join(ROOT, "src/data/snapshot.ts"), "utf8");
  for (const match of sideText.matchAll(/"(DA_[^"]+)": "(damage|tank)"/g)) baseSide.set(norm(match[1]), match[2]);
  const itemSide = new Map();
  for (const [key, item] of Object.entries(data.items ?? {})) {
    const side = baseSide.get(norm(key));
    if (side) itemSide.set(norm(key), side);
    if (item?.name && baseSide.get(norm(item.name))) itemSide.set(norm(key), baseSide.get(norm(item.name)));
  }
  const traitSide = {};
  for (const unit of roster.values()) {
    for (const trait of unit.traits) {
      if (traitSide[trait]) continue;
      const desc = locale[`${trait}_desc`] ?? "";
      const side = sideOf(desc);
      if (side) traitSide[trait] = side;
    }
  }
  const ranked = aggregateItems(comps.groups ?? []);
  const built = buildComps(set, comps.groups ?? [], roster, locale, ranked, { traits: new Map(Object.entries(traitSide)), items: itemSide });
  const allComps = [...built.regulars, ...built.emblemBoards];
  console.log(
    `  patch ${patchId} roster ${roster.size} groups ${(comps.groups ?? []).length} regular ${built.regulars.length} spat ${built.emblemBoards.length} tank traits ${Object.values(traitSide).filter((side) => side === "tank").length}`,
  );
  if (allComps.length < 4) return null;
  const used = new Set();
  for (const comp of allComps) {
    for (const id of [...comp.carryItems, ...comp.tankItems]) used.add(id);
    for (const unitId of comp.units) {
      for (const row of ranked.get(unitId) ?? []) if (isPlainItem(row.itemId)) used.add(row.itemId);
    }
  }
  const items = itemRecords(data.items ?? {}, locale, catalog, used);
  const itemIds = new Set(items.map((item) => item.id));
  const kept = allComps.filter((comp) => [...comp.carryItems, ...comp.tankItems].every((id) => itemIds.has(id)));
  const emblemIds = [
    ...new Set([
      ...(stats.items ?? []).map((item) => item.itemId).filter((id) => /emblem/i.test(id)),
      ...built.emblemBoards.flatMap((comp) => comp.emblems?.map((line) => line.itemId) ?? []),
    ]),
  ].filter((id) => locale[id] || data.items?.[id]?.name);
  const boardsByItem = new Map(built.emblemBoards.flatMap((comp) => (comp.emblems ?? []).map((line) => [line.itemId, comp])));
  const statByItem = new Map((stats.items ?? []).map((item) => [item.itemId, item]));
  const holders = await mapPool(emblemIds, async (itemId) => {
    try {
      const feed = await getJson(`https://d3.tft.tools/stats2/item/1100/${encodeURIComponent(itemId)}/${patchId}/1`);
      const units = (feed.units ?? []).filter((row) => row?.id && row.count > 0).sort((a, b) => b.count - a.count);
      const top = units[0];
      return top && roster.has(top.id)
        ? { itemId, holder: { unitId: top.id, count: top.count, place: round2(top.place), page: `https://tactics.tools/items/${itemId}` }, base: feed.base }
        : { itemId, holder: null, base: feed.base ?? null };
    } catch {
      return { itemId, holder: null, base: null };
    }
  });
  const emblems = [];
  const emblemHolders = {};
  for (const row of holders) {
    const board = boardsByItem.get(row.itemId);
    const base = row.base ?? statByItem.get(row.itemId);
    const games = board?.games ?? base?.count;
    const avgPlace = board?.avgPlace ?? (base ? round2(base.place) : null);
    if (!(games > 0) || avgPlace === null) continue;
    const name = locale[row.itemId] || data.items?.[row.itemId]?.name;
    if (!name) continue;
    emblems.push({
      id: row.itemId,
      name,
      icon: "",
      games,
      avgPlace,
      ...(board ? { compId: board.id } : {}),
    });
    if (row.holder) emblemHolders[row.itemId] = row.holder;
  }
  const linked = new Set(emblems.filter((emblem) => emblem.compId).map((emblem) => emblem.compId));
  const compsOut = kept.filter((comp) => !comp.emblems || linked.has(comp.id));
  compsOut.sort((a, b) => a.avgPlace - b.avgPlace || b.games - a.games || a.id.localeCompare(b.id));
  const compHolders = {};
  for (const comp of compsOut) {
    if (comp.pattern !== "item-holder") continue;
    const list = holdersFor(comp, roster, ranked);
    if (list.length > 0) compHolders[comp.id] = list;
  }
  const unitItems = {};
  const needed = new Set(compsOut.flatMap((comp) => comp.units));
  for (const [unitId, rows] of ranked) {
    if (needed.has(unitId) || roster.get(unitId)?.tier <= 3) unitItems[unitId] = rows;
  }
  const champions = [...roster.entries()]
    .filter(([, unit]) => unit.tier >= 1 && unit.tier <= 5)
    .map(([id, unit]) => ({
      id,
      name: locale[id] || data.units?.[id]?.name,
      cost: unit.tier,
      traits: unit.traits,
      icon: iconFor(id),
    }))
    .filter((unit) => unit.name)
    .sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name, "ko") || a.id.localeCompare(b.id));
  const traitIds = new Set(champions.flatMap((unit) => unit.traits));
  const traits = [...traitIds]
    .map((id) => ({
      id,
      name: locale[id] || data.traits?.[id]?.name || "",
      breakpoints: breakpoints(locale[`${id}_desc`] ?? ""),
    }))
    .filter((trait) => trait.name)
    .sort((a, b) => a.name.localeCompare(b.name, "ko"));
  const namedTraits = new Set(traits.map((trait) => trait.id));
  const championOut = champions.filter((unit) => unit.traits.every((trait) => namedTraits.has(trait)));
  const championIds = new Set(championOut.map((unit) => unit.id));
  const finalComps = compsOut.filter((comp) => comp.units.every((id) => championIds.has(id)) && championIds.has(comp.carryId) && championIds.has(comp.tankId));
  const finalEmblems = emblems.filter((emblem) => !emblem.compId || finalComps.some((comp) => comp.id === emblem.compId));
  const guide = {
    id: String(set.number),
    source: {
      name: "tactics.tools",
      url: "https://tactics.tools/team-compositions",
      compFeed: `https://api.tft.tools/team-compositions/1/${patchId}`,
      names: `https://ap.tft.tools/static/s${set.number}/ko.js`,
      roster: rosterSource.url,
      itemFeed: `https://d3.tft.tools/stats2/item/1100/{id}/${patchId}/1`,
      readOn: READ_ON,
      zone: "KST",
      patch: patchLabel(patchId),
      setLabel: `세트 ${set.number}`,
      setNumber: set.number,
    },
    champions: championOut,
    traits,
    items,
    comps: finalComps,
    emblems: finalEmblems.sort((a, b) => a.name.localeCompare(b.name, "ko")),
    emblemHolders,
    holders: Object.fromEntries(Object.entries(compHolders).filter(([id]) => finalComps.some((comp) => comp.id === id))),
    traitSide,
    itemSide: Object.fromEntries([...itemSide.entries()].filter(([key]) => items.some((item) => norm(item.id) === key)).map(([key, side]) => {
      const item = items.find((entry) => norm(entry.id) === key);
      return [item.id, side];
    })),
    unitItems,
    artifacts: artifactsFor(finalComps, ranked, locale, data.items ?? {}),
  };
  return guide;
}

function writeGuide(guide) {
  const file = path.join(OUT, `set${guide.source.setNumber}.ts`);
  const body = `import type { SeasonGuide } from "../guide.ts";\n\nexport const SET${guide.source.setNumber} = ${JSON.stringify(guide, null, 2)} as unknown as SeasonGuide;\n`;
  fs.writeFileSync(file, body);
  return file;
}

const rosterSource = await fetchRosterSource();
console.log(`roster ${rosterSource.roster.size} from ${rosterSource.url}`);
fs.mkdirSync(OUT, { recursive: true });
const written = [];
for (const set of SETS) {
  const guide = await buildSet(set, rosterSource);
  if (!guide) {
    console.log(`set ${set.number}: no feed, skipped`);
    continue;
  }
  const file = writeGuide(guide);
  written.push(guide.source.setNumber);
  console.log(
    `set ${set.number} patch ${guide.source.patch} comps ${guide.comps.length} emblem boards ${guide.emblems.filter((row) => row.compId).length} emblems ${guide.emblems.length} units ${guide.champions.length} items ${guide.items.length} -> ${file}`,
  );
}
console.log(`read ${READ_ON} KST seasons ${written.join(",")}`);
