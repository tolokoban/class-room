import React from "react";

import { useRuntime } from "../../context";
import type { OsWindow } from "../../engine/runtime";

/**
 * @returns The state of the document of the window (a file, or a new document),
 * and the handlers to save it in the Documents folder.
 */
export function useWriter(win: OsWindow) {
  const runtime = useRuntime();
  const initialName = win.target?.split("/").pop() ?? "Document.docx";
  const [name, setName] = React.useState(initialName);
  const [text, setText] = React.useState(
    () => (win.target ? runtime.documentText(win.target) : "") ?? "",
  );
  const [saved, setSaved] = React.useState(false);
  const save = () => {
    const fileName = /\.docx$/i.test(name.trim())
      ? name.trim()
      : `${name.trim() || "Document"}.docx`;
    setName(fileName);
    runtime.saveDocument(`Documents/${fileName}`, text);
    setSaved(true);
  };
  return {
    name,
    setName(value: string) {
      setName(value);
      setSaved(false);
    },
    text,
    setText(value: string) {
      setText(value);
      setSaved(false);
    },
    saved,
    save,
    handleKey(event: React.KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && `${event.key}`.toLowerCase() === "s") {
        event.preventDefault();
        save();
      }
    },
  };
}
