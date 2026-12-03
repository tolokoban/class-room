import { IconSend, Theme } from "@tolokoban/ui";

import type { OsWindow } from "../../engine/runtime";
import { useTranslation } from "../../translation";
import { useComposer } from "./hooks";

import App from "../app.module.css";
import Styles from "./Composer.module.css";

const $ = Theme.classNames;

export interface ComposerProps {
  className?: string;
  win: OsWindow;
}

/**
 * Write an email (new, reply or forward), with attachments taken from the documents.
 */
export function Composer({ className, win }: ComposerProps) {
  const tr = useTranslation();
  const c = useComposer(win);
  if (!c.draft) return <p className={App.empty}>{tr.mailDraftLost}</p>;

  return (
    <form className={$.join(className, App.app, Styles.composer)} onSubmit={c.handleSend}>
      <div className={App.toolbar}>
        <button type="submit" className={App.primary} disabled={c.to.trim() === ""}>
          <IconSend /> {tr.mailSend}
        </button>
        <button type="button" onClick={c.discard}>
          {tr.mailDiscard}
        </button>
      </div>
      <label>
        <span>{tr.mailTo}</span>
        <input value={c.to} onChange={(event) => c.setTo(event.target.value)} />
      </label>
      <label>
        <span>{tr.mailSubject}</span>
        <input value={c.subject} onChange={(event) => c.setSubject(event.target.value)} />
      </label>
      <label>
        <span>{tr.mailAttachments}</span>
        <select value="" onChange={(event) => c.attach(event.target.value)}>
          <option value="">{tr.mailAttach}</option>
          {c.files.map((path) => (
            <option key={path} value={path}>
              {path}
            </option>
          ))}
        </select>
      </label>
      {c.attachments.length > 0 && (
        <div className={Styles.chips}>
          {c.attachments.map((path) => (
            <button key={path} type="button" onClick={() => c.detach(path)}>
              {path.split("/").pop()} ✕
            </button>
          ))}
        </div>
      )}
      <textarea
        ref={c.bodyRef}
        autoFocus
        value={c.body}
        onChange={(event) => c.setBody(event.target.value)}
      />
      {c.draft.quote && <pre className={Styles.quote}>{c.draft.quote}</pre>}
    </form>
  );
}
