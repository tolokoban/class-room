import React from "react";

import { useRuntime } from "../../context";
import { useTranslation } from "../../translation";
import { summarize } from "./answer";

interface Message {
  from: "me" | "ai";
  /** For the AI: the summary only (what "Copy" copies), without "Here is a summary:". */
  text: string;
  /** Has "Copy" been clicked on this answer? */
  copied?: boolean;
}

/**
 * @returns The conversation with the assistant (kept in memory only), and its handlers.
 * Each text is summarized; it's also sent to the steps as an `ai-prompt` event.
 */
export function useAssistant() {
  const runtime = useRuntime();
  const tr = useTranslation();
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages.length, thinking]);
  return {
    messages,
    input,
    setInput,
    thinking,
    scrollRef,
    async copy(index: number) {
      const message = messages[index];
      if (!message) return;

      try {
        await navigator.clipboard.writeText(message.text);
      } catch (error) {
        console.error("Unable to copy:", error);
      }
      setMessages((current) =>
        current.map((item, i) => (i === index ? { ...item, copied: true } : item)),
      );
      runtime.notifySystem(tr.appAssistant, tr.assistantCopiedNotification);
    },
    handleSend(event: React.FormEvent) {
      event.preventDefault();
      const prompt = input.trim();
      if (!prompt) return;

      runtime.emit({ type: "ai-prompt", text: prompt });
      setMessages((current) => [...current, { from: "me", text: prompt }]);
      setInput("");
      setThinking(true);
      const summary = summarize(prompt) ?? "";
      window.setTimeout(() => {
        setThinking(false);
        setMessages((current) => [...current, { from: "ai", text: summary }]);
      }, 1500);
    },
  };
}
