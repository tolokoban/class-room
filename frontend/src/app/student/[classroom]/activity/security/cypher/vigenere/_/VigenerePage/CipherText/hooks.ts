import React from "react";

import type { GroupInfo } from "../types";

/**
 * @returns The color of each letter of the encoded text (-1 for none).
 * When groups overlap, the first color wins.
 */
export function useColors(length: number, infos: GroupInfo[]): Int8Array {
  return React.useMemo(() => {
    const colors = new Int8Array(length).fill(-1);
    for (const { color, group, positions } of infos) {
      for (const position of positions) {
        for (let i = position; i < position + group.length; i++) {
          if (colors[i] < 0) colors[i] = color;
        }
      }
    }
    return colors;
  }, [length, infos]);
}

/**
 * @returns For each letter of the text, `1` if it is part of a match of the search.
 * Also scrolls the text (`ref`) to reveal the first match, each time the matches change.
 */
export function useSearchMatches(
  ref: React.RefObject<HTMLDivElement | null>,
  length: number,
  matches: number[],
  matchLength: number,
): Uint8Array {
  React.useEffect(() => {
    if (matches.length === 0) return;

    ref.current
      ?.querySelector(`[data-index="${matches[0]}"]`)
      ?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [ref, matches]);
  return React.useMemo(() => {
    const matched = new Uint8Array(length);
    for (const position of matches) matched.fill(1, position, position + matchLength);
    return matched;
  }, [length, matches, matchLength]);
}

/** @returns The index of the letter under the event, or `null`. */
function indexOf(event: React.PointerEvent): number | null {
  const cell = (event.target as HTMLElement).closest<HTMLElement>("[data-index]");
  return cell ? Number(cell.dataset.index) : null;
}

/**
 * Selection of letters with a pointer.
 * - A tap or a click on a letter calls `onClick`.
 * - Dragging with a mouse from one letter to another calls `onDrag`, and `preview` holds the range meanwhile.
 *
 * On touch screens, there is no drag (it would prevent scrolling): two taps select a group.
 * Beware: a scroll on a touch screen cancels the pointer, so it is not taken as a tap.
 */
export function usePointerSelection(
  onClick: ((index: number) => void) | undefined,
  onDrag: ((start: number, end: number) => void) | undefined,
) {
  const start = React.useRef<number | null>(null);
  const [preview, setPreview] = React.useState<[number, number] | null>(null);
  const cancel = () => {
    start.current = null;
    setPreview(null);
  };
  if (!onClick || !onDrag) return { preview: null, handlers: {} };

  return {
    preview,
    handlers: {
      onPointerDown: (event: React.PointerEvent) => {
        start.current = indexOf(event);
      },
      onPointerMove: (event: React.PointerEvent) => {
        if (start.current === null || event.pointerType !== "mouse") return;

        const index = indexOf(event);
        if (index !== null && index !== preview?.[1]) setPreview([start.current, index]);
      },
      onPointerUp: (event: React.PointerEvent) => {
        const from = start.current;
        cancel();
        const index = indexOf(event);
        if (from === null || index === null) return;

        if (index === from) onClick(index);
        else onDrag(from, index);
      },
      onPointerCancel: cancel,
      onPointerLeave: cancel,
    },
  };
}
