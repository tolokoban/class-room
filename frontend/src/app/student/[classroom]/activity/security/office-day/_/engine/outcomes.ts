import type { MailFolder, Outcome, StepKind } from "../types";

/** What the student did with an email when it left the inbox. */
export type MailExit = Extract<MailFolder, "done" | "junk" | "trash" | "reported">;

/**
 * The outcome of an email when it leaves the inbox (see the table "Mail folders" of the README).
 * @param kind Kind of the email.
 * @param answered For a work email: has it been answered?
 * For a threat whose trap has been used (link, attachment…), the outcome of the trap is
 * kept instead (see `worstOutcome()`).
 */
export function mailOutcome(kind: StepKind, exit: MailExit, answered: boolean): Outcome {
  if (kind === "work") {
    if (exit === "done") return answered ? "ok" : "missed";
    return "false-positive";
  }
  if (kind === "junk") {
    if (exit === "done") return "missed-junk";
    if (exit === "reported") return "over-reported";
    return "ok";
  }
  if (exit === "reported") return "reported";
  if (exit === "done") return "ignored";
  return "avoided";
}

/** Outcomes that are a success for the student. */
export const GOOD_OUTCOMES: Outcome[] = ["ok", "avoided", "reported"];

/** Outcomes that are a failure for the student. */
export const BAD_OUTCOMES: Outcome[] = ["fell", "false-positive"];

/**
 * Keep the worst outcome: a step can be "clicked" then "fell", but never go back.
 * @returns The outcome to keep.
 */
export function worstOutcome(current: Outcome | undefined, next: Outcome): Outcome {
  if (!current) return next;
  const rank = (outcome: Outcome) =>
    [
      "fell",
      "clicked",
      "false-positive",
      "ignored",
      "missed",
      "missed-junk",
      "over-reported",
    ].indexOf(outcome);
  const a = rank(current);
  const b = rank(next);
  if (a === -1) return next;
  if (b === -1) return current;
  return b < a ? next : current;
}
