/**
 * Parsing of a deck of markdown slides, for `<ViewSlide>`.
 *
 * Each slide depends on the slides before it:
 * - the titles `#` to `#####` are numbered across the whole deck (`1.`, `1.1`, `1.2`, `2.`…),
 *   according to the numbering of each level (by default, only `#` and `##` are numbered);
 *   a title `#` or `##` that is the same as the current one keeps its number;
 * - the titles at the top of a slide that repeat the current ones are not part of the content:
 *   they are displayed as a breadcrumb;
 * - the background (pragma `@background`) stays the same until it is redefined.
 *
 * The other titles at the top of a slide (before any other content, and outside of any
 * container) are its header: they are displayed at the top, while the rest is centered.
 *
 * Inside a slide, the lines between `@float left {` (or `@float right {`) and `@}` form a
 * floating zone: its content floats on the left (or the right) of the content that follows it.
 *
 * The lines between `@columns 1fr 2fr {` and `@}` form a grid zone: its top-level elements
 * (paragraphs, images, lists…) are the cells of a CSS grid, whose `grid-template-columns`
 * is the arguments of the pragma (`1fr 2fr` here).
 *
 * The lines between `@{` (or `@.class1.class2{`) and `@}` form a box: a `<div>` with these
 * classes. Boxes can be nested, and contain zones.
 *
 * The pragma `@class .selector {` … `}` defines CSS rules, scoped to the slide. Like the
 * background, they apply to this slide and the next ones.
 */

import { formatTitleNumber, getNumberings, type HeadingLevel, type Numbering } from "./style";

/** A slide whose markdown is already known. */
export interface SlideContent {
  /**
   * `null` for a slide that is not a markdown slide (an activity): like a `null` source, it is
   * skipped, but its tags and `disabled` count in the variables of the slides (see `variables.ts`).
   */
  markdown: string | null;
  /**
   * A disabled slide gets the titles, numbers, background and styles of the slides before it,
   * but it has no effect on the next slides, as if it was not in the deck.
   */
  disabled?: boolean;
  /** Tags of the slide: they choose the layers of styles applied to it (see `resolveSlideStyle()`). */
  tags?: string[];
}

/**
 * - the URL of a markdown file, for all the languages or per language;
 * - or the markdown itself (caveat: no language can be called "markdown");
 * - or `null` for something that is not a markdown slide (an exercise, for instance):
 *   it is skipped, and has no effect on the numbers of the titles of the next slides.
 */
export type SlideSource = string | Record<string, string> | SlideContent | null;

export interface BackgroundLayer {
  kind: "color" | "image";
  /** A color like `#f906`, or the absolute URL of an image. */
  value: string;
}

export interface BreadcrumbItem {
  level: 1 | 2;
  /** Numbered title, like `1.2 Utilisez votre clavier`. */
  label: string;
}

export type SlideFloat = "left" | "right";

/** A part of the content of a slide: some markdown, or a container of other blocks. */
export type SlideBlock = SlideMarkdown | SlideContainer;

export interface SlideMarkdown {
  /** Markdown content, with numbered titles and without pragmas nor breadcrumb titles. */
  markdown: string;
}

/**
 * A zone (pragmas `@float` and `@columns`) or a box (pragma `@{`), closed by `@}`.
 * Exactly one of `float`, `columns` and `classes` is defined.
 */
export interface SlideContainer {
  /** Defined if this block is a floating zone (pragma `@float`). */
  float?: SlideFloat;
  /** Defined if this block is a grid zone (pragma `@columns`): its `grid-template-columns`. */
  columns?: string;
  /** Defined if this block is a box (pragma `@{` or `@.class1.class2{`): its CSS classes. */
  classes?: string[];
  children: SlideBlock[];
}

/** Kind of zone opened by a pragma and closed by `@}`. */
type SlideZone = Pick<SlideContainer, "float" | "columns">;

