import { describe, expect, it } from "vitest";

import { maskOf } from "./explorer";
import { findSelectionHint } from "./hint";

describe("findSelectionHint", () => {
  it("should return null for the same selections", () => {
    expect(findSelectionHint(maskOf([1, 4]), maskOf([1, 4]), 20)).toBeNull();
  });

  it("should give a missing file", () => {
    expect(findSelectionHint(maskOf([1]), maskOf([1, 4]), 20)).toEqual({ file: 4, missing: true });
  });

  it("should give a wrongly selected file", () => {
    expect(findSelectionHint(maskOf([0, 4]), maskOf([4]), 20)).toEqual({ file: 0, missing: false });
  });
});
