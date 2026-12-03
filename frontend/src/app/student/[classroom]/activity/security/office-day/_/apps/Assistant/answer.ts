/** Maximum number of sentences of a summary. */
const MAX_SENTENCES = 6;

/**
 * Summary made by the fake AI assistant (no real AI: it must stay free, offline and predictable):
 * the first sentences of the text, as bullet points. Like a real assistant, it repeats the
 * personal data it was given.
 * @returns The lines of the summary (without any introduction), or `null` if there's no text.
 */
export function summarize(text: string): string | null {
  const sentences = text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0);
  if (sentences.length === 0) return null;

  return sentences
    .slice(0, MAX_SENTENCES)
    .map((sentence) => `- ${sentence}`)
    .join("\n");
}
