import React from "react";

/**
 * Ref of a `SlideItem`. The slide scrolls into view when it becomes the selected one:
 * a new slide can be added outside the visible part of the list.
 */
export function useSlideItem(selected: boolean) {
  const ref = React.useRef<HTMLLIElement | null>(null);
  React.useEffect(() => {
    if (selected) ref.current?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  return ref;
}
