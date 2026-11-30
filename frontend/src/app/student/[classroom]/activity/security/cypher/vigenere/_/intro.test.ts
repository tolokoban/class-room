import { describe, expect, it } from "vitest";

import { FABLE } from "./fable";
import { introLetters, isValidIntroKey, shiftOfKeyLetter } from "./intro";
import { encode, toLetters } from "./vigenere";

describe("intro", () => {
  it("should check the key", () => {
    expect(isValidIntroKey("BOA")).toBe(true);
    expect(isValidIntroKey("BO")).toBe(false);
    expect(isValidIntroKey("BOAS")).toBe(false);
    expect(isValidIntroKey("bOA")).toBe(false);
  });

  it("should give the shift of a key letter", () => {
    expect(shiftOfKeyLetter("A")).toBe(0);
    expect(shiftOfKeyLetter("D")).toBe(3);
    expect(shiftOfKeyLetter("Z")).toBe(25);
  });

  it("should shift only the current stream, and fully encrypt the previous ones", () => {
    // Key "BCD": shifts 1, 2, 3.
    expect(introLetters("AAAAAA", "BCD", { stream: 0, shift: 0, done: false })).toEqual([
      "",
      "",
      "",
      "",
      "",
      "",
    ]);
    expect(introLetters("AAAAAA", "BCD", { stream: 1, shift: 1, done: false })).toEqual([
      "B",
      "B",
      "",
      "B",
      "B",
      "",
    ]);
    expect(introLetters("ZZZ", "BCD", { stream: 2, shift: 0, done: true })).toEqual([
      "A",
      "B",
      "C",
    ]);
  });

  it("should end with the Vigenère encryption of the fable", () => {
    const plain = toLetters(FABLE);
    const shown = introLetters(plain, "KEY", { stream: 2, shift: 0, done: true });
    expect(shown.join("")).toBe(encode(plain, "KEY"));
  });
});
