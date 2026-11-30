# Pigpen cipher activity: modifying the code

The activity "Le chiffre « pigpen » des francs-maçons" shows how the pigpen cipher works.
The student types a text on the left; on the right, each letter is replaced by its geometric symbol.
There is no exercise and no correction: it is a playground.

- Only the 26 letters and spaces can be typed. Lower case letters are converted to upper case on the fly;
  any other character (accented letters, digits, punctuation, line breaks) is removed, not converted.
- Spaces are ignored in the encoded text: all the symbols are separated by the same gap.
- The help button next to the title opens a modal with the key of the cipher (`_/pigpen-key.png`).

## Files

```
pigpen/
├── page.tsx              # <PigpenPage />
├── info.fr.md            # Title in the list of activities
└── _/
    ├── pigpen.ts         # Pure logic: filtering of the text, shape of each symbol
    ├── pigpen.test.ts
    ├── pigpen-key.png    # Image of the key, shown by the help button
    ├── translation/      # Messages of the UI, in fr/en/de/it
    └── PigpenPage/
        ├── PigpenPage.tsx    # Header with help button, two columns
        ├── hooks.tsx         # usePigpen(): text, letters, caret; useShowKey(): the modal
        ├── PigpenSymbol/     # SVG of the symbol of one letter
        └── KeyDialog/        # Modal with the image of the key
```

## Where to change what

| I want to…                                 | Edit                                                                         |
| ------------------------------------------ | ---------------------------------------------------------------------------- |
| Change the title in the list of activities | `info.fr.md` (first `# ` line), then run `npm run activities` in `frontend/` |
| Change the title of the page               | `title` in `_/translation/translation.*.ts`                                  |
| Change the allowed characters              | `filterPlainText()` in `_/pigpen.ts`                                         |
| Change the drawing of a symbol             | `getGridShape()` / `WEDGES` in `_/pigpen.ts`                                 |
| Change the size of / gap between symbols   | `PigpenSymbol.module.css` (size), `> div` in `PigpenPage.module.css` (gap)   |
| Change the image of the key                | `_/pigpen-key.png` (black lines on a transparent background)                 |

## Logic

- Every symbol is drawn in a 10×10 SVG box. A–I are the cells of a tic-tac-toe grid (only the sides
  inside the grid are drawn), J–R the same cells with a dot. S–V are the wedges of an X, W–Z the same with a dot.
- Like in the image of the key, the dot is pushed towards the center of the grid (or towards the point of the wedge).
- When a forbidden character is removed, `usePigpen()` puts the caret back after the last character typed
  (otherwise React would move it to the end of the text).

Run the tests with `npx vitest run pigpen` from `frontend/`.

## Conventions

- Every message must be translated into the 4 languages (`fr` is the reference).
- The symbols are drawn with `currentColor`: use theme CSS variables for the colors (see `frontend/STYLES.md`).
- Format the files you change with `npx oxfmt <files>`. Don't format the whole project.
