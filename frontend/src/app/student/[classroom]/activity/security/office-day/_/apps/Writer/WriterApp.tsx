import { Theme } from "@tolokoban/ui";

import type { OsWindow } from "../../engine/runtime";
import { useTranslation } from "../../translation";
import { useWriter } from "./hooks";

import App from "../app.module.css";
import Styles from "./WriterApp.module.css";

const $ = Theme.classNames;

export interface WriterAppProps {
  className?: string;
  win: OsWindow;
}

/**
 * A simple word processor: a page of text, saved in the Documents folder (Ctrl+S).
 */
export function WriterApp({ className, win }: WriterAppProps) {
  const tr = useTranslation();
  const w = useWriter(win);

  return (
    <div className={$.join(className, App.app, Styles.writerApp)}>
      <div className={App.toolbar}>
        <button type="button" className={App.primary} onClick={w.save}>
          {tr.writerSave}
        </button>
        <span>{tr.writerName}</span>
        <input value={w.name} onChange={(event) => w.setName(event.target.value)} />
        <small>{w.saved ? tr.writerSaved : ""}</small>
      </div>
      <div className={Styles.desk}>
        <textarea
          className={Styles.page}
          value={w.text}
          spellCheck={false}
          onChange={(event) => w.setText(event.target.value)}
          onKeyDown={w.handleKey}
        />
      </div>
    </div>
  );
}
