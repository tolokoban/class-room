/** Categories of personal data detected in a text. */
export type PersonalDataCategory =
  | "name"
  | "address"
  | "email"
  | "phone"
  | "avs"
  | "iban"
  | "birth-date"
  | "health";

/** Words about health, in the four languages (lowercase, without accents). */
const HEALTH_WORDS = [
  "hernie",
  "discale",
  "medical",
  "medecin",
  "maladie",
  "dos",
  "herniated",
  "disc",
  "doctor",
  "illness",
  "back pain",
  "bandscheibe",
  "arzt",
  "krankheit",
  "rucken",
  "ernia",
  "medico",
  "malattia",
  "schiena",
];

const PATTERNS: [PersonalDataCategory, RegExp][] = [
  ["avs", /\b756[.\s]?\d{4}[.\s]?\d{4}[.\s]?\d{2}\b/],
  ["iban", /\bCH\d{2}(?:\s?[\dA-Z]{4}){4}\s?[\dA-Z]\b/i],
  ["email", /[\w.+-]+@[\w-]+\.[\w.-]+/],
  ["phone", /(?:\+41|\b0)\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}\b/],
  ["birth-date", /\b\d{1,2}[./]\d{1,2}[./](?:19|20)\d{2}\b/],
  ["address", /\b\d{4}\s+[A-ZÀ-Ü][a-zà-ü]+/],
];

/**
 * Find the personal data in a text (a prompt sent to the AI assistant).
 * Only the categories are returned: the text itself must never be stored.
 * @param knownNames Names of the people of the scenario that count as personal data
 * (first names alone are not enough: give last names and full addresses' street names).
 * @returns The categories found, without duplicates, in a stable order.
 */
export function findPersonalData(text: string, knownNames: string[]): PersonalDataCategory[] {
  const found = new Set<PersonalDataCategory>();
  const simple = simplify(text);
  if (knownNames.some((name) => simple.includes(simplify(name)))) found.add("name");
  for (const [category, rx] of PATTERNS) {
    if (rx.test(text)) found.add(category);
  }
  if (HEALTH_WORDS.some((word) => new RegExp(`\\b${word}\\b`).test(simple))) found.add("health");
  const order: PersonalDataCategory[] = [
    "name",
    "address",
    "email",
    "phone",
    "avs",
    "iban",
    "birth-date",
    "health",
  ];
  return order.filter((category) => found.has(category));
}

function simplify(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