export interface ParsedSlide {
  breadcrumb: BreadcrumbItem[];
  /**
   * Markdown of the numbered titles at the top of the slide, before any other content and
   * outside of any container (they are not part of `blocks`). Empty if there is none.
   */
  headings: string;
  /** Content of the slide, in order. Blocks without content are omitted. */
  blocks: SlideBlock[];
  /** Layers of the background, from the bottom to the top. Empty if never defined. */
  background: BackgroundLayer[];
  /** CSS rules of the pragmas `@class`, of this slide and the previous ones, in order. */
  styles: string[];
}

export interface SlideFile {
  /** Absolute URL of the markdown file: relative paths are resolved against it. */
  url: string;
  content: string;
  /** See `SlideContent.disabled`. */
  disabled?: boolean;
}

const RX_FENCE = /^\s*(```|~~~)/;
/**
 * A pragma may be indented by up to 3 spaces: with 4, the line would be in an indented code block
 * (where `@Override` must not be taken as a pragma).
 * The names `for`, `if`, `elif`, `else`, `end`, `let` and `skip` are reserved for the statements of the
 * templates, handled before the parsing (see `statements.ts`): never use them for a pragma.
 */
const RX_PRAGMA = /^ {0,3}@([A-Za-z]+)(.*)$/;
const RX_FLOAT_START = /^\s+(left|right)\s*\{\s*$/;
const RX_COLUMNS_START = /^\s+([^{]*[^\s{])\s*\{\s*$/;
const RX_ZONE_END = /^ {0,3}@\}\s*$/;
const RX_BOX_START = /^ {0,3}@((?:\.[A-Za-z_-][\w-]*)*)\s*\{\s*$/;
const RX_BOX_LIKE = /^ {0,3}@[.{]/;
const RX_TITLE = /^(#{1,5})\s+(.+?)\s*#*\s*$/;
const RX_COLOR = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;

/** Titles and background in effect after a slide. */
interface DeckContext {
  /** Current titles `#` and `##` (to detect the repeated ones). */
  titles: [string | null, string | null];
  /** Current number of each level of title (`counts[0]` for `#`). */
  counts: number[];
  /** Numbering of each level of title. */
  numberings: Numbering[];
  background: BackgroundLayer[];
  styles: string[];
}

/**
 * Parse all the slides of a deck, in order.
 * Caveat: titles are only recognized in the ATX form (`# Title`), not the underlined one.
 * @param numberings Numbering of each level of title (see `getNumberings()`).
 */
export function parseDeck(
  files: SlideFile[],
  numberings: Numbering[] = getNumberings(undefined),
): ParsedSlide[] {
  const context: DeckContext = {
    titles: [null, null],
    counts: numberings.map(() => 0),
    numberings,
    background: [],
    styles: [],
  };
  return files.map((file) =>
    // A disabled slide works on a copy: the next slides do not see its changes.
    parseSlide(file, file.disabled ? copyContext(context) : context),
  );
}

/**
 * @returns A copy of `context` that can be changed without changing it.
 * Only `titles` and `counts` are changed in place: the other arrays are always replaced.
 */
function copyContext(context: DeckContext): DeckContext {
  return { ...context, titles: [...context.titles], counts: [...context.counts] };
}

