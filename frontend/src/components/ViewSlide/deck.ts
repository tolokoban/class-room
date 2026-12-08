/**
 * Parsing of a deck of markdown slides, for `<ViewSlide>`.
 *
 * Each slide depends on the slides before it:
 * - the titles `#` and `##` are numbered across the whole deck (`1.`, `1.1`, `1.2`, `2.`…);
 *   a title that is the same as the current one keeps its number;
 * - the titles at the top of a slide that repeat the current ones are not part of the content:
 *   they are displayed as a breadcrumb;
 * - the background (pragma `@background`) stays the same until it is redefined.
 *
 * Inside a slide, the lines between `@float left {` (or `@float right {`) and `@}` form a
 * floating zone: its content floats on the left (or the right) of the content that follows it.
 *
 * The lines between `@columns 1fr 2fr {` and `@}` form a grid zone: its top-level elements
 * (paragraphs, images, lists…) are the cells of a CSS grid, whose `grid-template-columns`
 * is the arguments of the pragma (`1fr 2fr` here).
 */

/** URL of a markdown file, for all the languages or per language. */
export type SlideSource = string | Record<string, string>;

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

/** A part of the content of a slide, floating or not. */
export interface SlideBlock {
  /** Markdown content, with numbered titles and without pragmas nor breadcrumb titles. */
  markdown: string;
  /** Defined if this block is a floating zone (pragma `@float`). */
  float?: SlideFloat;
  /** Defined if this block is a grid zone (pragma `@columns`): its `grid-template-columns`. */
  columns?: string;
}

/** Kind of zone opened by a pragma and closed by `@}`. */
type SlideZone = Pick<SlideBlock, "float" | "columns">;

export interface ParsedSlide {
  breadcrumb: BreadcrumbItem[];
  /** Content of the slide, in order. Blocks without content are omitted. */
  blocks: SlideBlock[];
  /** Layers of the background, from the bottom to the top. Empty if never defined. */
  background: BackgroundLayer[];
}

export interface SlideFile {
  /** Absolute URL of the markdown file: relative paths are resolved against it. */
  url: string;
  content: string;
}

const RX_FENCE = /^\s*(```|~~~)/;
const RX_PRAGMA = /^@([A-Za-z]+)(.*)$/;
const RX_FLOAT_START = /^\s+(left|right)\s*\{\s*$/;
const RX_COLUMNS_START = /^\s+([^{]*[^\s{])\s*\{\s*$/;
const RX_ZONE_END = /^@\}\s*$/;
const RX_TITLE = /^(#{1,2})\s+(.+?)\s*#*\s*$/;
const RX_COLOR = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;

/** Titles and background in effect after a slide. */
interface DeckContext {
  h1: string | null;
  h2: string | null;
  h1Count: number;
  h2Count: number;
  background: BackgroundLayer[];
}

/**
 * Parse all the slides of a deck, in order.
 * Caveat: titles are only recognized in the ATX form (`# Title`), not the underlined one.
 */
export function parseDeck(files: SlideFile[]): ParsedSlide[] {
  const context: DeckContext = { h1: null, h2: null, h1Count: 0, h2Count: 0, background: [] };
  return files.map((file) => parseSlide(file, context));
}

/** Parse one slide and update `context` for the next ones. */
function parseSlide({ url, content }: SlideFile, context: DeckContext): ParsedSlide {
  const breadcrumb: BreadcrumbItem[] = [];
  const blocks = new BlocksBuilder();
  /** We are still at the top of the slide, where repeated titles go to the breadcrumb. */
  let leading = true;
  let inFence = false;
  for (const line of content.split(/\r?\n/)) {
    if (RX_FENCE.test(line)) {
      inFence = !inFence;
      leading = false;
      blocks.push(line);
      continue;
    }
    if (inFence) {
      blocks.push(line);
      continue;
    }

    if (RX_ZONE_END.test(line)) {
      blocks.endZone();
      continue;
    }
    const pragma = RX_PRAGMA.exec(line);
    if (pragma) {
      if (pragma[1] === "background") context.background = parseBackground(pragma[2], url);
      if (pragma[1] === "float") {
        const float = RX_FLOAT_START.exec(pragma[2]);
        if (float) blocks.startZone({ float: float[1] as SlideFloat });
      }
      if (pragma[1] === "columns") {
        const columns = RX_COLUMNS_START.exec(pragma[2]);
        if (columns) blocks.startZone({ columns: columns[1] });
      }
      continue;
    }

    const title = RX_TITLE.exec(line);
    if (title) {
      const level = title[1].length === 1 ? 1 : 2;
      const { label, repeated } = numberTitle(level, title[2], context);
      if (leading && repeated) {
        breadcrumb.push({ level, label });
        continue;
      }

      leading = false;
      blocks.push(`${title[1]} ${label}`);
      continue;
    }

    if (line.trim() !== "") leading = false;
    blocks.push(line);
  }
  return { breadcrumb, blocks: blocks.build(), background: context.background };
}

/**
 * Accumulate the lines of a slide into blocks, split by the zones (`@float`, `@columns`).
 * Caveat: zones cannot be nested: a zone pragma inside a zone closes it and opens a new one.
 * A `@}` outside a zone is ignored, and a zone that is not closed ends with the slide.
 */
class BlocksBuilder {
  private readonly blocks: SlideBlock[] = [];
  private lines: string[] = [];
  private zone: SlideZone | undefined = undefined;

  push(line: string) {
    this.lines.push(line);
  }

  startZone(zone: SlideZone) {
    this.flush();
    this.zone = zone;
  }

  endZone() {
    if (!this.zone) return;

    this.flush();
    this.zone = undefined;
  }

  /** @returns The blocks with content, the current one included. */
  build(): SlideBlock[] {
    this.flush();
    return this.blocks;
  }

  /** Close the current block, and drop it if it has no content. */
  private flush() {
    const markdown = this.lines.join("\n").trim();
    this.lines = [];
    if (markdown === "") return;

    this.blocks.push({ markdown, ...this.zone });
  }
}

/**
 * Give its number to a title, and update the current titles of `context`.
 * @returns The numbered title, and `repeated: true` if it is the same as the current one.
 */
function numberTitle(
  level: 1 | 2,
  text: string,
  context: DeckContext,
): { label: string; repeated: boolean } {
  if (level === 1) {
    const repeated = text === context.h1;
    if (!repeated) {
      context.h1 = text;
      context.h1Count++;
      context.h2 = null;
      context.h2Count = 0;
    }
    return { label: `${context.h1Count}. ${text}`, repeated };
  }

  const repeated = text === context.h2;
  if (!repeated) {
    context.h2 = text;
    context.h2Count++;
  }
  const number =
    context.h1Count > 0 ? `${context.h1Count}.${context.h2Count}` : `${context.h2Count}.`;
  return { label: `${number} ${text}`, repeated };
}

/**
 * @param args Space separated colors (`#fff`, `#ff6277`, `#326598ee`…) and image paths,
 * relative to `baseUrl`.
 */
function parseBackground(args: string, baseUrl: string): BackgroundLayer[] {
  return args
    .trim()
    .split(/\s+/)
    .filter((item) => item.length > 0)
    .map((item): BackgroundLayer =>
      RX_COLOR.test(item)
        ? { kind: "color", value: item }
        : { kind: "image", value: new URL(item, baseUrl).href },
    );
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

/** @returns The URL of `source` for the language `lang` (or the first one available). */
export function getSlideUrl(source: SlideSource, lang: string): string {
  if (typeof source === "string") return source;

  return source[lang] ?? Object.values(source)[0] ?? "";
}
