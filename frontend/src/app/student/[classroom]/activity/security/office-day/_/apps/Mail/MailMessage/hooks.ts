import React from "react";

import { useRuntime, useText } from "../../../context";
import { markupToHtml } from "../../../engine/markup";
import type { MailExit } from "../../../engine/outcomes";
import { useTranslation } from "../../../translation";

/**
 * @returns The email `id`, and the handlers of its actions (reply, forward, move).
 */
export function useMailMessage(id: string | undefined, onLeave: () => void) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const t = useText();
  const [status, setStatus] = React.useState<string | null>(null);
  const def = id ? runtime.mails.get(id) : undefined;
  const state = id ? runtime.result?.world.mails[id] : undefined;
  const body = def ? t(def.body) : "";
  const quote = def ? `${def.from.name} <${def.from.email}>:\n${plainText(body)}` : "";
  return {
    def,
    state,
    status,
    setStatus,
    html: markupToHtml(body),
    to: (def?.to ?? [runtime.me]).map((item) => `${item.name} <${item.email}>`).join(", "),
    openLink: (url: string) => runtime.openLink(url),
    reply() {
      if (!def) return;

      runtime.compose({
        to: (def.replyTo ?? def.from).email,
        subject: `${tr.mailReplyPrefix} ${t(def.subject)}`,
        inReplyTo: def.id,
        quote,
      });
    },
    forward() {
      if (!def) return;

      runtime.compose({ to: "", subject: `${tr.mailForwardPrefix} ${t(def.subject)}`, quote });
    },
    move(folder: MailExit) {
      if (!def) return;

      runtime.moveMail(def.id, folder);
      onLeave();
    },
  };
}

/** @returns The text of the light markup, without the links' addresses. */
function plainText(markup: string): string {
  return markup.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "");
}
