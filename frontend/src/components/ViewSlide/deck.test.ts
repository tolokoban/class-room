import { describe, expect, it } from "vitest";

import { backgroundToCss, type ParsedSlide, parseDeck } from "./deck";

const BASE = "https://example.org/slides/deck/";

function deck(...contents: string[]) {
  return parseDeck(contents.map((content, index) => ({ url: `${BASE}${index}.md`, content })));
}

/** @returns The markdown of a slide made of a single non-floating block. */
function md(slide: ParsedSlide): string {
  expect(slide.blocks).toHaveLength(1);
  expect(slide.blocks[0].float).toBeUndefined();
  return slide.blocks[0].markdown;
}

describe("parseDeck", () => {
  it("should number the titles across the slides", () => {
    const slides = deck("# Cat", "# Dog\n\n## Head\n\n## Tail");
    expect(md(slides[0])).toBe("# 1. Cat");
    expect(md(slides[1])).toBe("# 2. Dog\n\n## 2.1 Head\n\n## 2.2 Tail");
  });

  it("should move the repeated titles at the top of a slide to the breadcrumb", () => {
    const slides = deck(
      "# Multi",
      "# Multi\n\n## Keyboard\n\nText",
      "# Multi\n\n## Keyboard\n\nQuestion?",
      "# Multi\n\n## Summary\n\n### Ctrl",
    );
    expect(slides[1].breadcrumb).toEqual([{ level: 1, label: "1. Multi" }]);
    expect(md(slides[1])).toBe("## 1.1 Keyboard\n\nText");
    expect(slides[2].breadcrumb).toEqual([
      { level: 1, label: "1. Multi" },
      { level: 2, label: "1.1 Keyboard" },
    ]);
    expect(md(slides[2])).toBe("Question?");
    expect(md(slides[3])).toBe("## 1.2 Summary\n\n### Ctrl");
  });

  it("should ignore titles and pragmas inside code blocks", () => {
    const [slide] = deck("```\n# Not a title\n@background #f00\n```");
    expect(md(slide)).toBe("```\n# Not a title\n@background #f00\n```");
    expect(slide.background).toEqual([]);
  });

  it("should keep the background until it is redefined", () => {
    const slides = deck("@background #f906 img/paper.webp\n# A", "# B", "@background #fff\n# C");
    expect(slides[0].background).toEqual([
      { kind: "color", value: "#f906" },
      { kind: "image", value: `${BASE}img/paper.webp` },
    ]);
    expect(slides[1].background).toEqual(slides[0].background);
    expect(slides[2].background).toEqual([{ kind: "color", value: "#fff" }]);
    expect(md(slides[0])).toBe("# 1. A");
  });
});

describe("parseDeck with @float", () => {
  it("should split the slide into floating and non-floating blocks", () => {
    const [slide] = deck(
      "# A\n\n@float right {\n![img](img.png)\n@}\n\nText\n\n@float left {\nLeft\n@}",
    );
    expect(slide.blocks).toEqual([
      { markdown: "# 1. A" },
      { markdown: "![img](img.png)", float: "right" },
      { markdown: "Text" },
      { markdown: "Left", float: "left" },
    ]);
  });

  it("should keep the repeated titles before a floating zone in the breadcrumb", () => {
    const [, slide] = deck("# A", "# A\n\n@float left {\nImage\n@}\nText");
    expect(slide.breadcrumb).toEqual([{ level: 1, label: "1. A" }]);
    expect(slide.blocks).toEqual([{ markdown: "Image", float: "left" }, { markdown: "Text" }]);
  });

  it("should end an unclosed floating zone with the slide, and ignore a lonely @}", () => {
    const [slide] = deck("Text\n@}\n@float right {\nImage");
    expect(slide.blocks).toEqual([{ markdown: "Text" }, { markdown: "Image", float: "right" }]);
  });

  it("should ignore an invalid @float and the pragmas inside code blocks", () => {
    const [slide] = deck("@float center {\nText\n```\n@float left {\n```");
    expect(md(slide)).toBe("Text\n```\n@float left {\n```");
  });
});

describe("backgroundToCss", () => {
  it("should put the first layer at the bottom", () => {
    expect(
      backgroundToCss([
        { kind: "color", value: "#fff" },
        { kind: "image", value: "https://example.org/a.png" },
      ]),
    ).toBe(
      'url("https://example.org/a.png") center / cover no-repeat, linear-gradient(#fff, #fff)',
    );
  });

  it("should give nothing without layers", () => {
    expect(backgroundToCss([])).toBeUndefined();
  });
});

describe("parseDeck with @columns", () => {
  it("should make a grid zone with the arguments of the pragma", () => {
    const [slide] = deck("# A\n\n@columns 1fr  2fr {\n![a](a.png)\n\n![b](b.png)\n@}\nText");
    expect(slide.blocks).toEqual([
      { markdown: "# 1. A" },
      { markdown: "![a](a.png)\n\n![b](b.png)", columns: "1fr  2fr" },
      { markdown: "Text" },
    ]);
  });

  it("should close a floating zone when a grid zone starts", () => {
    const [slide] = deck("@float left {\nImage\n@columns 1fr {\nCell\n@}");
    expect(slide.blocks).toEqual([
      { markdown: "Image", float: "left" },
      { markdown: "Cell", columns: "1fr" },
    ]);
  });

  it("should ignore a @columns without arguments or without {", () => {
    const [slide] = deck("@columns {\n@columns 1fr 1fr\nText");
    expect(md(slide)).toBe("Text");
  });
});
