import { describe, expect, it } from "vitest";

import {
  dropCoveredCells,
  expandRect,
  getMergeAction,
  getMerges,
  isCovered,
  mergeLosesContent,
  mergeOrigin,
  parseRange,
  toggleMerge,
} from "./format";

const A9E9 = { top: 8, left: 0, bottom: 8, right: 4 };

describe("parseRange", () => {
  it("should parse a range whatever the order of its corners", () => {
    expect(parseRange("A9:E9")).toEqual(A9E9);
    expect(parseRange("E9:A9")).toEqual(A9E9);
    expect(parseRange("B2")).toEqual({ top: 1, left: 1, bottom: 1, right: 1 });
  });

  it("should reject invalid ranges", () => {
    expect(parseRange("A1:F1")).toBeNull();
    expect(parseRange("A1:B2:C3")).toBeNull();
    expect(parseRange("hello")).toBeNull();
  });
});

describe("getMerges", () => {
  it("should ignore single cells and overlapping ranges", () => {
    expect(getMerges({ merges: ["A9:E9", "B2", "C9:C10", "A1:B1"] })).toEqual([
      A9E9,
      { top: 0, left: 0, bottom: 0, right: 1 },
    ]);
  });
});

describe("merged cells", () => {
  const merges = getMerges({ merges: ["B2:C3"] });

  it("should tell the hidden cells", () => {
    expect(isCovered(merges, { col: 1, row: 1 })).toBe(false);
    expect(isCovered(merges, { col: 2, row: 2 })).toBe(true);
    expect(mergeOrigin(merges, { col: 2, row: 2 })).toEqual({ col: 1, row: 1 });
  });

  it("should expand a selection to the merged ranges it touches", () => {
    expect(expandRect(merges, { top: 0, left: 0, bottom: 1, right: 1 })).toEqual({
      top: 0,
      left: 0,
      bottom: 2,
      right: 2,
    });
  });

  it("should expand a selection again when it reaches another merged range", () => {
    const chain = getMerges({ merges: ["A1:B1", "B2:C2"] });
    // A2:B2 touches B2:C2, which grows the rectangle to A2:C2... then A1:B1 is not touched.
    expect(expandRect(chain, { top: 1, left: 0, bottom: 1, right: 1 })).toEqual({
      top: 1,
      left: 0,
      bottom: 1,
      right: 2,
    });
    // A1:A2 touches A1:B1, then B2:C2.
    expect(expandRect(chain, { top: 0, left: 0, bottom: 1, right: 0 })).toEqual({
      top: 0,
      left: 0,
      bottom: 1,
      right: 2,
    });
  });

  it("should drop the contents of the hidden cells", () => {
    expect(dropCoveredCells({ B2: "a", C3: "b", D4: "c" }, merges)).toEqual({ B2: "a", D4: "c" });
  });
});

describe("toggleMerge", () => {
  it("should merge, keeping only the content of the top-left cell", () => {
    const cells = { A9: "Title", B9: "lost", A1: "kept" };
    expect(mergeLosesContent(cells, A9E9)).toBe(true);
    expect(getMergeAction([], A9E9)).toBe("merge");
    const result = toggleMerge(cells, {}, A9E9);
    expect(result.cells).toEqual({ A9: "Title", A1: "kept" });
    expect(result.format).toEqual({ merges: ["A9:E9"] });
  });

  it("should replace the merged ranges inside the new one", () => {
    const result = toggleMerge(
      {},
      { merges: ["A1:B1", "D5:E5"] },
      { top: 0, left: 0, bottom: 1, right: 2 },
    );
    expect(result.format).toEqual({ merges: ["A1:C2", "D5:E5"] });
  });

  it("should unmerge a selection that is exactly a merged range", () => {
    const format = { merges: ["A9:E9", "A1:B1"] };
    expect(getMergeAction(getMerges(format), A9E9)).toBe("unmerge");
    expect(toggleMerge({ A9: "Title" }, format, A9E9)).toEqual({
      cells: { A9: "Title" },
      format: { merges: ["A1:B1"] },
    });
  });

  it("should do nothing on a single cell", () => {
    const cell = { top: 0, left: 0, bottom: 0, right: 0 };
    expect(getMergeAction([], cell)).toBe("none");
    expect(toggleMerge({ A1: "x" }, {}, cell)).toEqual({ cells: { A1: "x" }, format: {} });
  });
});
