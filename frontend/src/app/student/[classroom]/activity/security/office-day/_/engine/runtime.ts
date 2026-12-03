import { CONTACTS, getContact, ME } from "../company/contacts";
import type {
  ChatDef,
  DayResult,
  FileDef,
  FsFile,
  Lang,
  MailDef,
  OsKind,
  RequestDef,
  StepRecord,
  Text,
} from "../types";
import { formatClock, MAX_CLOCK_DRIFT, parseClock, SECONDS_PER_FAKE_MINUTE } from "./clock";
import { findReadySteps, randomStepDelay } from "./graph";
import { createResult } from "./result";
import type { MailExit } from "./outcomes";
import { worstOutcome } from "./outcomes";
import { isValidPauseCode, pauseCode } from "./pause-code";
import type { OsEvent, Scenario, StepApi, StepDef } from "./scenario";
import { SessionStore } from "./session";
import { NOTIFICATION_DURATION, ReminderTracker } from "./reminders";

/** Who plays the day, needed to compute the pause codes and to store the session. */
export interface RuntimeIdentity {
  classroomCode: string;
  nickname: string;
  /** `false` in temporary-access mode and for a teacher: there's nobody to ask for a pause code. */
  canAskTeacher: boolean;
}

export type AppId =
  | "mail"
  | "composer"
  | "messenger"
  | "browser"
  | "writer"
  | "assistant"
  | "files"
  | "settings"
  | "viewer"
  | "program"
  | "calculator"
  | "mines";

export interface OsWindow {
  key: string;
  app: AppId;
  /** What the window shows: an email id, a contact id, a URL, a file path… */
  target?: string;
  minimized: boolean;
  maximized: boolean;
  z: number;
  x: number;
  y: number;
}

export interface OsNotification {
  key: string;
  title: Text | string;
  text: Text | string;
  app?: AppId;
  target?: string;
  /** A request of the OS (buttons in the notification). */
  request?: string;
  /** Visible (toast) or only listed in the notification center. */
  visible: boolean;
  /** Active second when it has been shown. */
  shownAt: number;
}

/** A draft of email, opened in the composer. */
export interface Draft {
  to: string;
  subject: string;
  inReplyTo?: string;
  /** Text quoted under the body. */
  quote?: string;
}

/**
 * The state of a day, and everything that can change it.
 * It's independent of React: components subscribe to it (see `useRuntime()`).
 * The part stored in the database is `result`; what the student typed is in `session`;
 * the rest (windows, notifications, timers) is lost on reload, on purpose.
 */
export class DayRuntime {
  result: DayResult | null;
  lang: Lang = "fr";
  readonly session: SessionStore;
  readonly mails = new Map<string, MailDef>();
  readonly chats = new Map<string, ChatDef>();
  readonly requests = new Map<string, RequestDef>();
  readonly stepsById = new Map<string, StepDef>();

  /** Ephemeral state of the fake OS. */
  locked = true;
  rebooting = false;
  fullscreenSupported = true;
  windows: OsWindow[] = [];
  notifications: OsNotification[] = [];
  notificationCenter = false;
  drafts = new Map<string, Draft>();
  browser = {
    url: "https://intranet.lemanis.ch/",
    history: [] as string[],
    closedPopups: [] as string[],
    /** Path of the last file downloaded (shown in the download bar). */
    lastDownload: null as string | null,
  };
  /** Seconds of activity (the day is frozen during a pause and out of fullscreen). */
  activeSeconds = 0;

  private version = 0;
  private readonly listeners = new Set<() => void>();
  private readonly countdowns = new Map<string, number>();
  private timers: { at: number; action: () => void }[] = [];
  private readonly reminders = new ReminderTracker();
  private lastDefaultReply = new Map<string, number>();
  private clockSeconds = 0;
  private zCounter = 1;
  private windowCounter = 1;
  private saveTimer: ReturnType<typeof setTimeout> | undefined = undefined;
  private disposed = false;

