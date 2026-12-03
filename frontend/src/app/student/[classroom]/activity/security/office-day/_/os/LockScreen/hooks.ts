import React from "react";

import { useRuntime } from "../../context";

/** @returns The state and the submit handler of the password form of the lock screen. */
export function useUnlock() {
  const runtime = useRuntime();
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState(false);
  return {
    password,
    error,
    setPassword(value: string) {
      setPassword(value);
      setError(false);
    },
    handleSubmit(event: React.FormEvent) {
      event.preventDefault();
      if (!runtime.unlock(password)) {
        setError(true);
        setPassword("");
      }
    },
  };
}
