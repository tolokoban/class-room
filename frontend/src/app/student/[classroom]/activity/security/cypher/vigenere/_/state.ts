import { isType } from "@tolokoban/type-guards";

import { TEXTS } from "./texts";
import { MAX_KEY_LENGTH, MIN_KEY_LENGTH } from "./vigenere";
import { WORDS } from "./words";

/** Code of this activity, used to store the progress of the students. */
export const ACTIVITY_CODE = "security/cypher/vigenere";

/** Maximum number of colors available to highlight groups of letters (step 1). */
export const GROUP_COLORS = 6;

/** Number of colors shown at the beginning of step 1. */
const MIN_VISIBLE_COLORS = 3;

/**
 * @returns The number of colors to show in step 1: at least `MIN_VISIBLE_COLORS`,
 * and one more after the last color that holds a group (up to `GROUP_COLORS`).
 * A color holding a group is never hidden, even if a color before it has been emptied.
 */
export function countVisibleColors(groups: string[]): number {
  const lastFilled = groups.reduce((last, group, index) => (group ? index : last), -1);
  return Math.min(GROUP_COLORS, Math.max(MIN_VISIBLE_COLORS, lastFilled + 2));
}

/** 0 is the introduction (how to encrypt with Vigenère), 1 to 3 are the steps to break the cipher. */
export type Step = 0 | 1 | 2 | 3;

/**
 * Everything about the progress of a student, stored as JSON with entrypoint `activity/result-set`.
 */
export interface VigenereState {
  /** `id` of the text to decipher (see `texts/`). */
  text: string;
  /** The secret key: a word of `WORDS`. */
  key: string;
  step: Step;
  /** Group of letters highlighted with each color (step 1), `""` for an unused color. */
  groups: string[];
  /** `true` once the distances and their divisors have been computed (step 2). */
  revealed: boolean;
  /** Key length guessed by the student (step 2), `0` if none. */
  keyLength: number;
  /** Key letter typed by the student for each stream (step 3), `""` if none. */
  letters: string[];
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/** @returns A new state at the introduction (step 0), with a random text and a random key. */
export function createRandomState(): VigenereState {
  return {
    text: pick(TEXTS).id,
    key: pick(WORDS),
    step: 0,
    groups: Array.from({ length: GROUP_COLORS }, () => ""),
    revealed: false,
    keyLength: 0,
    letters: [],
  };
}

/**
 * @returns The state stored in `json`, or `null` if it is missing or invalid
 * (for instance if its text does not exist anymore).
 */
export function parseState(json: string | null | undefined): VigenereState | null {
  if (!json) return null;

  try {
    const data: unknown = JSON.parse(json);
    if (
      isType(data, {
        text: "string",
        key: "string",
        step: "number",
        groups: ["array", "string"],
        revealed: "boolean",
        keyLength: "number",
        letters: ["array", "string"],
      }) &&
      TEXTS.some(({ id }) => id === data.text) &&
      /^[A-Z]+$/.test(data.key) &&
      (data.step === 0 || data.step === 1 || data.step === 2 || data.step === 3) &&
      data.groups.length === GROUP_COLORS &&
      (data.keyLength === 0 ||
        (data.keyLength >= MIN_KEY_LENGTH && data.keyLength <= MAX_KEY_LENGTH))
    ) {
      return { ...data, step: data.step };
    }
  } catch (error) {
    console.error("Invalid Vigenère state:", json, error);
  }
  return null;
}

/**
 * The state is also kept in the session storage, per class room, so that a refresh of the page
 * does not lose it even when it is not stored in the database (for teachers).
 */
function sessionKey(classroomCode: string): string {
  return `${ACTIVITY_CODE}/${classroomCode}`;
}

export function readSessionState(classroomCode: string): VigenereState | null {
  try {
    return parseState(window.sessionStorage.getItem(sessionKey(classroomCode)));
  } catch {
    return null;
  }
}

export function writeSessionState(classroomCode: string, state: VigenereState) {
  try {
    window.sessionStorage.setItem(sessionKey(classroomCode), JSON.stringify(state));
  } catch (error) {
    console.error("Unable to store the Vigenère state in the session storage:", error);
  }
}
