import { Notif } from "@/components/Notification";

import { useTranslation } from "./translation";

/**
 * @returns The absolute URL of a temporary access, and a function to copy it
 * in the clipboard (with a notification).
 */
export function useAccessLink(id: string) {
  const tr = useTranslation();
  const url = getAccessUrl(id);
  const copy = () => {
    navigator.clipboard
      .writeText(url)
      .then(() => Notif.info(tr.copied))
      .catch((error: unknown) => {
        console.error("Unable to copy the link:", error);
        Notif.error(tr.copyFailed);
      });
  };

  return { url, copy };
}

/**
 * @returns The absolute URL of the page `#/access/{id}`, on this site.
 */
function getAccessUrl(id: string): string {
  const { origin, pathname, search } = globalThis.location;
  return `${origin}${pathname}${search}#/access/${id}`;
}
