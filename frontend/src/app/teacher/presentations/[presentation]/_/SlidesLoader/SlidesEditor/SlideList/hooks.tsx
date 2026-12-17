import React from "react";

import { useContextMenu } from "@/components/ContextMenu";
import { FileIcon } from "@/components/FileIcon";

import { EditorSlide } from "../slides";
import { useTranslation } from "./translation";

/** The mouse must move that far (in pixels) to start a drag: otherwise it is a click. */
const DRAG_THRESHOLD = 5;
/** The list scrolls when the mouse is at this distance (in pixels) of its top or bottom. */
const SCROLL_ZONE = 48;
/** Speed of this scroll, in pixels per frame. */
const SCROLL_STEP = 10;

/**
 * Rendering all the previews is slow: React does it when the user stops typing.
 * Otherwise (slides added, deleted or moved), the list is updated immediately.
 */
export function useDeferredSlides(slides: EditorSlide[]): EditorSlide[] {
  const deferred = React.useDeferredValue(slides);
  const isSameList =
    deferred.length === slides.length &&
    deferred.every(({ key, activity }, index) => {
      const slide = slides[index];
      return key === slide.key && activity === slide.activity;
    });
  return isSameList ? deferred : slides;
}

/** Menu of the button `[Add]`: it asks for the type of the new slide. */
export function useAddMenu(onAdd: (type: "markdown" | "activity") => void) {
  const tr = useTranslation();
  const menu = useContextMenu();
  const refAnchor = React.useRef<HTMLElement | null>(null);

  return {
    refAnchor,
    open: () =>
      menu.openAt(refAnchor.current, [
        {
          label: tr.markdown,
          icon: <FileIcon kind="markdown" />,
          onClick: () => onAdd("markdown"),
        },
        {
          label: tr.activity,
          icon: <FileIcon kind="document" />,
          onClick: () => onAdd("activity"),
        },
      ]),
    element: menu.element,
  };
}

interface Reorder {
  key: number;
  /** The slide will be moved before the one at this index. */
  gap: number;
}

/**
 * Drag & drop of the slides, with the mouse (a finger scrolls the list instead).
 * The list scrolls when the mouse is near its top or its bottom. `Escape` cancels.
 */
export function useReorder(count: number, onMove: (key: number, gap: number) => void) {
  const refList = React.useRef<HTMLUListElement | null>(null);
  const [drag, setDrag] = React.useState<Reorder | null>(null);
  const refDragged = React.useRef(false);
  const refAbort = React.useRef<AbortController | null>(null);
  React.useEffect(() => () => refAbort.current?.abort(), []);

  const startDrag = (event: React.PointerEvent, key: number) => {
    const list = refList.current;
    if (!list || count < 2 || event.button !== 0 || event.pointerType === "touch") return;

    const start = { x: event.clientX, y: event.clientY };
    const abort = new AbortController();
    const { signal } = abort;
    refAbort.current?.abort();
    refAbort.current = abort;
    let y = start.y;
    const stop = () => {
      abort.abort();
      setDrag(null);
    };
    const update = () => {
      const gap = findGap(list, y);
      setDrag((current) => (current?.gap === gap ? current : { key, gap }));
    };
    const scroll = () => {
      if (signal.aborted) return;

      const { top, bottom } = list.getBoundingClientRect();
      const step =
        y < top + SCROLL_ZONE ? -SCROLL_STEP : y > bottom - SCROLL_ZONE ? SCROLL_STEP : 0;
      if (step !== 0) {
        list.scrollTop += step;
        update();
      }
      requestAnimationFrame(scroll);
    };
    const handleMove = (evt: PointerEvent) => {
      y = evt.clientY;
      if (!refDragged.current) {
        if (Math.hypot(evt.clientX - start.x, y - start.y) < DRAG_THRESHOLD) return;

        refDragged.current = true;
        requestAnimationFrame(scroll);
      }
      update();
    };
    const handleUp = (evt: PointerEvent) => {
      stop();
      if (refDragged.current) onMove(key, findGap(list, evt.clientY));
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
    refList,
    drag,
    startDrag,
    /** They ignore the click that ends a drag. */
    listHandlers: {
      onPointerDownCapture: () => {
        refDragged.current = false;
      },
      onClickCapture: (event: React.MouseEvent) => {
        // `detail` is 0 for a click made with the keyboard.
        if (refDragged.current && event.detail > 0) event.stopPropagation();
        refDragged.current = false;
      },
    },
  };
}

/** @returns The index of the first item whose middle is below `y` (in the window). */
function findGap(list: HTMLElement, y: number): number {
  const items = [...list.children];
  const index = items.findIndex((item) => {
    const { top, height } = item.getBoundingClientRect();
    return y < top + height / 2;
  });
  return index < 0 ? items.length : index;
}
