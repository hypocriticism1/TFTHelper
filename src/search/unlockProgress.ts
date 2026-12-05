/**
 * Cumulative unlock estimates. Read 2026-12-05 KST.
 * These constants are not fit to the tune seeds.
 *
 * Thresh, 275 seconds:
 * - https://www.hexandroll.com/en/guides/tft-set-19-unlockable-champions/ (30 Nov 2026; re-read 2026-12-05 KST).
 *   "The only condition that changed from the PBE is Thresh’s: 250 seconds went up to 275."
 * - https://mobalytics.gg/tft/guides/set-19-unlockable-champions (updated 2 Dec 2026; re-read 2026-12-05 KST).
 *   "Have enemies spend 275 seconds Captivated by Classical."
 * - ko.js, read 2026-12-03 KST, still says 250. That 250 is the PBE number Hex & Roll names.
 * The League of Legends Wiki champion list (https://wiki.leagueoflegends.com/en-us/TFT:List_of_champions_in_Prismatic_Tour,
 * read 2026-12-05 KST) prints each captivate duration and does not print the 275-second quest.
 *
 * Guides, not a rule:
 * - https://tftflow.com/change-log/set19 (read 2026-12-05 KST) records that on 1 Dec 2026 the Classical Jhin tip
 *   changed away from "Ideally want to have Classical active by 2-5 for the best chance to have Thresh unlocked by 4-2."
 * - https://mobalytics.gg/tft/comps-guide/classical-3M8wzd1wz8ZwGZpvIgdARAg6FTZ says Thresh should unlock toward the end of Stage 3.
 *   That page does not say 2-5 or 4-2.
 *
 * Hyperpop hype, from the trait text on the same wiki page:
 * "After player combat, they generate 3 / 6 / 12 / 40 Hype based on their star level + 1 Hype per takedown."
 * "3 Glitterbombs: 1.5x Hype. 4 Glitterbombs: 3x Hype. 5 Glitterbombs: 3.5x Hype."
 * The 2-piece line does not print a multiplier. This sim uses 1x once two Hyperpop units are fielded, because the trait is then active.
 * Hex & Roll (https://www.hexandroll.com/en/guides/tft-hyperpop-guide/, 30 Nov 2026) prints 2.5x at 4 and 3x at 5.
 * Those two multipliers are not used. Takedown hype is not added: takedowns per combat are not published.
 *
 * Shop, patch 19.1 (12/1/2026, December 2 balance text on the same page), read 2026-12-05 KST:
 * https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-1/
 * "Once a unit is unlocked, that unit will appear in the furthest right slot of your shop on your next roll."
 * "down to a minimum of 20% of the normal appearance rate"
 * The notes do not print the steps between normal odds and that floor, so this sim uses the floor itself
 * while the player owns zero copies, and normal copy-weight once they own one. It does not invent a decay curve.
 * The 4- and 5-cost "after three copies" reduction is also unnumbered, and other players are not in this sim, so it is not applied.
 */
import { roundList } from "../data/published.ts";

export const THRESH_CAPTIVATE_SECONDS = 275;

/**
 * Player combats with Classical active before Thresh unlocks, when unlockPath is on.
 * Mobalytics Classical Carnage, read 2026-12-05 KST:
 * https://mobalytics.gg/tft/comps-guide/classical-3M8wzd1wz8ZwGZpvIgdARAg6FTZ
 * "You should unlock Thresh towards the end of Stage 3."
 * This sim's stage 3 ends on the creep round 3-7, which has no player combat.
 * The last player combat of stage 3 is 3-6.
 * The same page's early board plays Classical in stage 2, so the trait is treated as on
 * from the first player combat, 2-2. The player combats from 2-2 through 3-6 are
 * 2-2, 2-3, 2-5, 2-6, 3-1, 3-3, 3-5, 3-6. That is 8.
 * This 8 is that round mapping. It was not chosen on the tune seeds.
 * Active means the published 2-piece breakpoint. One Classical unit does not count.
 */
export const THRESH_TRAIT_COMBATS = 8;

