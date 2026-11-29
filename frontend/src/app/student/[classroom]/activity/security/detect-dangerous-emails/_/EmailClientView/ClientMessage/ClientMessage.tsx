import { Theme } from "@tolokoban/ui";

import { FakeEmail } from "../../types";
import { MessageAttachments } from "./MessageAttachments";
import { MessageBody } from "./MessageBody";
import { MessageHeaders } from "./MessageHeaders";

import Styles from "./ClientMessage.module.css";

const $ = Theme.classNames;

export interface ClientMessageProps {
  className?: string;
  email: FakeEmail;
}

/** Message pane: headers, HTML body and attachments bar. */
export function ClientMessage({ className, email }: ClientMessageProps) {
  return (
    <section className={$.join(className, Styles.clientMessage)}>
      <MessageHeaders email={email} />
      <MessageBody key={email.id} html={email.html} />
      <MessageAttachments attachments={email.attachments ?? []} />
    </section>
  );
}
