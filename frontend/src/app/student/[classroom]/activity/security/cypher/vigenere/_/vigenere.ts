/**
 * Pure logic of the Vigenère cipher and of the Kasiski method (no React here, so it can be unit tested).
 */

import { countLetters, type LetterCount, normalizeText } from "../../monoalphabet/_/cipher";

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** A selected group must have at least this number of letters. */
export const MIN_GROUP_LENGTH = 3;

/** The candidate key lengths shown in the table of divisors. */
export const MIN_KEY_LENGTH = 2;
export const MAX_KEY_LENGTH = 20;

/**
 * Keeps only the 26 uppercase letters of a French text: accents and cedillas are removed,
 * ligatures are expanded (`œ` -> `OE`), and everything else (spaces, punctuation, digits, line breaks) is dropped.
 */
export function toLetters(text: string): string {
  return normalizeText(text).replace(/[^A-Z]/g, "");
}

/** @returns The shift (0 for A … 25 for Z) of an uppercase letter. */
function shiftOf(letter: string): number {
  return letter.charCodeAt(0) - 65;
}

/** @returns The letter that is `shift` letters after `letter` (modulo 26). */
export function shiftLetter(letter: string, shift: number): string {
  return ALPHABET[(((shiftOf(letter) + shift) % 26) + 26) % 26];
}

/**
 * Encodes `plain` (only uppercase letters, see `toLetters()`) with the Vigenère cipher:
 * the letter at position `i` is shifted by the letter `key[i % key.length]` (A = 0, B = 1…).
 */
export function encode(plain: string, key: string): string {
  let result = "";
  for (let i = 0; i < plain.length; i++) {
    result += shiftLetter(plain[i], shiftOf(key[i % key.length]));
  }
  return result;
}

/** @returns The plain letter of the encoded letter `letter` shifted by the key letter `keyLetter`. */
export function decodeLetter(letter: string, keyLetter: string): string {
  return shiftLetter(letter, -shiftOf(keyLetter));
}

/**
 * @returns The positions of `group` in `text`, without overlaps
 * (in "AAAA", "AAA" is found only at position 0).
 */
export function findOccurrences(text: string, group: string): number[] {
  const positions: number[] = [];
  if (group.length === 0) return positions;

  let index = text.indexOf(group);
  while (index > -1) {
    positions.push(index);
    index = text.indexOf(group, index + group.length);
  }
  return positions;
}

/**
 * @returns The positions of `group` in `text`, overlaps included (in "AAAA", "AAA" is found at 0 and 1).
 * Used by the search, which must show every place where the typed text appears.
 */
export function findAllOccurrences(text: string, group: string): number[] {
  const positions: number[] = [];
  if (group.length === 0) return positions;

  let index = text.indexOf(group);
  while (index > -1) {
    positions.push(index);
    index = text.indexOf(group, index + 1);
  }
  return positions;
}

/**
 * @returns The groups of `length` consecutive letters of `text` that occur at least `minCount` times
 * (occurrences counted without overlaps, as with `findOccurrences()`), in order of first appearance.
 */
export function findRepeatedGroups(text: string, length: number, minCount: number): string[] {
  const seen = new Set<string>();
  const repeated: string[] = [];
  for (let i = 0; i + length <= text.length; i++) {
    const group = text.slice(i, i + length);
    if (seen.has(group)) continue;

    seen.add(group);
    if (findOccurrences(text, group).length >= minCount) repeated.push(group);
  }
  return repeated;
}

/** @returns The distances between each occurrence and the next one. */
export function consecutiveGaps(positions: number[]): number[] {
  const gaps: number[] = [];
  for (let i = 1; i < positions.length; i++) gaps.push(positions[i] - positions[i - 1]);
  return gaps;
}

/** @returns The divisors of `value` between `MIN_KEY_LENGTH` and `MAX_KEY_LENGTH`. */
export function smallDivisors(value: number): number[] {
  const divisors: number[] = [];
  for (let n = MIN_KEY_LENGTH; n <= Math.min(MAX_KEY_LENGTH, value); n++) {
    if (value % n === 0) divisors.push(n);
  }
  return divisors;
}

export interface DivisorCount {
  length: number;
  count: number;
}

/**
 * For each candidate key length (from `MIN_KEY_LENGTH` to `MAX_KEY_LENGTH`),
 * the number of `distances` it divides.
 */
export function countDivisors(distances: number[]): DivisorCount[] {
  const counts: DivisorCount[] = [];
  for (let length = MIN_KEY_LENGTH; length <= MAX_KEY_LENGTH; length++) {
    counts.push({ length, count: distances.filter((d) => d % length === 0).length });
  }
  return counts;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/**
 * @returns The divisors between `MIN_KEY_LENGTH` and `MAX_KEY_LENGTH` shared by all the `distances`
 * (empty if there is no distance).
 */
export function commonDivisors(distances: number[]): number[] {
  if (distances.length === 0) return [];

  return smallDivisors(distances.reduce(gcd));
}

/**
 * @returns `true` if the table of divisors of `distances` is enough to guess `keyLength`:
 * - at least 3 distances are multiples of `keyLength`;
 * - their greatest common divisor is exactly `keyLength`
 *   (otherwise a multiple of it, like 10 for 5, would be just as likely);
 * - `keyLength` divides strictly more distances than any other candidate,
 *   except its own divisors (which always divide at least as many).
 */
export function isEnoughToGuess(distances: number[], keyLength: number): boolean {
  const multiples = distances.filter((d) => d % keyLength === 0);
  if (multiples.length < 3) return false;
  if (multiples.reduce(gcd) !== keyLength) return false;

  return countDivisors(distances).every(
    ({ length, count }) => keyLength % length === 0 || count < multiples.length,
  );
}

/** @returns The letters of `text` at positions `stream`, `stream + length`, `stream + 2 * length`… */
export function getStream(text: string, length: number, stream: number): string {
  let result = "";
  for (let i = stream; i < text.length; i += length) result += text[i];
  return result;
}

/**
 * @returns The letters of `text`, the most frequent first (alphabetical order for equal counts).
 */
export function countStreamLetters(text: string): LetterCount[] {
  return countLetters(text);
}

/** @returns The most frequent letter of `text` (the first in alphabetical order for equal counts). */
export function mostFrequentLetter(text: string): string {
  return countLetters(text)[0]?.letter ?? "";
}

/**
 * @returns `true` if `letters` (one letter per stream, for a key length of `letters.length`)
 * decode the whole text. A key length that is a multiple of the real one also works,
 * as long as each letter is the right one (the key is just written twice).
 */
export function isKeyFound(letters: string[], key: string): boolean {
  if (letters.length === 0 || letters.length % key.length !== 0) return false;

  return letters.every((letter, index) => letter === key[index % key.length]);
}
