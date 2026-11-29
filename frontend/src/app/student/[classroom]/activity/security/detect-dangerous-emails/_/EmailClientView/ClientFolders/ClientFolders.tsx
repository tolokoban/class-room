import { Theme } from "@tolokoban/ui";

import { STUDENT } from "../../emails/common";
import { useTranslation } from "../translation";

import Styles from "./ClientFolders.module.css";

const $ = Theme.classNames;

export interface ClientFoldersProps {
  className?: string;
}

/** Spaces toolbar (vertical icons) and folder pane of Thunderbird. Decorative only. */
export function ClientFolders({ className }: ClientFoldersProps) {
  const tr = useTranslation();
  return (
    <aside className={$.join(className, Styles.clientFolders)}>
      <div className={Styles.spaces}>
        <span className={Styles.active}>✉</span>
        <span>👥</span>
        <span>📅</span>
        <span>☑</span>
        <span>💬</span>
        <span className={Styles.settings}>⚙</span>
      </div>
      <nav>
        <div className={Styles.title}>{tr.folders}</div>
        <div className={Styles.account}>▾ {STUDENT.address}</div>
        <div className={$.join(Styles.folder, Styles.selected)}>
          <span>📥 {tr.inbox}</span>
          <b>1</b>
        </div>
        <div className={Styles.folder}>📝 {tr.drafts}</div>
        <div className={Styles.folder}>📤 {tr.sent}</div>
        <div className={Styles.folder}>🗄 {tr.archives}</div>
        <div className={Styles.folder}>🔥 {tr.junk}</div>
        <div className={Styles.folder}>🗑 {tr.trash}</div>
      </nav>
    </aside>
  );
}
