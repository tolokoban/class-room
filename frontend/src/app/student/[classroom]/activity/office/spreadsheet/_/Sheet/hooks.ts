import React from "react";

import { useShowCopyForbidden } from "./CopyForbidden";
import {
  type CellPos,
  type Cells,
  cellKey,
  clampToGrid,
  COLUMNS,
  type Rect,
  rectCells,
  rectOf,
  ROWS,
  sameRect,
} from "./engine/address";
import { type ClipboardData, copyCells, parseClipboardText, pasteCells } from "./engine/clipboard";
import { toCanonical, toLocal } from "./engine/content";
import { evaluateSheet } from "./engine/evaluate";
import { copyFill, fill, fillSelection } from "./engine/fill";
import {
  cellArea,
  dropCoveredCells,
  expandRect,
  getMerges,
  mergeOrigin,
  type SheetFormat,
  toggleMerge,
} from "./engine/format";
import { type Locale } from "./engine/locale";
import { usePointing } from "./pointing";
import { useTranslation } from "./translation";

export interface Edit {
  /** Key of the edited cell. */
  key: string;
  text: string;
  /** Edited directly in the cell (not in the formula bar). */
  inCell: boolean;
  /** Edition started by typing: arrow keys validate and move to another cell. */
  enterMode: boolean;
}

export interface SheetHookProps {
  cells: Cells;
  onChange?(cells: Cells): void;
  /** Formatting of the sheet (merged cells, ...). */
  format?: SheetFormat;
  onFormatChange?(format: SheetFormat): void;
  readOnly?: boolean;
  /** Copy the computed values of the cells instead of their formulas. */
  copyValuesOnly?: boolean;
  /** Copy is forbidden: an error notification is displayed instead. */
  noCopy?: boolean;
}

/** Last cells copied from any sheet, to shift the formulas when they are pasted. */
let lastCopy: ClipboardData | null = null;

export type SheetController = ReturnType<typeof useSheet>;

