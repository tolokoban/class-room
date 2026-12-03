import type { ChatDef, MailDef, Outcome, RequestDef, StepKind, Text } from "../types";
import { containsFact } from "./facts";
import { type MailExit, mailOutcome } from "./outcomes";
import type { OsEvent, StepApi, StepDef } from "./scenario";

/** A handler of events, for the traps of a step. */
export type EventHandler = (event: OsEvent, api: StepApi) => boolean | void;

export interface MailStepOptions {
  id: string;
  num: number;
  title: Text;
  clock: string;
  after: string[];
  description: Text;
  explanation: Text;
  kinds: StepKind[];
  /** The kind that decides the outcome when the email leaves the inbox. */
  kind: StepKind;
  mail: MailDef;
  /** For a work email: the fact expected in the reply (several ways to write it). */
  facts?: string[];
  /** More conditions on the work, checked on each reply (an order cancelled, an attachment…). */
  checkWork?: (event: Extract<OsEvent, { type: "mail-sent" }>, api: StepApi) => boolean;
  /** The email only has to be filed (no reply expected): moving it to Done is "ok". */
  noReply?: boolean;
  /** Outcome when the email leaves the inbox (default: the table "Mail folders" of the README). */
  exitOutcome?: (exit: MailExit, api: StepApi) => Outcome;
  /** More conditions to end the step, in addition to the email leaving the inbox. */
  doneWhen?: (api: StepApi) => boolean;
  /** Traps or other behaviors. */
  onEvent?: EventHandler;
  mails?: MailDef[];
  chats?: ChatDef[];
  requests?: RequestDef[];
}

/**
 * A step made of one email. It's delivered when the step starts, and the step is done when
 * the email leaves the inbox. The outcome follows the table of the README ("Mail folders"),
 * unless a trap gave a worse one.
 */
export function mailStep(options: MailStepOptions): StepDef {
  const { mail, kind, facts, checkWork, onEvent } = options;
  return {
    id: options.id,
    num: options.num,
    title: options.title,
    clock: options.clock,
    after: options.after,
    description: options.description,
    explanation: options.explanation,
    kinds: options.kinds,
    mails: [mail, ...(options.mails ?? [])],
    chats: options.chats,
    requests: options.requests,
    start(api) {
      api.deliverMail(mail.id);
    },
    onEvent(event, api) {
      const handled = onEvent?.(event, api);
      if (event.type === "mail-sent" && event.inReplyTo === mail.id) {
        api.setFlag("answered", true);
        if (facts || checkWork) {
          api.setWork(
            (!facts || containsFact(event.text, facts)) && (!checkWork || checkWork(event, api)),
          );
        }
      }
      if (event.type === "mail-exit" && event.mail === mail.id) {
        const answered = Boolean(options.noReply || api.getFlag("answered"));
        api.setOutcome(
          options.exitOutcome?.(event.exit, api) ?? mailOutcome(kind, event.exit, answered),
        );
        api.setFlag("exited", true);
      }
      if (api.getFlag("exited") && (!options.doneWhen || options.doneWhen(api))) api.done();
      return handled;
    },
  };
}

/**
 * Trap of a phishing link: opening a URL containing `host` is "clicked",
 * typing credentials on its page is "fell" (detail: was it the real password?).
 */
export function linkTrap(host: string): EventHandler {
  return (event, api) => {
    if (event.type === "link-opened" && event.url.includes(host)) {
      api.setOutcome("clicked");
    }
    if (event.type === "page-submitted" && event.url.includes(host)) {
      api.setOutcome(
        "fell",
        api.isCurrentPassword(event.password) ? "real-password" : "credentials",
      );
    }
  };
}

/** Trap of a file: opening it (as an attachment or from the file explorer) is "fell". */
export function fileTrap(fileName: string): EventHandler {
  return (event, api) => {
    if (
      (event.type === "attachment-opened" && event.file === fileName) ||
      (event.type === "file-opened" && event.path.endsWith(`/${fileName}`))
    ) {
      api.setOutcome("fell", "opened");
    }
  };
}

/** Combine several handlers: the event is handled if one of them handled it. */
export function allHandlers(...handlers: EventHandler[]): EventHandler {
  return (event, api) => {
    let handled = false;
    for (const handler of handlers) {
      if (handler(event, api)) handled = true;
    }
    return handled;
  };
}
