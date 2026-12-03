import React from "react";

import { useSheetLocale } from "../../../Sheet";
import { type FunctionName } from "../../../Sheet/engine/locale";
import { useTranslation } from "./translation";

/** State of the functions help: translations, sheet locale and selected function. */
export function useFunctionsHelp(onClose: () => void) {
  const tr = useTranslation();
  const locale = useSheetLocale();
  const [selected, setSelected] = React.useState<FunctionName>("SUM");
  useEscape(onClose);
  return { tr, locale, selected, setSelected };
}

/**
 * Call `onClose` when the Escape key is pressed.
 *
 * Caveat: the modals of `@tolokoban/ui` listen to Escape on `document` and the first
 * opened one (the "Help" dialog under this help) would close first.
 * That's why we listen in the capture phase of `window` and stop the event there:
 * only this modal is closed.
 */
function useEscape(onClose: () => void) {
  const refClose = React.useRef(onClose);
  refClose.current = onClose;
  React.useEffect(() => {
    const handleKeyDown = (evt: KeyboardEvent) => {
      if (evt.key !== "Escape") return;

      evt.stopImmediatePropagation();
      evt.preventDefault();
      refClose.current();
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, []);
}
