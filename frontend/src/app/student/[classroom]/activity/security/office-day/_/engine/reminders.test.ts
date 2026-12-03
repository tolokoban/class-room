import { describe, expect, it } from "vitest";

import { ReminderTracker } from "./reminders";

function run(tracker: ReminderTracker, from: number, to: number, pending = () => true) {
  const actions: string[] = [];
  for (let now = from; now <= to; now++) {
    for (const action of tracker.tick(now, pending)) actions.push(`${now}:${action.type}`);
  }
  return actions;
}

describe("office-day/engine/reminders", () => {
  it("should hide, remind, then declare the student stuck", () => {
    const tracker = new ReminderTracker();
    tracker.track("mail:a", "step", 0);
    expect(run(tracker, 1, 141)).toEqual([
      "10:hide",
      "70:show",
      "80:hide",
      "140:stuck",
      "140:show",
    ]);
  });
  it("should count from the moment the notification is closed", () => {
    const tracker = new ReminderTracker();
    tracker.track("mail:a", "step", 0);
    tracker.hidden("mail:a", 3);
    expect(run(tracker, 1, 63)).toEqual(["63:show"]);
  });
  it("should forget the items dealt with", () => {
    const tracker = new ReminderTracker();
    tracker.track("mail:a", "step", 0);
    expect(run(tracker, 1, 1, () => false)).toEqual(["1:forget"]);
    expect(tracker.has("mail:a")).toBe(false);
  });
});
