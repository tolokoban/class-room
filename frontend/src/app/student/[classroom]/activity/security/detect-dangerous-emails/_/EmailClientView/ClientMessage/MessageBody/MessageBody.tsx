import { Theme } from "@tolokoban/ui";

import { Text } from "../../../types";
import { useText } from "../../hooks";
import { useTranslation } from "../../translation";
import { useLinkTarget } from "./hooks";

import Styles from "./MessageBody.module.css";

const $ = Theme.classNames;

export interface MessageBodyProps {
  className?: string;
  /** Trusted HTML: it is written by us in `_/emails/`, never by a user. */
  html: Text;
}

/** HTML body of the message, with a status bar showing the real target of the hovered link. */
export function MessageBody({ className, html }: MessageBodyProps) {
  const tr = useTranslation();
  const text = useText();
  const link = useLinkTarget();
  return (
    <div className={$.join(className, Styles.messageBody)}>
      <div
        className={Styles.content}
        onMouseOver={link.handleMouseOver}
        onMouseLeave={link.handleMouseLeave}
        onClick={link.handleClick}
        onAuxClick={link.handleAuxClick}
        dangerouslySetInnerHTML={{ __html: text(html) }}
      />
      <div className={$.join(Styles.status, link.target ? Styles.link : undefined)}>
        {link.target ?? tr.hint}
      </div>
    </div>
  );
}
