import { describe, expect, it } from "vitest";

import {
  ALPHABET,
  countLetters,
  countPairs,
  encode,
  findDuplicates,
  isSolved,
  makeDecryptionTable,
  makeRandomKey,
  normalizeText,
} from "./cipher";
import { TEXT } from "./text";

describe("cipher.ts", () => {
  it("should normalize French texts", () => {
    expect(normalizeText("— L'île d'Elbe, ça œuvre à l’État !")).toBe(
      "— L ILE D ELBE, CA OEUVRE A L ETAT !",
    );
  });

  it("should leave only uppercase letters in the text of the activity", () => {
    const letters = normalizeText(TEXT).replace(/[^\p{L}]/gu, "");
    expect(letters).toMatch(/^[A-Z]+$/);
  });

  it("should make keys that are derangements", () => {
    for (let loop = 0; loop < 100; loop++) {
      const key = makeRandomKey();
      expect(key.split("").sort().join("")).toBe(ALPHABET);
      for (let i = 0; i < ALPHABET.length; i++) expect(key[i]).not.toBe(ALPHABET[i]);
    }
  });

  it("should encode and decode", () => {
    const key = makeRandomKey();
    const text = "BONJOUR, LE MONDE !";
    const encoded = encode(text, key);
    const decrypt = makeDecryptionTable(key);
    expect(encoded).not.toBe(text);
    expect(encoded.replace(/[A-Z]/g, (c) => decrypt[c])).toBe(text);
  });

  it("should count letters, most frequent first", () => {
    expect(countLetters("ABBA C B")).toEqual([
      { letter: "B", count: 3 },
      { letter: "A", count: 2 },
      { letter: "C", count: 1 },
    ]);
  });

  it("should count pairs of letters inside words, most frequent first", () => {
    expect(countPairs("ABAB, AB-C D")).toEqual([
      { letter: "AB", count: 3 },
      { letter: "BA", count: 1 },
    ]);
  });

  it("should find the plain letters typed twice, ignoring empty guesses", () => {
    expect(findDuplicates({ A: "E", B: "E", C: "S", D: "", F: "" })).toEqual(new Set(["E"]));
  });

  it("should only check the letters of the text to be solved", () => {
    const decrypt = { X: "A", Y: "B", Z: "C" };
    const frequencies = countLetters("XY");
    expect(isSolved(frequencies, { X: "A", Y: "B" }, decrypt)).toBe(true);
    expect(isSolved(frequencies, { X: "A", Y: "C" }, decrypt)).toBe(false);
  });
});
