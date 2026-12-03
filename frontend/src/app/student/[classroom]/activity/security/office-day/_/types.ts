/** Languages of the application. French is the reference. */
export type Lang = "fr" | "en" | "de" | "it";

/** A text in the four languages. */
export type Text = Record<Lang, string>;

/** The fake operating systems the student can choose. */
export type OsKind = "windows" | "macos" | "cinnamon";

export const OS_KINDS: OsKind[] = ["windows", "macos", "cinnamon"];

/** Kind of a step: legitimate work, threat or junk (a step can mix work and threat). */
export type StepKind = "work" | "threat" | "junk";

/** What the student did with a step. */
export type Outcome =
  | "ok"
  | "fell"
  | "clicked"
  | "ignored"
  | "avoided"
  | "reported"
  | "false-positive"
  | "missed-junk"
  | "over-reported"
  | "missed";

/** Folders of the mail client. "reported" emails are hidden (sent to IT). */
export type MailFolder = "inbox" | "done" | "junk" | "sent" | "trash" | "reported";

export interface MailAddress {
  name: string;
  email: string;
}

/** How a file opens in the fake OS. */
export type FileKind = "image" | "pdf" | "document" | "program" | "archive" | "spreadsheet";

export interface FileDef {
  /** Full name, with all its extensions (e.g. `Facture_0423.pdf.exe`). */
  name: string;
  kind: FileKind;
  /** Size in bytes, only displayed. */
  size: number;
  /**
   * For a document: its text (opened in Writer).
   * For an image or a PDF: a description of what it shows.
   */
  content?: Text;
}

export interface MailDef {
  id: string;
  from: MailAddress;
  replyTo?: MailAddress;
  /** Default: Camille Dupont. */
  to?: MailAddress[];
  subject: Text;
  /**
   * Body, in a light markup: paragraphs separated by blank lines, links written `[label](href)`.
   * See `engine/markup.ts`.
   */
  body: Text;
  attachments?: FileDef[];
}

/** A message of a contact in Messenger. */
export interface ChatDef {
  id: string;
  /** Id of the contact (see `CONTACTS`). */
  contact: string;
  text: Text;
  /** Buttons displayed under the message. Clicking one emits `chat-action`. */
  actions?: { id: string; label: Text }[];
  /** Does this message wait for an answer? (Default: `true`.) */
  expectsAnswer?: boolean;
}

/** A request of the OS (MFA approval, update…), shown as a notification with buttons. */
export interface RequestDef {
  id: string;
  title: Text;
  text: Text;
  actions: { id: string; label: Text }[];
}

/** An entry of a Messenger conversation, as stored. */
export interface ChatLine {
  /** Id of the `ChatDef`, for the contact's messages. */
  def?: string;
  /** Text typed by the student. */
  text?: string;
  from: "me" | "contact";
  /** Minutes since midnight. */
  at: number;
  /** Id of the action clicked by the student, if any. */
  answered?: string;
}

export interface SentMail {
  id: string;
  to: string;
  subject: string;
  /** Id of the email this one answers. */
  inReplyTo?: string;
  attachments: string[];
  at: number;
}

/** A file of the fake file system. */
export interface FsFile {
  path: string;
  def: FileDef;
}

/** The state of the apps, stored with the result (except what the student typed, see `session.ts`). */
export interface WorldState {
  mails: Record<string, { folder: MailFolder; read: boolean; at: number }>;
  /** Defs of the delivered emails, kept by id (needed to rebuild the inbox). */
  sent: SentMail[];
  chats: Record<string, ChatLine[]>;
  blocked: string[];
  requests: Record<string, { answer?: string; at: number }>;
  /** Files added during the day (downloads, attachments saved, USB key…). */
  files: FsFile[];
  usbPlugged: boolean;
  /** Orders cancelled in the back-office. */
  cancelledOrders: string[];
  /** Has the temporary password been changed? (The password itself is never stored.) */
  passwordChanged: boolean;
}

export interface StepRecord {
  status: "scheduled" | "running" | "done";
  outcome?: Outcome;
  detail?: string[];
  /** For the work: was the fact in the reply right? */
  work?: boolean;
  /** Private data of the step. */
  flags?: Record<string, string | number | boolean>;
}

/** The result stored with `activity/result-set`, as JSON. */
export interface DayResult {
  version: 1;
  os: OsKind;
  finished: boolean;
  /** Fake time, in minutes since midnight. */
  clock: number;
  stuck?: { step: string; since: number };
  pause?: { step: string; since: number };
  /** The day is paused while the student is out of fullscreen (not reported to the teacher). */
  outOfFullscreen?: { since: number };
  /**
   * Current password of the session, once changed: the teacher page shows it, in case the
   * student forgets it. Undefined while it's still the temporary password of the scenario.
   */
  password?: string;
  steps: Record<string, StepRecord>;
  world: WorldState;
}
