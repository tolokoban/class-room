/**
 * A text to decipher. It is the subject of the exercise: it is in French and never translated.
 * It can keep its accents, cedillas, punctuation and line breaks: only its letters are encoded
 * (see `toLetters()` in `../vigenere.ts`).
 */
export interface VigenereText {
  /** Stable identifier, stored with the progress of the student (never change it). */
  id: string;
  /** Where the text comes from, shown once the key is found. */
  title: string;
  text: string;
}
