import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../../context";
import { formatClock } from "../../../engine/clock";
import { useTranslation } from "../../../translation";

import App from "../../app.module.css";
import Styles from "./SentMessage.module.css";

const $ = Theme.classNames;

export interface SentMessageProps {
  className?: string;
  id?: string;
}

/**
 * An email sent by Camille. Its body is only kept in the session (never in the database):
 * after a reload in another tab, it's not available anymore.
 */
export function SentMessage({ className, id }: SentMessageProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const mail = runtime.result?.world.sent.find((item) => item.id === id);
  if (!mail) return <p className={App.empty}>{tr.mailNoSelection}</p>;

  const body = runtime.session.data.bodies[mail.id];
  return (
    <div className={$.join(className, Styles.sentMessage)}>
      <header>
        <h2>{mail.subject}</h2>
        <div>
          <b>{tr.mailFrom}</b> {runtime.me.name} &lt;{runtime.me.email}&gt;
        </div>
        <div>
          <b>{tr.mailTo}</b> {mail.to}
        </div>
        <div>
          <b>{tr.mailDate}</b> {formatClock(mail.at)}
        </div>
        {mail.attachments.length > 0 && (
          <div>
            <b>{tr.mailAttachments}</b> {mail.attachments.join(", ")}
          </div>
        )}
      </header>
      <pre>{body ?? tr.mailBodyLost}</pre>
    </div>
  );
}
