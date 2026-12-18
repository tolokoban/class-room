import React from "react";

/** Which panel has the size, in which unit, and its limits. */
export interface SplitViewSizing {
  /** The panel whose size is set: the other one takes the remaining space. */
  side: "first" | "second";
  unit: "%" | "px";
  min: number;
  max: number;
}

/** Default: the first panel, between 10% and 90%. */
export const DEFAULT_SIZING: SplitViewSizing = { side: "first", unit: "%", min: 10, max: 90 };

/** Size added or removed by the arrow keys, by unit. */
const KEYBOARD_STEP = { "%": 2, px: 10 };

/** Size of the sized panel of a `SplitView`, and handlers of its separator. */
export function useSplitView(initial: number, storageKey: string, sizing: SplitViewSizing) {
  const { side, unit, min, max } = sizing;
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [size, setSize] = React.useState(() => loadSize(storageKey, min, max) ?? initial);
  const change = (value: number) => {
    const next = Math.min(max, Math.max(min, value));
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

        const { left, right, width } = container.getBoundingClientRect();
        const pixels = side === "first" ? event.clientX - left : right - event.clientX;
        change(unit === "px" ? pixels : (100 * pixels) / width);
      },
      onKeyDown(event: React.KeyboardEvent) {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

        event.preventDefault();
        // The arrow moves the separator: it enlarges the first panel, or shrinks the second one.
        const toRight = (event.key === "ArrowRight") === (side === "first");
        change(size + (toRight ? KEYBOARD_STEP[unit] : -KEYBOARD_STEP[unit]));
      },
    },
  };
}

/** @returns The size stored by `saveSize()`, or `null`. */
function loadSize(key: string, min: number, max: number): number | null {
  try {
    const size = Number(window.localStorage.getItem(key) ?? Number.NaN);
    return size >= min && size <= max ? size : null;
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
