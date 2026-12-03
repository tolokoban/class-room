/**
 * Check that a reply contains a fact (a price, a tracking number, a date…).
 * Spaces, apostrophes, dots, commas and dashes are ignored, as well as the case,
 * so "CHF 1'234.50" contains "1234.50" and "1 234,50".
 * @param variants Several ways to write the fact: one is enough.
 */
export function containsFact(text: string, variants: string[]): boolean {
  const simple = simplify(text);
  return variants.some((variant) => simple.includes(simplify(variant)));
}

function simplify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[\s'’.,\-–]/g, "");
}