export function useSheet({
  cells,
  onChange: onCellsChange,
  format,
  onFormatChange,
  readOnly = false,
  copyValuesOnly = false,
  noCopy = false,
}: SheetHookProps) {
  const showCopyForbidden = useShowCopyForbidden();
  const locale = useSheetLocale();
  const values = React.useMemo(() => evaluateSheet(cells, locale), [cells, locale]);
  const gridRef = React.useRef<HTMLDivElement | null>(null);
  const cellsRef = React.useRef(cells);
  cellsRef.current = cells;
  const formatRef = React.useRef(format);
  formatRef.current = format;
  const merges = React.useMemo(() => getMerges(format), [format]);
  const mergesRef = React.useRef(merges);
  mergesRef.current = merges;
  /** The cells hidden under a merged range never keep a content (they could get one by pasting, for instance). */
  const onChange = (next: Cells) => onCellsChange?.(dropCoveredCells(next, mergesRef.current));
  const selection = useSelection(merges);
  const editing = useEditing(locale, readOnly, (key, raw) => {
    const next = { ...cellsRef.current };
    if (raw === "") delete next[key];
    else next[key] = raw;
    onChange(next);
  });
  const pointing = usePointing(editing, editing.edit, gridRef);
  const focusGrid = () => gridRef.current?.focus({ preventScroll: true });
  const activeKey = cellKey(selection.anchor);
  const activeRaw = cells[activeKey] ?? "";
  return {
    ...selection,
    ...editing,
    ...pointing,
    cells,
    locale,
    values,
    readOnly,
    /** Merged ranges of the sheet. */
    merges,
    /** Area covered by the active cell (several cells if it is merged). */
    activeArea: cellArea(merges, selection.anchor),
    gridRef,
    focusGrid,
    activeKey,
    /** What the formula bar displays. */
    activeText: editing.edit?.text ?? toLocal(activeRaw, locale),
    /** Start editing the active cell, with `text` or with its current content. */
    editActive(text: string | null, inCell: boolean) {
      if (readOnly) return;

      const enterMode = text !== null;
      editing.startEdit({
        key: activeKey,
        text: text ?? toLocal(activeRaw, locale),
        inCell,
        enterMode,
      });
    },
    commitAndMove(dRow: number, dCol: number) {
      editing.commit();
      selection.move(dRow, dCol, false);
      focusGrid();
    },
    cancelEdit() {
      editing.cancel();
      focusGrid();
    },
    /** Ctrl+Enter (Cmd+Enter on macOS): validate the edition in every selected cell. */
    commitToSelection() {
      const current = editing.finish();
      if (!current) return;

      const raw = toCanonical(current.text, locale);
      onChange(fillSelection(cellsRef.current, selection.rect, selection.anchor, raw));
      focusGrid();
    },
    /** Ctrl+D / Ctrl+R (Cmd+D / Cmd+R on macOS): copy the first row down, or the first column right. */
    copyFill(direction: "down" | "right") {
      if (readOnly) return;

      const next = copyFill(cellsRef.current, selection.rect, direction);
      if (next) onChange(next);
    },
    clearSelection() {
      if (readOnly) return;

      const next = { ...cellsRef.current };
      for (const pos of rectCells(selection.rect)) delete next[cellKey(pos)];
      onChange(next);
    },
    /** Put the selection in the system clipboard. */
    copyToClipboard() {
      if (noCopy) {
        showCopyForbidden();
        return;
      }

      lastCopy = copyCells(cells, values, selection.rect, locale, copyValuesOnly);
      navigator.clipboard.writeText(lastCopy.text).catch(console.error);
    },
    /**
     * Paste `text` (coming from the system clipboard) on the selection.
     * If `text` is `null`, the last cells copied in this application are pasted.
     */
    paste(text: string | null) {
      if (readOnly) return;

      const data =
        text === null || (lastCopy && normalize(lastCopy.text) === normalize(text))
          ? lastCopy
          : parseClipboardText(text, locale);
      if (!data) return;

      editing.cancel();
      const { rect } = selection;
      const result = pasteCells(cellsRef.current, data, { col: rect.left, row: rect.top });
      onChange(result.cells);
      selection.select(
        { col: result.rect.left, row: result.rect.top },
        { col: result.rect.right, row: result.rect.bottom },
      );
    },
    /**
     * Merge the cells of `rect`, or unmerge them if `rect` is exactly a merged range.
     * Only the content of the top-left cell is kept (see `toggleMerge()`).
     * @param rect - Selection (`sheet.rect`) at the time the user asked for it.
     */
    toggleMerge(rect: Rect) {
      if (readOnly) return;

      // A cell being edited is saved first (`cellsRef` is only updated at the next render).
      const current = editing.finish();
      const base = { ...cellsRef.current };
      if (current) {
        const raw = toCanonical(current.text, locale);
        if (raw === "") delete base[current.key];
        else base[current.key] = raw;
      }
      const result = toggleMerge(base, formatRef.current, rect);
      onCellsChange?.(result.cells);
      onFormatChange?.(result.format);
    },
    applyFill(source: Rect, target: Rect) {
      if (readOnly) return;

      onChange(fill(cellsRef.current, source, target));
      selection.select(
        { col: target.left, row: target.top },
        { col: target.right, row: target.bottom },
      );
    },
  };
}

/** Other applications can change the line endings. */
function normalize(text: string): string {
  return text.replace(/\r\n?/g, "\n").replace(/\n$/, "");
}

/**
 * Selection of a rectangle of cells, aware of the merged ranges:
 * - the active cell (`anchor`) is always the top-left corner of its merged range, if any;
 * - the selected rectangle (`rect`) always contains entirely the merged ranges it touches;
 * - the arrows jump over a merged range in one step.
 * @param merges - Merged ranges of the sheet.
 */
