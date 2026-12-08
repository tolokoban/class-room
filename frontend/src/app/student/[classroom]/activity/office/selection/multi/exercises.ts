import { click, ctrlClick, ctrlShiftClick, shiftClick } from "../_/explorer";
import { type Exercise, range, without } from "../_/exercise";

/**
 * Exercises of the activity, in the order of the pages (see `pages.ts`).
 * Files are identified by their index (starting at 0) in `FILES`.
 * The minimal number of clicks of each one is checked by `exercises.test.ts`.
 */
export const EXERCISES: Record<string, Exercise> = {
  // Page 2: one file, to discover the context menu.
  oneFile: {
    title: {
      fr: "Un seul fichier",
      en: "A single file",
      de: "Eine einzige Datei",
      it: "Un solo file",
    },
    initial: [],
    expected: [8],
    solution: [click(8)],
  },
  // Page 4: discover `Ctrl` and `Shift`.
  twoFiles: {
    title: {
      fr: "Deux fichiers séparés",
      en: "Two separate files",
      de: "Zwei getrennte Dateien",
      it: "Due file separati",
    },
    initial: [],
    expected: [3, 7],
    solution: [click(3), ctrlClick(7)],
  },
  secondToNinth: {
    title: {
      fr: "Du 2e au 9e fichier",
      en: "From the 2nd to the 9th file",
      de: "Von der 2. bis zur 9. Datei",
      it: "Dal 2° al 9° file",
    },
    initial: [],
    expected: range(1, 8),
    solution: [click(1), shiftClick(8)],
  },
  // Page 7: the challenge, with the minimal number of clicks.
  ctrlTwo: {
    title: {
      fr: "Deux fichiers éloignés",
      en: "Two distant files",
      de: "Zwei entfernte Dateien",
      it: "Due file lontani",
    },
    initial: [],
    expected: [2, 9],
    solution: [click(2), ctrlClick(9)],
  },
  ctrlThree: {
    title: {
      fr: "Trois fichiers éloignés",
      en: "Three distant files",
      de: "Drei entfernte Dateien",
      it: "Tre file lontani",
    },
    initial: [],
    expected: [1, 6, 13],
    solution: [click(1), ctrlClick(6), ctrlClick(13)],
  },
  ctrlFour: {
    title: {
      fr: "Quatre fichiers éloignés",
      en: "Four distant files",
      de: "Vier entfernte Dateien",
      it: "Quattro file lontani",
    },
    initial: [],
    expected: [0, 5, 11, 17],
    solution: [click(0), ctrlClick(5), ctrlClick(11), ctrlClick(17)],
  },
  shiftSmall: {
    title: {
      fr: "Une petite plage",
      en: "A small range",
      de: "Ein kleiner Bereich",
      it: "Un piccolo intervallo",
    },
    initial: [],
    expected: range(2, 6),
    solution: [click(2), shiftClick(6)],
  },
  shiftMedium: {
    title: {
      fr: "Une plage moyenne",
      en: "A medium range",
      de: "Ein mittlerer Bereich",
      it: "Un intervallo medio",
    },
    initial: [],
    expected: range(9, 15),
    solution: [click(9), shiftClick(15)],
  },
  shiftLarge: {
    title: {
      fr: "Une grande plage",
      en: "A large range",
      de: "Ein großer Bereich",
      it: "Un grande intervallo",
    },
    initial: [],
    expected: range(1, 18),
    solution: [click(1), shiftClick(18)],
  },
  holeOne: {
    title: {
      fr: "Une plage avec un trou",
      en: "A range with a hole",
      de: "Ein Bereich mit einer Lücke",
      it: "Un intervallo con un buco",
    },
    initial: [],
    expected: without(range(3, 14), 8),
    solution: [click(3), shiftClick(14), ctrlClick(8)],
  },
  holeTwo: {
    title: {
      fr: "Une plage avec deux trous",
      en: "A range with two holes",
      de: "Ein Bereich mit zwei Lücken",
      it: "Un intervallo con due buchi",
    },
    initial: [],
    expected: without(range(2, 15), 7, 10),
    solution: [click(2), shiftClick(15), ctrlClick(7), ctrlClick(10)],
  },
  holeThree: {
    title: {
      fr: "Une plage avec trois trous",
      en: "A range with three holes",
      de: "Ein Bereich mit drei Lücken",
      it: "Un intervallo con tre buchi",
    },
    initial: [],
    expected: without(range(2, 16), 6, 9, 12),
    solution: [click(2), shiftClick(16), ctrlClick(6), ctrlClick(9), ctrlClick(12)],
  },
  firstAndLast: {
    title: {
      fr: "Les 5 premiers et les 5 derniers",
      en: "The first 5 and the last 5",
      de: "Die ersten 5 und die letzten 5",
      it: "I primi 5 e gli ultimi 5",
    },
    initial: [],
    expected: [...range(0, 4), ...range(15, 19)],
    solution: [click(0), shiftClick(4), ctrlClick(15), ctrlShiftClick(19)],
  },
};