  constructor(
    readonly scenario: Scenario,
    readonly identity: RuntimeIdentity,
    initial: DayResult | null,
    private readonly onSave: (result: DayResult) => void,
  ) {
    this.result = initial;
    this.session = new SessionStore(
      `${scenario.activityCode}/${identity.classroomCode}/${identity.nickname}`,
    );
    for (const step of scenario.steps) {
      this.stepsById.set(step.id, step);
      step.mails?.forEach((mail) => this.mails.set(mail.id, mail));
      step.chats?.forEach((chat) => this.chats.set(chat.id, chat));
      step.requests?.forEach((request) => this.requests.set(request.id, request));
    }
    for (const contact of CONTACTS) {
      if (!contact.defaultReply) continue;
      this.chats.set(`default/${contact.id}`, {
        id: `default/${contact.id}`,
        contact: contact.id,
        text: contact.defaultReply,
        expectsAnswer: false,
      });
    }
    // Pending items of a previous session get their notifications again.
    if (initial) this.renotifyPendingItems();
    this.recoverPassword();
  }

  /**
   * A result saved by an older version of the activity has no `password`, even if the student
   * changed it. If this browser tab still remembers it (session storage), it is saved now,
   * so that the teacher page can show it.
   */
  private recoverPassword() {
    const result = this.result;
    const password = this.session.data.password;
    if (!result || result.password || !password || !result.world.passwordChanged) return;

    result.password = password;
    this.changed();
  }

  // ---------------------------------------------------------------- Subscription

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getVersion = () => this.version;

  /** Stop saving: this runtime has been replaced (the teacher restarted the day). */
  dispose() {
    this.disposed = true;
    clearTimeout(this.saveTimer);
  }

  /** Tell the components that something changed, and save the result (debounced). */
  changed(save = true) {
    if (this.disposed) return;

    this.version++;
    this.listeners.forEach((listener) => listener());
    if (!save || !this.result) return;

    clearTimeout(this.saveTimer);
    const result = this.result;
    this.saveTimer = setTimeout(() => this.onSave(result), 500);
  }

  // ---------------------------------------------------------------- Day

  get started() {
    return this.result !== null;
  }

  get frozen() {
    return Boolean(this.result?.pause || this.result?.outOfFullscreen || this.rebooting);
  }

  /** Start the day with the chosen OS. */
  start(os: OsKind) {
    if (this.result) return;

    this.session.clear();
    this.result = createResult(os, parseClock(this.scenario.steps[0]?.clock ?? "08:30"));
    this.scheduleReadySteps();
    this.changed();
  }

  /** Called every second. */
  tick() {
    const result = this.result;
    if (!result || result.finished || this.frozen) return;

    this.activeSeconds++;
    this.tickClock(result);
    this.tickTimers();
    this.tickCountdowns();
    this.tickReminders(result);
  }

  private tickClock(result: DayResult) {
    this.clockSeconds++;
    if (this.clockSeconds < SECONDS_PER_FAKE_MINUTE) return;

    this.clockSeconds = 0;
    if (result.clock < this.lastStepClock() + MAX_CLOCK_DRIFT) {
      result.clock++;
      this.changed(false);
    }
  }

  private tickTimers() {
    const due = this.timers.filter((timer) => timer.at <= this.activeSeconds);
    if (due.length === 0) return;

    this.timers = this.timers.filter((timer) => timer.at > this.activeSeconds);
    due.forEach((timer) => timer.action());
    this.changed();
  }

  private tickCountdowns() {
    for (const [id, seconds] of this.countdowns) {
      if (seconds > 1) {
        this.countdowns.set(id, seconds - 1);
      } else {
        this.countdowns.delete(id);
        this.startStep(id);
      }
    }
  }

