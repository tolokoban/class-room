import { cellKey, type Rect } from "./address";

/** Characters after which a reference can be inserted in a formula ("=", operators, "(", separators). */
const BEFORE_REF = "=+-*/&(:<>,;";

/**
 * Can a reference be inserted at `caret` in `text`, by clicking a cell (like Excel)?
 * Yes if `text` is a formula, the caret is not inside a text between double quotes,
 * and the last non-space char before the caret is an operator, "(", a separator or ":".
 *
 * Caveat: with a comma decimal separator, "=A1+1," accepts a reference after the ","
 * (the formula is wrong anyway).
 */
export function canInsertRef(text: string, caret: number): boolean {
  if (!text.startsWith("=")) return false;

  const before = text.slice(0, caret);
  if ((before.split('"').length - 1) % 2 === 1) return false;

  const last = before.trimEnd().slice(-1);
  return last !== "" && BEFORE_REF.includes(last);
}

/** "B3" for a single cell, "A1:C4" for a range (top-left corner first). */
export function refText(rect: Rect): string {
  const first = cellKey({ col: rect.left, row: rect.top });
  if (rect.top === rect.bottom && rect.left === rect.right) return first;

  return `${first}:${cellKey({ col: rect.right, row: rect.bottom })}`;
}

/**
 * Replace the chars between `start` and `end` of `text` with `ref`.
 * @returns The new text, and the position of the inserted reference in it.
 */
export function insertRef(
  text: string,
  start: number,
  end: number,
  ref: string,
): { text: string; start: number; end: number } {
  return {
    text: text.slice(0, start) + ref + text.slice(end),
    start,
    end: start + ref.length,
  };
}