/**
 * Player combats with Hyperpop at 2 before Lulu unlocks, when hyperpopUnlock is on.
 * Not fit on the tune seeds. Casts are not counted.
 * Mobalytics unlock guide, updated 2 Dec 2026, read 2026-12-05 KST:
 * https://mobalytics.gg/tft/guides/set-19-unlockable-champions
 * "Once you've unlocked Kobuko and got Hyperpop going, Lulu won't be far behind."
 * That page gives Lulu no count of her own.
 * TFT Flow, read 2026-12-05 KST, puts her in the same tip as Tristana:
 * https://tftflow.com/composition/set19/hyperpop-reroll
 * "Ziggs 2 by 2-1 with early Kobuko unlock into quick Tristana + Lulu unlock."
 * Hex & Roll, 30 Nov 2026, re-read 2026-12-05 KST, puts both quests in one step:
 * https://www.hexandroll.com/en/guides/tft-hyperpop-guide/
 * "Early mid game: The Lulu and Tristana quests progress on their own."
 * Assumption: Lulu uses Tristana's "a couple", which is 2, because those pages
 * time the two unlocks together and none prints a different count for Lulu.
 * If Hyperpop is on from the first player combat, 2-2, the second combat is 2-3.
 */
export const LULU_TRAIT_COMBATS = 2;

/**
 * Player combats with Hyperpop at 2 before Tristana unlocks, when hyperpopUnlock is on.
 * Mobalytics unlock guide, updated 2 Dec 2026, read 2026-12-05 KST:
 * https://mobalytics.gg/tft/guides/set-19-unlockable-champions
 * "a couple of good rounds can be enough."
 * Assumption: a couple is 2, and a round here is a player combat with the trait on.
 * The page does not define a good round, so a win is not required.
 * If the trait is on from 2-2, the second combat is 2-3.
 * Mobalytics Hype Train, read 2026-12-05 KST, shows Lulu and Tristana on the mid-game
 * board and not on the early board:
 * https://mobalytics.gg/tft/set19/comps-guide/hyper-pop-3M8yhC5RAV9atbxt8QeSlEeGvgi
 * "Keep playing Hyperpop to unlock Lulu and Tristana."
 */
export const TRISTANA_TRAIT_COMBATS = 2;

/**
 * Player combats with Hyperpop at 2 before Teemo unlocks, when hyperpopUnlock is on.
 * Hex & Roll, 30 Nov 2026, numbers current for patch 19.1, re-read 2026-12-05 KST:
 * https://www.hexandroll.com/en/guides/tft-hyperpop-guide/
 * "4 Hyperpop, all 3-star: ... The same goal drops to about 8 combats."
 * The 15-combat line on that page is four 2-stars. The play order on the same page
 * 3-stars the band before Teemo, so this mode uses 8, not 15.
 * Blitz, updated 28 Nov 2026, prints the same 8 and 15 and labels its numbers PBE:
 * https://blitz.gg/tft/articles/tft-set-19-hyperpop-guide
 * Assumption: those 8 combats are counted from when Hyperpop's 2-piece turns on,
 * not after four 3-stars already exist. The page's 8 starts later than that.
 * Hype, star level, and takedowns are not added. If the trait is on from 2-2,
 * the eighth combat is 3-6.
 * Mobalytics calls Teemo "the longer-term goal" and does not print a round.
 */
export const TEEMO_TRAIT_COMBATS = 8;

export const LULU_CASTS = 10;
export const TRISTANA_KILLS = 5;
export const TEEMO_HYPE = 900;
export const SERAPHINE_REROLLS = 4;

/** Paid rerolls strictly before this round. English and Mobalytics: before the Stage 2 carousel. */
export const SERAPHINE_DEADLINE = "2-4";

/** While an unlocked unit is unowned, its shop weight is this fraction of its remaining copies. */
export const UNOWNED_SHOP_WEIGHT = 0.2;

const HYPE_BY_STAR = [0, 3, 6, 12, 40] as const;

/** Wiki multipliers. 2 units is 1x. Hex & Roll's 2.5x and 3x at 4 and 5 units are not used. */
const HYPE_MULTIPLIER: Readonly<Record<number, number>> = { 2: 1, 3: 1.5, 4: 3, 5: 3.5 };

export function starOf(copies: number): number {
  if (copies >= 9) return 3;
  if (copies >= 3) return 2;
  return copies > 0 ? 1 : 0;
}

export function stageBefore(stage: string, limit: string): boolean {
  const [leftStage, leftRound] = stage.split("-").map(Number);
  const [rightStage, rightRound] = limit.split("-").map(Number);
  if (leftStage == null || leftRound == null || rightStage == null || rightRound == null) return false;
  return leftStage < rightStage || (leftStage === rightStage && leftRound < rightRound);
}

