import { Theme } from "@tolokoban/ui";

import { FakeEmail } from "../../../types";
import { useFormatAddress, useFormatDate, useText } from "../../hooks";
import { useTranslation } from "../../translation";
import { HeaderRow } from "./HeaderRow";

import Styles from "./MessageHeaders.module.css";

const $ = Theme.classNames;

export interface MessageHeadersProps {
  className?: string;
  email: FakeEmail;
}

/**
 * Headers of the message, like Thunderbird: sender with its avatar, action buttons,
 * Reply-To when present, recipients (To, Cc, Bcc), subject and date.
 * The real address is always shown next to the display name.
 */
export function MessageHeaders({ className, email }: MessageHeadersProps) {
  const tr = useTranslation();
  const text = useText();
  const formatAddress = useFormatAddress();
  const formatDate = useFormatDate();
  const initial = (email.from.name ? text(email.from.name) : email.from.address).charAt(0);
  return (
    <header className={$.join(className, Styles.messageHeaders)}>
      <div className={Styles.top}>
        <span className={Styles.avatar}>{initial.toUpperCase()}</span>
        <span className={Styles.from}>{formatAddress(email.from)}</span>
        <span className={Styles.buttons}>
          <span>↩ {tr.reply}</span>
          <span>➡ {tr.forward}</span>
          <span>🗄 {tr.archive}</span>
          <span>🔥 {tr.markJunk}</span>
          <span>🗑 {tr.delete}</span>
          <span>{tr.more} ▾</span>
        </span>
      </div>
      <HeaderRow label={tr.replyTo} addresses={email.replyTo && [email.replyTo]} />
      <HeaderRow label={tr.to} addresses={email.to} />
      <HeaderRow label={tr.cc} addresses={email.cc} />
      <HeaderRow label={tr.bcc} addresses={email.bcc} />
      <div className={Styles.subject}>
        <span>{text(email.subject)}</span>
        <span className={Styles.date}>{formatDate(email.date)}</span>
      </div>
    </header>
  );
}
