# ViewSlide

Displays one slide of a deck of markdown slides.

```tsx
import { ViewSlide } from "@/components/ViewSlide";

const SLIDES = [
  "slides/intro/slide1.md",
  { fr: "slides/intro/slide2.md", en: "slides/intro/slide2.en.md" },
];

<ViewSlide value={SLIDES} index={1} />;
```

## Attributes

| Attribute           | Type               | Description                                                                                                                                  |
| ------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`             | `SlideSource[]`    | **All** the slides of the deck, in order (see below).                                                                                        |
| `index`             | `number`           | Index (starting at 0) of the slide to display. Clamped to the deck's range.                                                                  |
| `resolveUrl`        | `(url) => string?` | Custom resolution of the URLs of the images and links (`image:12`), also of `url(image:12)` in the CSS of the styles and of `@class`.        |
| `resolvePreviewUrl` | `(src) => string?` | URL of a small preview of an image (`src` given by `resolveUrl`), displayed until the image is loaded, then it fades to the image in 100 ms. |
| `slideStyle`        | `SlideStyle?`      | Style of the titles of the whole deck (see below). It must be sanitized with `sanitizeSlideStyle()`.                                         |
| `className`         | `string?`          | Extra CSS class for the root element.                                                                                                        |

A `SlideSource` is either:

- the markdown itself (`{ markdown: "# Hello" }`): nothing is loaded;
- `null`, for something that is not a slide (an exercise): it is skipped, so it does not change
  the numbers of the titles, nor the background of the next slides;
- a single URL, used for all the languages (`"slides/intro/slide1.md"`);
- or one URL per language (`{ fr: "…/slide1.md", en: "…/slide1.en.md" }`).
  If the current language is missing, the first URL of the record is used.

The URLs are relative to the page (`document.baseURI`).
To display the slide at `index`, all the slides before it are loaded too:
they give the numbers of the titles and the background (see below).
Each file is only loaded once. If a file can't be loaded, an error message is displayed.

## Layout

The component fills its parent (`width` and `height` 100%).
The breadcrumb and the titles at the top of the slide (before any other content, and not inside
a `@float`, `@columns` or `@{` container) stay at the top; the rest of the content takes the
remaining space and is centered vertically.
The font size is relative to the size of the slide (4.725% of its smallest side), never to its
content: the sizes of the titles, of the deck style and of the classes are in `em` of it.
If the content doesn't fit, the slide scrolls.
The root element is a size container: in the CSS of the styles and of `@class`, the units
`cqw`, `cqh`, `cqmin`… are relative to the size of the slide (never use `vw`/`vh`: the previews
are smaller than the screen).

## Markdown syntax

A slide is GitHub-flavored markdown (tables, strikethrough, task lists…), displayed with `<Md>`.

- **Relative URLs** (images, links) are relative to the markdown file, not to the page:
  `![keyboard](keyboard.png)` is the file `keyboard.png` in the folder of the slide.
- Absolute links open in a new tab.
- An image can have an **inline style**: CSS declarations between braces, right after it
  (without space), on one or several lines: `![keyboard](keyboard.png){width: 10em}`.
  Everything up to the first `}` is raw CSS (no markdown in it); write `\{` for a literal brace.
  This syntax works everywhere `<Md>` is used (see `components/Md/remark-image-style.ts`).

### Titles

The titles are only recognized in the ATX form (`# Title`, not underlined).

- They are numbered across the whole deck: `1.`, `1.1`, `1.2`, `2.`, `2.1`…
  By default, only `#` and `##` are numbered; the attribute `slideStyle` chooses the numbering
  of each level, from `#` to `#####` (none, `1`, `a`, `A`, `i` or `I`). A title restarts
  the numbers of the levels below it; the levels that are not numbered are skipped.
- A title `#` or `##` that is the same as the current one keeps its number.
- At the top of a slide, the titles `#` and `##` that repeat the current ones are not displayed
  as titles: they become a small breadcrumb. This way, each slide can repeat its section
  and sub-section without numbering them again.
- The other titles at the top of a slide (before any paragraph, image, list, code block or
  container; pragmas like `@background` don't count) are its header: they are displayed at
  the top of the slide, above the vertically centered content.

### Emphasis and quotes

Only the titles can be in italic. The emphasis (`_word_` or `*word*`) stays straight and is
highlighted, as if with a fluorescent marker (`--theme-color-highlight`, see `src/index.css`).
The quotes (`> …`) are not in italic either: they use a serif font.

### Disabled slides

A slide given as `{ markdown, disabled: true }` gets the titles, numbers, background and
styles of the slides before it, but has no effect on the next slides: with `# First`,
`# Second` (disabled) and `# Third`, the titles are `1. First`, `2. Second` and `2. Third`.
The slides of a presentation that are disabled are given this way (see `useDeck()`).

### Style of the deck

The attribute `slideStyle` (`{ headings: { h1: {…}, …, h5: {…} } }`, see [`style.ts`](./style.ts))
sets the font, size, bold, italic, underline, strikethrough, colors, padding, margins and
numbering of each level of title. The missing attributes keep the default style
(`DEFAULT_HEADING_STYLES`, which matches `ViewSlide.module.css`). The breadcrumb gets the
font and the color of its titles. The rules of the pragmas `@class` come after these ones.

`slideStyle.layers` adds styles to some slides only, according to their tags
(`SlideContent.tags`, given by `useDeck()` for the slides of a presentation). Each layer has
rules: `+TAG` (the slide must have this tag) and `-TAG` (it must not have it). The layers
whose rules all match are applied in order on top of the default style, attribute by
attribute (see `resolveSlideStyle()`). The numbering is the same for every slide: a layer
never changes it.

```md
# Selection

## With the mouse
```

### Pragmas

A pragma is a line that starts with `@`, after at most 3 spaces. It is never displayed.
Pragmas inside code blocks (` ``` ` or `~~~`) are ignored.

The templates (`${expression}`, see `template.ts`) and the statements (`@for`, `@if`, `@elif`,
`@else`, `@let`, `@set`, `@skip`, `@end`, at any indentation, see `statements.ts`) are applied before: they can
generate pragmas. Their names are reserved. Their errors are displayed in the slide, translated,
on the error color (see `template-error.ts` and `<TemplateError>`).

#### `@background`

```md
@background #fff background.webp #0004
```

Space separated layers, the first one at the bottom. Each layer is either:

- a color: `#rgb`, `#rgba`, `#rrggbb` or `#rrggbbaa`;
- or an image path, relative to the markdown file (displayed with `cover`).

An image can also be written in markdown: `@background ![description](background.webp)`.

The background applies to this slide **and the next ones**, until it is redefined.

#### `@float`

```md
@float right {
![keyboard](keyboard.png)
@}

This text flows on the left of the image.
```

The lines between `@float left {` (or `@float right {`) and `@}` form a floating zone:
it floats on the left (or the right) of the content that follows it, and takes at most
half of the width.

#### `@columns`

```md
@columns 1fr 1fr {
![student](student.png)

![join](join.png)
@}
```

The lines between `@columns … {` and `@}` form a CSS grid. Everything between `@columns`
and `{` is the `grid-template-columns`, so `2fr 1fr` and `repeat(3, 1fr)` work too.
Each top-level element (paragraph, image, list…) is one cell: separate the cells with blank lines.
The cells are centered (`place-items: center`), with a gap of `1em`.

#### `@{` (boxes)

```md
@.yellow-box.big{

### Control

- Keeps the current selection
  @}
```

The lines between `@{` and `@}` form a box: a `<div>` around their content.
Put CSS classes between `@` and `{`, each one preceded by a dot: `@.class1.class2{`.
Boxes can be nested, and can contain zones. In a `@columns` zone, a box is **one** cell:
this is how several paragraphs, titles and lists end up in the same column.

#### `@class`

```md
@class .yellow-box {
box-shadow: 0 .25em .5em #000;
border: 10px solid yellow;
padding: 1em;

h3 {
margin-top: 0;
}
}
```

Defines CSS rules, typically for the classes of the boxes. Everything from the selector
to the `}` that balances the first `{` is CSS (nested rules are allowed); the rule can also
fit on a single line (`@class .red { color: red }`).

- The rules apply to this slide **and the next ones**, like `@background`.
  A later definition of the same class wins.
- They only apply inside the slide: `[data-slide-scope=…] { … }` is wrapped around them
  (CSS nesting), so `.yellow-box` can't change the rest of the application.
- Braces are counted naively: a `{` or `}` inside a CSS string or comment breaks the count.
  A `@class` that is not closed swallows the rest of the slide.

#### Rules for the containers (`@float`, `@columns` and `@{`)

- A `@}` closes the last opened container (zone or box). Outside of any container, it is ignored.
- A zone can't contain another zone: a new `@float` or `@columns` closes the open zone,
  and the boxes it contains.
- The containers that are not closed end with the slide.
- A zone without content is dropped. An empty box is kept (it can be decorative).
- A pragma with invalid arguments (`@float center {`, `@columns {`, `@.1a{`…) is ignored.

## Files

- [`ViewSlide.tsx`](./ViewSlide.tsx): the component.
- [`hooks.ts`](./hooks.ts): loading and parsing of the files.
- [`deck.ts`](./deck.ts): parsing of the markdown (titles, pragmas), tested in [`deck.test.ts`](./deck.test.ts).
- [`style.ts`](./style.ts): style of the deck (titles), its CSS and the numbering of the titles,
  tested in [`style.test.ts`](./style.test.ts).
- [`SlideHeader/`](./SlideHeader/): display of the breadcrumb and of the titles at the top.
- [`SlideBlocks/`](./SlideBlocks/): display of the tree of blocks; each block (markdown,
  zone or box) is displayed by [`SlideBlocks/SlideBlock/`](./SlideBlocks/SlideBlock/).
