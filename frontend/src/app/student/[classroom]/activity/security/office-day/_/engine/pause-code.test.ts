import { describe, expect, it } from "vitest";

import { isValidPauseCode, PAUSE_CODES_ACCEPTED, pauseCode } from "./pause-code";

const INPUT = {
  classroomCode: "ABC",
  activityCode: "security/office-day/day-1",
  nickname: "Alice",
  step: "coffee",
  since: 1700000000000,
};

describe("office-day/engine/pause-code", () => {
  it("should give 4 digits", () => {
    expect(pauseCode(INPUT)).toMatch(/^\d{4}$/);
  });
  it("should be the same on both sides", () => {
    expect(pauseCode({ ...INPUT })).toBe(pauseCode(INPUT));
    expect(pauseCode({ ...INPUT, nickname: " alice " })).toBe(pauseCode(INPUT));
  });
  it("should change with the pause and with the index", () => {
    const bySince = new Set(
      [0, 1, 2, 3, 4, 5, 6, 7].map((n) => pauseCode({ ...INPUT, since: INPUT.since + n })),
    );
    expect(bySince.size).toBeGreaterThan(4);
    const byIndex = new Set([0, 1, 2, 3, 4, 5, 6, 7].map((n) => pauseCode(INPUT, n)));
    expect(byIndex.size).toBeGreaterThan(4);
  });
  it("should accept every code shown to the teacher, and only them", () => {
    for (let index = 0; index < PAUSE_CODES_ACCEPTED; index++) {
      expect(isValidPauseCode(INPUT, pauseCode(INPUT, index))).toBe(true);
    }
    expect(isValidPauseCode({ ...INPUT, since: INPUT.since + 1 }, pauseCode(INPUT))).toBe(
      pauseCode({ ...INPUT, since: INPUT.since + 1 }) === pauseCode(INPUT),
    );
  });
});
