import { describe, expect, it } from "vitest";

import { ALPHABET, filterPlainText, getEncodableLetters, getPigpenShape } from "./pigpen";

describe("filterPlainText()", () => {
  it("should convert to upper case and keep spaces", () => {
    expect(filterPlainText("Hello World")).toBe("HELLO WORLD");
  });

  it("should remove accents, digits, punctuation and line breaks", () => {
    expect(filterPlainText("Ça été 42 fois !\nOui")).toBe("A T  FOIS OUI");
  });
});

describe("getEncodableLetters()", () => {
  it("should drop the spaces", () => {
    expect(getEncodableLetters("AB C")).toEqual(["A", "B", "C"]);
  });
});

describe("getPigpenShape()", () => {
  it("should draw the right and bottom sides for A", () => {
    expect(getPigpenShape("A")).toEqual({ path: "M1,9H9M9,1V9", dot: null });
  });

  it("should draw the four sides for E and N", () => {
    expect(getPigpenShape("E")?.path).toBe("M1,1H9M1,9H9M1,1V9M9,1V9");
    expect(getPigpenShape("N")).toEqual({ path: "M1,1H9M1,9H9M1,1V9M9,1V9", dot: [5, 5] });
  });

  it("should give J the shape of A, with a dot towards the center of the grid", () => {
    expect(getPigpenShape("J")).toEqual({ path: getPigpenShape("A")?.path, dot: [7, 7] });
  });

  it("should give W to Z the wedges of S to V, with a dot", () => {
    expect(getPigpenShape("S")?.dot).toBeNull();
    expect(getPigpenShape("W")?.path).toBe(getPigpenShape("S")?.path);
    expect(getPigpenShape("Z")?.dot).not.toBeNull();
  });

  it("should give a different symbol to every letter", () => {
    const keys = ALPHABET.split("").map((letter) => JSON.stringify(getPigpenShape(letter)));
    expect(new Set(keys).size).toBe(26);
  });

  it("should return null for anything else", () => {
    expect(getPigpenShape(" ")).toBeNull();
    expect(getPigpenShape("a")).toBeNull();
    expect(getPigpenShape("AB")).toBeNull();
  });
});
