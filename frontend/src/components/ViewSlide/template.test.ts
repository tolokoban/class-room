import { describe, expect, it } from "vitest";

import { evaluateExpression, ExpressionError } from "./expression";
import { MAX_ITERATIONS } from "./statements";
import { applyTemplates, makeTemplateContext } from "./template";
import { decodeTemplateError, splitTemplateErrors } from "./template-error";

const CONTEXT = makeTemplateContext({
  "--slide-index": "2",
  "--slide-count": "12",
  "--tag-EXERCISE-index": "1",
  "--tag-EXERCISE-count": "4",
  "--tag-MY-TAG-count": "3",
});

/** @returns The text, with its errors written `⟦code arg1 arg2 | source⟧` (or `⟦@…⟧` for a statement). */
function readable(text: string): string {
  return splitTemplateErrors(text)
    .map((part) => {
      if ("text" in part) return part.text;
      const error = decodeTemplateError(part.error)!;
      const at = error.kind === "statement" ? "@" : "";
      return `⟦${at}${[error.code, ...error.args].join(" ")} | ${error.source}⟧`;
    })
    .join("");
}

function apply(markdown: string): string {
  return readable(applyTemplates(markdown, CONTEXT));
}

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
    ['join(1..3, " | ")', "1 | 2 | 3"],
    ['join([], ",")', ""],
    ['join([0.5, "a", [1, 2]], "-")', "0.5-a-1, 2"],
    ['split("a,b,,c", ",")', ["a", "b", "", "c"]],
    ['split("ab😀", "")', ["a", "b", "😀"]],
    ['split(2024, "")', ["2", "0", "2", "4"]],
    ['split("", ",")', [""]],
    ['join(split("a b c", " "), "+")', "a+b+c"],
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
    "join(1..3)",
    'join("abc", ",")',
    "join([1], [2])",
    'split([1], ",")',
    'split("a", ",", 1)',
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
    ["Hello ${name}!", "Hello ⟦unknownVariable name | ${name}⟧!"],
    ["${1 / 0}", "⟦divisionByZero | ${1 / 0}⟧"],
    ["${3 * * 2}", "⟦unexpectedToken * | ${3 * * 2}⟧"],
    ['${"a" + }', '⟦unexpectedEnd | ${"a" + }⟧'],
    ["${[1, 2][5]}", "⟦noItem 5 | ${[1, 2][5]}⟧"],
    ["\\${slideIndex}", "\\${slideIndex}"],
    ["A ${slideIndex + 1\nB", "A ⟦missingBrace | ${slideIndex + 1⟧\nB"],
    ["`${slideIndex}` and ${slideIndex}", "`${slideIndex}` and 2"],
    ["``a ` ${slideIndex}`` ${slideIndex}", "``a ` ${slideIndex}`` 2"],
  ])("%s → %s", (markdown, expected) => {
    expect(apply(markdown)).toBe(expected);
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
  const lines = (...source: string[]) => apply(source.join("\n")).split("\n");

  it("repeats the lines of a loop", () => {
    expect(lines("@for i in 0..2", "- ${i} × 3 = ${3 * i}", "@end", "Done")).toEqual([
      "- 0 × 3 = 0",
      "- 1 × 3 = 3",
      "- 2 × 3 = 6",
      "Done",
    ]);
  });

  it("gives the index and the item of a list", () => {
    expect(lines('@for i, name in ["Ann", "Bob"]', "${i + 1}. ${name}", "@end")).toEqual([
      "1. Ann",
      "2. Bob",
    ]);
  });

  it("nests the loops, even indented, and keeps the indentation of the content", () => {
    expect(lines("@for a in 1..2", "  @for b in 1..2", "  - ${a}${b}", "  @end", "@end")).toEqual([
      "  - 11",
      "  - 12",
      "  - 21",
      "  - 22",
    ]);
  });

  it("keeps the lines of the first true condition", () => {
    const choose = (condition: string) =>
      lines(`@if ${condition}`, "A", "@elif slideIndex == 2", "B", "@else", "C", "@end");
    expect(choose("slideIndex == 2 && 1")).toEqual(["A"]);
    expect(choose("0")).toEqual(["B"]);
    expect(lines("@if 0", "A", "@else", "C", "@end")).toEqual(["C"]);
    expect(lines("@if 0", "A", "@end", "D")).toEqual(["D"]);
  });

  it("defines variables, local to the loops", () => {
    expect(
      lines(
        "@let n = 2",
        "@for i in 1..n",
        "@let square = i * i",
        "${square}",
        "@end",
        "${square}",
      ),
    ).toEqual(["1", "4", "⟦unknownVariable square | ${square}⟧"]);
    expect(lines("@for i in 1..2", "@end", "${i}")).toEqual(["⟦unknownVariable i | ${i}⟧"]);
  });

  it("does not modify the context", () => {
    applyTemplates("@let slideIndex = 5", CONTEXT);
    expect(CONTEXT.variables.slideIndex).toBe(2);
  });

  it("repeats the blank lines and the pragmas", () => {
    expect(lines("@for i in 1..2", "@{", "${i}", "@}", "", "@end")).toEqual([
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
    expect(lines("@for i in 1..2", "${i == 1", '  ? "one" : "two"}', "@end")).toEqual([
      "one",
      "two",
    ]);
  });

  it("ignores the statements in fenced code, and repeats the code", () => {
    expect(lines("@for i in 1..2", "```", "@end ${i}", "```", "@end")).toEqual([
      "```",
      "@end ${i}",
      "```",
      "```",
      "@end ${i}",
      "```",
    ]);
  });

  it("replaces the invalid statements by errors", () => {
    expect(lines("@for i in 1..unknown", "${i}", "@end", "After")).toEqual([
      "⟦@unknownVariable unknown | @for i in 1..unknown⟧",
      "After",
    ]);
    expect(lines("@for i in 3", "@end")).toEqual(["⟦@listExpected 3 | @for i in 3⟧"]);
    expect(lines("@if unknown", "A", "@else", "B", "@end")).toEqual([
      "⟦@unknownVariable unknown | @if unknown⟧",
      "B",
    ]);
    expect(lines("@let x = 1 +", "${x}")).toEqual([
      "⟦@unexpectedEnd | @let x = 1 +⟧",
      "⟦unknownVariable x | ${x}⟧",
    ]);
    expect(lines("@end", "@else", "@elif 1", "@for x", "@let 1 = 2", "@if")).toEqual([
      "⟦@endWithoutBlock | @end⟧",
      "⟦@noOpenIf else | @else⟧",
      "⟦@noOpenIf elif | @elif 1⟧",
      "⟦@forSyntax | @for x⟧",
      "⟦@letSyntax | @let 1 = 2⟧",
      "⟦@conditionExpected if | @if⟧",
    ]);
    expect(lines("@if 1", "@elif", "@else 2", "@end 3", "@end")).toEqual([
      "⟦@conditionExpected elif | @elif⟧",
      "⟦@nothingExpected else | @else 2⟧",
      "⟦@nothingExpected end | @end 3⟧",
    ]);
    expect(lines("@if 0", "A", "@else", "B", "@else", "C", "@end")).toEqual([
      "B",
      "⟦@noOpenIf else | @else⟧",
      "C",
    ]);
  });

  it("keeps the indentation of an error, up to 3 spaces", () => {
    expect(lines("- A", "  @for", "      @if")).toEqual([
      "- A",
      "  ⟦@forSyntax | @for⟧",
      "   ⟦@conditionExpected if | @if⟧",
    ]);
  });

  it("skips the content of @skip for the first or the last iteration", () => {
    expect(lines("@for x in 1..3", "@skip first", ", ", "@end", "${x}", "@end").join("")).toBe(
      ", 1, 2, 3".slice(2),
    );
    expect(lines("@for x in 1..3", "${x}", "@skip last", "---", "@end", "@end")).toEqual([
      "1",
      "---",
      "2",
      "---",
      "3",
    ]);
    expect(
      lines("@for x in [7]", "@skip first", "A", "@end", "@skip last", "B", "@end", "@end"),
    ).toEqual([""]);
  });

  it("skips for the closest loop, even inside a @if", () => {
    expect(
      lines(
        "@for a in 1..2",
        "@for b in 1..2",
        "@if 1",
        "@skip first",
        "${a}${b}",
        "@end",
        "@end",
        "@end",
        "@end",
      ),
    ).toEqual(["12", "22"]);
  });

  it("refuses @skip outside of a loop, or with a wrong argument", () => {
    expect(lines("@skip first", "A", "@end")).toEqual([
      "⟦@skipOutsideLoop | @skip first⟧",
      "A",
      "⟦@endWithoutBlock | @end⟧",
    ]);
    expect(lines("@for x in 1..2", "@skip second", "@end")).toEqual([
      "⟦@skipSyntax | @skip second⟧",
      "⟦@skipSyntax | @skip second⟧",
    ]);
    // The `@end` closes the `@skip`: the `@for` has none.
    expect(lines("@for x in 1..2", "@skip last", "${x}", "@end")).toEqual([
      "⟦@missingEnd for | @for x in 1..2⟧",
      "⟦unknownVariable x | ${x}⟧",
    ]);
    expect(lines("@for x in 1..2", "@skip last", "${x}")).toEqual([
      "⟦@missingEnd for | @for x in 1..2⟧",
      "⟦@missingEnd skip | @skip last⟧",
      "⟦unknownVariable x | ${x}⟧",
    ]);
  });

  it("keeps the content of a block without @end", () => {
    expect(lines("@for i in 1..2", "${slideIndex}", "@if 1", "A", "@else", "B")).toEqual([
      "⟦@missingEnd for | @for i in 1..2⟧",
      "2",
      "⟦@missingEnd if | @if 1⟧",
      "A",
      "B",
    ]);
  });

  it("stops the loops after too many iterations", () => {
    const output = lines("@for a in 1..200", "@for b in 1..100", "x", "@end", "@end");
    // Each iteration counts, the ones of the outer loop too: 99 × (1 + 100) = 9999.
    expect(MAX_ITERATIONS).toBe(10_000);
    expect(output.filter((line) => line === "x")).toHaveLength(9900);
    expect(output.slice(-2)).toEqual([
      "⟦@tooManyIterations 10000 | @for b in 1..100⟧",
      "⟦@tooManyIterations 10000 | @for a in 1..200⟧",
    ]);
  });

  it("changes the closest variable with @set, even from inside of the loops", () => {
    expect(
      lines(
        '@let row = "|"',
        "@for i in 1..3",
        "@let square = i * i",
        '@set row = row + " " + square + " |"',
        "@end",
        "${row}",
      ),
    ).toEqual(["| 1 | 4 | 9 |"]);
    // `@set` changes the variable of the closest scope that defines it: here, the one of the loop.
    expect(
      lines(
        "@let x = 1",
        "@for i in 1..2",
        "@let x = 10",
        "@set x = x + i",
        "${x}",
        "@end",
        "${x}",
      ),
    ).toEqual(["11", "12", "1"]);
  });

  it("refuses @set on an unknown variable, or with a wrong syntax", () => {
    expect(lines("@set x = 1", "@set 1 = 2", "@set y", "${x}")).toEqual([
      "⟦@unknownVariable x | @set x = 1⟧",
      "⟦@setSyntax | @set 1 = 2⟧",
      "⟦@setSyntax | @set y⟧",
      "⟦unknownVariable x | ${x}⟧",
    ]);
  });

  it("does not modify the context with @set", () => {
    applyTemplates("@set slideIndex = 5", CONTEXT);
    expect(CONTEXT.variables.slideIndex).toBe(2);
  });

  it("builds a table with @set and join()", () => {
    expect(
      lines(
        '@let header = "| × |"',
        '@let separator = "|---|"',
        "@for j in 1..3",
        '@set header = header + " " + j + " |"',
        '@set separator = separator + "---|"',
        "@end",
        "${header}",
        "${separator}",
        "@for i in 1..2",
        "@let cells = []",
        "@for j in 1..3",
        "@set cells = cells + [i * j]",
        "@end",
        '| **${i}** | ${join(cells, " | ")} |',
        "@end",
      ),
    ).toEqual([
      "| × | 1 | 2 | 3 |",
      "|---|---|---|---|",
      "| **1** | 1 | 2 | 3 |",
      "| **2** | 2 | 4 | 6 |",
    ]);
  });

  it("does not take other words for statements", () => {
    expect(
      lines("@format", "@iffy", "@skipper", "@settings", "\\@for i in 1..2", "@endless"),
    ).toEqual(["@format", "@iffy", "@skipper", "@settings", "\\@for i in 1..2", "@endless"]);
  });
});
