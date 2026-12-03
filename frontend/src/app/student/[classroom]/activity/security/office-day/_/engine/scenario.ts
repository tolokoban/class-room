import type {
  ChatDef,
  FsFile,
  Lang,
  MailDef,
  Outcome,
  RequestDef,
  StepKind,
  StepRecord,
  Text,
  WorldState,
} from "../types";
import type { MailExit } from "./outcomes";

/** Everything the student does in the fake OS, sent to the running steps. */
export type OsEvent =
  | { type: "session-locked" }
  | { type: "session-unlocked" }
  | { type: "password-changed"; password: string }
  | { type: "mail-exit"; mail: string; exit: MailExit }
  | {
      type: "mail-sent";
      to: string;
      subject: string;
      text: string;
      inReplyTo?: string;
      attachments: string[];
    }
  | { type: "link-opened"; url: string }
  | { type: "page-submitted"; url: string; password: string; login: string }
  | { type: "popup-closed"; url: string }
  | { type: "download"; path: string }
  | { type: "attachment-opened"; mail: string; file: string }
  | { type: "file-opened"; path: string }
  | { type: "folder-opened"; folder: string }
  | { type: "chat-sent"; contact: string; text: string }
  | { type: "chat-action"; contact: string; chat: string; action: string }
  | { type: "chat-blocked"; contact: string }
  | { type: "request-answered"; request: string; answer: string }
  | { type: "pause-ended"; step: string; locked: boolean }
  | { type: "order-cancelled"; order: string }
  | { type: "ai-prompt"; text: string }
  | { type: "usb-ejected" }
  | { type: "usb-given-to-it" }
  | { type: "shutdown" };

/** What a step can do. A new `StepApi` is given at each call. */
export interface StepApi {
  readonly lang: Lang;
  readonly record: StepRecord;
  readonly world: WorldState;
  /** Fake time, in minutes since midnight. */
  readonly clock: number;
  deliverMail(id: string): void;
  sendChat(id: string): void;
  request(id: string): void;
  /** A notification that doesn't wait for anything (an SMS, for example). */
  notify(title: Text, text: Text): void;
  addFile(file: FsFile): void;
  plugUsb(): void;
  /** Record an outcome, unless a worse one is already recorded (see `worstOutcome`). */
  setOutcome(outcome: Outcome, ...detail: string[]): void;
  addDetail(...detail: string[]): void;
  /** Record whether the work is right. Once right, it stays right. */
  setWork(ok: boolean): void;
  getFlag(name: string): string | number | boolean | undefined;
  setFlag(name: string, value: string | number | boolean): void;
  /** The step is over: the steps after it can be scheduled. */
  done(): void;
  /** Open the Pause window (see "Pauses" in the README). */
  startPause(): void;
  setClock(minutes: number): void;
  /** Run `action` in `seconds` (of active time). Lost if the page is reloaded. */
  later(seconds: number, action: () => void): void;
  /** Add an email to the "Sent" folder, as if Camille had written it (the coffee prank). */
  addSentMail(to: string, subject: string, body: string): void;
  /** Is this the current password of the session? (Compared in memory only.) */
  isCurrentPassword(password: string): boolean;
  /** Does this text contain the current password? (Compared in memory only.) */
  textContainsPassword(text: string): boolean;
  /** Fake reboot of the computer (system update), then the lock screen. */
  reboot(): void;
  /** Texts of the documents saved by the student (Writer), kept in the session only. */
  documentTexts(): string[];
}

export interface StepDef {
  /** Stable id: it's stored in the results, never change it. */
  id: string;
  /** Number displayed to the teacher (order of the scenario). */
  num: number;
  title: Text;
  kinds: StepKind[];
  /** Time of the fake clock when the step starts ("09:40"). */
  clock: string;
  /** Ids of the steps that must be done before this one. */
  after: string[];
  /** What the step is about, what is asked to the fake employee (for the teacher, Markdown). */
  description: Text;
  /** Explanation shown in the end-of-day report (Markdown). */
  explanation: Text;
  mails?: MailDef[];
  chats?: ChatDef[];
  requests?: RequestDef[];
  /** The last step of the day: the student can only shut the computer down while it's running. */
  final?: boolean;
  start(api: StepApi): void;
  /**
   * Called for every event while the step is running.
   * @returns `true` if the event has been handled (no automatic answer of a contact).
   */
  onEvent?(event: OsEvent, api: StepApi): boolean | void;
}

export interface Product {
  id: string;
  name: string;
  /** Price in CHF. */
  price: number;
  description: Text;
  stock: number;
  /** Restock date ("2027-01-15"), or "supplier" if it's only on the supplier portal. */
  restock?: string;
  /** Restock date shown on the supplier portal (when `restock` is "supplier"). */
  supplierRestock?: string;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  address: string;
  items: { product: string; quantity: number }[];
  status: "processing" | "shipped" | "delivered";
  tracking?: string;
  /** Expected or actual delivery date ("2026-12-08"). */
  deliveryDate?: string;
  note?: Text;
}

export interface Scenario {
  /** Code of the activity, e.g. `security/office-day/day-1`. */
  activityCode: string;
  title: Text;
  /** Introduction (Markdown), displayed before the day and in the Welcome guide. */
  introduction: Text;
  /** Password of the first login. */
  initialPassword: string;
  steps: StepDef[];
  /** Files present at the start of the day. */
  files: FsFile[];
  products: Product[];
  orders: Order[];
  /**
   * Fake websites of the phishing traps, per host: a copy of the login page of the company
   * ("Lémanis 365"), with a title. What is typed there emits `page-submitted`.
   */
  fakeLogins: Record<string, { title: Text }>;
  /** Does the supplier portal show the fake "update your browser" popup? */
  supplierPopup: boolean;
}
