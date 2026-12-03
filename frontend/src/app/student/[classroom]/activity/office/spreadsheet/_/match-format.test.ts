import { describe, expect, it } from "vitest";

import { checkFormat } from "./match-format";

const expected = { A9: "Title" };
const expectedFormat = { merges: ["A9:C9"] };

describe("checkFormat", () => {
  it("should accept the expected merged cells", () => {
    expect(
      checkFormat({ A9: "My title" }, { merges: ["A9:C9"] }, expected, expectedFormat),
    ).toEqual({
      error: null,
      wrongCells: [],
    });
  });

  it("should accept a sheet without any merge when none is expected", () => {
    expect(checkFormat({}, undefined, {}, undefined).error).toBeNull();
  });

  it("should ask for a merge when the student has merged nothing", () => {
    expect(checkFormat({ A9: "Title" }, {}, expected, expectedFormat)).toEqual({
      error: "missingMerge",
      wrongCells: ["A9", "B9", "C9"],
    });
  });

  it("should reject wrong or extra merged ranges", () => {
    expect(checkFormat({ A9: "Title" }, { merges: ["A9:B9"] }, expected, expectedFormat)).toEqual({
      error: "wrongMerge",
      wrongCells: ["A9", "B9", "C9"],
    });
    const extra = checkFormat(
      { A9: "Title" },
      { merges: ["A9:C9", "A1:B1"] },
      expected,
      expectedFormat,
    );
    expect(extra).toEqual({ error: "wrongMerge", wrongCells: ["A1"] });
    expect(checkFormat({}, { merges: ["A1:B1"] }, {}, undefined).error).toBe("wrongMerge");
  });

  it("should require the content in the top-left cell of a merged range", () => {
    expect(checkFormat({}, { merges: ["A9:C9"] }, expected, expectedFormat)).toEqual({
      error: "emptyMerge",
      wrongCells: ["A9"],
    });
  });
});