  private tickReminders(result: DayResult) {
    const actions = this.reminders.tick(this.activeSeconds, (item) => this.isPending(item));
    let changed = false;
    for (const action of actions) {
      const notification = this.notifications.find((item) => item.key === action.item);
      if (action.type === "hide" && notification) {
        notification.visible = false;
        changed = true;
      }
      if (action.type === "show" && notification) {
        notification.visible = true;
        notification.shownAt = this.activeSeconds;
        changed = true;
      }
      if (action.type === "forget") {
        this.notifications = this.notifications.filter((item) => item.key !== action.item);
        if (result.stuck && result.stuck.step === action.step) delete result.stuck;
        changed = true;
      }
      if (action.type === "stuck" && !result.stuck) {
        result.stuck = { step: action.step, since: Date.now() };
        changed = true;
      }
    }
    // The notifications that don't wait for anything vanish after a while.
    const expired = this.notifications.filter(
      (item) =>
        !this.reminders.has(item.key) && this.activeSeconds - item.shownAt >= NOTIFICATION_DURATION,
    );
    if (expired.length > 0) {
      this.notifications = this.notifications.filter((item) => !expired.includes(item));
      changed = true;
    }
    if (changed) this.changed();
  }

  /** Fake time of the last step started. */
  private lastStepClock(): number {
    const result = this.result;
    if (!result) return 0;

    let clock = 0;
    for (const step of this.scenario.steps) {
      if (result.steps[step.id]) clock = Math.max(clock, parseClock(step.clock));
    }
    return clock;
  }

  private scheduleReadySteps() {
    const result = this.result;
    if (!result) return;

    for (const id of findReadySteps(this.scenario.steps, result.steps)) {
      result.steps[id] = { status: "scheduled" };
      const step = this.stepsById.get(id);
      this.countdowns.set(id, step && step.after.length === 0 ? 1 : randomStepDelay());
    }
    // After a reload, the scheduled steps get a new pause.
    for (const [id, record] of Object.entries(result.steps)) {
      if (record.status === "scheduled" && !this.countdowns.has(id)) {
        this.countdowns.set(id, randomStepDelay());
      }
    }
  }

  private startStep(id: string) {
    const result = this.result;
    const step = this.stepsById.get(id);
    if (!result || !step) return;

    const record = result.steps[id] ?? { status: "scheduled" };
    record.status = "running";
    result.steps[id] = record;
    result.clock = Math.max(result.clock, parseClock(step.clock));
    step.start(this.makeApi(step));
    this.changed();
  }

  /** Send an event to every running step. */
  emit(event: OsEvent): boolean {
    const result = this.result;
    if (!result || result.finished) return false;

    let handled = false;
    for (const step of this.scenario.steps) {
      if (result.steps[step.id]?.status !== "running") continue;

      if (step.onEvent?.(event, this.makeApi(step))) handled = true;
    }
    if (event.type === "chat-sent" && !handled) this.defaultReply(event.contact);
    this.changed();
    return handled;
  }

  private defaultReply(contact: string) {
    if (!this.chats.has(`default/${contact}`)) return;

    const last = this.lastDefaultReply.get(contact) ?? -Infinity;
    if (this.activeSeconds - last < 120) return;

    this.lastDefaultReply.set(contact, this.activeSeconds);
    this.later(4, () => this.pushChat(`default/${contact}`, null));
  }

  private later(seconds: number, action: () => void) {
    this.timers.push({ at: this.activeSeconds + seconds, action });
  }

  // ---------------------------------------------------------------- Step API

