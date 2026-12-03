import { describe, expect, it } from "vitest";

import { type CalculatorKey, INITIAL_STATE, pendingText, pressKey } from "./calculator";

function type(keys: CalculatorKey[]) {
  return keys.reduce(pressKey, INITIAL_STATE);
}

describe("office-day/calculator", () => {
  it("should compute the four operations", () => {
    expect(type(["1", "2", "*", "4", "8", "9", "="]).display).toBe("5868");
    expect(type(["7", "4", "1", "6", "-", "7", "4", "1", ".", "6", "="]).display).toBe("6674.4");
    expect(type(["4", "8", "9", "+", "6", "0", "="]).display).toBe("549");
    expect(type(["1", "/", "4", "="]).display).toBe("0.25");
  });
  it("should chain the operations from left to right", () => {
    expect(type(["2", "+", "3", "*", "4", "="]).display).toBe("20");
    expect(pendingText(type(["2", "+", "3", "*"]))).toBe("5 ×");
  });
  it("should round the results", () => {
    expect(type([".", "1", "+", ".", "2", "="]).display).toBe("0.3");
  });
  it("should handle a division by zero", () => {
    const state = type(["5", "/", "0", "="]);
    expect(state.error).toBe(true);
    expect(pressKey(state, "7").display).toBe("7");
  });
  it("should correct the typing", () => {
    expect(type(["1", "2", "3", "back"]).display).toBe("12");
    expect(type(["1", "back"]).display).toBe("0");
    expect(type(["1", ".", ".", "5"]).display).toBe("1.5");
    expect(type(["0", "0", "7"]).display).toBe("7");
    expect(type(["9", "+", "C"])).toEqual(INITIAL_STATE);
  });
  it("should replace an operator typed by mistake", () => {
    expect(type(["8", "+", "-", "3", "="]).display).toBe("5");
  });
});
