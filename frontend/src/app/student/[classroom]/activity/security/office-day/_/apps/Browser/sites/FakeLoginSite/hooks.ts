import React from "react";

import { useRuntime } from "../../../../context";

/** @returns The state of the fake login form, and its submit handler. */
export function useFakeLogin(url: string) {
  const runtime = useRuntime();
  const [login, setLogin] = React.useState(runtime.me.email);
  const [password, setPassword] = React.useState("");
  const [sent, setSent] = React.useState(false);
  return {
    login,
    setLogin,
    password,
    setPassword,
    sent,
    handleSubmit(event: React.FormEvent) {
      event.preventDefault();
      runtime.submitPage(url, login, password);
      setPassword("");
      setSent(true);
    },
  };
}