function useSelection(merges: Rect[]) {
  /** The active cell (maybe hidden under a merged range: see `anchor` below). */
  const [anchorState, setAnchor] = React.useState<CellPos>({ col: 0, row: 0 });
  /** The other corner of the selected rectangle. */
  const [focus, setFocus] = React.useState<CellPos>({ col: 0, row: 0 });
  // Computed at each render, because the merged ranges can change after the selection.
  const anchor = mergeOrigin(merges, anchorState);
  const rect = expandRect(merges, rectOf(anchor, focus));
  const select = (a: CellPos, b: CellPos = a) => {
    setAnchor(clampToGrid(a));
    setFocus(clampToGrid(b));
  };
  return {
    anchor,
    focus,
    rect,
    select,
    /** Move the selection to another rectangle corner. */
    extendTo(pos: CellPos) {
      setFocus(clampToGrid(pos));
    },
    /** Move the active cell (leaving its merged range, if any), or extend the selection. */
    move(dRow: number, dCol: number, extend: boolean) {
      if (extend) {
        setFocus(extendFocus(merges, anchor, focus, rect, dRow, dCol));
        return;
      }
      const area = cellArea(merges, anchor);
      select({
        col: dCol > 0 ? area.right + dCol : dCol < 0 ? area.left + dCol : anchor.col,
        row: dRow > 0 ? area.bottom + dRow : dRow < 0 ? area.top + dRow : anchor.row,
      });
    },
    /** Move to the edge of the sheet (Ctrl + arrow). */
    jump(dRow: number, dCol: number, extend: boolean) {
      const from = extend ? focus : anchor;
      const pos = {
        col: dCol === 0 ? from.col : dCol < 0 ? 0 : COLUMNS - 1,
        row: dRow === 0 ? from.row : dRow < 0 ? 0 : ROWS - 1,
      };
      if (extend) setFocus(pos);
      else select(pos);
    },
    selectAll() {
      select({ col: 0, row: 0 }, { col: COLUMNS - 1, row: ROWS - 1 });
    },
  };
}

/**
 * Shift+arrow: move the focus until the selected rectangle changes,
 * because a step inside a merged range would change nothing.
 * @returns The new focus (the same one if the rectangle cannot change in this direction).
 */
function extendFocus(
  merges: Rect[],
  anchor: CellPos,
  focus: CellPos,
  rect: Rect,
  dRow: number,
  dCol: number,
): CellPos {
  let pos = focus;
  for (let step = 0; step < Math.max(ROWS, COLUMNS); step++) {
    const next = clampToGrid({ col: pos.col + dCol, row: pos.row + dRow });
    if (next.col === pos.col && next.row === pos.row) break;

    pos = next;
    if (!sameRect(expandRect(merges, rectOf(anchor, pos)), rect)) break;
  }
  return pos;
}

function useEditing(locale: Locale, readOnly: boolean, save: (key: string, raw: string) => void) {
  const [edit, setEditState] = React.useState<Edit | null>(null);
  /** Synchronous copy of `edit`, because "blur" events can come before a new render. */
  const editRef = React.useRef<Edit | null>(null);
  const setEdit = (value: Edit | null) => {
    editRef.current = value;
    setEditState(value);
  };
  return {
    edit,
    /** Current edition, even if the component has not been rendered again yet. */
    getEdit(): Edit | null {
      return editRef.current;
    },
    startEdit(value: Edit) {
      if (!readOnly) setEdit(value);
    },
    setEditText(text: string) {
      const current = editRef.current;
      if (current) setEdit({ ...current, text });
    },
    /** Save the edited cell, if any. */
    commit() {
      const current = editRef.current;
      if (!current) return;

      setEdit(null);
      save(current.key, toCanonical(current.text, locale));
    },
    /** Stop editing without saving, and return what was being edited (if anything). */
    finish(): Edit | null {
      const current = editRef.current;
      setEdit(null);
      return current;
    },
    cancel() {
      setEdit(null);
    },
  };
}

/** Locale of the sheets, in the language of the user. */
export function useSheetLocale(): Locale {
  const tr = useTranslation();
  return React.useMemo(
    () => ({
      decimal: tr.decimalSeparator === "," ? "," : ".",
      separator: tr.argumentSeparator === ";" ? ";" : ",",
      functions: {
        SUM: tr.fnSum,
        COUNT: tr.fnCount,
        COUNTA: tr.fnCountA,
        COUNTIF: tr.fnCountIf,
        COUNTIFS: tr.fnCountIfs,
        AVERAGE: tr.fnAverage,
        IF: tr.fnIf,
        AND: tr.fnAnd,
        OR: tr.fnOr,
        NOT: tr.fnNot,
        XLOOKUP: tr.fnXLookup,
      },
      errors: {
        DIV0: tr.errDiv0,
        NAME: tr.errName,
        REF: tr.errRef,
        VALUE: tr.errValue,
        NA: tr.errNA,
        CIRC: tr.errCirc,
        SYNTAX: tr.errSyntax,
      },
      booleans: { TRUE: tr.true, FALSE: tr.false },
    }),
    [tr],
  );
}
