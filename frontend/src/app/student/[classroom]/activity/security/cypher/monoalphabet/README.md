# Monoalphabetic substitution activities: modifying the code

Two activities share the same code:

- `discover/`: "Chiffrement par substitution monoalphabétique (exploration)".
  Each guess is immediately marked as correct or wrong.
- `frequencies/`: "Chiffrement par substitution monoalphabétique".
  No correction: the student must use the frequencies of the letters.

A French text is normalized (uppercase, no accents nor cedillas, apostrophes replaced by spaces),
then encoded with a random substitution key. The student fills a table with the plain letter
that stands for each encoded letter. The guesses are written under the encoded text.
A message appears once every letter of the text is correctly deciphered.

## Files

```
monoalphabet/
├── discover/
│   ├── page.tsx          # <MonoalphabetPage mode="discover" />
│   └── info.fr.md        # Title in the list of activities
├── frequencies/
│   ├── page.tsx          # <MonoalphabetPage mode="frequencies" />
│   └── info.fr.md
└── _/
    ├── text.ts           # The text to decipher (with its accents)
    ├── cipher.ts         # Pure logic: normalization, keys, encoding, counts, status of the guesses
    ├── cipher.test.ts
    ├── translation/      # Messages of the UI, in fr/en/de/it (shared by all the components below)
    └── MonoalphabetPage/
        ├── MonoalphabetPage.tsx  # Header, two columns, success message
        ├── hooks.ts              # useMonoalphabet(): key, guesses, selection
        ├── types.ts              # GuessesState, MonoalphabetMode
        ├── EncodedText/          # Left column: the text, one <p> per line
        │   └── EncodedWord/      # A word: encoded letters with the guesses below
        ├── SubstitutionTable/    # Right column, top: A-M / inputs / N-Z / inputs
        └── FrequencyList/        # Right column, bottom: letters sorted by frequency, with bars
```

## Where to change what

| I want to…                                   | Edit                                                                             |
| -------------------------------------------- | -------------------------------------------------------------------------------- |
| Change the title in the list of activities   | `*/info.fr.md` (first `# ` line), then run `npm run activities` in `frontend/`   |
| Change the title of a page                   | `titleDiscover` / `titleFrequencies` in `_/translation/translation.*.ts`         |
| Change the text to decipher                  | `_/text.ts`                                                                      |
| Change how the text is normalized            | `normalizeText()` in `_/cipher.ts`                                               |
| Change how the key is picked                 | `makeRandomKey()` in `_/cipher.ts`                                               |
| Change what each mode shows                  | `useMonoalphabet()` in `_/MonoalphabetPage/hooks.ts` and `getGuessStatus()`      |
| Change the winning condition                 | `isSolved()` in `_/cipher.ts`                                                    |
| Change the colors of correct / wrong guesses | `[data-status=…]` in `EncodedWord.module.css` and `SubstitutionTable.module.css` |

## Logic

- The key is a string of 26 letters: `key[i]` replaces `ALPHABET[i]`. `makeRandomKey()` builds a
  **derangement** (no letter is replaced by itself). A new key is picked at each mount and when
  the student clicks on "Nouveau texte".
- The guesses are stored per **encoded** letter: `guesses["Q"] = "E"` means "Q stands for E".
  `handleGuess()` keeps only the last letter typed, so typing in a filled input replaces its letter.
- `getGuessStatus()` gives the look of a guess:
  `correct`/`wrong` in `discover` mode (the decryption table is given),
  `conflict` (same plain letter given twice) or `guessed` in `frequencies` mode.
- Letters that don't occur in the text cannot be deduced, so `isSolved()` ignores them.
- Selecting a letter (click in the text, in the table or in the frequency list) highlights it
  everywhere and focuses its input (`handleSelect()`, through `input[data-letter=…]`).

Run the tests with `npx vitest run monoalphabet` from `frontend/`.

## Conventions

- The text to decipher is the subject of the exercise: it is in French and not translated.
  Every other message must be translated into the 4 languages (`fr` is the reference).
- The encoded text is in monospace, and each word is kept on one line (`EncodedWord`).
- Use theme CSS variables for the colors (see `frontend/STYLES.md`).
- Format the files you change with `npx oxfmt <files>`. Don't format the whole project.
