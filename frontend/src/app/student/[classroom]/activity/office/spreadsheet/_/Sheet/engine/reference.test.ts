import { describe, expect, it } from "vitest";

import { canInsertRef, insertRef, refText } from "./reference";

describe("canInsertRef", () => {
  it("should accept a reference after an operator, a parenthesis or a separator", () => {
    expect(canInsertRef("=", 1)).toBe(true);
    expect(canInsertRef("=A1+", 4)).toBe(true);
    expect(canInsertRef("=SUM(", 5)).toBe(true);
    expect(canInsertRef("=SUM(A1:", 8)).toBe(true);
    expect(canInsertRef("=SOMME(A1; ", 11)).toBe(true);
    expect(canInsertRef("=IF(A1>=", 8)).toBe(true);
  });

  it("should refuse a reference elsewhere", () => {
    expect(canInsertRef("A1+", 3)).toBe(false);
    expect(canInsertRef("=A1", 3)).toBe(false);
    expect(canInsertRef("=SUM(A1)", 8)).toBe(false);
    expect(canInsertRef('=A1&"(', 6)).toBe(false);
  });

  it("should use the position of the caret, not the end of the text", () => {
    expect(canInsertRef("=A1+B2", 4)).toBe(true);
    expect(canInsertRef("=A1+B2", 3)).toBe(false);
  });
});

describe("refText", () => {
  it("should give a cell or a range", () => {
    expect(refText({ top: 2, left: 1, bottom: 2, right: 1 })).toBe("B3");
    expect(refText({ top: 0, left: 0, bottom: 3, right: 2 })).toBe("A1:C4");
  });
});

describe("insertRef", () => {
  it("should replace the selected chars", () => {
    expect(insertRef("=A1+B2*2", 4, 6, "C3:C5")).toEqual({
      text: "=A1+C3:C5*2",
      start: 4,
      end: 9,
    });
  });
});
