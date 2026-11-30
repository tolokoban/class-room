# Vigenère cipher activity: modifying the code

The student first sees how the Vigenère cipher encrypts a text, then breaks one step by step, with the Kasiski method.
A random historical French text (`_/texts/`) is reduced to its 26 uppercase letters (no spaces,
no punctuation) and encoded with a random 5-letter French word (`_/words.ts`).
The left column shows a flow of letters (the fable in the introduction, the encoded text afterwards);
the right column shows the current step.

0. **Introduction** (step 0, not counted in "Étape n sur 3"): how the cipher encrypts. The left column shows
   La Fontaine's fable "Le Corbeau et le Renard" (`_/fable.ts`) in uppercase letters. The student types a key
   of 3 letters and clicks "Encrypter". Then, for each letter of the key, the right column explains the Caesar
   cipher applied to one letter every three (highlighted on the left), and "Continuer" shifts these letters one
   place at a time (`INTRO_SHIFT_DELAY` in `VigenerePage/hooks.ts`) until the key letter is reached. Encrypted
   letters turn blue on orange. At the end, "À vous de jouer maintenant !" and "Commencer" goes to step 1.
   Only the step is stored: the key and the animation are not (`useIntro()`, logic in `_/intro.ts`).
1. **Repérer les répétitions**: 3 colors are shown at first, and one more (up to 6) appears each time
   the last one gets a group (`countVisibleColors()` in `_/state.ts`). The student picks a color, then clicks
   on the first and on the last letter of a group (or drags with a mouse). Every occurrence of the group gets
   the color. Hovering a group in the right column shows, in a box at the bottom left of the page (`DivisorsBox/`,
   not a tooltip: it would be cut), the
   divisors (2 to 20) shared by all its distances (`commonDivisors()`), e.g. "Diviseurs : 5, 7", then a table
   "Distance | Diviseurs" with each distance and its own divisors (2 to 20). When there is no common divisor,
   a sentence explains that some repeats are probably due to chance.
   A group must have 3 to 20 letters and appear at least twice. Otherwise, an error explains why in a toast
   at the bottom left of the page (`Toast/`), which closes after 10 seconds or when clicked (a cross in its
   top right corner shows it). The "Donnez-moi un indice" button shows, in the same place but not in red,
   a random group of 3 letters that occurs at least 3 times (`findRepeatedGroups()`), preferably one that is
   not highlighted yet. Above the text, an input searches letters in it: every match is underlined (overlaps
   included, `findAllOccurrences()`) and the first one is scrolled into view (`CipherSearch/`).
   The "next" arrow is enabled once the distances of all the groups are enough to guess
   the key length (`isEnoughToGuess()`).
2. **Mesurer les distances**: after "Continuer", the distances between consecutive occurrences of
   each group are listed with their divisors (2 to 20), then the number of distances divisible by each
   length. The length is never told: the student types it. A wrong length is accepted silently.
3. **Retrouver la clé**: one row per letter of the key (the length typed in step 2). Focusing an input
   highlights its stream in the text, with its most frequent letter in bold with a border. Every typed
   letter decodes its stream right away (bold blue on orange), even a wrong one: no right/wrong feedback,
   only the text tells. A message appears once the whole text is decoded, followed by the text as written
   (with its spaces, punctuation and line breaks) and its source.

The student can always go back to the previous step (arrows in the header of each step;
the next step is also reached with the "Étape suivante" button at the end of the content). The progress is
stored per student and class room (entrypoint `activity/result-set`, code `security/cypher/vigenere`, see
`_/state.ts`), and kept in the session storage for teachers. "Recommencer" replaces it with a new random
text and key, and starts again from the introduction.

## Files

