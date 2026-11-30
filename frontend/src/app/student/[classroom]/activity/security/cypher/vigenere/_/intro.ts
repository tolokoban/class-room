/**
 * Pure logic of the introduction (step 0): the fable is encrypted stream by stream,
 * one shift at a time, to show how the Vigenère cipher works.
 */

import { shiftLetter } from "./vigenere";

/** Length of the key the student types in the introduction. */
export const INTRO_KEY_LENGTH = 3;

/** Progress of the animation. */
export interface IntroProgress {
  /** Stream being explained or animated (0 to `INTRO_KEY_LENGTH - 1`). The streams before it are encrypted. */
  stream: number;
  /** Shift already applied to the letters of `stream` (0 to its key letter). */
  shift: number;
  /** `true` once every stream is encrypted. */
  done: boolean;
}

/** @returns The shift of a key letter: 0 for A, 1 for B… */
export function shiftOfKeyLetter(letter: string): number {
  return letter.charCodeAt(0) - 65;
}

/** @returns `true` if `key` is made of exactly `INTRO_KEY_LENGTH` uppercase letters. */
export function isValidIntroKey(key: string): boolean {
  return new RegExp(`^[A-Z]{${INTRO_KEY_LENGTH}}$`).test(key);
}

/**
 * @returns For each letter of `plain`, the letter to display instead of it (`""` to keep it):
 * the streams before `progress.stream` (or all of them when `done`) are fully encrypted with `key`,
 * and the letters of `progress.stream` are shifted by `progress.shift`.
 */
export function introLetters(plain: string, key: string, progress: IntroProgress): string[] {
  return plain.split("").map((letter, index) => {
    const stream = index % key.length;
    if (progress.done || stream < progress.stream) {
      return shiftLetter(letter, shiftOfKeyLetter(key[stream]));
    }
    if (stream === progress.stream && progress.shift > 0) {
      return shiftLetter(letter, progress.shift);
    }
    return "";
  });
}
