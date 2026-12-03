import { type Cells, cellKey, type Rect, rectCells, sameRect } from "./Sheet/engine/address";
import { getMerges, type SheetFormat } from "./Sheet/engine/format";

/**
 * - `"missingMerge"`: the exercise expects merged cells, and the student has merged none.
 * - `"wrongMerge"`: some merged ranges differ from the expected ones.
 * - `"emptyMerge"`: the merged ranges are right, but the content of one of them is missing
 *   (it must be in the top-left cell).
 */
export type FormatError = "missingMerge" | "wrongMerge" | "emptyMerge";

export interface FormatCheck {
  /** The most important error found, or `null` if the formatting is right. */
  error: FormatError | null;
  /** Keys of the cells to highlight as wrong, sorted. */
  wrongCells: string[];
}

/**
 * Compare the formatting (merged cells) of the student's sheet with the expected one.
 *
 * The merged ranges must be exactly the expected ones (no missing one, no extra one).
 * If the top-left cell of an expected merged range has a content, the student's one must
 * have a content too. As for the other values, the content itself is not compared.
 */
export function checkFormat(
  cells: Cells,
  format: SheetFormat | undefined,
  expected: Cells,
  expectedFormat: SheetFormat | undefined,
): FormatCheck {
  const merges = getMerges(format);
  const expectedMerges = getMerges(expectedFormat);
  const missing = expectedMerges.filter((merge) => !merges.some((m) => sameRect(m, merge)));
  const extra = merges.filter((merge) => !expectedMerges.some((m) => sameRect(m, merge)));
  const empty = expectedMerges
    .filter((merge) => !missing.includes(merge))
    .map(originKey)
    .filter((key) => expected[key] !== undefined && cells[key] === undefined);
  const wrongCells = new Set([
    // A missing merged range is highlighted entirely, so that the student sees where it should be.
    ...missing.flatMap((merge) => rectCells(merge).map(cellKey)),
    ...extra.map(originKey),
    ...empty,
  ]);
  return {
    error: errorOf(merges, expectedMerges, missing, extra, empty),
    wrongCells: [...wrongCells].sort(),
  };
}

function errorOf(
  merges: Rect[],
  expectedMerges: Rect[],
  missing: Rect[],
  extra: Rect[],
  empty: string[],
): FormatError | null {
  if (expectedMerges.length > 0 && merges.length === 0) return "missingMerge";
  if (missing.length > 0 || extra.length > 0) return "wrongMerge";
  return empty.length > 0 ? "emptyMerge" : null;
}

/** Key of the top-left cell of a range. */
function originKey(rect: Rect): string {
  return cellKey({ col: rect.left, row: rect.top });
}