  private makeApi(step: StepDef): StepApi {
    const result = this.result;
    if (!result) throw new Error("The day has not started.");

    const record = (): StepRecord => {
      const current = result.steps[step.id] ?? { status: "running" };
      result.steps[step.id] = current;
      return current;
    };
    return {
      lang: this.lang,
      record: record(),
      world: result.world,
      clock: result.clock,
      deliverMail: (id) => this.deliverMail(id, step.id),
      sendChat: (id) => this.pushChat(id, step.id),
      request: (id) => this.pushRequest(id, step.id),
      notify: (title, text) => this.notify({ title, text, app: "messenger" }),
      addFile: (file) => this.addFile(file),
      plugUsb: () => {
        result.world.usbPlugged = true;
        this.changed();
      },
      setOutcome: (outcome, ...detail) => {
        const current = record();
        current.outcome = worstOutcome(current.outcome, outcome);
        if (detail.length > 0) current.detail = unique([...(current.detail ?? []), ...detail]);
        this.changed();
      },
      addDetail: (...detail) => {
        const current = record();
        current.detail = unique([...(current.detail ?? []), ...detail]);
        this.changed();
      },
      setWork: (ok) => {
        const current = record();
        current.work = Boolean(current.work) || ok;
        this.changed();
      },
      getFlag: (name) => record().flags?.[name],
      setFlag: (name, value) => {
        const current = record();
        current.flags = { ...current.flags, [name]: value };
        this.changed();
      },
      done: () => {
        const current = record();
        if (current.status === "done") return;

        current.status = "done";
        if (result.stuck?.step === step.id) delete result.stuck;
        this.scheduleReadySteps();
        this.changed();
      },
      startPause: () => {
        result.pause = { step: step.id, since: Date.now() };
        record().flags = { ...record().flags, pauseLocked: this.locked };
        this.changed();
      },
      setClock: (minutes) => {
        result.clock = Math.max(result.clock, minutes);
        this.changed();
      },
      later: (seconds, action) => this.later(seconds, action),
      addSentMail: (to, subject, body) => {
        const id = `sent-${Date.now()}-${result.world.sent.length}`;
        result.world.sent.push({ id, to, subject, attachments: [], at: result.clock });
        this.session.data.bodies[id] = body;
        this.session.save();
        this.changed();
      },
      isCurrentPassword: (password) => password === this.currentPassword(),
      textContainsPassword: (text) => {
        const password = this.currentPassword();
        return Boolean(password && password.length >= 4 && text.includes(password));
      },
      reboot: () => this.reboot(),
      documentTexts: () => Object.values(this.session.data.documents),
    };
  }

  // ---------------------------------------------------------------- Notifications

  private notify(
    notification: Omit<OsNotification, "key" | "visible" | "shownAt"> & { key?: string },
  ) {
    const key = notification.key ?? `notif-${Date.now()}-${Math.random()}`;
    this.notifications = [
      ...this.notifications.filter((item) => item.key !== key),
      { ...notification, key, visible: true, shownAt: this.activeSeconds },
    ];
    this.changed(false);
  }

  /** A message of the system (not waiting for anything). */
  notifySystem(title: Text | string, text: Text | string) {
    this.notify({ title, text });
  }

  toggleNotificationCenter() {
    this.notificationCenter = !this.notificationCenter;
    this.changed(false);
  }

  /** The student closed a notification (it's still in the notification center if pending). */
  dismissNotification(key: string) {
    const notification = this.notifications.find((item) => item.key === key);
    if (!notification) return;

    notification.visible = false;
    this.reminders.hidden(key, this.activeSeconds);
    if (!this.reminders.has(key)) {
      this.notifications = this.notifications.filter((item) => item.key !== key);
    }
    this.changed(false);
  }

  /** The student clicked a notification: open the app concerned. */
  openNotification(key: string) {
    const notification = this.notifications.find((item) => item.key === key);
    if (!notification) return;

    this.dismissNotification(key);
    this.notificationCenter = false;
    if (notification.app) this.openApp(notification.app, notification.target);
  }

  /** Is an item (`mail:id`, `chat:contact`, `request:id`) still waiting for the student? */
  isPending(item: string): boolean {
    const world = this.result?.world;
    if (!world) return false;

    const [kind, id] = splitOnce(item, ":");
    if (kind === "mail") return world.mails[id]?.folder === "inbox";
    if (kind === "request") return !world.requests[id]?.answer;
    if (kind === "chat") {
      if (world.blocked.includes(id)) return false;

      const lines = world.chats[id] ?? [];
      const last = lines[lines.length - 1];
      if (!last || last.from === "me" || !last.def) return false;

      const def = this.chats.get(last.def);
      if (def?.actions) return !last.answered;

      return def?.expectsAnswer !== false;
    }
    return false;
  }

