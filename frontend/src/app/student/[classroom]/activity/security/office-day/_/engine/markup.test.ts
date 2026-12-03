import { describe, expect, it } from "vitest";

import { markupToHtml } from "./markup";

describe("office-day/engine/markup", () => {
  it("should make paragraphs, links and bold texts", () => {
    expect(markupToHtml("Hello **you**,\nsee [this](https://a.b/c).\n\nBye <3")).toBe(
      '<p>Hello <b>you</b>,<br>see <a href="https://a.b/c">this</a>.</p><p>Bye &lt;3</p>',
    );
  });
  it("should make headings and lists", () => {
    expect(markupToHtml("# Title\n\n- one\n- **two**")).toBe(
      "<h2>Title</h2><ul><li>one</li><li><b>two</b></li></ul>",
    );
  });
});
