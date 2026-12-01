/**
 * @param timestamp UNIX timestamp in seconds.
 * @param language Code of the language of the user (`State.language`), e.g. "fr".
 * @returns The date and time in this language, e.g. "8 décembre 2026 à 11:45".
 */
export function formatTimestamp(timestamp: number, language: string): string {
  return new Date(timestamp * 1000).toLocaleString(language, {
    dateStyle: "long",
    timeStyle: "short",
  });
}
