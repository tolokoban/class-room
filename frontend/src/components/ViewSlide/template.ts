/**
 * Templates `${expression}` in the markdown of the slides and of the markdown planes:
 * they are replaced by the value of the expression (see `expression.ts`), computed with the
 * variables of the slide (see `variables.ts`):
 * - `slideIndex`, `slideCount`: like `--slide-index` and `--slide-count`;
 * - `tagIndex("TAG")`: like `--tag-TAG-index`, or `-1` if the slide does not have the tag;
 * - `tagCount("TAG")`: like `--tag-TAG-count`, or `0` if no slide has the tag.
 *
 * A template is left as it is if its expression is not valid (syntax, unknown name, division
 * by zero…), if it is in code (a fenced block or inline code), or if it is escaped (`\${`).
 * An expression can be written on several lines: it goes from `${` to the matching `}`.
 */

import {
  evaluateExpression,
  type ExpressionContext,
  ExpressionError,
  type ExpressionValue,
  findStringEnd,
  toText,
} from "./expression";
import { type SlidePlane } from "./planes";
import {
  getTagVariable,
  SLIDE_COUNT_VARIABLE,
  SLIDE_INDEX_VARIABLE,
  type SlideVariables,
} from "./variables";

const RX_FENCE = /^\s*(```|~~~)/;
/**
 * Inline code: a run of backticks, up to the next run of the same length, in the same paragraph
 * (it never goes through a blank line).
 */
const RX_INLINE_CODE = /(?<!`)(`+)(?!`)(?:[^\n]|\n(?![ \t]*\n))*?[^`]\1(?!`)/g;

/** @returns The context of the expressions of the templates of a slide with these variables. */
export function makeTemplateContext(variables: SlideVariables): ExpressionContext {
  const tagValue = (kind: "index" | "count", fallback: number) => (tag?: ExpressionValue) => {
    if (typeof tag !== "string") throw new ExpressionError("The name of a tag is expected");
    const value = variables[getTagVariable(tag, kind)];
    return value === undefined ? fallback : Number(value);
  };
  return {
    variables: {
      slideIndex: Number(variables[SLIDE_INDEX_VARIABLE] ?? 0),
      slideCount: Number(variables[SLIDE_COUNT_VARIABLE] ?? 0),
    },
    functions: {
      tagIndex: tagValue("index", -1),
      tagCount: tagValue("count", 0),
    },
  };
}

/** @returns `markdown` with its templates `${…}` replaced (see `template.ts`). */
export function applyTemplates(markdown: string, context: ExpressionContext): string {
  if (!markdown.includes("${")) return markdown;

  return splitFencedCode(markdown)
    .map(({ code, text }) => (code ? text : applyTemplatesOutsideOfInlineCode(text, context)))
    .join("");
}

/** @returns The planes with the templates of their markdown replaced. */
export function applyPlanesTemplates(
  planes: SlidePlane[],
  context: ExpressionContext,
): SlidePlane[] {
  return planes.map((plane) =>
    plane.markdown?.includes("${")
      ? { ...plane, markdown: applyTemplates(plane.markdown, context) }
      : plane,
  );
}

/**
 * @returns The parts of `markdown`, in order: the fenced code blocks (from the line of the opening
 * fence to the line of the closing one, included) are `code`. Joined, they give `markdown`.
 */
function splitFencedCode(markdown: string): Array<{ code: boolean; text: string }> {
  const parts: Array<{ code: boolean; text: string }> = [];
  let fence: string | null = null;
  const lines = markdown.split("\n");
  lines.forEach((line, index) => {
    const text = index < lines.length - 1 ? `${line}\n` : line;
    const marker = RX_FENCE.exec(line)?.[1];
    const code = fence !== null || marker !== undefined;
    if (fence !== null) {
      if (marker === fence) fence = null;
    } else if (marker) {
      fence = marker;
    }
    const previous = parts[parts.length - 1];
    if (previous?.code === code) previous.text += text;
    else parts.push({ code, text });
  });
  return parts;
}

/** @returns The text with its templates replaced, but in its inline code. */
function applyTemplatesOutsideOfInlineCode(text: string, context: ExpressionContext): string {
  let result = "";
  let last = 0;
  for (const match of text.matchAll(RX_INLINE_CODE)) {
    result += applyTemplatesInText(text.slice(last, match.index), context) + match[0];
    last = match.index + match[0].length;
  }
  return result + applyTemplatesInText(text.slice(last), context);
}

function applyTemplatesInText(text: string, context: ExpressionContext): string {
  let result = "";
  let position = 0;
  for (;;) {
    const start = text.indexOf("${", position);
    if (start < 0) return result + text.slice(position);

    const end = findTemplateEnd(text, start + 2);
    const escaped = start > 0 && text.charAt(start - 1) === "\\";
    const value = end < 0 || escaped ? null : evaluate(text.slice(start + 2, end), context);
    if (value === null) {
      // Left as it is: the search goes on after `${`.
      result += text.slice(position, start + 2);
      position = start + 2;
    } else {
      result += text.slice(position, start) + value;
      position = end + 1;
    }
  }
}

/** @returns The index of the `}` that closes the template whose expression starts at `from`. */
function findTemplateEnd(text: string, from: number): number {
  for (let index = from; index < text.length; index++) {
    const char = text.charAt(index);
    if (char === "}") return index;
    if (char === '"' || char === "'") {
      index = findStringEnd(text, index);
      if (index < 0) return -1;
    }
  }
  return -1;
}

/** @returns The value of the expression as text, or `null` if it can't be evaluated. */
function evaluate(expression: string, context: ExpressionContext): string | null {
  try {
    const value = evaluateExpression(expression, context);
    return typeof value === "number" && !Number.isFinite(value) ? null : toText(value);
  } catch {
    return null;
  }
}
