import React from "react";

import { useRuntime } from "../../context";
import { useTranslation } from "../../translation";

/** @returns The state of the form to change the password, and its submit handler. */
export function usePasswordChange() {
  const runtime = useRuntime();
  const tr = useTranslation();
  const [current, setCurrent] = React.useState("");
  const [next, setNext] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [result, setResult] = React.useState<{ success: boolean; message: string } | null>(null);
  return {
    current,
    setCurrent,
    next,
    setNext,
    confirm,
    setConfirm,
    success: result?.success ?? false,
    message: result?.message ?? "",
    handleSubmit(event: React.FormEvent) {
      event.preventDefault();
      if (next === "") return setResult({ success: false, message: tr.settingsEmpty });
      if (next !== confirm) return setResult({ success: false, message: tr.settingsMismatch });
      if (!runtime.changePassword(current, next)) {
        return setResult({ success: false, message: tr.settingsWrongCurrent });
      }
      setCurrent("");
      setNext("");
      setConfirm("");
      setResult({ success: true, message: tr.settingsChanged });
    },
  };
}
