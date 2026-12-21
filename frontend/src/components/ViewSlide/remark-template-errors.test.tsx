import { renderToStaticMarkup } from "react-dom/server";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { describe, expect, it } from "vitest";

import { remarkTemplateErrors, TEMPLATE_ERROR_ATTRIBUTE } from "./remark-template-errors";
import { applyTemplates, makeTemplateContext } from "./template";
import { decodeTemplateError } from "./template-error";

const CONTEXT = makeTemplateContext({ "--slide-index": "2", "--slide-count": "12" });

/** Like `<TemplateError>` (which needs a DOM): `[kind:code args]`. */
const COMPONENTS: Components = {
  span: ({ node: _node, ...props }) => {
    const value = (props as Record<string, unknown>)[TEMPLATE_ERROR_ATTRIBUTE];
    const error = typeof value === "string" ? decodeTemplateError(value) : null;
    return <b>{error ? `[${error.kind}:${[error.code, ...error.args].join(" ")}]` : "?"}</b>;
  },
};

function html(markdown: string): string {
  return renderToStaticMarkup(
    <Markdown remarkPlugins={[remarkGfm, remarkTemplateErrors]} components={COMPONENTS}>
      {applyTemplates(markdown, CONTEXT)}
    </Markdown>,
  );
}

describe("remarkTemplateErrors", () => {
  it("displays the error of an expression in the text, even in emphasis", () => {
    expect(html("Page *${3 * * 2}* / ${slideCount}")).toBe(
      "<p>Page <em><b>[expression:unexpectedToken *]</b></em> / 12</p>",
    );
  });

  it("displays the error of a statement in a list item", () => {
    expect(html("- A\n  @for x\n- B")).toBe(
      "<ul>\n<li>A\n<b>[statement:forSyntax]</b></li>\n<li>B</li>\n</ul>",
    );
  });

  it("displays the errors in the titles and the tables", () => {
    expect(html("# Title ${unknown}")).toBe(
      "<h1>Title <b>[expression:unknownVariable unknown]</b></h1>",
    );
    expect(html("| A |\n| - |\n| ${1/0} |")).toContain(
      "<td><b>[expression:divisionByZero]</b></td>",
    );
  });
});
