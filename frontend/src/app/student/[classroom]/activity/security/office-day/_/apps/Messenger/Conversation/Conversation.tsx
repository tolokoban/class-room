import { IconSend, IconWarning, Theme } from "@tolokoban/ui";

import { useText } from "../../../context";
import { getContact } from "../../../company/contacts";
import { useTranslation } from "../../../translation";
import { HtmlContent } from "../../HtmlContent";
import { useConversation } from "./hooks";

import App from "../../app.module.css";
import Styles from "./Conversation.module.css";

const $ = Theme.classNames;

export interface ConversationProps {
  className?: string;
  contact: string;
}

/**
 * A conversation with a contact: messages, buttons of the messages that ask for a choice,
 * field to answer, and "Block and report".
 */
export function Conversation({ className, contact }: ConversationProps) {
  const tr = useTranslation();
  const t = useText();
  const c = useConversation(contact);

  return (
    <div className={$.join(className, Styles.conversation)}>
      <div className={App.toolbar}>
        <strong className={Styles.name}>{getContact(contact).name}</strong>
        <button type="button" className={App.danger} disabled={c.blocked} onClick={c.block}>
          <IconWarning /> {c.blocked ? tr.chatBlocked : tr.chatBlock}
        </button>
      </div>
      <div className={Styles.lines} ref={c.scrollRef}>
        {c.lines.map((line, index) => (
          <div key={index} className={line.from === "me" ? Styles.me : Styles.them}>
            {line.html ? <HtmlContent html={line.html} onLink={c.openLink} /> : <p>{line.text}</p>}
            {line.actions && (
              <footer>
                {line.actions.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    disabled={Boolean(line.answered)}
                    onClick={() => c.answer(line.def ?? "", action.id)}
                  >
                    {t(action.label)}
                  </button>
                ))}
              </footer>
            )}
          </div>
        ))}
      </div>
      <form onSubmit={c.handleSend}>
        <input
          value={c.input}
          disabled={c.blocked}
          placeholder={tr.chatPlaceholder}
          onChange={(event) => c.setInput(event.target.value)}
        />
        <button
          type="submit"
          aria-label={tr.chatSend}
          disabled={c.blocked || c.input.trim() === ""}
        >
          <IconSend />
        </button>
      </form>
    </div>
  );
}
