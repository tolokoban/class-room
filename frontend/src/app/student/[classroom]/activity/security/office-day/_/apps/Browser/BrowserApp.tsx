import { IconArrowLeft, IconHome, Theme } from "@tolokoban/ui";

import type { OsWindow } from "../../engine/runtime";
import { useTranslation } from "../../translation";
import { useBrowser } from "./hooks";
import { Site } from "./Site";

import App from "../app.module.css";
import Styles from "./BrowserApp.module.css";

const $ = Theme.classNames;

export interface BrowserAppProps {
  className?: string;
  win: OsWindow;
}

/**
 * The web browser: address bar, bookmarks, the page and the bar of the last download.
 */
export function BrowserApp({ className, win }: BrowserAppProps) {
  const tr = useTranslation();
  const b = useBrowser(win);

  return (
    <div className={$.join(className, App.app, Styles.browserApp)}>
      <div className={App.toolbar}>
        <button type="button" aria-label={tr.browserBack} disabled={!b.canGoBack} onClick={b.back}>
          <IconArrowLeft />
        </button>
        <button type="button" aria-label={tr.browserHome} onClick={b.home}>
          <IconHome />
        </button>
        <form className={Styles.address} onSubmit={b.handleSubmit}>
          <input
            value={b.address}
            spellCheck={false}
            onChange={(event) => b.setAddress(event.target.value)}
          />
        </form>
      </div>
      <div className={Styles.bookmarks}>
        {b.bookmarks.map((bookmark) => (
          <button key={bookmark.url} type="button" onClick={() => b.go(bookmark.url)}>
            {bookmark.label}
          </button>
        ))}
      </div>
      <div className={Styles.page}>
        <Site url={b.url} />
      </div>
      {b.download && (
        <footer className={Styles.download}>
          <span>{b.download.split("/").pop()}</span>
          <button type="button" onClick={b.openDownload}>
            {tr.browserOpenFile}
          </button>
          <button type="button" onClick={b.closeDownload}>
            ✕
          </button>
        </footer>
      )}
    </div>
  );
}
