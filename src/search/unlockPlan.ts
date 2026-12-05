import type { ShopAction } from "./buildupSim.ts";

/**
 * Which extra shop units a deck buys so a trait-round unlock can start.
 * The tune comparison sets the mode. The default is the mode that comparison kept.
 * Nasus is already on the Jhin board, so a one-unit opener is the second Classical unit.
 *
 * Hyperpop plan is the Ziggs path chosen on tune seeds. It applies only while
 * hyperpopUnlock is on. An empty stage list keeps the stored action.
 */

export type OpenerMode = "katarina" | "renata" | "both" | "samira" | "any";

const JHIN = "s19-classical-jhin";

/** Classical units that are in the opening shop. Jhin is the carry and is not an opener. */
export const SHOP_CLASSICAL = ["DA_Katarina19", "DA_Nasus19", "DA_RenataGlasc19", "DA_Samira19"] as const;

let mode: OpenerMode = "both";

export function openerMode(): OpenerMode {
  return mode;
}

export function setOpenerMode(next: OpenerMode): void {
  mode = next;
}

export function openersFor(compId: string): readonly string[] {
  if (compId !== JHIN) return [];
  if (mode === "any") return SHOP_CLASSICAL;
  if (mode === "katarina") return ["DA_Katarina19"];
  if (mode === "renata") return ["DA_RenataGlasc19"];
  if (mode === "both") return ["DA_Katarina19", "DA_RenataGlasc19"];
  return ["DA_Samira19"];
}

const ZIGGS = "s19-hyperpop-ziggs";

export type HyperpopPlan = {
  /** Field Ziggs and Kobuko until Lulu, Tristana, and Teemo have unlocked. */
  pin: boolean;
  /** Stored actions on these rounds become a reroll. Used for Seraphine's 4 refreshes. */
  rerollStages: readonly string[];
  /** Stored actions on these rounds become a level. */
  levelStages: readonly string[];
};

// Tune 0–199 and 200–399, read before the holdout. Pin plus the stored actions
// kept the finishes. Moving 2-3 and 3-2 to level cut them. Seraphine's early
// rerolls unlocked her and lowered both unit and item hits, so they stay off.
let hyperpop: HyperpopPlan = { pin: true, rerollStages: [], levelStages: [] };

export function hyperpopPlan(): HyperpopPlan {
  return hyperpop;
}

export function setHyperpopPlan(next: HyperpopPlan): void {
  hyperpop = {
    pin: next.pin,
    rerollStages: next.rerollStages.slice(),
    levelStages: next.levelStages.slice(),
  };
}

export function hyperpopPins(compId: string): boolean {
  return hyperpop.pin && compId === ZIGGS;
}

export function hyperpopAction(compId: string, stage: string, action: ShopAction): ShopAction {
  if (compId !== ZIGGS) return action;
  if (hyperpop.levelStages.includes(stage)) return "level";
  if (hyperpop.rerollStages.includes(stage)) return "reroll";
  return action;
}