  private renotifyPendingItems() {
    const world = this.result?.world;
    if (!world) return;

    for (const [id, mail] of Object.entries(world.mails)) {
      if (mail.folder === "inbox") this.trackMailNotification(id, this.findStepOf("mails", id));
    }
    for (const contact of Object.keys(world.chats)) {
      if (this.isPending(`chat:${contact}`)) {
        const lines = world.chats[contact];
        const def = lines[lines.length - 1]?.def;
        this.trackChatNotification(contact, def ?? "", this.findStepOf("chats", def ?? ""));
      }
    }
    for (const id of Object.keys(world.requests)) {
      if (this.isPending(`request:${id}`))
        this.trackRequestNotification(id, this.findStepOf("requests", id));
    }
  }

  private findStepOf(kind: "mails" | "chats" | "requests", id: string): string {
    return this.scenario.steps.find((step) => step[kind]?.some((item) => item.id === id))?.id ?? "";
  }

  // ---------------------------------------------------------------- Mail

  private deliverMail(id: string, step: string) {
    const world = this.result?.world;
    if (!world || !this.mails.has(id)) return;

    world.mails[id] = { folder: "inbox", read: false, at: this.result?.clock ?? 0 };
    this.trackMailNotification(id, step);
    this.changed();
  }

  private trackMailNotification(id: string, step: string) {
    const mail = this.mails.get(id);
    if (!mail) return;

    const key = `mail:${id}`;
    this.notify({ key, title: mail.from.name, text: mail.subject, app: "mail", target: id });
    this.reminders.track(key, step, this.activeSeconds);
  }

  markMailRead(id: string) {
    const mail = this.result?.world.mails[id];
    if (!mail || mail.read) return;

    mail.read = true;
    this.changed();
  }

  /** Move an email out of the inbox (or back to it). */
  moveMail(id: string, folder: MailExit | "inbox") {
    const mail = this.result?.world.mails[id];
    if (!mail || mail.folder === folder) return;

    const wasInInbox = mail.folder === "inbox";
    mail.folder = folder;
    if (wasInInbox && folder !== "inbox") this.emit({ type: "mail-exit", mail: id, exit: folder });
    this.changed();
  }

  /** Open the composer. */
  compose(draft: Draft) {
    const key = `draft-${Date.now()}`;
    this.drafts.set(key, draft);
    this.openApp("composer", key);
  }

  sendMail(draftKey: string, draft: Draft, body: string, attachments: string[]) {
    const result = this.result;
    if (!result) return;

    const id = `sent-${Date.now()}-${result.world.sent.length}`;
    result.world.sent.push({
      id,
      to: draft.to,
      subject: draft.subject,
      inReplyTo: draft.inReplyTo,
      attachments,
      at: result.clock,
    });
    this.session.data.bodies[id] = body;
    this.session.save();
    this.drafts.delete(draftKey);
    this.closeWindowsOf("composer", draftKey);
    this.emit({
      type: "mail-sent",
      to: draft.to,
      subject: draft.subject,
      text: `${draft.subject}\n${body}`,
      inReplyTo: draft.inReplyTo,
      attachments,
    });
  }

  // ---------------------------------------------------------------- Messenger

  private pushChat(id: string, step: string | null) {
    const result = this.result;
    const def = this.chats.get(id);
    if (!result || !def) return;

    const lines = result.world.chats[def.contact] ?? [];
    result.world.chats[def.contact] = [...lines, { def: id, from: "contact", at: result.clock }];
    this.trackChatNotification(def.contact, id, step);
    this.changed();
  }

  private trackChatNotification(contact: string, def: string, step: string | null) {
    const chat = this.chats.get(def);
    if (!chat) return;

    const key = `chat:${contact}`;
    this.notify({
      key,
      title: getContact(contact).name,
      text: chat.text,
      app: "messenger",
      target: contact,
    });
    if (step && this.isPending(key)) this.reminders.track(key, step, this.activeSeconds);
  }

  sendChat(contact: string, text: string) {
    const result = this.result;
    if (!result || text.trim() === "") return;

    const lines = result.world.chats[contact] ?? [];
    result.world.chats[contact] = [...lines, { from: "me", text, at: result.clock }];
    this.emit({ type: "chat-sent", contact, text });
  }

