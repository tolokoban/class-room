import { describe, expect, it } from "vitest";

import {
  formatCounter,
  formatTitleNumber,
  getHeadingCss,
  getNumberings,
  getStyleLayerKey,
  isSlideCentered,
  matchStyleRules,
  resolveCssImageUrls,
  resolveSlideStyle,
  sanitizePageCss,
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

describe("layers of styles", () => {
  it("should keep only the valid layers, without numbering", () => {
    expect(
      sanitizeSlideStyle({
        layers: [
          { rules: ["+TITLE", "-TITLE", "*X", "-dark"], headings: { h1: { bold: false } } },
          { rules: ["+TITLE"], headings: { h1: { color: "#123456" } } },
          { rules: [], headings: { h1: { bold: true } } },
          { rules: ["-DARK", "+BIG"], headings: { h2: { fontSize: 3, numbering: "decimal" } } },
          "evil",
        ],
      }),
    ).toEqual({
      layers: [
        { rules: ["+TITLE"], headings: { h1: { bold: false } } },
        { rules: ["-DARK", "+BIG"], headings: { h2: { fontSize: 3 } } },
      ],
    });
  });

  it("should identify a layer by its rules, whatever their order", () => {
    expect(getStyleLayerKey(["-B", "+A"])).toBe(getStyleLayerKey(["+A", "-B"]));
  });

  it("should match the slides with all the + tags and none of the - tags", () => {
    expect(matchStyleRules(["+A", "-B"], ["A", "C"])).toBe(true);
    expect(matchStyleRules(["+A", "-B"], ["A", "B"])).toBe(false);
    expect(matchStyleRules(["+A", "+C"], ["A"])).toBe(false);
    expect(matchStyleRules(["-B"], [])).toBe(true);
  });

  it("should apply the matching layers in order, attribute by attribute", () => {
    const style = {
      headings: { h1: { bold: false, color: "#000000" } },
      layers: [
        { rules: ["+A"], headings: { h1: { color: "#ff0000" }, h2: { italic: true } } },
        { rules: ["+B"], headings: { h1: { color: "#00ff00" } } },
        { rules: ["+A", "-C"], headings: { h1: { color: "#0000ff" } } },
      ],
    };
    expect(resolveSlideStyle(style, ["A"])).toEqual({
      headings: { h1: { bold: false, color: "#0000ff" }, h2: { italic: true } },
    });
    expect(resolveSlideStyle(style, ["A", "C"])).toEqual({
      headings: { h1: { bold: false, color: "#ff0000" }, h2: { italic: true } },
    });
    expect(resolveSlideStyle(style, [])).toBe(style);
  });
});

describe("vertical centering", () => {
  it("should keep only a boolean", () => {
    expect(sanitizeSlideStyle({ centered: false })).toEqual({ centered: false });
    expect(sanitizeSlideStyle({ centered: "no" })).toEqual({});
    expect(sanitizeSlideStyle({ layers: [{ rules: ["+A"], centered: true }] }).layers).toEqual([
      { rules: ["+A"], centered: true },
    ]);
  });

  it("should be centered by default, and inherit it in the layers", () => {
    const style = {
      centered: false,
      layers: [
        { rules: ["+A"], centered: true },
        { rules: ["+B"], headings: { h1: { bold: false } } },
      ],
    };
    expect(isSlideCentered(undefined)).toBe(true);
    expect(isSlideCentered(resolveSlideStyle(style, []))).toBe(false);
    expect(isSlideCentered(resolveSlideStyle(style, ["A"]))).toBe(true);
    expect(isSlideCentered(resolveSlideStyle(style, ["B"]))).toBe(false);
  });
});

describe("CSS of the page", () => {
  it("should keep the CSS of the page in the default style and in the layers", () => {
    expect(
      sanitizeSlideStyle({ page: " color: red; ", layers: [{ rules: ["+A"], page: 42 }] }),
    ).toEqual({ page: "color: red;", layers: [{ rules: ["+A"] }] });
  });

  it("should never let the CSS escape its rule", () => {
    expect(sanitizePageCss("color: red; } body { color: blue")).toBe(
      "color: red;  body { color: blue}",
    );
    expect(sanitizePageCss('& > div { content: "}" ')).toBe('& > div { content: "}"}');
    expect(sanitizePageCss("/* } */ & p { color: red")).toBe("/* } */ & p { color: red}");
    expect(sanitizePageCss('content: "</style>')).toBe('content: "\\3c /style>"');
    expect(sanitizePageCss("/* open")).toBe("/* open*/");
    expect(sanitizePageCss(null)).toBe("");
  });

  it("should append the CSS of the matching layers to the default one", () => {
    const style = { page: "color: red", layers: [{ rules: ["+A"], page: "color: blue" }] };
    expect(resolveSlideStyle(style, ["A"])?.page).toBe("color: red\n;\ncolor: blue");
    expect(resolveSlideStyle(style, [])?.page).toBe("color: red");
  });

  it("should scope the CSS of the page to the container of the slide", () => {
    expect(slideStyleToCss({ page: "color: red;" }, "S")).toBe(
      'div[data-slide-scope="S"][data-slide-scope] {\ncolor: red;\n}',
    );
  });
});

describe("CSS classes", () => {
  it("should keep the valid classes, without duplicates", () => {
    expect(
      sanitizeSlideStyle({
        classes: [
          { name: "jaune", css: " color: yellow " },
          { name: ".bad", css: "color: red" },
          { name: "jaune", css: "color: blue" },
          { name: "vide" },
          "nope",
        ],
        layers: [{ rules: ["+A"], classes: [{ name: "1a", css: "" }] }],
      }),
    ).toEqual({
      classes: [
        { name: "jaune", css: "color: yellow" },
        { name: "vide", css: "" },
      ],
      layers: [{ rules: ["+A"] }],
    });
  });

  it("should append the classes of the matching layers to the default ones", () => {
    const style = {
      classes: [{ name: "a", css: "color: red" }],
      layers: [{ rules: ["+A"], classes: [{ name: "a", css: "color: blue" }] }],
    };
    expect(resolveSlideStyle(style, ["A"])?.classes).toEqual([
      { name: "a", css: "color: red" },
      { name: "a", css: "color: blue" },
    ]);
  });

  it("should scope the classes to the slide, like the pragma @class", () => {
    expect(
      slideStyleToCss(
        {
          classes: [
            { name: "jaune", css: "color: yellow;" },
            { name: "vide", css: "" },
          ],
        },
        "S",
      ),
    ).toBe('[data-slide-scope="S"] .jaune {\ncolor: yellow;\n}');
  });
});

describe("resolveCssImageUrls", () => {
  const resolve = (url: string) => (url === "image:12" ? "https://x.org/img?id=12" : undefined);

  it("should replace the URLs of the images, with or without quotes", () => {
    expect(
      resolveCssImageUrls(
        "background: url(image:12) center, url( 'image:12' ); background-image: url(\"image:12\")",
        resolve,
      ),
    ).toBe(
      'background: url("https://x.org/img?id=12") center, url("https://x.org/img?id=12"); background-image: url("https://x.org/img?id=12")',
    );
  });

  it("should keep the URLs that are not resolved", () => {
    expect(resolveCssImageUrls("background: url(image:7), url(a.png)", resolve)).toBe(
      "background: url(image:7), url(a.png)",
    );
  });

  it("should never close the element <style>", () => {
    expect(resolveCssImageUrls("background: url(image:1)", () => "</style>")).not.toContain("<");
  });
});
