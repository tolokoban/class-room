import { Theme } from "@tolokoban/ui";

import { FakeEmail } from "../../types";
import { useFormatDate, useText } from "../hooks";
import { useTranslation } from "../translation";

import Styles from "./ClientThreads.module.css";

const $ = Theme.classNames;

export interface ClientThreadsProps {
  className?: string;
  email: FakeEmail;
}

/** Quick filter bar and list of messages, with `email` as the only (selected) message. */
export function ClientThreads({ className, email }: ClientThreadsProps) {
  const tr = useTranslation();
  const text = useText();
  const formatDate = useFormatDate();
  return (
    <div className={$.join(className, Styles.clientThreads)}>
      <div className={Styles.filter}>
        <span>{tr.quickFilter}</span>
        <span className={Styles.input}>{tr.filterPlaceholder}</span>
      </div>
      <div className={Styles.table}>
        <div className={Styles.head}>
          <span>📎</span>
          <span>{tr.colSubject}</span>
          <span>{tr.colCorrespondent}</span>
          <span>{tr.colDate}</span>
        </div>
        <div className={Styles.row}>
          <span>{email.attachments && email.attachments.length > 0 ? "📎" : ""}</span>
          <span>{text(email.subject)}</span>
          <span>{email.from.name ? text(email.from.name) : email.from.address}</span>
          <span>{formatDate(email.date)}</span>
        </div>
      </div>
    </div>
  );
}
