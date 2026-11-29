# Monoalphabetic substitution activity: modifying the code

The activity `frequencies/` ("Chiffrement par substitution monoalphabétique") keeps its code in `_/`,
so that other activities on the same cipher can reuse it.

A French text is normalized (uppercase, no accents nor cedillas, apostrophes replaced by spaces),
then encoded with a random substitution key. The student fills a table with the plain letter
that stands for each encoded letter. As soon as a guess is typed, it replaces the encoded letter in the text
(bold blue on an orange background).
There is no correction at all: no guess is ever marked as right or wrong. Only the text tells the
student if it makes sense. The only hint is in the substitution table: inputs holding the same
plain letter get a red background (`findDuplicates()` in `_/cipher.ts`).
A message appears once every letter of the text is correctly deciphered.

## Files

```
monoalphabet/
├── frequencies/
│   ├── page.tsx          # <MonoalphabetPage />
│   └── info.fr.md        # Title in the list of activities
└── _/
    ├── text.ts           # The text to decipher (with its accents)
    ├── cipher.ts         # Pure logic: normalization, keys, encoding, counts, winning condition
    ├── cipher.test.ts
    ├── translation/      # Messages of the UI, in fr/en/de/it (shared by all the components below)
    └── MonoalphabetPage/
        ├── MonoalphabetPage.tsx  # Header, two columns, success message
        ├── hooks.ts              # useMonoalphabet(): key, guesses, selection
        ├── types.ts              # GuessesState
        ├── EncodedText/          # Left column: the text, one <p> per line
        │   └── EncodedWord/      # A word: encoded letters, replaced by the guesses
        ├── SubstitutionTable/    # Right column, top: A-M / inputs / N-Z / inputs
        └── FrequencyTabs/        # Right column, bottom: tabs "Une lettre", "Deux lettres", "Lettres doubles", "Aide"
            ├── FrequencyList/    # Letters (or pairs) sorted by frequency, with bars
            └── HelpPanel/        # Most frequent letters, pairs and doubles in the user's language
```

## Where to change what

| I want to…                                    | Edit                                                                                        |
| --------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Change the title in the list of activities    | `*/info.fr.md` (first `# ` line), then run `npm run activities` in `frontend/`              |
| Change the title of the page                  | `title` in `_/translation/translation.*.ts`                                                 |
| Change the text to decipher                   | `_/text.ts`                                                                                 |
| Change how the text is normalized             | `normalizeText()` in `_/cipher.ts`                                                          |
| Change how the key is picked                  | `makeRandomKey()` in `_/cipher.ts`                                                          |
| Change the tabs of the frequencies            | `FrequencyTabs.tsx`; counts are `countLetters()` / `countPairs()` in `_/cipher.ts`          |
| Change the frequent letters/pairs of the help | `frequentLetters` / `frequentPairs` / `frequentDoubles` in `_/translation/translation.*.ts` |
| Change the winning condition                  | `isSolved()` in `_/cipher.ts`                                                               |
| Change the colors of the guesses              | `[data-guessed=…]` in `EncodedWord.module.css`                                              |

## Logic

- The key is a string of 26 letters: `key[i]` replaces `ALPHABET[i]`. `makeRandomKey()` builds a
  **derangement** (no letter is replaced by itself). A new key is picked at each mount and when
  the student clicks on "Nouveau texte".
- The guesses are stored per **encoded** letter: `guesses["Q"] = "E"` means "Q stands for E".
  `handleGuess()` keeps only the last letter typed, so typing in a filled input replaces its letter.
- A guessed letter is displayed in place of the encoded one (`data-guessed` in `EncodedWord`).
- `countPairs()` counts pairs of consecutive letters **inside a word** (never across a space or a
  punctuation mark). The pairs list is not clickable, but a pair is highlighted when it contains
  the selected letter. The "Lettres doubles" tab lists the pairs made of the same letter twice
  (`doubles` in `useMonoalphabet()`).
- The help tab depends on the language of the UI, not on the language of the text (French).
- Letters that don't occur in the text cannot be deduced, so `isSolved()` ignores them.
- Selecting a letter (click in the text, in the table or in the frequency list) highlights it
  everywhere and focuses its input (`handleSelect()`, through `input[data-letter=…]`).

Run the tests with `npx vitest run monoalphabet` from `frontend/`.

## Conventions

- The text to decipher is the subject of the exercise: it is in French and not translated.
  Every other message must be translated into the 4 languages (`fr` is the reference).
- The encoded text is in monospace, and each word is kept on one line (`EncodedWord`).
  A decoded cell still holds its encoded letter in `data-letter`: clicks select the encoded letter.
- Use theme CSS variables for the colors (see `frontend/STYLES.md`).
- Format the files you change with `npx oxfmt <files>`. Don't format the whole project.
