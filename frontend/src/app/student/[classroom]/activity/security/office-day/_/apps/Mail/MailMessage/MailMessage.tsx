import { IconDelete, IconSend, IconShare, IconWarning, Theme } from "@tolokoban/ui";

import { useText } from "../../../context";
import { formatClock } from "../../../engine/clock";
import { useTranslation } from "../../../translation";
import { HtmlContent } from "../../HtmlContent";
import { Attachments } from "./Attachments";
import { useMailMessage } from "./hooks";

import App from "../../app.module.css";
import Styles from "./MailMessage.module.css";

const $ = Theme.classNames;

export interface MailMessageProps {
  className?: string;
  id?: string;
  /** Called when the email has been moved (it's no more in the folder displayed). */
  onLeave(): void;
}

/**
 * An email received: actions, headers, body (links show their real address in the status bar)
 * and attachments.
 */
export function MailMessage({ className, id, onLeave }: MailMessageProps) {
  const tr = useTranslation();
  const t = useText();
  const message = useMailMessage(id, onLeave);
  if (!message.def || !message.state) return <p className={App.empty}>{tr.mailNoSelection}</p>;

  const { def, state } = message;
  return (
    <div className={$.join(className, Styles.mailMessage)}>
      <div className={App.toolbar}>
        <button type="button" onClick={message.reply}>
          <IconSend /> {tr.mailReply}
        </button>
        <button type="button" onClick={message.forward}>
          <IconShare /> {tr.mailForward}
        </button>
        <button type="button" onClick={() => message.move("done")}>
          ✔ {tr.mailToDone}
        </button>
        <button type="button" onClick={() => message.move("junk")}>
          🗑 {tr.mailToJunk}
        </button>
        <button type="button" className={App.danger} onClick={() => message.move("reported")}>
          <IconWarning /> {tr.mailReport}
        </button>
        <button type="button" onClick={() => message.move("trash")}>
          <IconDelete /> {tr.mailDelete}
        </button>
      </div>
      <header>
        <h2>{t(def.subject)}</h2>
        <div>
          <b>{tr.mailFrom}</b> {def.from.name} &lt;{def.from.email}&gt;
        </div>
        {def.replyTo && (
          <div>
            <b>{tr.mailReplyTo}</b> {def.replyTo.name} &lt;{def.replyTo.email}&gt;
          </div>
        )}
        <div>
          <b>{tr.mailTo}</b> {message.to}
        </div>
        <div>
          <b>{tr.mailDate}</b> {formatClock(state.at)}
        </div>
      </header>
      <HtmlContent
        className={Styles.body}
        html={message.html}
        onLink={message.openLink}
        onHover={message.setStatus}
      />
      {def.attachments && <Attachments mail={def.id} files={def.attachments} />}
      <footer className={Styles.status}>{message.status ?? ""}</footer>
    </div>
  );
}