/** Parse one slide and update `context` for the next ones. */
function parseSlide({ url, content }: SlideFile, context: DeckContext): ParsedSlide {
  const breadcrumb: BreadcrumbItem[] = [];
  const blocks = new BlocksBuilder();
  /** Titles of the header of the slide (see `ParsedSlide.headings`). */
  const headings: string[] = [];
  /** We are still at the top of the slide, where repeated titles go to the breadcrumb. */
  let leading = true;
  /** We are still at the top of the slide, where the other titles go to the header. */
  let header = true;
  let inFence = false;
  /** Defined while reading the CSS rules of a pragma `@class`. */
  let css: CssCollector | undefined = undefined;
  for (const line of content.split(/\r?\n/)) {
    if (css) {
      if (css.push(line)) {
        context.styles = [...context.styles, css.text];
        css = undefined;
      }
      continue;
    }
    if (RX_FENCE.test(line)) {
      inFence = !inFence;
      leading = false;
      header = false;
      blocks.push(line);
      continue;
    }
    if (inFence) {
      blocks.push(line);
      continue;
    }

    if (RX_ZONE_END.test(line)) {
      header = false;
      blocks.close();
      continue;
    }
    const box = RX_BOX_START.exec(line);
    if (box) {
      header = false;
      blocks.openBox(box[1].split(".").filter((name) => name.length > 0));
      continue;
    }
    // An invalid box pragma (`@.1a{`, `@.a`…) is ignored.
    if (RX_BOX_LIKE.test(line)) continue;

    const pragma = RX_PRAGMA.exec(line);
    if (pragma) {
      if (pragma[1] === "background") context.background = parseBackground(pragma[2], url);
      if (pragma[1] === "class" && pragma[2].includes("{")) {
        css = new CssCollector();
        if (css.push(pragma[2])) {
          context.styles = [...context.styles, css.text];
          css = undefined;
        }
      }
      if (pragma[1] === "float") {
        const float = RX_FLOAT_START.exec(pragma[2]);
        if (float) {
          header = false;
          blocks.startZone({ float: float[1] as SlideFloat });
        }
      }
      if (pragma[1] === "columns") {
        const columns = RX_COLUMNS_START.exec(pragma[2]);
        if (columns) {
          header = false;
          blocks.startZone({ columns: columns[1] });
        }
      }
      continue;
    }

    const title = RX_TITLE.exec(line);
    if (title) {
      const level = title[1].length as HeadingLevel;
      const { label, repeated } = numberTitle(level, title[2], context);
      if (leading && repeated && level <= 2) {
        breadcrumb.push({ level: level as 1 | 2, label });
        continue;
      }

      leading = false;
      // The titles without number are kept as they are.
      const numbered = label === title[2] ? line : `${title[1]} ${label}`;
      if (header) headings.push(numbered);
      else blocks.push(numbered);
      continue;
    }

    if (line.trim() !== "") {
      leading = false;
      header = false;
    }
    blocks.push(line);
  }
  // A `@class` that is not closed ends with the slide.
  if (css) context.styles = [...context.styles, css.text];
  return {
    breadcrumb,
    headings: headings.join("\n\n"),
    blocks: blocks.build(),
    background: context.background,
    styles: context.styles,
  };
}

/**
 * Accumulate the lines of the CSS rules of a pragma `@class`, until its braces are balanced.
 * Caveat: braces are counted naively, even inside strings and comments.
 */
class CssCollector {
  private readonly lines: string[] = [];
  private depth = 0;

  /** @returns `true` when the rules are complete. */
  push(line: string): boolean {
    this.lines.push(line);
    for (const char of line) {
      if (char === "{") this.depth++;
      else if (char === "}") this.depth--;
    }
    return this.depth <= 0;
  }

  get text(): string {
    return this.lines.join("\n").trim();
  }
}

/**
 * Accumulate the lines of a slide into a tree of blocks, split by the zones (`@float`,
 * `@columns`) and the boxes (`@{`).
 * Caveat: zones cannot be nested: a zone pragma inside a zone closes it (and the boxes it
 * contains) and opens a new one. Boxes can be nested, and a box can contain a zone.
 * A `@}` closes the last opened container: outside of any container, it is ignored.
 * The containers that are not closed end with the slide. Zones without content are dropped.
 */
class BlocksBuilder {
  private readonly root: SlideBlock[] = [];
  /** Opened containers, from the outermost to the innermost. */
  private stack: SlideContainer[] = [];
  private lines: string[] = [];

  push(line: string) {
    this.lines.push(line);
  }

  startZone(zone: SlideZone) {
    this.flush();
    const index = this.stack.findIndex(isZone);
    if (index >= 0) this.stack = this.stack.slice(0, index);
    this.open({ ...zone, children: [] });
  }

  openBox(classes: string[]) {
    this.flush();
    this.open({ classes, children: [] });
  }

