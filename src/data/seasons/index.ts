import { registerExtra } from "../guide.ts";
import { SET15 } from "./set15.ts";
import { SET16 } from "./set16.ts";
import { SET17 } from "./set17.ts";
import { SET19 } from "./set19.ts";

registerExtra(SET15);
registerExtra(SET16);
registerExtra(SET17);
registerExtra(SET19);

export const FETCHED_SEASONS = [SET15, SET16, SET17, SET19] as const;
