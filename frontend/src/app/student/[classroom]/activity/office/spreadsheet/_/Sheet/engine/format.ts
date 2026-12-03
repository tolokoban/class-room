import {
  type CellPos,
  type Cells,
  cellKey,
  isInsideGrid,
  type Rect,
  rectCells,
  rectContains,
  sameRect,
} from "./address";
import { refText } from "./reference";
import { parseRef } from "./tokenizer";

/**
 * Formatting of a sheet, stored apart from the content of the cells.
 * For now, only the merged cells. Other kinds of formatting (alignment, bold, borders...)
 * are meant to be added here as new optional fields.
 */
export interface SheetFormat {
  /**
   * Ranges of merged cells, like `"A9:E9"` (top-left corner first).
   * Only the top-left cell of a merged range holds a content.
   */
  merges?: string[];
}

/**
 * Parse a range like `"A9:E9"` (or a single cell `"B2"`), the corners being in any order.
 * @returns `null` if the range is invalid or goes out of the grid.
 */
export function parseRange(text: string): Rect | null {
  const [first, second = first, ...rest] = text.split(":");
  if (rest.length > 0) return null;

  const a = parseRef(first.trim());
  const b = parseRef(second.trim());
  if (!a || !b || !isInsideGrid(a) || !isInsideGrid(b)) return null;

  return {
    top: Math.min(a.row, b.row),
    left: Math.min(a.col, b.col),
    bottom: Math.max(a.row, b.row),
    right: Math.max(a.col, b.col),
  };
}

/**
 * Merged ranges of a format, as rectangles.
 * Invalid ranges and single cells are ignored. A range overlapping a previous one is ignored too,
 * because merged ranges cannot overlap.
 */
export function getMerges(format: SheetFormat | undefined): Rect[] {
  const merges: Rect[] = [];
  for (const text of format?.merges ?? []) {
    const rect = parseRange(text);
    if (!rect || isSingleCell(rect) || merges.some((other) => intersects(other, rect))) continue;

    merges.push(rect);
  }
  return merges;
}

/** Copy of `format` with other merged ranges. Empty lists are removed. */
export function withMerges(format: SheetFormat | undefined, merges: Rect[]): SheetFormat {
  const next: SheetFormat = { ...format };
  if (merges.length > 0) next.merges = merges.map(refText).sort();
  else delete next.merges;
  return next;
}

/** Merged range containing `pos`, if any. */
export function mergeAt(merges: Rect[], pos: CellPos): Rect | undefined {
  return merges.find((merge) => rectContains(merge, pos));
}

/** Area of the cell at `pos`: its merged range, or the cell alone. */
export function cellArea(merges: Rect[], pos: CellPos): Rect {
  return mergeAt(merges, pos) ?? { top: pos.row, left: pos.col, bottom: pos.row, right: pos.col };
}

/** Position of the cell holding the content of `pos`: the top-left corner of its merged range. */
export function mergeOrigin(merges: Rect[], pos: CellPos): CellPos {
  const merge = mergeAt(merges, pos);
  return merge ? { col: merge.left, row: merge.top } : pos;
}

/** Is `pos` hidden under a merged range (inside it, but not its top-left corner)? */
export function isCovered(merges: Rect[], pos: CellPos): boolean {
  const merge = mergeAt(merges, pos);
  return !!merge && (merge.left !== pos.col || merge.top !== pos.row);
}

/**
 * Grow `rect` until it contains entirely every merged range it touches
 * (like the selection of Excel or LibreOffice Calc).
 */
export function expandRect(merges: Rect[], rect: Rect): Rect {
  let result = rect;
  let grown = true;
  while (grown) {
    grown = false;
    for (const merge of merges) {
      if (!intersects(merge, result)) continue;

      const next = union(result, merge);
      if (!sameRect(next, result)) {
        result = next;
        grown = true;
      }
    }
  }
  return result;
}

/** What the merge button does with the selection. */
export type MergeAction = "merge" | "unmerge" | "none";

/**
 * - `"unmerge"` if `rect` is exactly a merged range,
 * - `"merge"` if `rect` has more than one cell,
 * - `"none"` for a single cell.
 * @param rect - Selection, already expanded by `expandRect()`.
 */
export function getMergeAction(merges: Rect[], rect: Rect): MergeAction {
  if (merges.some((merge) => sameRect(merge, rect))) return "unmerge";
  return isSingleCell(rect) ? "none" : "merge";
}

/**
 * Does merging `rect` delete some contents?
 * It does if a cell other than the top-left corner is not empty.
 */
export function mergeLosesContent(cells: Cells, rect: Rect): boolean {
  return rectCells(rect).some(
    (pos) => !(pos.col === rect.left && pos.row === rect.top) && cells[cellKey(pos)] !== undefined,
  );
}

/**
 * Merge the cells of `rect` (the merged ranges inside it disappear in the new one),
 * or unmerge them if `rect` is exactly a merged range (see `getMergeAction()`).
 * When merging, only the content of the top-left cell is kept, like Excel does.
 * @param rect - Selection, already expanded by `expandRect()`.
 */
export function toggleMerge(
  cells: Cells,
  format: SheetFormat | undefined,
  rect: Rect,
): { cells: Cells; format: SheetFormat } {
  const merges = getMerges(format);
  const action = getMergeAction(merges, rect);
  if (action === "none") return { cells, format: { ...format } };

  const others = merges.filter((merge) => !intersects(merge, rect));
  if (action === "unmerge") return { cells, format: withMerges(format, others) };

  const nextMerges = [...others, rect];
  return { cells: dropCoveredCells(cells, nextMerges), format: withMerges(format, nextMerges) };
}

/**
 * Remove the contents of the cells hidden under merged ranges.
 * Pasting, filling or Ctrl+Enter can write in them: their content would be invisible.
 * @returns `cells` itself if nothing has been removed.
 */
export function dropCoveredCells(cells: Cells, merges: Rect[]): Cells {
  const covered = Object.keys(cells).filter((key) => {
    const ref = parseRef(key);
    return ref && isCovered(merges, ref);
  });
  if (covered.length === 0) return cells;

  const next = { ...cells };
  for (const key of covered) delete next[key];
  return next;
}

function isSingleCell(rect: Rect): boolean {
  return rect.top === rect.bottom && rect.left === rect.right;
}

function intersects(a: Rect, b: Rect): boolean {
  return a.left <= b.right && b.left <= a.right && a.top <= b.bottom && b.top <= a.bottom;
}

function union(a: Rect, b: Rect): Rect {
  return {
    top: Math.min(a.top, b.top),
    left: Math.min(a.left, b.left),
    bottom: Math.max(a.bottom, b.bottom),
    right: Math.max(a.right, b.right),
  };
}