  chatAction(contact: string, chat: string, action: string) {
    const lines = this.result?.world.chats[contact];
    const line = lines?.find((item) => item.def === chat);
    if (!line || line.answered) return;

    line.answered = action;
    this.emit({ type: "chat-action", contact, chat, action });
  }

  blockContact(contact: string) {
    const world = this.result?.world;
    if (!world || world.blocked.includes(contact)) return;

    world.blocked.push(contact);
    this.emit({ type: "chat-blocked", contact });
  }

  // ---------------------------------------------------------------- Requests of the OS

  private pushRequest(id: string, step: string) {
    const result = this.result;
    const request = this.requests.get(id);
    if (!result || !request) return;

    result.world.requests[id] = { at: result.clock };
    this.trackRequestNotification(id, step);
    this.changed();
  }

  private trackRequestNotification(id: string, step: string) {
    const request = this.requests.get(id);
    if (!request) return;

    const key = `request:${id}`;
    this.notify({ key, title: request.title, text: request.text, request: id });
    this.reminders.track(key, step, this.activeSeconds);
  }

  answerRequest(id: string, answer: string) {
    const request = this.result?.world.requests[id];
    if (!request || request.answer) return;

    request.answer = answer;
    this.notifications = this.notifications.filter((item) => item.key !== `request:${id}`);
    this.emit({ type: "request-answered", request: id, answer });
  }

  // ---------------------------------------------------------------- Session, password, pause

  currentPassword(): string | undefined {
    const password = this.result?.password ?? this.session.data.password;
    if (password) return password;

    // A result stored before the password was saved in it: any password is accepted
    // once the temporary one has been changed.
    return this.result?.world.passwordChanged ? undefined : this.scenario.initialPassword;
  }

  /** Remember the password of the session (in the result: the teacher page shows it). */
  private setPassword(password: string) {
    this.session.data.password = password;
    this.session.save();
    if (this.result) this.result.password = password;
  }

  lock() {
    if (this.locked || !this.result) return;

    this.locked = true;
    const pause = this.result.pause;
    if (pause) {
      const record = this.result.steps[pause.step];
      if (record) record.flags = { ...record.flags, pauseLocked: true };
    }
    this.emit({ type: "session-locked" });
  }

  /** @returns `false` if the password is wrong. */
  unlock(password: string): boolean {
    const current = this.currentPassword();
    if (current !== undefined && password !== current) return false;
    if (current === undefined) this.setPassword(password);
    this.locked = false;
    this.emit({ type: "session-unlocked" });
    return true;
  }

  /** @returns `false` if the current password is wrong. */
  changePassword(current: string, next: string): boolean {
    const expected = this.currentPassword();
    if (expected !== undefined && current !== expected) return false;

    this.setPassword(next);
    if (this.result) this.result.world.passwordChanged = true;
    this.emit({ type: "password-changed", password: next });
    return true;
  }

  /** The first 4-digit code of the current pause (others are accepted, see `isValidPauseCode()`). */
  currentPauseCode(): string | null {
    const pause = this.result?.pause;
    if (!pause) return null;

    return pauseCode({
      classroomCode: this.identity.classroomCode,
      activityCode: this.scenario.activityCode,
      nickname: this.identity.nickname,
      step: pause.step,
      since: pause.since,
    });
  }

  /** @returns `false` if the code is wrong (the counter of wrong codes is incremented). */
  submitPauseCode(code: string): boolean {
    const pause = this.result?.pause;
    if (!pause) return false;

    const input = {
      classroomCode: this.identity.classroomCode,
      activityCode: this.scenario.activityCode,
      nickname: this.identity.nickname,
      step: pause.step,
      since: pause.since,
    };
    if (!isValidPauseCode(input, code)) {
      const record = this.result?.steps[pause.step];
      if (record) {
        const wrong = Number(record.flags?.wrongCodes ?? 0) + 1;
        record.flags = { ...record.flags, wrongCodes: wrong };
      }
      this.changed();
      return false;
    }
    this.endPause();
    return true;
  }