  close() {
    if (this.stack.length === 0) return;

    this.flush();
    this.stack.pop();
  }

  /** @returns The tree of blocks with content. */
  build(): SlideBlock[] {
    this.flush();
    return prune(this.root);
  }

  private get children(): SlideBlock[] {
    return this.stack[this.stack.length - 1]?.children ?? this.root;
  }

  private open(container: SlideContainer) {
    this.children.push(container);
    this.stack.push(container);
  }

  /** Close the current markdown block, and drop it if it has no content. */
  private flush() {
    const markdown = this.lines.join("\n").trim();
    this.lines = [];
    if (markdown === "") return;

    this.children.push({ markdown });
  }
}

function isZone(block: SlideBlock): boolean {
  return "children" in block && block.classes === undefined;
}

/** @returns The blocks without the zones that have no content (even nested). */
function prune(blocks: SlideBlock[]): SlideBlock[] {
  return blocks
    .map((block) => ("children" in block ? { ...block, children: prune(block.children) } : block))
    .filter((block) => !isZone(block) || ("children" in block && block.children.length > 0));
}

/**
 * Give its number to a title, and update the current titles of `context`: a new title
 * restarts the numbers of the levels below it.
 * @returns The numbered title (the text alone if its level is not numbered), and
 * `repeated: true` if it is a `#` or `##` that is the same as the current one.
 */
function numberTitle(
  level: HeadingLevel,
  text: string,
  context: DeckContext,
): { label: string; repeated: boolean } {
  const repeated = level <= 2 && text === context.titles[level - 1];
  if (!repeated) {
    if (level === 1) context.titles = [text, null];
    if (level === 2) context.titles[1] = text;
    context.counts[level - 1]++;
    context.counts.fill(0, level);
  }
  const number = formatTitleNumber(context.counts, level, context.numberings);
  return { label: number ? `${number} ${text}` : text, repeated };
}

/** An image in markdown: `![description](path)`, with an optional title after the path. */
const RX_MARKDOWN_IMAGE = /!\[[^\]]*\]\(\s*([^\s)]+)[^)]*\)/g;

/**
 * @param args Space separated colors (`#fff`, `#ff6277`, `#326598ee`…) and images: their paths,
 * relative to `baseUrl`, or their markdown (`![description](path)`).
 * The invalid URLs are ignored (`https://`, while the user is typing).
 */
function parseBackground(args: string, baseUrl: string): BackgroundLayer[] {
  return args
    .replace(RX_MARKDOWN_IMAGE, " $1 ")
    .trim()
    .split(/\s+/)
    .filter((item) => item.length > 0)
    .flatMap((item): BackgroundLayer[] => {
      if (RX_COLOR.test(item)) return [{ kind: "color", value: item }];

      return URL.canParse(item, baseUrl)
        ? [{ kind: "image", value: new URL(item, baseUrl).href }]
        : [];
    });
}

/**
 * @returns The CSS `background` of these layers, or `undefined` if there is none.
 * In CSS, the first layer is the top one: the order is reversed.
 */
export function backgroundToCss(layers: BackgroundLayer[]): string | undefined {
  if (layers.length === 0) return undefined;

  return [...layers]
    .reverse()
    .map(({ kind, value }) =>
      kind === "color"
        ? `linear-gradient(${value}, ${value})`
        : `url(${JSON.stringify(value)}) center / cover no-repeat`,
    )
    .join(", ");
}

/** @returns `true` if `source` is the markdown itself, not a URL. */
export function isSlideContent(source: SlideSource): source is SlideContent {
  return typeof source === "object" && source !== null && "markdown" in source;
}

/**
 * @returns The URL of `source` for the language `lang` (or the first one available).
 * It is `null` if there is no file to load.
 */
export function getSlideUrl(source: SlideSource, lang: string): string | null {
  if (source === null || isSlideContent(source)) return null;
  if (typeof source === "string") return source;

  return source[lang] ?? Object.values(source)[0] ?? "";
}
