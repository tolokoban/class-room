import React from "react";

import { useRuntime } from "../../context";
import type { OsWindow } from "../../engine/runtime";

/** @returns The state of the composer of the draft `win.target`, and its handlers. */
export function useComposer(win: OsWindow) {
  const runtime = useRuntime();
  const key = win.target ?? "";
  const draft = runtime.drafts.get(key);
  const [to, setTo] = React.useState(draft?.to ?? "");
  const [subject, setSubject] = React.useState(draft?.subject ?? "");
  const [body, setBody] = React.useState("");
  const [attachments, setAttachments] = React.useState<string[]>([]);
  const bodyRef = useAutoHeight(body);
  const files = runtime
    .allFiles()
    .map((file) => file.path)
    .filter((path) => path.startsWith("Documents/") || path.startsWith("Downloads/"));
  return {
    bodyRef,
    draft,
    to,
    setTo,
    subject,
    setSubject,
    body,
    setBody,
    attachments,
    files: files.filter((path) => !attachments.includes(path)),
    attach(path: string) {
      if (path) setAttachments([...attachments, path]);
    },
    detach(path: string) {
      setAttachments(attachments.filter((item) => item !== path));
    },
    discard() {
      runtime.closeWindow(win.key);
    },
    handleSend(event: React.FormEvent) {
      event.preventDefault();
      if (!draft || to.trim() === "") return;

      runtime.sendMail(
        key,
        { ...draft, to: to.trim(), subject },
        body,
        attachments.map((path) => path.split("/").pop() ?? path),
      );
    },
  };
}

/**
 * @returns A ref for a `<textarea>` whose height follows its text (no inner scrollbar):
 * it's recomputed each time `text` changes.
 */
function useAutoHeight(text: string) {
  const ref = React.useRef<HTMLTextAreaElement>(null);
  React.useLayoutEffect(() => {
    const textarea = ref.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight + 2}px`;
  }, [text]);
  return ref;
}
