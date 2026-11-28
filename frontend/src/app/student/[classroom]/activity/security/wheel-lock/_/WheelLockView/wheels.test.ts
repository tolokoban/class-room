import { describe, expect, it } from "vitest";

import { makeRandomWheels } from "./wheels";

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
