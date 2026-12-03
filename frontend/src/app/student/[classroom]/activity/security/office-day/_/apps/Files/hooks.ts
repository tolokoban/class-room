import React from "react";

import { useRuntime } from "../../context";
import type { OsWindow } from "../../engine/runtime";
import { useTranslation } from "../../translation";

/** @returns The folders, the files of the current folder, and the handlers of the explorer. */
export function useFiles(win: OsWindow) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const [folder, setFolder] = React.useState(win.target ?? "Documents");
  const [showExtensions, setShowExtensions] = React.useState(false);
  const usbPlugged = Boolean(runtime.result?.world.usbPlugged);
  React.useEffect(() => {
    if (win.target) setFolder(win.target);
  }, [win.target]);
  React.useEffect(() => {
    if (folder === "USB" && usbPlugged) runtime.openFolder("USB");
    if (folder === "USB" && !usbPlugged) setFolder("Documents");
  }, [folder, usbPlugged, runtime]);
  const folders = [
    { id: "Documents", label: tr.filesDocuments },
    { id: "Downloads", label: tr.filesDownloads },
    ...(usbPlugged ? [{ id: "USB", label: tr.usbDrive }] : []),
  ];
  return {
    folders,
    folder,
    setFolder,
    showExtensions,
    setShowExtensions,
    files: runtime.allFiles().filter((file) => file.path.startsWith(`${folder}/`)),
    open: (path: string) => runtime.openFile(path),
    ejectUsb: (giveToIt: boolean) => runtime.ejectUsb(giveToIt),
  };
}
