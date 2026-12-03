/** The criteria of a strong password. */
export type PasswordCriterion =
  | "length"
  | "variety"
  | "no-personal-info"
  | "not-common"
  | "not-temporary";

export const PASSWORD_CRITERIA: PasswordCriterion[] = [
  "length",
  "variety",
  "no-personal-info",
  "not-common",
  "not-temporary",
];

/** Minimal length of a strong password. */
export const PASSWORD_MIN_LENGTH = 12;

/** Some of the most common passwords (and their bases), lowercase. */
const COMMON = [
  "123456",
  "password",
  "motdepasse",
  "passwort",
  "qwerty",
  "azerty",
  "admin",
  "welcome",
  "bienvenue",
  "willkommen",
  "benvenuto",
  "soleil",
  "iloveyou",
  "abc123",
  "111111",
  "000000",
  "letmein",
  "dragon",
  "monkey",
  "football",
  "sunshine",
  "princess",
  "master",
  "hallo",
  "ciao",
  "secret",
  "lemanis",
];

/** What is personal or obvious for Camille Dupont, at Lémanis, in 2026. */
const PERSONAL = ["camille", "dupont", "lemanis", "ergo", "lausanne", "2026"];

/**
 * Check a new password against the criteria of a strong password.
 * The password itself must never be stored: only the list returned here.
 * @param temporary The temporary password, that must not be reused.
 * @returns The criteria met.
 */
export function checkPassword(password: string, temporary: string): PasswordCriterion[] {
  const met: PasswordCriterion[] = [];
  const lower = simplify(password);
  if (password.length >= PASSWORD_MIN_LENGTH) met.push("length");

  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^a-zA-Z\d]/].filter((rx) => rx.test(password)).length;
  if (kinds >= 3) met.push("variety");
  if (!PERSONAL.some((word) => lower.includes(word))) met.push("no-personal-info");
  // A common password, maybe followed or preceded by digits and symbols ("Password123!").
  const core = lower.replace(/^[^a-z]+|[^a-z]+$/g, "");
  if (!COMMON.some((word) => core === word || lower === word)) met.push("not-common");
  if (simplify(temporary) !== lower) met.push("not-temporary");
  return met;
}

/** @returns `true` if all the criteria are met. */
export function isStrongPassword(met: PasswordCriterion[]): boolean {
  return PASSWORD_CRITERIA.every((criterion) => met.includes(criterion));
}

function simplify(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
