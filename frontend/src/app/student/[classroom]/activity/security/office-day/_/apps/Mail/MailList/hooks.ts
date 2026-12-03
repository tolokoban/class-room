import { useRuntime, useText } from "../../../context";
import type { VisibleFolder } from "../hooks";

export interface MailItem {
  id: string;
  /** Sender (or recipient, in the "Sent" folder). */
  from: string;
  subject: string;
  at: number;
  read: boolean;
}

/** @returns The emails of a folder, the most recent first. */
export function useMailItems(folder: VisibleFolder): MailItem[] {
  const runtime = useRuntime();
  const t = useText();
  const world = runtime.result?.world;
  const items: MailItem[] =
    folder === "sent"
      ? (world?.sent ?? []).map((mail) => ({
          id: mail.id,
          from: mail.to,
          subject: mail.subject,
          at: mail.at,
          read: true,
        }))
      : Object.entries(world?.mails ?? {})
          .filter(([, mail]) => mail.folder === folder)
          .map(([id, mail]) => {
            const def = runtime.mails.get(id);
            return {
              id,
              from: def?.from.name ?? "",
              subject: def ? t(def.subject) : "",
              at: mail.at,
              read: mail.read,
            };
          });
  return items.reverse();
}
