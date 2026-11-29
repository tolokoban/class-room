import { Theme } from "@tolokoban/ui";

import { EmailAttachment } from "../../../types";
import { useFormatSize, useText } from "../../hooks";
import { useTranslation } from "../../translation";
import { attachmentIcon } from "./icon";

import Styles from "./MessageAttachments.module.css";

const $ = Theme.classNames;

export interface MessageAttachmentsProps {
  className?: string;
  attachments: EmailAttachment[];
}

/** Attachments bar at the bottom of the message (nothing is rendered without attachments). */
export function MessageAttachments({ className, attachments }: MessageAttachmentsProps) {
  const tr = useTranslation();
  const text = useText();
  const formatSize = useFormatSize();
  if (attachments.length === 0) return null;

  const total = attachments.reduce((sum, { size }) => sum + size, 0);
  return (
    <footer className={$.join(className, Styles.messageAttachments)}>
      <div className={Styles.summary}>
        <span>
          📎 {attachments.length === 1 ? tr.attachment : tr.attachments$(`${attachments.length}`)} ·{" "}
          {formatSize(total)}
        </span>
        <span className={Styles.save}>💾 {tr.saveAll} ▾</span>
      </div>
      <ul>
        {attachments.map(({ name, size }) => (
          <li key={text(name)}>
            <span className={Styles.icon}>{attachmentIcon(text(name))}</span>
            <span className={Styles.name}>{text(name)}</span>
            <span className={Styles.size}>{formatSize(size)}</span>
          </li>
        ))}
      </ul>
    </footer>
  );
}
