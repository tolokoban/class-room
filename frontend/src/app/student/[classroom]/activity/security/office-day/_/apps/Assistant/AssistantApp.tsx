import { IconCopy, IconSend, Theme } from "@tolokoban/ui";

import { useTranslation } from "../../translation";
import { useAssistant } from "./hooks";

import App from "../app.module.css";
import Styles from "./AssistantApp.module.css";

const $ = Theme.classNames;

export interface AssistantAppProps {
  className?: string;
}

/**
 * The AI assistant: it summarizes the text it's given. Every text is checked for personal data
 * by the steps (only the categories found are recorded, never the text).
 */
export function AssistantApp({ className }: AssistantAppProps) {
  const tr = useTranslation();
  const a = useAssistant();

  return (
    <div className={$.join(className, App.app, Styles.assistantApp)}>
      <div className={Styles.messages} ref={a.scrollRef}>
        <p className={Styles.ai}>{tr.assistantHello}</p>
        {a.messages.map((message, index) => (
          <div key={index} className={message.from === "me" ? Styles.me : Styles.ai}>
            {message.from === "ai" && <p>{tr.assistantSummary}</p>}
            <pre>{message.text}</pre>
            {message.from === "ai" && (
              <button
                type="button"
                className={$.join(message.copied && Styles.copied)}
                onClick={() => void a.copy(index)}
              >
                <IconCopy /> {message.copied ? tr.assistantCopied : tr.assistantCopy}
              </button>
            )}
          </div>
        ))}
        {a.thinking && <p className={Styles.ai}>…</p>}
      </div>
      <form onSubmit={a.handleSend}>
        <textarea
          value={a.input}
          placeholder={tr.assistantPlaceholder}
          onChange={(event) => a.setInput(event.target.value)}
        />
        <button
          type="submit"
          aria-label={tr.chatSend}
          disabled={a.input.trim() === "" || a.thinking}
        >
          <IconSend />
        </button>
      </form>
    </div>
  );
}
