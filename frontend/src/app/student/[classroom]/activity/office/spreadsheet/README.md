# Spreadsheet activity — editing the exercises

In this activity, the student sees an **expected sheet** (values only, the formulas are hidden
and the cells with a formula are marked "Fx") and must reproduce it in their own sheet,
using formulas. All the exercises are defined in a single file: [`exercises.ts`](./exercises.ts).

## Where the exercises live

```ts
export const EXERCISES: Record<string, Exercise> = {
  firstFormula: {
    title: { fr: "Multiplier par deux", en: "", de: "", it: "" },
    expected: {
      A1: "7",
      A2: "=A1*2",
    },
    notions: [1, 7],
  },
  // ...
};
```

- The **key** (`firstFormula`, `ex561bu0tr`, ...) is the id of the exercise.
- The exercises are given to the students **in the order of declaration** in this object.
  To reorder them, move the entries in the file.
- The type of an exercise is defined in [`_/exercise.ts`](./_/exercise.ts).

> ⚠️ The progress of the students (solved exercises) is stored by id, in the session storage.
> Renaming an id makes the exercise "unsolved" again; don't do it for no reason.
> Ids must be unique.

## Fields of an exercise

| Field            | Required | Description                                                                                                                                                                        |
| ---------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`          | yes      | Title in each language (`fr`, `en`, `de`, `it`). Fill the four of them (some old exercises still have empty translations).                                                         |
| `expected`       | yes      | The sheet the student must reproduce (see [Cells](#cells)).                                                                                                                        |
| `expectedFormat` | no       | Formatting the student must reproduce: for now, the merged cells (see [Formatting](#formatting-merged-cells)).                                                                     |
| `initialFormat`  | no       | Formatting of the student's sheet at the start of the exercise (same shape as `expectedFormat`). None by default.                                                                  |
| `initial`        | no       | Content of the student's sheet at the start of the exercise. Empty by default. Useful to give the data and only ask for the formulas.                                              |
| `nocopy`         | no       | `true` forbids copying the cells of the expected sheet: the student must type the data. By default, copying is allowed, but only the computed values are copied, not the formulas. |
| `mustUseDollar`  | no       | Cells (`"B2"`, ...) whose formula should contain at least one `$`. A sheet without them is still accepted, but the success dialog gives a hint about absolute references.          |
| `notions`        | no       | Numbers of the notions needed for this exercise (see [Notions](#notions)). Shown by the help button, and after a failure or a success.                                             |

## Cells

A sheet is a `Record<string, string>`: the key of a cell (`"A1"`, `"C12"`) → its raw content.
Only non-empty cells are listed. The sheet has **5 columns (A to E) and 30 rows**
(see `COLUMNS` and `ROWS` in [`_/Sheet/engine/address.ts`](./_/Sheet/engine/address.ts)).

The content is always written in the **canonical (english) form**, whatever the language of the user,
who will see it translated:

- numbers use a dot: `"1.1"` (not `"1,1"`);
- formulas start with `=`, use english function names and a comma between arguments:
  `"=SUM(A1:A3, C1:C3)"` (not `"=SOMME(A1:A3; C1:C3)"`);
- logical values are `TRUE` / `FALSE`;
- texts are plain strings (`"Prix"`), and texts inside a formula use double quotes: `'=A1&" CHF"'`.

Available functions (see `FUNCTION_NAMES` in [`_/Sheet/engine/locale.ts`](./_/Sheet/engine/locale.ts)):
`SUM`, `COUNT`, `COUNTA`, `COUNTIF`, `COUNTIFS`, `AVERAGE`, `IF`, `AND`, `OR`, `NOT`, `XLOOKUP`.
Operators: `+ - * /`, `&`, `= <> < > <= >=`, parentheses, ranges `A1:B5`, and `$` for absolute references.
An argument can be omitted (`=XLOOKUP(B2, A1:A5, C1:C5, , -1)`): it is then like an empty cell.

Each of these functions is documented for the students in the full screen "Help on functions"
(link "Formules" of the help dialog): see the translations of
[`_/HelpButton/Help/FunctionsHelp/`](./_/HelpButton/Help/FunctionsHelp/translation/).
A function added to `FUNCTION_NAMES` must get its documentation there, in the four languages
(the key is the english name; TypeScript rejects a missing one).

## Formatting (merged cells)

The formatting of a sheet is stored apart from its cells, in a `SheetFormat`
(see [`_/Sheet/engine/format.ts`](./_/Sheet/engine/format.ts)). For now, it only holds the merged cells:

```ts
expected: {
  A9: "Promu si la moyenne est d'au moins 4...",
},
expectedFormat: { merges: ["A9:E9"] },
```

- A merged range is written like a range of a formula (`"A9:E9"`), top-left corner first.
  Merged ranges must not overlap (the overlapping ones are ignored).
- Only the **top-left cell** of a merged range holds a content: put the text in `A9`, not in `B9`.
  The contents of the other cells of the range are never displayed.
- Other kinds of formatting (alignment, bold, borders...) are meant to be added as new fields of `SheetFormat`.

The student merges cells with the button to the right of the formula bar (their sheet only):
it merges the selection, or unmerges it if the selection is exactly a merged range.
Like in Excel, only the content of the top-left cell is kept (after a confirmation).

## How the student's sheet is checked

The checking is done in [`_/match.ts`](./_/match.ts). Keep these rules in mind when designing an exercise:

- **Only the cells of `expected` holding a formula are checked.** The values (numbers, texts)
  are not compared: the student may put any data they want, as long as the formulas give the right results.
- A formula is accepted if it is **equivalent** to the expected one (`=2*A1` is as good as `=A1*2`).
  To detect it, the numbers of the expected sheet (cells without formula) are replaced several
  times with random integers of the same magnitude, in both sheets, and the results are compared again.
- A cell is wrong if it holds a value instead of a formula, or a formula without any reference
  (like `=14`) while the expected one has references.
- A cell is wrong if its formula uses **no function** while the expected one uses some
  (like `=A1+A2+A3` instead of `=SUM(A1:A3)`), even if the results are right: the failure dialog
  tells the student which functions to use. Any function is accepted, though (`=AVERAGE(A1:A3)*3` is fine).
- Formulas that are **longer** than the expected ones (spaces ignored) are accepted, but listed
  in the success dialog. So write the shortest natural solution in `expected`.
- Errors count as values: an expected `#DIV/0!` must be reproduced (see the exercise `exdiv0k3n7`).