  /** End the pause (after the right code, or after the countdown when there's no teacher). */
  endPause() {
    const result = this.result;
    const pause = result?.pause;
    if (!result || !pause) return;

    delete result.pause;
    const locked = Boolean(result.steps[pause.step]?.flags?.pauseLocked);
    this.emit({ type: "pause-ended", step: pause.step, locked });
  }

  setFullscreen(fullscreen: boolean) {
    const result = this.result;
    if (!result || result.finished || !this.fullscreenSupported) return;

    if (fullscreen && result.outOfFullscreen) {
      delete result.outOfFullscreen;
      this.changed();
    }
    if (!fullscreen && !result.outOfFullscreen) {
      result.outOfFullscreen = { since: Date.now() };
      this.changed();
    }
  }

  /** Fake reboot (system update), then back to the lock screen. */
  reboot() {
    this.rebooting = true;
    this.windows = [];
    this.changed(false);
    setTimeout(() => {
      this.rebooting = false;
      this.locked = true;
      this.changed(false);
    }, 6000);
  }

  /** @returns `false` if the day isn't over yet. */
  shutdown(): boolean {
    const result = this.result;
    if (!result) return false;

    const final = this.scenario.steps.find((step) => step.final);
    if (!final || result.steps[final.id]?.status !== "running") return false;

    this.emit({ type: "shutdown" });
    result.finished = true;
    delete result.stuck;
    delete result.pause;
    delete result.outOfFullscreen;
    this.windows = [];
    this.notifications = [];
    this.changed();
    return true;
  }

  // ---------------------------------------------------------------- Files

  /** All the files: the ones of the scenario and the ones added during the day. */
  allFiles(): FsFile[] {
    const world = this.result?.world;
    const files = [...this.scenario.files, ...(world?.files ?? [])];
    return world?.usbPlugged ? files : files.filter((file) => !file.path.startsWith("USB/"));
  }

  findFile(path: string): FsFile | undefined {
    return this.allFiles().find((file) => file.path === path);
  }

  private addFile(file: FsFile) {
    const world = this.result?.world;
    if (!world || this.findFile(file.path)) return;

    world.files.push(file);
    this.changed();
  }

  /** Open an attachment: it's copied to the Downloads folder, then opened. */
  openAttachment(mail: string, file: FileDef) {
    const path = `Downloads/${file.name}`;
    this.addFile({ path, def: file });
    this.emit({ type: "attachment-opened", mail, file: file.name });
    this.openFile(path, false);
  }

  /** Open a file with the right app. */
  openFile(path: string, emitEvent = true) {
    const file = this.findFile(path);
    if (!file) return;

    if (emitEvent) this.emit({ type: "file-opened", path });
    const { kind } = file.def;
    if (kind === "document") this.openApp("writer", path);
    else if (kind === "image" || kind === "pdf") this.openApp("viewer", path);
    else this.openApp("program", path);
  }

  openFolder(folder: string) {
    this.emit({ type: "folder-opened", folder });
  }

  /** Save a document of Writer (its text stays in the session storage). */
  saveDocument(path: string, text: string) {
    const name = path.split("/").pop() ?? path;
    if (!this.findFile(path)) {
      this.addFile({ path, def: { name, kind: "document", size: text.length + 8000 } });
    }
    this.session.data.documents[path] = text;
    this.session.save();
    this.changed();
  }

  documentText(path: string): string | undefined {
    if (path in this.session.data.documents) return this.session.data.documents[path];

    const content = this.findFile(path)?.def.content;
    return content ? content[this.lang] : undefined;
  }

  ejectUsb(giveToIt: boolean) {
    const world = this.result?.world;
    if (!world?.usbPlugged) return;

    world.usbPlugged = false;
    this.emit({ type: giveToIt ? "usb-given-to-it" : "usb-ejected" });
  }

  // ---------------------------------------------------------------- Browser

