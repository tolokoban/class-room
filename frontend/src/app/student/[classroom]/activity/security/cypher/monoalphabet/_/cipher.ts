/**
 * Pure logic of the monoalphabetic substitution cipher (no React here, so it can be unit tested).
 */

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * A substitution key: `key[i]` is the letter that replaces `ALPHABET[i]`.
 * It is a permutation of the 26 letters.
 */
export type Key = string;

/** Plain letter typed by the student for each encoded letter (`""` when not guessed yet). */
export type Guesses = Record<string, string>;

export interface LetterCount {
  letter: string;
  count: number;
}

/**
 * Turns a French text into the alphabet of the cipher: uppercase, without accents nor cedillas,
 * ligatures expanded (`œ` -> `OE`) and apostrophes replaced by spaces.
 * Every other character (punctuation, spaces, line breaks) is kept as is.
 */
export function normalizeText(text: string): string {
  return text
    .replace(/['’‘ʼ]/g, " ")
    .replace(/[œŒ]/g, "OE")
    .replace(/[æÆ]/g, "AE")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toUpperCase();
}

/** @returns `true` if `char` is one of the 26 uppercase letters of `ALPHABET`. */
export function isLetter(char: string): boolean {
  return char.length === 1 && char >= "A" && char <= "Z";
}

/**
 * Picks a random key where no letter is replaced by itself (a derangement),
 * so that every letter of the text is really changed.
 * @param random Source of randomness in [0, 1[ (for tests).
 */
export function makeRandomKey(random: () => number = Math.random): Key {
  const letters = ALPHABET.split("");
  do {
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
  } while (letters.some((letter, index) => letter === ALPHABET[index]));
  return letters.join("");
}

/**
 * Replaces every letter of `text` with the letter given by `key`.
 * `text` must already be normalized (see `normalizeText()`): other characters are left unchanged.
 */
export function encode(text: string, key: Key): string {
  return text
    .split("")
    .map((char) => (isLetter(char) ? key[ALPHABET.indexOf(char)] : char))
    .join("");
}

/**
 * Inverse of `key`: for each encoded letter, the plain letter it stands for.
 */
export function makeDecryptionTable(key: Key): Record<string, string> {
  const table: Record<string, string> = {};
  for (let i = 0; i < ALPHABET.length; i++) table[key[i]] = ALPHABET[i];
  return table;
}

/**
 * Counts the letters of `text`.
 * @returns Only the letters that occur, the most frequent first
 * (alphabetical order for equal counts).
 */
export function countLetters(text: string): LetterCount[] {
  const counts = new Map<string, number>();
  for (const char of text) {
    if (isLetter(char)) counts.set(char, (counts.get(char) ?? 0) + 1);
  }
  return Array.from(counts, ([letter, count]) => ({ letter, count })).sort(
    (a, b) => b.count - a.count || a.letter.localeCompare(b.letter),
  );
}

/**
 * @returns The plain letters that the student gave to more than one encoded letter.
 */
export function findConflicts(guesses: Guesses): Set<string> {
  const seen = new Set<string>();
  const conflicts = new Set<string>();
  for (const plain of Object.values(guesses)) {
    if (!plain) continue;
    if (seen.has(plain)) conflicts.add(plain);
    seen.add(plain);
  }
  return conflicts;
}

/**
 * @returns `true` when every letter that occurs in the encoded text has been correctly guessed.
 * Letters absent from the text cannot be deduced, so they are ignored.
 */
export function isSolved(
  frequencies: LetterCount[],
  guesses: Guesses,
  decrypt: Record<string, string>,
): boolean {
  return frequencies.every(({ letter }) => guesses[letter] === decrypt[letter]);
}

/**
 * - `empty`: nothing typed for this encoded letter yet.
 * - `correct` / `wrong`: only when the correction is shown (`decrypt` given).
 * - `conflict`: the same plain letter was given to several encoded letters.
 * - `guessed`: something was typed, and we don't tell if it is right.
 */
export type GuessStatus = "empty" | "correct" | "wrong" | "conflict" | "guessed";

/**
 * Status of the guess of the student for the encoded letter `letter`.
 * @param decrypt Decryption table, only given when the correction must be shown.
 */
export function getGuessStatus(
  letter: string,
  guesses: Guesses,
  conflicts: Set<string>,
  decrypt?: Record<string, string>,
): GuessStatus {
  const plain = guesses[letter];
  if (!plain) return "empty";
  if (decrypt) return plain === decrypt[letter] ? "correct" : "wrong";
  return conflicts.has(plain) ? "conflict" : "guessed";
}
