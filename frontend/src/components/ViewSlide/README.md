# ViewSlide

Displays one slide of a deck of markdown slides.

```tsx
import { ViewSlide } from "@/components/ViewSlide";

const SLIDES = ["slides/intro/slide1.md", { fr: "slides/intro/slide2.md", en: "slides/intro/slide2.en.md" }];

<ViewSlide value={SLIDES} index={1} />;
```

## Attributes

| Attribute   | Type            | Description                                                                 |
| ----------- | --------------- | --------------------------------------------------------------------------- |
| `value`     | `SlideSource[]` | URLs of the markdown files of **all** the slides of the deck, in order.      |
| `index`     | `number`        | Index (starting at 0) of the slide to display. Clamped to the deck's range. |
| `className` | `string?`       | Extra CSS class for the root element.                                       |

A `SlideSource` is either:

- a single URL, used for all the languages (`"slides/intro/slide1.md"`);
- or one URL per language (`{ fr: "…/slide1.md", en: "…/slide1.en.md" }`).
  If the current language is missing, the first URL of the record is used.

The URLs are relative to the page (`document.baseURI`).
To display the slide at `index`, all the slides before it are loaded too:
they give the numbers of the titles and the background (see below).
Each file is only loaded once. If a file can't be loaded, an error message is displayed.

## Layout

The component fills its parent (`width` and `height` 100%) and centers its content vertically.
When the content is too big, the font is shrunk in steps of 5%, down to 60% of the normal size.
If the content still doesn't fit, the slide scrolls.
The size is computed again when the component is resized and when an image is loaded.

## Markdown syntax

A slide is GitHub-flavored markdown (tables, strikethrough, task lists…), displayed with `<Md>`.

- **Relative URLs** (images, links) are relative to the markdown file, not to the page:
  `![keyboard](keyboard.png)` is the file `keyboard.png` in the folder of the slide.
- Absolute links open in a new tab.

### Titles

Only the titles `#` and `##` are special, and only in the ATX form (`# Title`, not underlined).

- They are numbered across the whole deck: `1.`, `1.1`, `1.2`, `2.`, `2.1`…
- A title that is the same as the current one keeps its number.
- At the top of a slide, the titles that repeat the current ones are not displayed
  as titles: they become a small breadcrumb. This way, each slide can repeat its section
  and sub-section without numbering them again.

```md
# Selection

## With the mouse
```

### Pragmas

A pragma is a line that starts with `@`. It is never displayed.
Pragmas inside code blocks (` ``` ` or `~~~`) are ignored.

#### `@background`

```md
@background #fff background.webp #0004
```

Space separated layers, the first one at the bottom. Each layer is either:

- a color: `#rgb`, `#rgba`, `#rrggbb` or `#rrggbbaa`;
- or an image path, relative to the markdown file (displayed with `cover`).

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

#### Rules for the zones (`@float` and `@columns`)

- A zone can't contain another zone: a new `@float` or `@columns` closes the open zone.
- A `@}` outside a zone is ignored.
- A zone that is not closed ends with the slide.
- A pragma with invalid arguments (`@float center {`, `@columns {`…) is ignored.

## Files

- [`ViewSlide.tsx`](./ViewSlide.tsx): the component.
- [`hooks.ts`](./hooks.ts): loading of the files and fitting of the font size.
- [`deck.ts`](./deck.ts): parsing of the markdown (titles, pragmas), tested in [`deck.test.ts`](./deck.test.ts).
- [`SlideBlocks/`](./SlideBlocks/): display of the zones (`@float`, `@columns`).