```
vigenere/
├── page.tsx              # <VigenerePage />
├── info.fr.md            # Title and description in the list of activities
└── _/
    ├── texts/            # The 10 texts to decipher, one file each (+ index.ts)
    ├── words.ts          # The possible keys
    ├── vigenere.ts       # Pure logic: encoding, occurrences, distances, divisors, streams
    ├── vigenere.test.ts  # Also checks every text against every key (see below)
    ├── state.ts          # Stored progress: type, random creation, parsing, session storage
    ├── fable.ts          # The plain text of the introduction (step 0)
    ├── intro.ts          # Pure logic of the introduction (+ intro.test.ts)
    ├── translation/      # Messages of the UI, in fr/en/de/it (shared by all the components below)
    └── VigenerePage/
        ├── VigenerePage.tsx   # Header ("Recommencer"), two columns
        ├── hooks.ts           # useVigenerePage(): loading/saving, groups, selection, streams, decoding
        ├── CipherSearch/      # Step 1: search of letters in the encoded text, with the number of matches
        ├── CipherText/        # Left column: the letters, colors, selection by pointer
        ├── DivisorsBox/       # Step 1: divisors of the distances of the hovered group (bottom left)
        ├── GroupSwatch/       # A group of letters on its color
        ├── StepLayout/        # Right column frame: header "Étape n sur 3" with the previous/next arrows, content
        ├── StepIntro/         # Step 0 (IntroKey/, IntroStream/, IntroDone/)
        ├── StepGroups/        # Step 1 (GroupRow/: one color and its group)
        ├── StepDistances/     # Step 2 (GroupDistances/: distances and divisors of a group)
        ├── StepStreams/       # Step 3 (StreamRow/: a key letter; StreamDialog/: the "Plus..." modal)
        └── Toast/             # Bottom left message: an error (red) or a hint
```

## Where to change what

| I want to…                                 | Edit                                                                                                   |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Change the title in the list of activities | `info.fr.md`, then run `npm run activities` in `frontend/`                                             |
| Add or change a text                       | `_/texts/*.ts` and `_/texts/index.ts`, then run the tests                                              |
| Change the possible keys                   | `_/words.ts`, then run the tests                                                                       |
| Change when the groups are "enough"        | `isEnoughToGuess()` in `_/vigenere.ts`                                                                 |
| Change the min/max length of a group       | `MIN_GROUP_LENGTH` in `_/vigenere.ts`, `MAX_GROUP_LENGTH` in `VigenerePage/hooks.ts`                   |
| Change the number or the colors of groups  | `GROUP_COLORS` in `_/state.ts`, `[data-color]` in `CipherText.module.css` and `GroupSwatch.module.css` |
| Change the winning condition               | `isKeyFound()` in `_/vigenere.ts`                                                                      |
| Change what is stored                      | `VigenereState` and `parseState()` in `_/state.ts`                                                     |

## Logic

- Never change the `id` of a text: it is stored with the progress. A stored state whose text does
  not exist anymore is ignored, and a new random state is created.
- `findOccurrences()` does not count overlapping occurrences. The distances are always between
  **consecutive** occurrences.
- `isEnoughToGuess(distances, keyLength)`: at least 3 distances are multiples of the real key length,
  their GCD is exactly this length (so that 10 cannot be confused with 5), and no other length divides
  as many distances (except the divisors of the key length).
- A key length that is a multiple of the real one (10 for 5) is accepted in step 3 if the letters
  repeat the key (`isKeyFound()`).
- Changing the key length in step 2 erases the key letters of step 3.
- The state is saved 800 ms after the last change (and right away when the page is left).
- On touch screens, groups are selected with two taps (dragging would prevent scrolling).

## Tests

`npx vitest run vigenere` from `frontend/`. Besides the logic, it checks for each text that:

- E is the most frequent letter of each of the 5 streams of the plain text, so that "the most frequent
  letter is an E" always works;
- for **every** key of `words.ts`, at least one group of 3 letters is enough, on its own, to guess the key length.

## Conventions

- The texts are the subject of the exercise: they are in French and not translated.
  Every other message must be translated into the 4 languages (`fr` is the reference).
- `FrequencyList` and `normalizeText()` are reused from the monoalphabet activity.
- Use theme CSS variables for the colors (see `frontend/STYLES.md`).
- Format the files you change with `npx oxfmt <files>`. Don't format the whole project.
