import { useLangValue } from "@tolokoban/react-state";

import { EmailAddress, Lang, Text } from "../types";
import { useTranslation } from "./translation";

/**
 * @returns A function giving the version of a `Text` in the current language.
 * Plain strings are returned as they are. Falls back to French for an unknown language.
 */
export function useText(): (text: string | Text) => string {
  const lang = useLangValue();
  return (text) => (typeof text === "string" ? text : (text[lang as Lang] ?? text.fr));
}

/**
 * @returns A function formatting an address like an email client: `Name <address>`,
 * or just the address when there is no display name.
 */
export function useFormatAddress(): (address: EmailAddress) => string {
  const text = useText();
  return ({ name, address }) => (name ? `${text(name)} <${address}>` : address);
}

/**
 * @returns A function formatting an ISO date (like "2026-11-27T08:14")
 * with the conventions of the current language, in Swiss format.
 */
export function useFormatDate(): (isoDate: string) => string {
  const lang = useLangValue();
  return (isoDate) =>
    new Date(isoDate).toLocaleString(`${lang}-CH`, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
}

/**
 * @returns A function formatting a size in bytes in KB or MB (translated units).
 * Sizes are rounded: one decimal for MB, none for KB.
 */
export function useFormatSize(): (bytes: number) => string {
  const tr = useTranslation();
  const lang = useLangValue();
  return (bytes) => {
    const kb = bytes / 1024;
    if (kb < 1024) return `${Math.max(1, Math.round(kb))} ${tr.kiloBytes}`;

    const mb = (kb / 1024).toLocaleString(lang, { maximumFractionDigits: 1 });
    return `${mb} ${tr.megaBytes}`;
  };
}
