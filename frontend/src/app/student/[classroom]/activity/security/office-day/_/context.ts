import { useLangValue } from "@tolokoban/react-state";
import React from "react";

import type { DayRuntime } from "./engine/runtime";
import type { Lang, Text } from "./types";

export const RuntimeContext = React.createContext<DayRuntime | null>(null);

/**
 * @returns The runtime of the day. The component is rendered again on every change.
 */
export function useRuntime(): DayRuntime {
  const runtime = React.useContext(RuntimeContext);
  if (!runtime) throw new Error("useRuntime() must be used inside <OfficeDay />.");

  React.useSyncExternalStore(runtime.subscribe, runtime.getVersion);
  return runtime;
}

/** @returns The current language, as one of the four languages of the activity. */
export function useLang(): Lang {
  const lang = useLangValue();
  return lang === "en" || lang === "de" || lang === "it" ? lang : "fr";
}

/** @returns A function that picks the text of the current language. */
export function useText(): (text: Text | string) => string {
  const lang = useLang();
  return (text) => (typeof text === "string" ? text : (text[lang] ?? text.fr));
}
