import Markdown from "react-markdown";
import { renderToStaticMarkup } from "react-dom/server";
import remarkGfm from "remark-gfm";
import { describe, expect, it } from "vitest";

import { extractImageStyles, parseStyle, remarkImageStyle } from "./remark-image-style";

function html(markdown: string): string {
  const { source, styles } = extractImageStyles(markdown);
  return renderToStaticMarkup(
    <Markdown remarkPlugins={[remarkGfm, remarkImageStyle(styles)]}>{source}</Markdown>,
  ).replace(/<link rel="preload"[^>]*>/g, "");
}

describe("remarkImageStyle", () => {
  it("should apply the style to the image", () => {
    expect(html("![alt](image.png){width: 3em}")).toBe(
      '<p><img src="image.png" alt="alt" style="width:3em"/></p>',
    );
  });

  it("should accept declarations on several lines", () => {
    expect(html("![alt](image.png){\n  width: 3em;\n  box-shadow: 0 .25em .5em #0007\n}")).toBe(
      '<p><img src="image.png" alt="alt" style="width:3em;box-shadow:0 .25em .5em #0007"/></p>',
    );
  });

  it("should take the CSS as raw text, blank lines included", () => {
    expect(
      html("![alt](a.png){\n  background: url(https://example.org/b_c_.png);\n\n  font: *x*\n}"),
    ).toBe(
      '<p><img src="a.png" alt="alt" style="background:url(https://example.org/b_c_.png);font:*x*"/></p>',
    );
  });

  it("should keep the text after the braces", () => {
    expect(html("A ![alt](image.png){width: 3em} B")).toBe(
      '<p>A <img src="image.png" alt="alt" style="width:3em"/> B</p>',
    );
  });

  it("should apply the style to an image in a link", () => {
    expect(html("[![alt](image.png){width: 3em}](https://example.org)")).toBe(
      '<p><a href="https://example.org"><img src="image.png" alt="alt" style="width:3em"/></a></p>',
    );
  });

  it("should not touch braces that are escaped or not right after an image", () => {
    expect(html("![alt](image.png)\\{width: 3em} ![alt](image.png) {width: 3em}")).toBe(
      '<p><img src="image.png" alt="alt"/>{width: 3em} <img src="image.png" alt="alt"/> {width: 3em}</p>',
    );
  });

  it("should not touch the code", () => {
    expect(html("`![alt](image.png){width: 3em}`")).toBe(
      "<p><code>![alt](image.png){width: 3em}</code></p>",
    );
  });

  it("should keep the offsets of the source", () => {
    const markdown = "![alt](image.png){width: 3em} B";
    expect(extractImageStyles(markdown).source).toHaveLength(markdown.length);
  });
});

describe("parseStyle", () => {
  it("should ignore the invalid declarations and the position", () => {
    expect(parseStyle("width: 3em; position: fixed; 12: 3; color:; nothing; --x: red ;")).toBe(
      "width: 3em; --x: red",
    );
  });

  it("should not split on the semicolons in quotes or parentheses", () => {
    expect(parseStyle('background: url("data:image/png;base64,AA"); content: ";"')).toBe(
      'background: url("data:image/png;base64,AA"); content: ";"',
    );
  });
});
