import React from "react";

import { type CellPos, type Rect, rectOf } from "./engine/address";
import { canInsertRef, insertRef, refText } from "./engine/reference";

/** Reference inserted in the edited formula by clicking (or dragging over) cells. */
interface Pointing {
  /** Key of the edited cell. */
  key: string;
  /** Position of the reference in the text of the formula. */
  start: number;
  end: number;
  /** Corners of the pointed range. */
  anchor: CellPos;
  focus: CellPos;
}

interface EditingAccess {
  /** Current edition (synchronous: not the state of the last render). */
  getEdit(): { key: string; text: string } | null;
  setEditText(text: string): void;
}

/**
 * "Point mode" (like Excel and LibreOffice Calc): while editing a formula, clicking a cell
 * inserts its address at the caret, and dragging inserts a range ("A1:C4").
 *
 * - A reference is inserted only where it makes sense: after "=", an operator, "(",
 *   a separator or ":" (see `canInsertRef`). Elsewhere, the click validates the formula
 *   and selects the cell, as before.
 * - Clicking again, without moving the caret, replaces the reference just inserted
 *   (with Shift: extends it to a range).
 *
 * Caveat: the editor input must keep the focus, so the grid must prevent the default
 * behaviour of the "pointerdown" and "mousedown" events when `pointAt()` returns `true`.
 */
export function usePointing(
  editing: EditingAccess,
  edit: { key: string; text: string } | null,
  gridRef: React.RefObject<HTMLDivElement | null>,
) {
  const [pointing, setPointingState] = React.useState<Pointing | null>(null);
  /** Synchronous copy of `pointing`: several pointer moves can happen before a render. */
  const pointingRef = React.useRef<Pointing | null>(null);
  const pendingCaret = usePendingCaret();
  const write = (
    input: HTMLInputElement,
    start: number,
    end: number,
    anchor: CellPos,
    focus: CellPos,
  ) => {
    const current = editing.getEdit();
    if (!current) return;

    const result = insertRef(current.text, start, end, refText(rectOf(anchor, focus)));
    editing.setEditText(result.text);
    pendingCaret.current = { input, caret: result.end };
    const next = { key: current.key, start: result.start, end: result.end, anchor, focus };
    pointingRef.current = next;
    setPointingState(next);
  };
  return {
    /** Range to highlight in the grid: the reference being pointed, if still in the formula. */
    pointedRect:
      edit && isStillValid(pointing, edit) && pointing
        ? rectOf(pointing.anchor, pointing.focus)
        : null,
    /**
     * Click on a cell while editing.
     * @returns `true` if a reference has been inserted in the formula.
     */
    pointAt(pos: CellPos, extend: boolean): boolean {
      const current = editing.getEdit();
      const input = editorInput(gridRef.current);
      if (!current || !input) return false;

      const selStart = input.selectionStart ?? current.text.length;
      const selEnd = input.selectionEnd ?? selStart;
      const prev = pointingRef.current;
      if (prev && isStillValid(prev, current) && selStart === prev.end && selEnd === prev.end) {
        write(input, prev.start, prev.end, extend ? prev.anchor : pos, pos);
        return true;
      }
      if (!canInsertRef(current.text, selStart)) return false;

      write(input, selStart, selEnd, pos, pos);
      return true;
    },
    /** Drag after `pointAt()`: the reference becomes a range. */
    pointTo(pos: CellPos) {
      const prev = pointingRef.current;
      const input = editorInput(gridRef.current);
      if (prev && input) write(input, prev.start, prev.end, prev.anchor, pos);
    },
  };
}

/** Is the pointed reference still at its place in the edited formula? */
function isStillValid(pointing: Pointing | null, edit: { key: string; text: string }): boolean {
  if (!pointing || pointing.key !== edit.key) return false;

  const rect: Rect = rectOf(pointing.anchor, pointing.focus);
  return edit.text.slice(pointing.start, pointing.end) === refText(rect);
}

/** The focused editor (in-cell editor or formula bar) of the sheet containing `grid`. */
function editorInput(grid: HTMLElement | null): HTMLInputElement | null {
  const sheet = grid?.closest("[data-sheet]");
  const active = document.activeElement;
  return sheet && active instanceof HTMLInputElement && sheet.contains(active) ? active : null;
}

/** After inserting a reference, put the caret right after it (once the input has its new value). */
function usePendingCaret() {
  const pendingCaret = React.useRef<{ input: HTMLInputElement; caret: number } | null>(null);
  React.useLayoutEffect(() => {
    const pending = pendingCaret.current;
    if (!pending) return;

    pendingCaret.current = null;
    pending.input.setSelectionRange(pending.caret, pending.caret);
  });
  return pendingCaret;
}
