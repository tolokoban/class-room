/** Seconds a notification stays visible. */
export const NOTIFICATION_DURATION = 10;

/** Seconds after a notification disappeared before it's shown again. */
export const REMINDER_DELAY = 60;

export type ReminderAction =
  | { type: "hide"; item: string; step: string }
  | { type: "show"; item: string; step: string }
  | { type: "forget"; item: string; step: string }
  | { type: "stuck"; item: string; step: string };

interface TrackedItem {
  step: string;
  shownAt: number;
  hiddenAt?: number;
  reminders: number;
  stuck: boolean;
}

/**
 * Rules of the notifications of the items waiting for the student (an email in the inbox,
 * an unanswered message, a request of the OS):
 * - a notification disappears after `NOTIFICATION_DURATION` seconds, or when it's closed;
 * - `REMINDER_DELAY` seconds after it disappeared, it's shown again (a reminder), and so on;
 * - `REMINDER_DELAY` seconds after the first reminder disappeared, the student is stuck.
 * Times are in seconds of activity (frozen during the pauses).
 */
export class ReminderTracker {
  private readonly items = new Map<string, TrackedItem>();

  track(item: string, step: string, now: number) {
    this.items.set(item, { step, shownAt: now, reminders: 0, stuck: false });
  }

  has(item: string): boolean {
    return this.items.has(item);
  }

  /** The notification has been closed by the student. */
  hidden(item: string, now: number) {
    const tracked = this.items.get(item);
    if (tracked && tracked.hiddenAt === undefined) tracked.hiddenAt = now;
  }

  /** @returns What must change in the notifications. */
  tick(now: number, isPending: (item: string) => boolean): ReminderAction[] {
    const actions: ReminderAction[] = [];
    for (const [item, tracked] of this.items) {
      const { step } = tracked;
      if (!isPending(item)) {
        this.items.delete(item);
        actions.push({ type: "forget", item, step });
        continue;
      }
      if (tracked.hiddenAt === undefined) {
        if (now - tracked.shownAt >= NOTIFICATION_DURATION) {
          tracked.hiddenAt = now;
          actions.push({ type: "hide", item, step });
        }
        continue;
      }
      if (now - tracked.hiddenAt < REMINDER_DELAY) continue;

      if (tracked.reminders >= 1 && !tracked.stuck) {
        tracked.stuck = true;
        actions.push({ type: "stuck", item, step });
      }
      tracked.reminders++;
      tracked.shownAt = now;
      tracked.hiddenAt = undefined;
      actions.push({ type: "show", item, step });
    }
    return actions;
  }
}
