/**
 * Templates `${expression}` in the markdown of the slides and of the markdown planes:
 * they are replaced by the value of the expression (see `expression.ts`), computed with the
 * variables of the slide (see `variables.ts`):
 * - `slideIndex`, `slideCount`: like `--slide-index` and `--slide-count`;
 * - `tagIndex("TAG")`: like `--tag-TAG-index`, or `-1` if the slide does not have the tag;
 * - `tagCount("TAG")`: like `--tag-TAG-count`, or `0` if no slide has the tag.
 *
 * A template is left as it is if its expression is not valid (syntax, unknown name, division
 * by zero…), if it is in code (a fenced block or inline code), if it is escaped (`\${`), or if it
 * is not closed on the same line.
 */

import { type ParsedSlide, type SlideBlock } from "./deck";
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
/** Inline code: a run of backticks, up to the next run of the same length. */
const RX_INLINE_CODE = /(?<!`)(`+)(?!`)[\s\S]*?[^`]\1(?!`)/g;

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

  let fence: string | null = null;
  return markdown
    .split("\n")
    .map((line) => {
      const marker = RX_FENCE.exec(line)?.[1];
      if (fence !== null) {
        if (marker === fence) fence = null;
        return line;
      }
      if (marker) {
        fence = marker;
        return line;
      }
      return applyTemplatesOutsideOfCode(line, context);
    })
    .join("\n");
}

/** @returns The slide with the templates of its titles, breadcrumb and blocks replaced. */
export function applySlideTemplates(slide: ParsedSlide, context: ExpressionContext): ParsedSlide {
  const apply = (markdown: string) => applyTemplates(markdown, context);
  return {
    ...slide,
    headings: apply(slide.headings),
    breadcrumb: slide.breadcrumb.map((item) => ({ ...item, label: apply(item.label) })),
    blocks: applyBlocksTemplates(slide.blocks, apply),
  };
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

function applyBlocksTemplates(
  blocks: SlideBlock[],
  apply: (markdown: string) => string,
): SlideBlock[] {
  return blocks.map((block) =>
    "children" in block
      ? { ...block, children: applyBlocksTemplates(block.children, apply) }
      : { markdown: apply(block.markdown) },
  );
}

/** @returns The line with its templates replaced, but in its inline code. */
function applyTemplatesOutsideOfCode(line: string, context: ExpressionContext): string {
  let result = "";
  let last = 0;
  for (const match of line.matchAll(RX_INLINE_CODE)) {
    result += applyTemplatesInText(line.slice(last, match.index), context) + match[0];
    last = match.index + match[0].length;
  }
  return result + applyTemplatesInText(line.slice(last), context);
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
