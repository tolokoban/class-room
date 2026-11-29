import { describe, expect, it } from "vitest";

import { makeInitialSequence, makeRandomWheels } from "./wheels";

describe("makeRandomWheels()", () => {
  it("should respect the rules of the pins", () => {
    for (let loop = 0; loop < 1000; loop++) {
      const [red, green, blue] = makeRandomWheels();
      expect(red.pin?.front).toBeUndefined();
      expect(blue.pin?.back).toBeUndefined();
      const values = [red.pin?.back, green.pin?.front, green.pin?.back, blue.pin?.front];
      for (const value of values) {
        expect(Number.isInteger(value)).toBe(true);
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(10);
      }
      expect(red.pin?.back).not.toBe(green.pin?.front);
      expect(green.pin?.back).not.toBe(blue.pin?.front);
    }
  });

  it("should use every value from 0 to 10", () => {
    const seen = new Set<number | undefined>();
    for (let loop = 0; loop < 1000; loop++) seen.add(makeRandomWheels()[2].pin?.front);
    expect(seen.size).toBe(11);
  });
});

describe("makeInitialSequence()", () => {
  it("should go back and forth with fewer sectors than the first rotation", () => {
    for (const sectors of [20, -20, 13, -2]) {
      for (let loop = 0; loop < 1000; loop++) {
        const [first, second, third] = makeInitialSequence(sectors);
        expect(first).toBe(sectors);
        expect(Math.sign(second)).toBe(-Math.sign(sectors));
        expect(Math.sign(third)).toBe(Math.sign(sectors));
        for (const value of [second, third]) {
          expect(Number.isInteger(value)).toBe(true);
          expect(Math.abs(value)).toBeGreaterThanOrEqual(1);
          expect(Math.abs(value)).toBeLessThan(Math.abs(sectors));
        }
      }
    }
  });

  it("should not rotate back when the first rotation is too small", () => {
    expect(makeInitialSequence(1)).toEqual([1, -0, 0]);
    expect(makeInitialSequence(0)).toEqual([0, -0, 0]);
  });
});
