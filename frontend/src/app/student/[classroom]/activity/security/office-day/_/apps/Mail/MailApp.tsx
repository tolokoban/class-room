import { Theme } from "@tolokoban/ui";

import type { OsWindow } from "../../engine/runtime";
import { useMailApp } from "./hooks";
import { MailFolders } from "./MailFolders";
import { MailList } from "./MailList";
import { MailMessage } from "./MailMessage";
import { SentMessage } from "./SentMessage";

import App from "../app.module.css";
import Styles from "./MailApp.module.css";

const $ = Theme.classNames;

export interface MailAppProps {
  className?: string;
  win: OsWindow;
}

/**
 * The mail client: folders, list of the emails of the folder, and the selected email.
 */
export function MailApp({ className, win }: MailAppProps) {
  const mail = useMailApp(win);

  return (
    <div className={$.join(className, App.app, Styles.mailApp)}>
      <MailFolders folder={mail.folder} onFolder={mail.setFolder} />
      <MailList folder={mail.folder} selected={mail.selected} onSelect={mail.select} />
      {mail.folder === "sent" ? (
        <SentMessage id={mail.selected} />
      ) : (
        <MailMessage id={mail.selected} onLeave={() => mail.select(undefined)} />
      )}
    </div>
  );
}
