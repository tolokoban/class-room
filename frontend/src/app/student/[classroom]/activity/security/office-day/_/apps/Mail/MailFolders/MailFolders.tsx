import { IconAdd, Theme } from "@tolokoban/ui";

import { useRuntime } from "../../../context";
import { useTranslation } from "../../../translation";
import type { VisibleFolder } from "../hooks";

import Styles from "./MailFolders.module.css";

const $ = Theme.classNames;

export interface MailFoldersProps {
  className?: string;
  folder: VisibleFolder;
  onFolder(folder: VisibleFolder): void;
}

/**
 * The folders of the mail client, with the number of unread emails, and "New message".
 */
export function MailFolders({ className, folder, onFolder }: MailFoldersProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const mails = Object.values(runtime.result?.world.mails ?? {});
  const unread = (name: VisibleFolder) =>
    mails.filter((mail) => mail.folder === name && !mail.read).length;
  const folders: { id: VisibleFolder; label: string; indent?: boolean }[] = [
    { id: "inbox", label: tr.folderInbox },
    { id: "done", label: tr.folderDone, indent: true },
    { id: "junk", label: tr.folderJunk, indent: true },
    { id: "sent", label: tr.folderSent },
    { id: "trash", label: tr.folderTrash },
  ];

  return (
    <nav className={$.join(className, Styles.mailFolders)}>
      <button
        type="button"
        className={Styles.compose}
        onClick={() => runtime.compose({ to: "", subject: "" })}
      >
        <IconAdd /> {tr.mailNew}
      </button>
      {folders.map((item) => (
        <button
          key={item.id}
          type="button"
          className={$.join(item.id === folder && Styles.selected, item.indent && Styles.indent)}
          onClick={() => onFolder(item.id)}
        >
          <span>{item.label}</span>
          {unread(item.id) > 0 && <strong>{unread(item.id)}</strong>}
        </button>
      ))}
    </nav>
  );
}
