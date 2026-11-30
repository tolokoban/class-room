/**
 * Pure logic of the pigpen cipher.
 *
 * Every symbol is drawn in a 10×10 box (SVG `viewBox="0 0 10 10"`):
 * - A to I: the cells of a tic-tac-toe grid, J to R: the same cells with a dot;
 * - S to V: the wedges of an X, W to Z: the same wedges with a dot.
 */

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export interface PigpenShape {
  /** SVG path of the lines of the symbol. */
  path: string;
  /** Center of the dot, or `null` if the symbol has no dot. */
  dot: [x: number, y: number] | null;
}

/**
 * Keeps only the 26 letters (converted to upper case) and the spaces.
 * Accented letters, digits, punctuation and line breaks are removed, not converted.
 */
export function filterPlainText(text: string): string {
  return text.toUpperCase().replace(/[^A-Z ]/g, "");
}

/**
 * Letters of `text` that have a symbol, in order. Spaces (and any other character) are dropped.
 */
export function getEncodableLetters(text: string): string[] {
  return text
    .toUpperCase()
    .split("")
    .filter((char) => ALPHABET.includes(char));
}

/**
 * Shape of the symbol of `letter` (upper case), or `null` if it is not one of the 26 letters.
 */
export function getPigpenShape(letter: string): PigpenShape | null {
  const index = ALPHABET.indexOf(letter);
  if (letter.length !== 1 || index < 0) return null;

  if (index < 18) return getGridShape(index % 9, index >= 9);
  return getWedgeShape((index - 18) % 4, index >= 22);
}

/**
 * Cell `cell` (0 to 8, row by row) of the grid: only its sides that are inside the grid are drawn.
 * The dot is pushed towards the center of the grid, as in the usual drawing of the key.
 */
function getGridShape(cell: number, withDot: boolean): PigpenShape {
  const row = Math.floor(cell / 3);
  const col = cell % 3;
  const segments: string[] = [];
  if (row > 0) segments.push("M1,1H9");
  if (row < 2) segments.push("M1,9H9");
  if (col > 0) segments.push("M1,1V9");
  if (col < 2) segments.push("M9,1V9");
  return {
    path: segments.join(""),
    dot: withDot ? [5 + 2 * (1 - col), 5 + 2 * (1 - row)] : null,
  };
}

/** Top, left, right and bottom wedges of the X. The dot sits near the point of the wedge. */
const WEDGES: PigpenShape[] = [
  { path: "M1,2L5,8L9,2", dot: [5, 6] },
  { path: "M2,1L8,5L2,9", dot: [6, 5] },
  { path: "M8,1L2,5L8,9", dot: [4, 5] },
  { path: "M1,8L5,2L9,8", dot: [5, 4] },
];

function getWedgeShape(wedge: number, withDot: boolean): PigpenShape {
  const { path, dot } = WEDGES[wedge];
  return { path, dot: withDot ? dot : null };
}
