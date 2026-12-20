import { Theme } from "@tolokoban/ui";

import { useCssEditor } from "./hooks";

import Styles from "./CssEditor.module.css";

const $ = Theme.classNames;

export interface CssEditorProps {
  className?: string;
  value: string;
  onChange(this: void, value: string): void;
  /** Maximum number of characters: the changes that would exceed it are refused. */
  maxLength?: number;
}

/**
 * Editor of CSS declarations (and rules nested with `&`), as in the attribute `style`:
 * syntax highlighting, and autocompletion of the properties and of their values (`Ctrl+Space`).
 * `Tab` indents (`Escape` then `Tab` moves the focus).
 */
export function CssEditor({ className, value, onChange, maxLength }: CssEditorProps) {
  const ref = useCssEditor(value, onChange, maxLength);

  return <div ref={ref} className={$.join(className, Styles.cssEditor)} />;
}
