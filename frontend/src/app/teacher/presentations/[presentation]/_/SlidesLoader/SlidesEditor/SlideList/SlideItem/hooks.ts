import React from "react";

import { SelectionMode } from "../../slides";

/**
 * Ref of a `SlideItem`. The slide scrolls into view when it becomes the active one:
 * a new slide can be added outside the visible part of the list.
 */
export function useSlideItem(active: boolean) {
  const ref = React.useRef<HTMLLIElement | null>(null);
  React.useEffect(() => {
    if (active) ref.current?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return ref;
}

/**
 * @returns How a click changes the selection: `Shift` selects a range, `Ctrl` (or `Cmd` on macOS)
 * adds or removes one slide. `Shift` wins when both are pressed.
 */
export function getSelectionMode(event: React.MouseEvent): SelectionMode {
  if (event.shiftKey) return "range";

  return event.ctrlKey || event.metaKey ? "toggle" : "single";
}
