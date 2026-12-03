import { Theme } from "@tolokoban/ui";

import { useText } from "../../context";
import type { OsWindow } from "../../engine/runtime";
import { Conversation } from "./Conversation";
import { useMessenger } from "./hooks";

import App from "../app.module.css";
import Styles from "./MessengerApp.module.css";

const $ = Theme.classNames;

export interface MessengerAppProps {
  className?: string;
  win: OsWindow;
}

/**
 * The messaging app: the contacts (a dot on those waiting for an answer) and a conversation.
 */
export function MessengerApp({ className, win }: MessengerAppProps) {
  const t = useText();
  const m = useMessenger(win);

  return (
    <div className={$.join(className, App.app, Styles.messengerApp)}>
      <ul className={App.list}>
        {m.contacts.map((contact) => (
          <li key={contact.id}>
            <button
              type="button"
              className={$.join(contact.id === m.selected && App.selected)}
              onClick={() => m.setSelected(contact.id)}
            >
              <strong>
                {contact.name} {m.isPending(contact.id) && <span className={Styles.dot} />}
              </strong>
              <small>{t(contact.role)}</small>
            </button>
          </li>
        ))}
      </ul>
      {m.selected ? <Conversation contact={m.selected} /> : <div />}
    </div>
  );
}
