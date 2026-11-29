/** The four languages supported by the application. */
export type Lang = "fr" | "en" | "de" | "it";

/** A text translated in the four supported languages. */
export type Text = Record<Lang, string>;

/** A sender or recipient of an email. */
export interface EmailAddress {
  /** Display name, as chosen by the sender (it can be anything: it proves nothing). */
  name?: string | Text;
  /** The real address. */
  address: string;
}

export interface EmailAttachment {
  /** Full file name, with all its extensions. */
  name: string | Text;
  /** Size in bytes. */
  size: number;
}

/** Kinds of attacks illustrated by the dangerous emails. */
export type AttackKind =
  | "phishing"
  | "spear-phishing"
  | "ceo-fraud"
  | "trojan"
  | "ransomware"
  | "macro-virus"
  | "spyware"
  | "advance-fee-scam"
  | "sextortion"
  | "account-takeover"
  | "quishing"
  | "tech-support-scam";

export interface FakeEmail {
  /** Unique id: it is the id of the quiz item, used to store the answers. Never change it. */
  id: string;
  /** `undefined` for harmless emails. */
  attack?: AttackKind;
  /** Situation of the student when the email arrives (Markdown). */
  context: Text;
  /** ISO date, like "2026-11-27T08:14". */
  date: string;
  from: EmailAddress;
  /** Only when it differs from `from`. */
  replyTo?: EmailAddress;
  to: EmailAddress[];
  cc?: EmailAddress[];
  bcc?: EmailAddress[];
  subject: Text;
  /** Body of the email, in HTML. Links are never followed: hovering them shows their real target. */
  html: Text;
  attachments?: EmailAttachment[];
  /** Why the email is dangerous or harmless (Markdown). Shown to the teacher with the answer. */
  explanation: Text;
}