The merged cells are checked too (see [`_/match-format.ts`](./_/match-format.ts)):

- the merged ranges must be **exactly** the ones of `expectedFormat` (no missing one, no extra one);
- if the top-left cell of an expected merged range has a content, the student's one must have a content too
  (as for the other values, the content itself is not compared);
- if the exercise expects merged cells and the student has merged none, the failure dialog tells them
  that a merge of cells is needed.

Because of the random numbers, avoid exercises whose result only makes sense with the exact given
data (for instance a condition comparing two cells that happen to be equal): the random values may
break it. With `XLOOKUP`, numeric keys almost never match after randomization (the result
is then `#N/A` in both sheets): that's fine, and it even rejects a direct reference like `=B4` instead of
the lookup. But an approximate lookup (`-1`) may find nothing once the thresholds are randomized,
so give its 4th argument (`if_not_found`) explicitly in the expected formula (see `exxlkp5bm`),
otherwise a student who writes a valid one is rejected. The random integers are drawn between 0 and twice the original number (at least 10),
so a condition like `=IF(A1>10, ...)` is tested on both sides of its threshold, which is what we want.

## Adding an exercise

The easiest way is to build it in the application:

1. Log in as a **teacher** and open the spreadsheet activity (a teacher can browse all the
   exercises with the arrows, even unsolved ones).
2. Build the expected sheet in "your sheet", with its formulas.
3. Click the **Copy** button (visible to teachers only). The sheet is copied to the clipboard
   in the format of `exercises.ts`, with a new random id (see [`_/exercise-code.ts`](./_/exercise-code.ts)).
   The merged cells are copied in `expectedFormat`.
4. Paste it in `EXERCISES`, at the position where it should appear.
5. Fill the `title` in the four languages and add the `notions` (and `initial`, `initialFormat`,
   `nocopy`, `mustUseDollar` if needed).

Of course, you can also write the entry by hand. An id like `ex` + a few random characters
is the convention, but any unique key works.

## Notions

A notion is a number `N` that refers to the key `notionN` of the translations in
[`_/NotionList/translation/`](./_/NotionList/translation/). The type `Notion`
([`_/NotionList/notion.ts`](./_/NotionList/notion.ts)) is derived from the keys of
`translation.fr.ts`, so TypeScript rejects a number that does not exist.

To add a new notion:

1. Add `notion26: "..."` (next free number) to `translation.fr.ts`.
2. Add the same key to `translation.en.ts`, `translation.de.ts` and `translation.it.ts`
   (they are typed as `typeof FR`, so a missing key does not compile).
3. Use `26` in the `notions` of the exercises.

Don't renumber the existing notions: they are referenced by number in `exercises.ts`.

## Checking your changes

```sh
cd frontend
npm test   # vitest: engine, matching and exercise-code tests
```

Then try the exercise in the application, as a teacher, and check that the expected solution
(and some equivalent variants) is accepted.
