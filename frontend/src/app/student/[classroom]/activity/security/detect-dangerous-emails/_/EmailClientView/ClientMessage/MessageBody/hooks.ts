import React from "react";

/**
 * Track the link under the pointer inside an HTML body, to display its real target
 * in a status bar (like Thunderbird). Links are never followed: a click (or a tap
 * on a touch screen) only shows the target.
 */
export function useLinkTarget() {
  const [target, setTarget] = React.useState<string | null>(null);
  const findHref = (event: React.SyntheticEvent): string | null => {
    const element = event.target instanceof Element ? event.target : null;
    const anchor = element?.closest("a");
    return anchor?.getAttribute("href") ?? null;
  };
  return {
    target,
    handleMouseOver: (event: React.MouseEvent) => setTarget(findHref(event)),
    handleMouseLeave: () => setTarget(null),
    handleClick: (event: React.MouseEvent) => {
      const href = findHref(event);
      if (href === null) return;

      event.preventDefault();
      setTarget(href);
    },
    handleAuxClick: (event: React.MouseEvent) => {
      if (findHref(event) !== null) event.preventDefault();
    },
  };
}
