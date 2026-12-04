/**
 * Which extra shop units a deck buys so a trait-round unlock can start.
 * The tune comparison sets the mode. The default is the mode that comparison kept.
 * Nasus is already on the Jhin board, so a one-unit opener is the second Classical unit.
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
