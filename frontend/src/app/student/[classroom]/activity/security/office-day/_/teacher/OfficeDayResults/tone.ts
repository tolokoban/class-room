import { BAD_OUTCOMES, GOOD_OUTCOMES } from "../../engine/outcomes";
import type { Outcome } from "../../types";

export type Tone = "good" | "bad" | "warn";

export const TONE_SYMBOLS: Record<Tone, string> = { good: "✔", bad: "✖", warn: "!" };

/** @returns Whether an outcome is good (✔), bad (✖) or in between (!). */
export function toneOf(outcome: Outcome): Tone {
  if (GOOD_OUTCOMES.includes(outcome)) return "good";
  if (BAD_OUTCOMES.includes(outcome)) return "bad";
  return "warn";
}