/**
 * Enemy-seconds of Captivate from one cast, or from one attack or crit when the text is not a cast.
 * Fight length, attack count, and how many enemies stand in a field are not published.
 * Assumption: each fielded Classical unit contributes one application per player combat.
 * Katarina: 8 seconds on 2 enemies (adjacent hit and the current target are treated as different).
 * Nasus: 5 seconds on 1 enemy. The max-health condition is assumed to hold for that one.
 * Renata: 3 applications. 3 seconds at 1 star, 6 seconds when she out-stars a 1-star enemy.
 * Samira: one crit, 7 seconds. Jhin: one captivating attack, 4 seconds.
 * Vladimir: the active captivates 3 enemies for 3 seconds. The passive has no duration, so it adds nothing.
 * Thresh's own passive needs a fight length, so it adds nothing.
 */
export function captivateSeconds(units: readonly { id: string; copies: number }[]): number {
  let total = 0;
  for (const unit of units) total += captivateOf(unit.id, starOf(unit.copies));
  return total;
}

function captivateOf(id: string, star: number): number {
  if (id === "DA_Katarina19") return 8 * 2;
  if (id === "DA_Nasus19") return 5;
  if (id === "DA_RenataGlasc19") return 3 * (star >= 2 ? 6 : 3);
  if (id === "DA_Samira19") return 7;
  if (id === "DA_Jhin19") return 4;
  if (id === "DA_Vladimir19") return 3 * 3;
  return 0;
}

/** One cast per fielded Hyperpop unit per player combat, and only while at least two are fielded. */
export function hyperpopCasts(fielded: number): number {
  return fielded >= 2 ? fielded : 0;
}

/**
 * One kill per won player combat while Hyperpop is active.
 * A real win is often more than one kill. That count is not published, so it stays 1.
 */
export function hyperpopKills(fielded: number, win: boolean): number {
  return fielded >= 2 && win ? 1 : 0;
}

/** Star hype times the wiki trait multiplier. Takedown hype is omitted. */
export function hyperpopHype(units: readonly { copies: number }[]): number {
  if (units.length < 2) return 0;
  const tier = Math.min(5, units.length);
  const multiplier = HYPE_MULTIPLIER[tier] ?? 1;
  let raw = 0;
  for (const unit of units) raw += HYPE_BY_STAR[starOf(unit.copies)] ?? 0;
  return raw * multiplier;
}

export function shopWeight(copies: number, unlocked: boolean, owned: number): number {
  if (!unlocked || owned > 0) return copies;
  return copies * UNOWNED_SHOP_WEIGHT;
}

/**
 * Put `id` in the furthest right slot.
 * A copy already in the shop is moved there. Otherwise one pool copy replaces the previous rightmost unit,
 * and that unit goes back to the pool. No copy in the pool and none in the shop leaves the slots unchanged.
 */
export function withRightmost(
  slots: readonly string[],
  pool: Readonly<Record<string, number>>,
  id: string,
): { slots: string[]; pool: Record<string, number>; placed: boolean } {
  const nextPool = { ...pool };
  const next = slots.slice();
  if (!next.length) return { slots: next, pool: nextPool, placed: false };
  const last = next.length - 1;
  if (next[last] === id) return { slots: next, pool: nextPool, placed: true };
  const at = next.indexOf(id);
  if (at >= 0) {
    const displaced = next[last] ?? id;
    next[last] = id;
    next[at] = displaced;
    return { slots: next, pool: nextPool, placed: true };
  }
  if ((nextPool[id] ?? 0) <= 0) return { slots: next, pool: nextPool, placed: false };
  const displaced = next[last];
  if (displaced) nextPool[displaced] = (nextPool[displaced] ?? 0) + 1;
  nextPool[id] = (nextPool[id] ?? 0) - 1;
  next[last] = id;
  return { slots: next, pool: nextPool, placed: true };
}

/** The round id of the `count`th player combat starting at `startId`, inclusive. */
export function nthPlayerCombat(startId: string, count: number): string | null {
  const combats = roundList().filter((step) => step.kind === "combat");
  const start = combats.findIndex((step) => step.id === startId);
  if (start < 0 || count < 1) return null;
  return combats[start + count - 1]?.id ?? null;
}
