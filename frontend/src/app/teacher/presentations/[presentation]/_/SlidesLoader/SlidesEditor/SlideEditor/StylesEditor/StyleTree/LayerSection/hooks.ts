import React from "react";

/**
 * @returns The ref of a `<details>` that is expanded, and scrolled into view, when it appears
 * if `autoOpen` is `true`. Expanding it this way collapses the other sections of its group,
 * which the attribute `open` would not do: the browser would collapse the new one instead.
 */
export function useAutoOpen(autoOpen: boolean) {
  const ref = React.useRef<HTMLDetailsElement | null>(null);
  React.useEffect(() => {
    const details = ref.current;
    if (!autoOpen || !details) return;

    details.open = true;
    details.scrollIntoView({ block: "nearest" });
    // Only when the section appears.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
