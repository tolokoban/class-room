import React from "react";

import { useRuntime } from "../../context";
import type { OsWindow } from "../../engine/runtime";
import type { MailFolder } from "../../types";

/** Folders shown in the mail client ("reported" emails are hidden: they went to IT). */
export type VisibleFolder = Exclude<MailFolder, "reported">;

/**
 * State of the mail client: the folder and the email selected.
 * When the window is opened on an email (from a notification), it's selected in its folder.
 */
export function useMailApp(win: OsWindow) {
  const runtime = useRuntime();
  const [folder, setFolder] = React.useState<VisibleFolder>("inbox");
  const [selected, setSelected] = React.useState<string | undefined>(undefined);
  React.useEffect(() => {
    if (!win.target) return;

    const target = runtime.result?.world.mails[win.target];
    if (target && target.folder !== "reported") setFolder(target.folder);
    setSelected(win.target);
  }, [win.target, runtime]);
  return {
    folder,
    selected,
    setFolder(value: VisibleFolder) {
      setFolder(value);
      setSelected(undefined);
    },
    select(id: string | undefined) {
      setSelected(id);
      if (id) runtime.markMailRead(id);
    },
  };
}
