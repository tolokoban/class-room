import React from "react";

import { HeadingsStyle } from "@/components/ViewSlide";

import { checkNewClassName, normalizeClassName } from "../../../../classes";
import { useTranslation } from "./translation";

/**
 * The name of the new class, typed without the dot (the leading dots are dropped), whether it
 * can be added to `style`, and why not.
 */
export function useNewClassField(style: HeadingsStyle, onAdd: (name: string) => void) {
  const tr = useTranslation();
  const [text, setText] = React.useState("");
  const name = normalizeClassName(text);
  const problem = checkNewClassName(style, name);

  return {
    text,
    setText: (input: string) => setText(input.replace(/^\s*\.+/, "")),
    canAdd: problem === null,
    /** Why the typed name can't be added, or `null`. */
    error: problem === null || problem === "empty" ? null : tr[problem],
    add: () => {
      if (problem !== null) return;

      onAdd(name);
      setText("");
    },
  };
}
