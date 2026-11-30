import { BABINGTON } from "./babington";
import { BORDEREAU } from "./bordereau";
import { CHAMPOLLION } from "./champollion";
import { EMS } from "./ems";
import { GRAND_CHIFFRE } from "./grand-chiffre";
import { MARIE_ANTOINETTE } from "./marie-antoinette";
import { MARIE_STUART } from "./marie-stuart";
import { PAINVIN } from "./painvin";
import { RADIO_LONDRES } from "./radio-londres";
import type { VigenereText } from "./types";
import { ZIMMERMANN } from "./zimmermann";

export type { VigenereText } from "./types";

/** The texts to decipher: one of them is picked at random when the activity starts. */
export const TEXTS: VigenereText[] = [
  MARIE_STUART,
  BABINGTON,
  GRAND_CHIFFRE,
  MARIE_ANTOINETTE,
  CHAMPOLLION,
  EMS,
  BORDEREAU,
  ZIMMERMANN,
  PAINVIN,
  RADIO_LONDRES,
];
