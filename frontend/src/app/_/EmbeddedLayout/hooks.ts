import React from "react";

import { isEditable } from "@/utils/keyboard-navigation";

/** Keys of the slideshow (see `useKeyboardNavigation()` and `SlideshowControl`). */
const SLIDESHOW_KEYS = new Set(["ArrowLeft", "ArrowRight", " ", "F1"]);

/**
 * Once the user has clicked in the frame, it gets the keyboard events: the keys of the
 * slideshow are sent again to the parent page, so that the teacher can still change the slide.
 * The activity has the priority: the keys it has handled (`preventDefault()`), the keys typed
 * in a text field, with a modifier, or while a dialog is open, are not sent.
 * Caveat: the activity must register its listeners on `window` before this one
 * (the effects of the children run before the ones of the layout), or on an element.
 */
export function useForwardKeysToParent() {
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || !SLIDESHOW_KEYS.has(event.key)) return;
      if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
      if (isEditable(event.target) || document.querySelector("dialog[open]")) return;

      try {
        // Created in the realm of the parent, where it is dispatched.
        const parent = globalThis.parent as Window & typeof globalThis;
        const forwarded = new parent.KeyboardEvent("keydown", { key: event.key, cancelable: true });
        parent.dispatchEvent(forwarded);
        if (forwarded.defaultPrevented) event.preventDefault();
      } catch {
        // The parent page has another origin: nothing to do.
      }
    };
    globalThis.addEventListener("keydown", handleKeyDown);
    return () => globalThis.removeEventListener("keydown", handleKeyDown);
  }, []);
}
