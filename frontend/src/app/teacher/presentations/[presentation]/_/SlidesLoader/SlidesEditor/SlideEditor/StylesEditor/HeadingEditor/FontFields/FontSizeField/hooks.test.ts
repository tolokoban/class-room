import { describe, expect, it } from "vitest";

import { formatPercent, parsePercent } from "./hooks";

describe("FontSizeField", () => {
  it("should convert the percentages into sizes in em", () => {
    expect(parsePercent("150")).toBe(1.5);
    expect(parsePercent("99.6")).toBe(1);
    expect(parsePercent("  ")).toBeUndefined();
    expect(parsePercent("15")).toBeNull();
    expect(parsePercent("2000")).toBeNull();
  });

  it("should display the sizes in percent", () => {
    expect(formatPercent(2.2)).toBe("220");
    expect(formatPercent(undefined)).toBe("");
  });
});
