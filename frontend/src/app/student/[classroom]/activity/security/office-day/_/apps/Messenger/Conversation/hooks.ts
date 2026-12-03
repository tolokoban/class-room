import React from "react";

import { useRuntime, useText } from "../../../context";
import { markupToHtml } from "../../../engine/markup";

/** @returns The messages of the conversation with `contact`, and its handlers. */
export function useConversation(contact: string) {
  const runtime = useRuntime();
  const t = useText();
  const [input, setInput] = React.useState("");
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const world = runtime.result?.world;
  const lines = (world?.chats[contact] ?? []).map((line) => {
    const def = line.def ? runtime.chats.get(line.def) : undefined;
    return {
      ...line,
      html: def ? markupToHtml(t(def.text)) : undefined,
      actions: def?.actions,
    };
  });
  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines.length]);
  return {
    lines,
    input,
    setInput,
    scrollRef,
    blocked: Boolean(world?.blocked.includes(contact)),
    openLink: (url: string) => runtime.openLink(url),
    answer: (chat: string, action: string) => runtime.chatAction(contact, chat, action),
    block: () => runtime.blockContact(contact),
    handleSend(event: React.FormEvent) {
      event.preventDefault();
      runtime.sendChat(contact, input);
      setInput("");
    },
  };
}
