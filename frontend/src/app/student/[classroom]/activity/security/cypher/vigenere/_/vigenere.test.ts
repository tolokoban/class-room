import { describe, expect, it } from "vitest";

import { countVisibleColors } from "./state";
import { TEXTS } from "./texts";
import {
  commonDivisors,
  consecutiveGaps,
  countDivisors,
  decodeLetter,
  encode,
  findAllOccurrences,
  findOccurrences,
  findRepeatedGroups,
  getStream,
  isEnoughToGuess,
  isKeyFound,
  mostFrequentLetter,
  smallDivisors,
  toLetters,
} from "./vigenere";
import { WORDS } from "./words";

const KEY_LENGTH = 5;

/**
 * @returns The groups of 3 letters of `cipher` whose own consecutive gaps are enough
 * to guess the key length.
 */
function findGoodTrigrams(cipher: string): string[] {
  const seen = new Set<string>();
  const good: string[] = [];
  for (let i = 0; i + 3 <= cipher.length; i++) {
    const group = cipher.slice(i, i + 3);
    if (seen.has(group)) continue;

    seen.add(group);
    const gaps = consecutiveGaps(findOccurrences(cipher, group));
    if (isEnoughToGuess(gaps, KEY_LENGTH)) good.push(group);
  }
  return good;
}

describe("vigenere", () => {
  it("should encode and decode", () => {
    const cipher = encode("ATTACKATDAWN", "LEMON");
    expect(cipher).toBe("LXFOPVEFRNHR");
    const key = "LEMON";
    const plain = cipher
      .split("")
      .map((letter, index) => decodeLetter(letter, key[index % key.length]))
      .join("");
    expect(plain).toBe("ATTACKATDAWN");
  });

  it("should keep only the letters", () => {
    expect(toLetters("Œuvre d'été, ça !\n12")).toBe("OEUVREDETECA");
  });

  it("should find occurrences without overlap", () => {
    expect(findOccurrences("ABCXXABCABC", "ABC")).toEqual([0, 5, 8]);
    expect(findOccurrences("AAAAA", "AAA")).toEqual([0]);
    expect(consecutiveGaps([0, 5, 8])).toEqual([5, 3]);
  });

  it("should list small divisors", () => {
    expect(smallDivisors(30)).toEqual([2, 3, 5, 6, 10, 15]);
    expect(smallDivisors(7)).toEqual([7]);
    expect(countDivisors([10, 15])[3]).toEqual({ length: 5, count: 2 });
  });

  it("should find all occurrences, overlaps included", () => {
    expect(findAllOccurrences("AAAA", "AAA")).toEqual([0, 1]);
    expect(findAllOccurrences("ABCXXABCABC", "ABC")).toEqual([0, 5, 8]);
    expect(findAllOccurrences("ABC", "")).toEqual([]);
  });

  it("should find the groups repeated at least 3 times", () => {
    expect(findRepeatedGroups("ABCXABCYABCZABZ", 3, 3)).toEqual(["ABC"]);
    expect(findRepeatedGroups("ABCXABCYABZ", 3, 3)).toEqual([]);
    expect(findRepeatedGroups("AAAAAAA", 3, 3)).toEqual([]); // Only 2 occurrences without overlaps.
  });

  it("should find the common divisors", () => {
    expect(commonDivisors([35])).toEqual([5, 7]); // 35 is above 20.
    expect(commonDivisors([30, 45])).toEqual([3, 5, 15]);
    expect(commonDivisors([10, 7])).toEqual([]);
    expect(commonDivisors([])).toEqual([]);
  });

  it("should tell when the distances are enough", () => {
    expect(isEnoughToGuess([15, 35], 5)).toBe(false); // Not enough distances.
    expect(isEnoughToGuess([10, 20, 40], 5)).toBe(false); // 10 is just as likely.
    expect(isEnoughToGuess([10, 15, 40], 5)).toBe(true);
    expect(isEnoughToGuess([10, 15, 40, 2, 4, 6, 8], 5)).toBe(false); // 2 wins.
  });

  it("should get streams", () => {
    expect(getStream("ABCDEFGHIJKL", 5, 1)).toBe("BGL");
  });

  it("should accept a key written twice", () => {
    expect(isKeyFound("LEMON".split(""), "LEMON")).toBe(true);
    expect(isKeyFound("LEMONLEMON".split(""), "LEMON")).toBe(true);
    expect(isKeyFound("LEMOM".split(""), "LEMON")).toBe(false);
    expect(isKeyFound("LEMO".split(""), "LEMON")).toBe(false);
  });
});

describe("countVisibleColors", () => {
  it("should show 3 colors, then one more after the last filled one, up to 6", () => {
    expect(countVisibleColors(["", "", "", "", "", ""])).toBe(3);
    expect(countVisibleColors(["ABC", "DEF", "", "", "", ""])).toBe(3);
    expect(countVisibleColors(["ABC", "DEF", "GHI", "", "", ""])).toBe(4);
    // A filled color stays visible even if a color before it is emptied.
    expect(countVisibleColors(["", "DEF", "GHI", "JKL", "", ""])).toBe(5);
    expect(countVisibleColors(["A", "B", "C", "D", "E", "F"])).toBe(6);
  });
});

describe("words", () => {
  it("should be 5 uppercase letters, without duplicates", () => {
    expect(WORDS.length).toBeGreaterThan(400);
    for (const word of WORDS) expect(word).toMatch(/^[A-Z]{5}$/);
    expect(new Set(WORDS).size).toBe(WORDS.length);
  });
});

describe("texts", () => {
  it("should have unique ids", () => {
    expect(new Set(TEXTS.map(({ id }) => id)).size).toBe(TEXTS.length);
  });

  for (const { id, text } of TEXTS) {
    const plain = toLetters(text);

    it(`${id}: should have E as the most frequent letter of each stream`, () => {
      for (let stream = 0; stream < KEY_LENGTH; stream++) {
        expect(mostFrequentLetter(getStream(plain, KEY_LENGTH, stream)), `stream ${stream}`).toBe(
          "E",
        );
      }
    });

    it(`${id}: should have a group of 3 letters enough to guess the key length, for any key`, () => {
      const failures = WORDS.filter((key) => findGoodTrigrams(encode(plain, key)).length === 0);
      expect(failures).toEqual([]);
    });
  }
});
