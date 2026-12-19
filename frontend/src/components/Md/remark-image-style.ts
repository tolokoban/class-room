import type { Nodes, Root } from "mdast";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";

/** Same syntax as the `Md` component: CommonMark + Github Flavored Markdown. */
const PARSER = unified().use(remarkParse).use(remarkGfm);
/** Character of the Unicode private use area, replacing the CSS of the images in the source. */
const MASK = "";
const RX_MASK = /^+/;
/** Name of a CSS property, custom properties (`--color`) included. */
const RX_PROPERTY = /^-{0,2}[a-z][a-z\d-]*$/;
/**
 * Properties that are ignored, because they would let an image get out of its document
 * (to cover the whole screen of the teacher reading the work of a student, for instance).
 */
const FORBIDDEN_PROPERTIES = new Set(["position"]);

export interface ImageStyles {
  /** The Markdown source, where the CSS of the images (braces included) is masked. */
  source: string;
  /** The style of each image, by the offset of the end of the image in the source. */
  styles: Map<number, string>;
}

/**
 * Extract the CSS declarations written between braces right after the images:
 *
 * ```md
 * ![alt](image.png){
 *   width: 3em;
 *   box-shadow: 0 .25em .5em #0007
 * }
 * ```
 *
 * Everything up to the first `}` is taken as raw CSS, without any Markdown interpretation.
 * To write a literal brace after an image, escape it: `\{`.
 * The CSS is replaced by as many `MASK` characters in the returned source, so that the
 * offsets in the source stay the same (some remark plugins rely on them).
 *
 * Caveats:
 * - the braces must come right after the image, without any space between them;
 * - in a blockquote or a list, the markers of the following lines (`>`, indentation)
 *   are part of the CSS;
 * - a forgotten `}` makes the CSS end at the next `}` of the document, wherever it is.
 */
export function extractImageStyles(markdown: string): ImageStyles {
  const styles = new Map<number, string>();
  if (!markdown.includes("{")) return { source: markdown, styles };

  const ends: number[] = [];
  collectImageEnds(PARSER.parse(markdown), ends);
  ends.sort((a, b) => a - b);
  let source = markdown;
  let consumed = 0;
  for (const start of ends) {
    if (start < consumed || markdown[start] !== "{") continue;

    const end = markdown.indexOf("}", start + 1) + 1;
    if (end === 0) break;

    styles.set(start, parseStyle(markdown.slice(start + 1, end - 1)));
    source = source.slice(0, start) + MASK.repeat(end - start) + source.slice(end);
    consumed = end;
  }
  return { source, styles };
}

/** Push the end offset of each image of the tree (images inside code are just text). */
function collectImageEnds(node: Nodes, ends: number[]) {
  if (node.type === "image" || node.type === "imageReference") {
    const end = node.position?.end.offset;
    if (end !== undefined) ends.push(end);
  }
  if ("children" in node) {
    for (const child of node.children) collectImageEnds(child, ends);
  }
}

/**
 * Remark plugin giving their inline style to the images, and removing the masked CSS
 * that follows them.
 * @param styles As returned by `extractImageStyles()`, which also gives the source to parse.
 */
export function remarkImageStyle(styles: Map<number, string>) {
  return () => (tree: Root) => {
    if (styles.size > 0) visit(tree, styles);
  };
}

function visit(node: Nodes, styles: Map<number, string>) {
  if (!("children" in node)) return;

  const children: Nodes[] = node.children;
  for (let index = 0; index < children.length; index++) {
    const child = children[index];
    visit(child, styles);
    const next = children[index + 1];
    if ((child.type !== "image" && child.type !== "imageReference") || next?.type !== "text") {
      continue;
    }
    const style = styles.get(child.position?.end.offset ?? -1);
    const mask = RX_MASK.exec(next.value);
    if (style === undefined || !mask) continue;

    next.value = next.value.slice(mask[0].length);
    if (next.value === "") children.splice(index + 1, 1);
    if (style !== "") {
      const data = (child.data ?? {}) as { hProperties?: Record<string, unknown> };
      data.hProperties = { ...data.hProperties, style };
      child.data = data as typeof child.data;
    }
  }
}

/**
 * Normalize CSS declarations (`width: 3em; height: 2em`).
 * @returns The valid declarations, separated by `;`. Can be empty.
 */
export function parseStyle(declarations: string): string {
  return splitDeclarations(declarations)
    .flatMap((declaration) => {
      const colon = declaration.indexOf(":");
      if (colon < 0) return [];

      const property = declaration.slice(0, colon).trim().toLowerCase();
      const value = declaration
        .slice(colon + 1)
        .replace(/\s+/g, " ")
        .trim();
      if (!RX_PROPERTY.test(property) || FORBIDDEN_PROPERTIES.has(property) || value === "") {
        return [];
      }
      return [`${property}: ${value}`];
    })
    .join("; ");
}

/**
 * Split CSS declarations on the `;` that are neither in quotes nor in parentheses
 * (`url("data:image/png;base64,…")`).
 * Caveat: comments are not handled.
 */
function splitDeclarations(css: string): string[] {
  const declarations: string[] = [];
  let current = "";
  let depth = 0;
  let quote = "";
  for (const char of css) {
    if (quote !== "") {
      if (char === quote) quote = "";
    } else if (char === '"' || char === "'") quote = char;
    else if (char === "(") depth++;
    else if (char === ")") depth = Math.max(0, depth - 1);
    else if (char === ";" && depth === 0) {
      declarations.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  declarations.push(current);
  return declarations;
}
