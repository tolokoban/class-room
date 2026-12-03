import React from "react";

import { useRuntime } from "../../context";
import type { OsWindow } from "../../engine/runtime";
import { useTranslation } from "../../translation";

const HOME = "https://intranet.lemanis.ch/";

/** @returns The state of the browser (shared by the runtime) and its handlers. */
export function useBrowser(win: OsWindow) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const { url, history, lastDownload } = runtime.browser;
  const [address, setAddress] = React.useState(url);
  React.useEffect(() => setAddress(url), [url]);
  React.useEffect(() => {
    if (win.target) runtime.navigate(win.target);
  }, [win.target, runtime]);
  const go = (target: string) => runtime.navigate(target);
  return {
    url,
    address,
    setAddress,
    canGoBack: history.length > 0,
    back: () => runtime.back(),
    home: () => go(HOME),
    go,
    bookmarks: [
      { label: tr.bookmarkIntranet, url: HOME },
      { label: tr.bookmarkShop, url: "https://shop.lemanis.ch/" },
      { label: tr.bookmarkBackOffice, url: "https://admin.lemanis.ch/" },
    ],
    download: lastDownload,
    openDownload() {
      if (lastDownload) runtime.openFile(lastDownload);
    },
    closeDownload() {
      runtime.browser = { ...runtime.browser, lastDownload: null };
      runtime.changed(false);
    },
    handleSubmit(event: React.FormEvent) {
      event.preventDefault();
      const target = address.trim();
      go(/^https?:\/\//.test(target) ? target : `https://${target}`);
    },
  };
}