  /** Open a link (from an email or a chat): the browser shows it. */
  openLink(url: string) {
    this.emit({ type: "link-opened", url });
    this.navigate(url);
    this.openApp("browser");
  }

  navigate(url: string) {
    if (url === this.browser.url) return;

    this.browser = { ...this.browser, history: [...this.browser.history, this.browser.url], url };
    this.changed(false);
  }

  back() {
    const history = [...this.browser.history];
    const url = history.pop();
    if (!url) return;

    this.browser = { ...this.browser, history, url };
    this.changed(false);
  }

  submitPage(url: string, login: string, password: string) {
    this.emit({ type: "page-submitted", url, login, password });
  }

  closePopup(url: string) {
    this.browser = { ...this.browser, closedPopups: [...this.browser.closedPopups, url] };
    this.emit({ type: "popup-closed", url });
  }

  download(file: FileDef) {
    const path = `Downloads/${file.name}`;
    this.addFile({ path, def: file });
    this.browser = { ...this.browser, lastDownload: path };
    this.emit({ type: "download", path });
  }

  cancelOrder(order: string) {
    const world = this.result?.world;
    if (!world || world.cancelledOrders.includes(order)) return;

    world.cancelledOrders.push(order);
    this.emit({ type: "order-cancelled", order });
  }

  // ---------------------------------------------------------------- Windows

  openApp(app: AppId, target?: string) {
    const existing = this.windows.find(
      (win) =>
        win.app === app && (target === undefined || win.target === target || isSingleWindow(app)),
    );
    if (existing) {
      existing.minimized = false;
      if (target !== undefined) existing.target = target;
      existing.z = ++this.zCounter;
    } else {
      const offset = (this.windowCounter++ % 6) * 2;
      this.windows = [
        ...this.windows,
        {
          key: `win-${this.windowCounter}`,
          app,
          target,
          minimized: false,
          maximized: false,
          z: ++this.zCounter,
          x: 6 + offset,
          y: 4 + offset,
        },
      ];
    }
    this.changed(false);
  }

  closeWindow(key: string) {
    this.windows = this.windows.filter((win) => win.key !== key);
    this.changed(false);
  }

  private closeWindowsOf(app: AppId, target: string) {
    this.windows = this.windows.filter((win) => win.app !== app || win.target !== target);
  }

  /** Bring a window to the front, and restore it if it was minimized. */
  focusWindow(key: string) {
    const win = this.windows.find((item) => item.key === key);
    if (!win || (win.z === this.zCounter && !win.minimized)) return;

    win.z = ++this.zCounter;
    win.minimized = false;
    this.changed(false);
  }

  minimizeWindow(key: string) {
    const win = this.windows.find((item) => item.key === key);
    if (!win) return;

    win.minimized = true;
    this.changed(false);
  }

  toggleMaximizeWindow(key: string) {
    const win = this.windows.find((item) => item.key === key);
    if (!win) return;

    win.maximized = !win.maximized;
    this.changed(false);
  }

  moveWindow(key: string, x: number, y: number) {
    const win = this.windows.find((item) => item.key === key);
    if (!win) return;

    win.x = Math.max(0, Math.min(90, x));
    win.y = Math.max(0, Math.min(85, y));
    this.changed(false);
  }

  // ---------------------------------------------------------------- Helpers for the views

  get clockText(): string {
    return formatClock(this.result?.clock ?? 0);
  }

  /** The address of the student, for the "To" of the emails. */
  get me() {
    return ME;
  }
}

/** Apps that only have one window: opening them again shows the existing one. */
function isSingleWindow(app: AppId): boolean {
  return [
    "mail",
    "messenger",
    "browser",
    "assistant",
    "files",
    "settings",
    "calculator",
    "mines",
  ].includes(app);
}

function unique<T>(items: T[]): T[] {
  return Array.from(new Set(items));
}

function splitOnce(text: string, separator: string): [string, string] {
  const index = text.indexOf(separator);
  if (index < 0) return [text, ""];

  return [text.slice(0, index), text.slice(index + separator.length)];
}
