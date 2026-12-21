import { describe, expect, it } from "vitest";

import { evaluateExpression, ExpressionError } from "./expression";
import { MAX_ITERATIONS } from "./statements";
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
    ["1 + 2..2 + 3", [3, 4, 5]],
    ["3..1", []],
    ['[1, "a", [2]]', [1, "a", [2]]],
    ["[]", []],
    ["[1, 2] + [3]", [1, 2, 3]],
    ['"x" + [1, 2]', "x1, 2"],
    ["[10, 20, 30][slideIndex - 1]", 20],
    ["[[1, 2], [3]][0][1]", 2],
    ["[1, 2] == [1, 2]", 1],
    ["[1, 2] != [1]", 1],
    ["[] ? 1 : 0", 0],
  ])("%s → %s", (expression, expected) => {
    expect(run(expression)).toEqual(expected);
  });

  it("only evaluates the branch it needs", () => {
    expect(run("1 ? 2 : 1 / 0")).toBe(2);
    expect(run("0 && unknown")).toBe(0);
  });

  it.each([
    "1 +",
    "unknown",
    "foo(1)",
    "1 / 0",
    '"a" * 2',
    '1 < "a"',
    "1 2",
    "(1",
    "tagCount(1)",
    "[1, 2][2]",
    "[1][0.5]",
    "1[0]",
    "0.5..2",
    "0..100000",
    "[1] < [2]",
    "[1] + 1",
  ])("throws on %s", (expression) => {
    expect(() => run(expression)).toThrow(ExpressionError);
  });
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

describe("applyTemplates() with statements", () => {
  const apply = (...lines: string[]) => applyTemplates(lines.join("\n"), CONTEXT).split("\n");

  it("repeats the lines of a loop", () => {
    expect(apply("@for i in 0..2", "- ${i} × 3 = ${3 * i}", "@end", "Done")).toEqual([
      "- 0 × 3 = 0",
      "- 1 × 3 = 3",
      "- 2 × 3 = 6",
      "Done",
    ]);
  });

  it("gives the index and the item of a list", () => {
    expect(apply('@for i, name in ["Ann", "Bob"]', "${i + 1}. ${name}", "@end")).toEqual([
      "1. Ann",
      "2. Bob",
    ]);
  });

  it("nests the loops, even indented, and keeps the indentation of the content", () => {
    expect(apply("@for a in 1..2", "  @for b in 1..2", "  - ${a}${b}", "  @end", "@end")).toEqual([
      "  - 11",
      "  - 12",
      "  - 21",
      "  - 22",
    ]);
  });

  it("keeps the lines of the first true condition", () => {
    const choose = (condition: string) =>
      apply(`@if ${condition}`, "A", "@elif slideIndex == 2", "B", "@else", "C", "@end");
    expect(choose("slideIndex == 2 && 1")).toEqual(["A"]);
    expect(choose("0")).toEqual(["B"]);
    expect(apply("@if 0", "A", "@else", "C", "@end")).toEqual(["C"]);
    expect(apply("@if 0", "A", "@end", "D")).toEqual(["D"]);
  });

  it("defines variables, local to the loops", () => {
    expect(
      apply(
        "@let n = 2",
        "@for i in 1..n",
        "@let square = i * i",
        "${square}",
        "@end",
        "${square}",
      ),
    ).toEqual(["1", "4", "${square}"]);
    expect(apply("@for i in 1..2", "@end", "${i}")).toEqual(["${i}"]);
  });

  it("does not modify the context", () => {
    applyTemplates("@let slideIndex = 5", CONTEXT);
    expect(CONTEXT.variables.slideIndex).toBe(2);
  });

  it("repeats the blank lines and the pragmas", () => {
    expect(apply("@for i in 1..2", "@{", "${i}", "@}", "", "@end")).toEqual([
      "@{",
      "1",
      "@}",
      "",
      "@{",
      "2",
      "@}",
      "",
    ]);
  });

  it("evaluates the expressions on several lines with the variables of the loop", () => {
    expect(apply("@for i in 1..2", "${i == 1", '  ? "one" : "two"}', "@end")).toEqual([
      "one",
      "two",
    ]);
  });

  it("ignores the statements in fenced code, and repeats the code", () => {
    expect(apply("@for i in 1..2", "```", "@end ${i}", "```", "@end")).toEqual([
      "```",
      "@end ${i}",
      "```",
      "```",
      "@end ${i}",
      "```",
    ]);
  });

  it("displays the invalid statements, escaped", () => {
    expect(apply("@for i in 1..unknown", "${i}", "@end", "After")).toEqual([
      "\\@for i in 1..unknown",
      "After",
    ]);
    expect(apply("@for i in 3", "@end")).toEqual(["\\@for i in 3"]);
    expect(apply("@if unknown", "A", "@else", "B", "@end")).toEqual(["\\@if unknown", "B"]);
    expect(apply("@let x = 1 +", "${x}")).toEqual(["\\@let x = 1 +", "${x}"]);
    expect(apply("@end", "@else", "@elif 1", "  @for x")).toEqual([
      "\\@end",
      "\\@else",
      "\\@elif 1",
      "  \\@for x",
    ]);
    expect(apply("@if 1", "A", "@else", "B", "@else", "C", "@end")).toEqual(["A"]);
    expect(apply("@if 0", "A", "@else", "B", "@else", "C", "@end")).toEqual(["B", "\\@else", "C"]);
  });

  it("keeps the content of a block without @end", () => {
    expect(apply("@for i in 1..2", "${slideIndex}", "@if 1", "A", "@else", "B")).toEqual([
      "\\@for i in 1..2",
      "2",
      "\\@if 1",
      "A",
      "\\@else",
      "B",
    ]);
  });

  it("stops the loops after too many iterations", () => {
    const lines = apply("@for a in 1..200", "@for b in 1..100", "x", "@end", "@end");
    // Each iteration counts, the ones of the outer loop too: 99 × (1 + 100) = 9999.
    expect(MAX_ITERATIONS).toBe(10_000);
    expect(lines.filter((line) => line === "x")).toHaveLength(9900);
    expect(lines.slice(-2)).toEqual(["\\@for b in 1..100", "\\@for a in 1..200"]);
  });

  it("does not take other words for statements", () => {
    expect(apply("@format", "@iffy", "\\@for i in 1..2", "@endless")).toEqual([
      "@format",
      "@iffy",
      "\\@for i in 1..2",
      "@endless",
    ]);
  });
});
