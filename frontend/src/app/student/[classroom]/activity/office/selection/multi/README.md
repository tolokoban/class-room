# Multi-selection activity — editing the pages

The teacher goes through a sequence of **pages** (slides and exercises), and the students
always see the same page as the teacher. The original specification is in [`PROMPT.md`](./PROMPT.md).

## Pages

The pages are listed in [`pages.ts`](./pages.ts), in `PAGES`. The page `n` of the route
`multi/[page]` is `PAGES[n - 1]`:

```ts
export const PAGES: MultiPage[] = [
  { kind: "slide", slide: "slide1" },
  { kind: "exercises", exercises: ["oneFile"], checkMinClicks: false },
  // ...
];
```

- `kind: "slide"`: displays the markdown file `slide` (name without `.md`) with `<ViewSlide>`
  (see `src/components/ViewSlide/`).
- `kind: "exercises"`: the exercises of `EXERCISES`, one after the other. The student must succeed
  in one to get the next one. With `checkMinClicks: true`, a student who used more clicks than
  needed is invited to try again, and the exercise is not counted as a success.

## Slides

The slides are markdown files in `frontend/public/slides/office/selection/multi/`, loaded by URL.
To add a slide, create its file and insert one line `{ kind: "slide", slide: "slide1-1" }` at the
right place in `PAGES`: nothing else needs to be renumbered. The deck `SLIDES` is derived from
`PAGES` (in the same order), so each slide must appear only once in `PAGES`.
For now, they only exist in French: to translate them, `SLIDES` must produce records like
`{ fr: "…/slide1.md", en: "…/slide1.en.md" }` instead of URLs.

- The titles `#` and `##` are numbered across the whole deck (`1.`, `1.1`, `1.2`…).
  A title that repeats the current one keeps its number, and when it is at the top of a slide,
  it is displayed as a small breadcrumb.
- `@background #fff img.webp` (space separated colors and images, the first one at the bottom)
  defines the background of this slide and of the next ones, until it is redefined.
  The image paths are relative to the markdown file.
- `@float right {` (or `@float left {`) … `@}`: the lines in between form a floating zone,
  displayed on the right (or the left) of the content that follows it (at most half the width).
  For instance `@float right {`, `![keyboard](keyboard.png)`, `@}` on three lines.
- `@columns 1fr 1fr {` … `@}`: the lines in between form a CSS grid whose `grid-template-columns`
  is the arguments of the pragma (`1fr 1fr` here). Each top-level element (paragraph, image, list…)
  is a cell, centered in it (`place-items: center`). Separate the cells with blank lines.
- The font is shrunk when the content is too big. If it is still too big with the smallest
  font (60%), the slide scrolls.

## Exercises

The exercises are defined in [`exercises.ts`](./exercises.ts), with the same type as those of the
activity `file-explorer` (see [`../_/exercise.ts`](../_/exercise.ts)): `initial` and `expected`
are indexes in `FILES` (`../_/files.ts`), and `solution` is one of the shortest solutions.
`exercises.test.ts` checks with the solver that each `solution` is optimal, and that every
exercise is used by exactly one page: run `npm test` after any change.

> ⚠️ The results of the students are stored by exercise id (`{ [id]: true }`), under the activity
> code `office/selection/multi`. Renaming an id loses the results for this exercise.

## Synchronization of the pages

- The current page is part of the current activity code of the class room
  (`office/selection/multi/3`). Activating the activity sets the code of page 1
  (see `getActivityStartCode()` in `src/utils/activity.ts`).
- The buttons `[<]` and `[>]` of the teacher change this code, but only if this activity
  is the current one. The students follow it with `ActivityWatcher` (every 2 seconds).
- In temporary-access mode, the visitor gets the buttons `[<]` and `[>]`: they change the
  current activity of the fake class room (in IndexedDB).
- Whoever has these buttons can also use the keyboard: left arrow for the previous page,
  right arrow or space for the next one (`useKeyboardNavigation()` in `frontend/src/utils/keyboard-navigation.ts`).
  The keys are ignored with a modifier (Ctrl/Shift…), in a text field, or when a dialog is open.
- The teacher's menu `[-]` (`_/MultiLayout/ResultsMenu/`) shows, for each exercise of the current
  page (numbered from 1 in each page), how many of the students seated in the class room succeeded.
  It is hidden on the slides, which have no results.
