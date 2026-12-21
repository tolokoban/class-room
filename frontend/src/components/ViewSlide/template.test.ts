import { describe, expect, it } from "vitest";

import { evaluateExpression, ExpressionError } from "./expression";
import { applyTemplates, makeTemplateContext } from "./template";

const CONTEXT = makeTemplateContext({
  "--slide-index": "2",
  "--slide-count": "12",
  "--tag-EXERCISE-index": "1",
  "--tag-EXERCISE-count": "4",
  "--tag-MY-TAG-count": "3",
});

function run(expression: string) {
  return evaluateExpression(expression, CONTEXT);
}

describe("evaluateExpression()", () => {
  it.each([
    ["1 + 2 * 3", 7],
    ["(1 + 2) * 3", 9],
    ["10 - 4 - 3", 3],
    ["7 % 3", 1],
    ["-slideIndex + 1", -1],
    ["slideIndex + 1", 3],
    ["slideCount / 4", 3],
    ["2 < 3", 1],
    ["2 >= 3", 0],
    ["slideIndex == 2", 1],
    ["slideIndex != 2", 0],
    ["!0", 1],
    ["0 || 5", 5],
    ["1 && 0", 0],
    ["1 ? 2 : 3", 2],
    ["0 ? 2 : 1 ? 3 : 4", 3],
    ['"Page " + (slideIndex + 1)', "Page 3"],
    ["'a\\'b'", "a'b"],
    ['tagIndex("EXERCISE")', 1],
    ['tagCount("MY-TAG")', 3],
    ['tagIndex("MY-TAG")', -1],
    ['tagCount("UNKNOWN")', 0],
  ])("%s → %s", (expression, expected) => {
    expect(run(expression)).toBe(expected);
  });

  it("only evaluates the branch it needs", () => {
    expect(run("1 ? 2 : 1 / 0")).toBe(2);
    expect(run("0 && unknown")).toBe(0);
  });

  it.each(["1 +", "unknown", "foo(1)", "1 / 0", '"a" * 2', '1 < "a"', "1 2", "(1", "tagCount(1)"])(
    "throws on %s",
    (expression) => {
      expect(() => run(expression)).toThrow(ExpressionError);
    },
  );
});

describe("applyTemplates()", () => {
  it.each([
    ["Page ${slideIndex + 1} / ${slideCount}", "Page 3 / 12"],
    ['${slideIndex == 0 ? "**First**" : "Next"}', "Next"],
    ['${"}"}', "}"],
    ["${1 / 3}", "0.333333"],
    ["${0.1 + 0.2}", "0.3"],
    ["Hello ${name}!", "Hello ${name}!"],
    ["${1 / 0}", "${1 / 0}"],
    ["\\${slideIndex}", "\\${slideIndex}"],
    ["${slideIndex", "${slideIndex"],
    ["`${slideIndex}` and ${slideIndex}", "`${slideIndex}` and 2"],
    ["``a ` ${slideIndex}`` ${slideIndex}", "``a ` ${slideIndex}`` 2"],
  ])("%s → %s", (markdown, expected) => {
    expect(applyTemplates(markdown, CONTEXT)).toBe(expected);
  });

  it("evaluates an expression written on several lines", () => {
    const markdown = [
      "Before ${slideIndex == 0",
      '  ? "first"',
      "  : slideIndex + 1",
      "} after",
    ].join("\n");
    expect(applyTemplates(markdown, CONTEXT)).toBe("Before 3 after");
  });

  it("finds the inline code on several lines, but not through a blank line", () => {
    expect(applyTemplates("`a\n${slideIndex}` ${slideIndex}", CONTEXT)).toBe(
      "`a\n${slideIndex}` 2",
    );
    expect(applyTemplates("`a\n\n${slideIndex}`", CONTEXT)).toBe("`a\n\n2`");
  });

  it("leaves the fenced code as it is", () => {
    const markdown = ["${slideIndex}", "```js", "`${slideIndex}`", "```", "${slideCount}"].join(
      "\n",
    );
    expect(applyTemplates(markdown, CONTEXT)).toBe(
      ["2", "```js", "`${slideIndex}`", "```", "12"].join("\n"),
    );
  });
});
