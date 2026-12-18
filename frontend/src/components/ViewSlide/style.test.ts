import { describe, expect, it } from "vitest";

import {
  formatCounter,
  formatTitleNumber,
  getHeadingCss,
  getNumberings,
  sanitizeSlideStyle,
  slideStyleToCss,
} from "./style";

describe("sanitizeSlideStyle", () => {
  it("should keep only the valid attributes", () => {
    expect(
      sanitizeSlideStyle({
        headings: {
          h1: { fontFamily: "georgia", fontSize: 3, bold: false, color: "#ff0000" },
          h2: { fontFamily: "evil", fontSize: 99, color: "red; } body { display: none", x: 1 },
          h3: { paddingBlock: 0.5, marginTop: -1, numbering: "upper-roman" },
          h6: { bold: true },
        },
      }),
    ).toEqual({
      headings: {
        h1: { fontFamily: "georgia", fontSize: 3, bold: false, color: "#ff0000" },
        h3: { paddingBlock: 0.5, numbering: "upper-roman" },
      },
    });
  });

  it("should accept anything", () => {
    for (const value of [null, undefined, 3, "x", [], { headings: [] }, { headings: null }]) {
      expect(sanitizeSlideStyle(value)).toEqual({});
    }
  });
});

describe("getHeadingCss", () => {
  it("should only give the defined attributes", () => {
    expect(getHeadingCss({ italic: true, strikethrough: true, marginTop: 1 }, 2)).toEqual({
      fontStyle: "italic",
      textDecorationLine: "line-through",
      marginTop: "1em",
    });
  });

  it("should add the default values on demand", () => {
    expect(getHeadingCss({ underline: true }, 1, true)).toMatchObject({
      fontSize: "2.2em",
      fontWeight: "bold",
      textDecorationLine: "underline",
    });
  });
});

describe("slideStyleToCss", () => {
  it("should give no CSS for the default style", () => {
    expect(slideStyleToCss({}, "s")).toBeUndefined();
    expect(slideStyleToCss(undefined, "s")).toBeUndefined();
  });

  it("should scope the rules of the titles and of the breadcrumb", () => {
    const css = slideStyleToCss({ headings: { h2: { color: "#00ff00", fontSize: 2 } } }, ":r1:");
    const root = 'div[data-slide-scope=":r1:"][data-slide-scope] > div';
    expect(css).toBe(
      `${root} h2 { font-size: 2em; color: #00ff00; }\n` +
        `${root} > header > nav > div[data-level="2"] { color: #00ff00; }`,
    );
  });
});

describe("numbering", () => {
  it("should format the counters", () => {
    expect(formatCounter(4, "decimal")).toBe("4");
    expect(formatCounter(28, "upper-alpha")).toBe("AB");
    expect(formatCounter(3, "lower-alpha")).toBe("c");
    expect(formatCounter(1994, "upper-roman")).toBe("MCMXCIV");
    expect(formatCounter(9, "lower-roman")).toBe("ix");
  });

  it("should give the same numbers as before by default", () => {
    const numberings = getNumberings(undefined);
    expect(formatTitleNumber([2, 0, 0, 0, 0], 1, numberings)).toBe("2.");
    expect(formatTitleNumber([2, 3, 0, 0, 0], 2, numberings)).toBe("2.3");
    expect(formatTitleNumber([0, 3, 0, 0, 0], 2, numberings)).toBe("3.");
    expect(formatTitleNumber([2, 3, 1, 0, 0], 3, numberings)).toBe("");
  });
});
