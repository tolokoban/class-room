import React from "react";

/** Limits of the size of the first panel, in percents. */
const MIN_SIZE = 10;
const MAX_SIZE = 90;
/** Percents added or removed by the arrow keys. */
const KEYBOARD_STEP = 2;

/** Size (in percents) of the first panel of a `SplitView`, and handlers of its separator. */
export function useSplitView(initial: number, storageKey: string) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [size, setSize] = React.useState(() => loadSize(storageKey) ?? initial);
  const change = (value: number) => {
    const next = Math.min(MAX_SIZE, Math.max(MIN_SIZE, value));
    setSize(next);
    saveSize(storageKey, next);
  };

  return {
    ref,
    size,
    separatorHandlers: {
      onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
        // All the next moves are sent to the separator, even out of the window.
        event.currentTarget.setPointerCapture(event.pointerId);
      },
      onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
        const container = ref.current;
        if (!container || !event.currentTarget.hasPointerCapture(event.pointerId)) return;

        const { left, width } = container.getBoundingClientRect();
        change((100 * (event.clientX - left)) / width);
      },
      onKeyDown(event: React.KeyboardEvent) {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

        event.preventDefault();
        change(size + (event.key === "ArrowRight" ? KEYBOARD_STEP : -KEYBOARD_STEP));
      },
    },
  };
}

/** @returns The size stored by `saveSize()`, or `null`. */
function loadSize(key: string): number | null {
  try {
    const size = Number(window.localStorage.getItem(key) ?? Number.NaN);
    return size >= MIN_SIZE && size <= MAX_SIZE ? size : null;
  } catch {
    return null;
  }
}

function saveSize(key: string, size: number) {
  try {
    window.localStorage.setItem(key, String(size));
  } catch {
    // The size is just not remembered.
  }
}
