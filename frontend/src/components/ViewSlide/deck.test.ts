import { describe, expect, it } from "vitest";

import { backgroundToCss, type ParsedSlide, parseDeck } from "./deck";

const BASE = "https://example.org/slides/deck/";

function deck(...contents: string[]) {
  return parseDeck(contents.map((content, index) => ({ url: `${BASE}${index}.md`, content })));
}

/**
 * @returns The markdown of a slide made of its header (the titles at its top) and at most
 * one markdown block, separated by a blank line.
 */
function md(slide: ParsedSlide): string {
  expect(slide.blocks.length).toBeLessThanOrEqual(1);
  const [block] = slide.blocks;
  if (block && "children" in block) throw new Error("Expected a markdown block");
  return [slide.headings, block?.markdown ?? ""].filter((part) => part !== "").join("\n\n");
}

describe("parseDeck", () => {
  it("should ignore the disabled slides in the numbers of the next titles", () => {
    const slides = parseDeck(
      ["# First", "# Second\n\n@background #f00", "# Third"].map((content, index) => ({
        url: `${BASE}${index}.md`,
        content,
        disabled: index === 1,
      })),
    );
    expect(md(slides[0])).toBe("# 1. First");
    // A disabled slide is numbered after the slides before it...
    expect(md(slides[1])).toBe("# 2. Second");
    expect(slides[1].background).toEqual([{ kind: "color", value: "#f00" }]);
    // ...but the next slides do not see it.
    expect(md(slides[2])).toBe("# 2. Third");
    expect(slides[2].background).toEqual([]);
  });

  it("should number the titles across the slides", () => {
    const slides = deck("# Cat", "# Dog\n\n## Head\n\n## Tail");
    expect(md(slides[0])).toBe("# 1. Cat");
    expect(md(slides[1])).toBe("# 2. Dog\n\n## 2.1 Head\n\n## 2.2 Tail");
  });

  it("should number the titles with the chosen numberings", () => {
    const files = ["# Cat\n\n### Paw\n\n#### Claw", "## Head\n\n### Eye\n\n### Ear", "# Dog"].map(
      (content, index) => ({ url: `${BASE}${index}.md`, content }),
    );
    const slides = parseDeck(files, ["upper-roman", "none", "lower-alpha", "decimal", "none"]);
    expect(md(slides[0])).toBe("# I. Cat\n\n### I.a Paw\n\n#### I.a.1 Claw");
    // `##` is not numbered, but it restarts the numbers of `###`.
    expect(md(slides[1])).toBe("## Head\n\n### I.a Eye\n\n### I.b Ear");
    expect(md(slides[2])).toBe("# II. Dog");
  });

  it("should not number the titles of a level without numbering", () => {
    const files = [{ url: `${BASE}0.md`, content: "# Cat ##\n\n## Head" }];
    const [slide] = parseDeck(files, ["none", "decimal", "none", "none", "none"]);
    expect(md(slide)).toBe("# Cat ##\n\n## 1. Head");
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

  it("should put the titles at the top of a slide in its header", () => {
    const [slide] = deck("@background #fff\n# Cat\n\n## Head\n\nText\n\n## Tail");
    expect(slide.headings).toBe("# 1. Cat\n\n## 1.1 Head");
    expect(slide.blocks).toEqual([{ markdown: "Text\n\n## 1.2 Tail" }]);
  });

  it("should not put the titles after some content or in a container in the header", () => {
    const [text, box, code] = deck("Text\n# Cat", "@{\n# Dog\n@}", "```\ncode\n```\n# Cow");
    expect(text.headings).toBe("");
    expect(box.headings).toBe("");
    expect(box.blocks).toEqual([{ classes: [], children: [{ markdown: "# 2. Dog" }] }]);
    expect(code.headings).toBe("");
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

  it("should accept the markdown of an image in the background", () => {
    const [slide] = deck("@background #fff ![my picture](image:1)![](a.webp 'Title') #0004\n# A");
    expect(slide.background).toEqual([
      { kind: "color", value: "#fff" },
      { kind: "image", value: "image:1" },
      { kind: "image", value: `${BASE}a.webp` },
      { kind: "color", value: "#0004" },
    ]);
  });

  it("should ignore an invalid URL in the background", () => {
    const [slide] = deck("@background #fff https://\n# A");
    expect(slide.background).toEqual([{ kind: "color", value: "#fff" }]);
  });
});

describe("parseDeck with @float", () => {
  it("should split the slide into floating and non-floating blocks", () => {
    const [slide] = deck(
      "# A\n\n@float right {\n![img](img.png)\n@}\n\nText\n\n@float left {\nLeft\n@}",
    );
    expect(slide.headings).toBe("# 1. A");
    expect(slide.blocks).toEqual([
      { float: "right", children: [{ markdown: "![img](img.png)" }] },
      { markdown: "Text" },
      { float: "left", children: [{ markdown: "Left" }] },
    ]);
  });

  it("should keep the repeated titles before a floating zone in the breadcrumb", () => {
    const [, slide] = deck("# A", "# A\n\n@float left {\nImage\n@}\nText");
    expect(slide.breadcrumb).toEqual([{ level: 1, label: "1. A" }]);
    expect(slide.blocks).toEqual([
      { float: "left", children: [{ markdown: "Image" }] },
      { markdown: "Text" },
    ]);
  });

  it("should end an unclosed floating zone with the slide, and ignore a lonely @}", () => {
    const [slide] = deck("Text\n@}\n@float right {\nImage");
    expect(slide.blocks).toEqual([
      { markdown: "Text" },
      { float: "right", children: [{ markdown: "Image" }] },
    ]);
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
    expect(slide.headings).toBe("# 1. A");
    expect(slide.blocks).toEqual([
      { columns: "1fr  2fr", children: [{ markdown: "![a](a.png)\n\n![b](b.png)" }] },
      { markdown: "Text" },
    ]);
  });

  it("should close a floating zone when a grid zone starts", () => {
    const [slide] = deck("@float left {\nImage\n@columns 1fr {\nCell\n@}");
    expect(slide.blocks).toEqual([
      { float: "left", children: [{ markdown: "Image" }] },
      { columns: "1fr", children: [{ markdown: "Cell" }] },
    ]);
  });

  it("should ignore a @columns without arguments or without {", () => {
    const [slide] = deck("@columns {\n@columns 1fr 1fr\nText");
    expect(md(slide)).toBe("Text");
  });
});

describe("parseDeck with boxes", () => {
  it("should make nested boxes with their classes", () => {
    const [slide] = deck("@.a.b-c{\nOut\n@{\nIn\n@}\n@}\nText");
    expect(slide.blocks).toEqual([
      {
        classes: ["a", "b-c"],
        children: [{ markdown: "Out" }, { classes: [], children: [{ markdown: "In" }] }],
      },
      { markdown: "Text" },
    ]);
  });

  it("should close the box before the zone that contains it", () => {
    const [slide] = deck("@columns 2fr 1fr {\n@{\n### Ctrl\n@}\n> Quote\n@}\nAfter");
    expect(slide.blocks).toEqual([
      {
        columns: "2fr 1fr",
        children: [{ classes: [], children: [{ markdown: "### Ctrl" }] }, { markdown: "> Quote" }],
      },
      { markdown: "After" },
    ]);
  });

  it("should keep empty boxes, and close the boxes of a zone closed by another zone", () => {
    const [slide] = deck("@float left {\n@.x{\n@columns 1fr {\nCell");
    expect(slide.blocks).toEqual([
      { float: "left", children: [{ classes: ["x"], children: [] }] },
      { columns: "1fr", children: [{ markdown: "Cell" }] },
    ]);
  });

  it("should ignore a box with an invalid class", () => {
    const [slide] = deck("@.1a{\nText");
    expect(md(slide)).toBe("Text");
  });
});

describe("parseDeck with @class", () => {
  it("should collect the CSS rules until the braces are balanced", () => {
    const slides = deck(
      "@class .yellow-box {\n  border: 10px solid yellow;\n  h3 { color: red; }\n}\nText",
      "@class .x { color: blue }\nMore",
    );
    expect(slides[0].styles).toEqual([
      ".yellow-box {\n  border: 10px solid yellow;\n  h3 { color: red; }\n}",
    ]);
    expect(md(slides[0])).toBe("Text");
    expect(slides[1].styles).toEqual([...slides[0].styles, ".x { color: blue }"]);
    expect(md(slides[1])).toBe("More");
  });

  it("should ignore a @class without {", () => {
    const [slide] = deck("@class .x\nText");
    expect(slide.styles).toEqual([]);
    expect(md(slide)).toBe("Text");
  });
});

describe("parseDeck with indented pragmas", () => {
  it("should accept up to 3 spaces before a pragma", () => {
    const [slide] = deck("   @background #f00\n  @{\nText\n @}");
    expect(slide.background).toEqual([{ kind: "color", value: "#f00" }]);
    expect(slide.blocks).toHaveLength(1);
    expect("children" in slide.blocks[0]).toBe(true);
  });

  it("should not take a line indented by 4 spaces for a pragma (indented code)", () => {
    const [slide] = deck("Code:\n\n    @Override\n    void run() {}");
    expect(md(slide)).toBe("Code:\n\n    @Override\n    void run() {}");
  });
});
