import React from "react";

import { canMoveInto, TreeIndex, TreeSelection } from "@/utils/library";

/** A folder or a file of the tree. */
export type TreeItem = NonNullable<TreeSelection>;

/** Attribute of the elements where an item can be dropped: the ID of a folder, or `ROOT`. */
export const DROP_ATTRIBUTE = "data-drop-folder";
export const ROOT = "root";

/** The mouse must move that far (in pixels) to start a drag: otherwise it is a click. */
const DRAG_THRESHOLD = 5;
/** Time (in ms) to stay over a collapsed folder before it is expanded. */
const EXPAND_DELAY = 600;

export interface DragState {
  item: TreeItem;
  /** Where the item would be dropped (`null` for the root), or `undefined` if it can't be. */
  target: number | null | undefined;
  /** Position of the mouse in the window. */
  x: number;
  y: number;
}

export interface DragController {
  /** The current drag, or `null`. */
  drag: DragState | null;
  /** To call on `pointerdown` on an item. Does nothing if the explorer has no `onMove`. */
  start(event: React.PointerEvent, item: TreeItem): void;
  /** Handlers of the root element: they ignore the click that ends a drag. */
  rootHandlers: {
    onPointerDownCapture(): void;
    onClickCapture(event: React.MouseEvent): void;
  };
}

/**
 * Drag & drop of the items of a `FileExplorer` into its folders.
 * It uses pointer events, because the native drag & drop is not reliable on the `<button>`s of
 * the items. Not available with a finger, which scrolls the page instead.
 * `Escape` cancels the drag.
 */
export function useDrag(
  index: TreeIndex,
  expand: (folderId: number) => void,
  onMove?: (item: TreeItem, folder: number | null) => void,
): DragController {
  const [drag, setDrag] = React.useState<DragState | null>(null);
  const refDragged = React.useRef(false);
  const refAbort = React.useRef<AbortController | null>(null);
  React.useEffect(() => () => refAbort.current?.abort(), []);
  useExpandOnHover(drag?.target, expand);

  const start = (event: React.PointerEvent, item: TreeItem) => {
    // On a Mac, `Ctrl` + click opens the context menu.
    if (!onMove || event.button !== 0 || event.ctrlKey || event.pointerType === "touch") return;

    const root = event.currentTarget.closest(`[${DROP_ATTRIBUTE}="${ROOT}"]`);
    const { clientX, clientY } = event;
    const abort = new AbortController();
    const { signal } = abort;
    refAbort.current?.abort();
    refAbort.current = abort;
    const stop = () => {
      abort.abort();
      setDrag(null);
    };
    const handleMove = ({ clientX: x, clientY: y }: PointerEvent) => {
      if (!refDragged.current && Math.hypot(x - clientX, y - clientY) < DRAG_THRESHOLD) return;

      refDragged.current = true;
      setDrag({ item, x, y, target: findTarget(root, index, item, x, y) });
    };
    const handleUp = ({ clientX: x, clientY: y }: PointerEvent) => {
      stop();
      if (!refDragged.current) return;

      const target = findTarget(root, index, item, x, y);
      if (target !== undefined) onMove(item, target);
    };
    const handleKey = (evt: KeyboardEvent) => {
      if (evt.key === "Escape") stop();
    };
    window.addEventListener("pointermove", handleMove, { signal });
    window.addEventListener("pointerup", handleUp, { signal });
    window.addEventListener("pointercancel", stop, { signal });
    window.addEventListener("keydown", handleKey, { signal });
  };

  return {
    drag,
    start,
    rootHandlers: {
      onPointerDownCapture: () => {
        refDragged.current = false;
      },
      onClickCapture: (event) => {
        // `detail` is 0 for a click made with the keyboard.
        if (refDragged.current && event.detail > 0) event.stopPropagation();
        refDragged.current = false;
      },
    },
  };
}

/** Expand the folder under the dragged item after a while, to reach its sub-folders. */
function useExpandOnHover(
  target: number | null | undefined,
  expand: (folderId: number) => void,
): void {
  const refExpand = React.useRef(expand);
  refExpand.current = expand;
  React.useEffect(() => {
    if (typeof target !== "number") return;

    const timer = window.setTimeout(() => refExpand.current(target), EXPAND_DELAY);
    return () => window.clearTimeout(timer);
  }, [target]);
}

/**
 * @returns The folder at this position of the window (`null` for the root),
 * or `undefined` if `item` can't be dropped there.
 */
function findTarget(
  root: Element | null,
  index: TreeIndex,
  item: TreeItem,
  x: number,
  y: number,
): number | null | undefined {
  const element = document.elementFromPoint(x, y)?.closest(`[${DROP_ATTRIBUTE}]`);
  if (!element || !root?.contains(element)) return undefined;

  const id = element.getAttribute(DROP_ATTRIBUTE);
  const target = id === ROOT ? null : Number(id);
  return canMoveInto(index, item, target) ? target : undefined;
}
