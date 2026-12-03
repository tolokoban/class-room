import React from "react";

import {
  type CalculatorKey,
  INITIAL_STATE,
  keyFromKeyboard,
  pendingText,
  pressKey,
} from "./calculator";

/**
 * @returns The state of the calculator and its handlers (buttons and keyboard).
 * The calculator gets the focus when it's opened, so the keyboard works at once.
 */
export function useCalculator() {
  const [state, setState] = React.useState(INITIAL_STATE);
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => ref.current?.focus(), []);
  return {
    ref,
    display: state.display,
    error: state.error,
    pending: pendingText(state),
    press: (key: CalculatorKey) => setState((current) => pressKey(current, key)),
    handleKeyDown(event: React.KeyboardEvent) {
      const key = typeof event.key === "string" ? keyFromKeyboard(event.key) : null;
      if (!key || event.ctrlKey || event.metaKey || event.altKey) return;

      event.preventDefault();
      setState((current) => pressKey(current, key));
    },
  };
}
