import React from "react";

import { useRuntime } from "../../../context";

/** Seconds to wait after a wrong pause code. */
const WRONG_CODE_DELAY = 10;

/** @returns The state of the pause code form, with the countdown after a wrong code. */
export function usePauseCode() {
  const runtime = useRuntime();
  const [code, setCode] = React.useState("");
  const [wait, setWait] = React.useState(0);
  React.useEffect(() => {
    if (wait <= 0) return;

    const id = window.setTimeout(() => setWait(wait - 1), 1000);
    return () => window.clearTimeout(id);
  }, [wait]);
  return {
    code,
    setCode,
    wait,
    handleSubmit(event: React.FormEvent) {
      event.preventDefault();
      if (wait > 0) return;

      if (!runtime.submitPauseCode(code)) {
        setWait(WRONG_CODE_DELAY);
        setCode("");
      }
    },
  };
}
