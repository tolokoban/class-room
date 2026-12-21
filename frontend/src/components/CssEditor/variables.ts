import { type CompletionContext, type CompletionResult } from "@codemirror/autocomplete";
import React from "react";

/** A CSS variable suggested by the `CssEditor`s, as soon as `--` is typed. */
export interface CssVariable {
  /** Name, with the leading `--`. */
  name: string;
  /** Displayed next to the name, in the list of the suggestions. */
  description?: string;
}

/**
 * The CSS variables suggested by all the `CssEditor`s inside this context, in addition to
 * the properties and values of CSS: `<CssVariablesContext value={variables}>`.
 */
export const CssVariablesContext = React.createContext<CssVariable[]>([]);

/**
 * @returns A completion source that suggests `getVariables()` as soon as `--` is typed.
 * It is called at each completion: the variables can change after the creation of the editor.
 */
export function makeVariablesCompletionSource(getVariables: () => CssVariable[]) {
  return (context: CompletionContext): CompletionResult | null => {
    const word = context.matchBefore(/--[\w-]*/);
    if (!word) return null;

    const variables = getVariables();
    if (variables.length === 0) return null;

    return {
      from: word.from,
      options: variables.map(({ name, description }) => ({
        label: name,
        detail: description,
        type: "variable",
      })),
      validFor: /^--[\w-]*$/,
    };
  };
}
