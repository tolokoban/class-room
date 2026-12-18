import React from "react";

/**
 * Go to the previous page with the left arrow, and to the next one with the right arrow or space.
 * - Ignored when `enabled` is false, when a modifier key is pressed (the exercises use
 *   Ctrl/Shift + arrows), when the focus is in an editable field, or when a modal dialog is open.
 * - `onNavigate` is read through a ref, so the listener is not re-registered at every render.
 * @param onNavigate Called with -1 (previous) or +1 (next). It must check the bounds itself.
 */
export function useKeyboardNavigation(enabled: boolean, onNavigate: (delta: number) => void) {
  const refNavigate = React.useRef(onNavigate);
  refNavigate.current = onNavigate;
  React.useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat) return;
      if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
      if (isEditable(event.target) || document.querySelector("dialog[open]")) return;

      const delta = getPageDelta(event.key);
      if (delta === 0) return;

      event.preventDefault();
      refNavigate.current(delta);
    };
    globalThis.addEventListener("keydown", handleKeyDown);
    return () => globalThis.removeEventListener("keydown", handleKeyDown);
  }, [enabled]);
}

/**
 * @returns -1 for the left arrow, +1 for the right arrow and space, 0 for any other key.
 */
function getPageDelta(key: string): number {
  if (key === "ArrowLeft") return -1;
  if (key === "ArrowRight" || key === " ") return +1;
  return 0;
}

/**
 * @returns `true` if `target` is a text field or an editable element,
 * where the arrows and space must keep their usual behaviour.
 */
export function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;

  return ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}
