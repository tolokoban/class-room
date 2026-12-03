import { useLangValue } from "@tolokoban/react-state";
import { useModal } from "@tolokoban/ui";
import React from "react";

import { EXERCISES } from "../exercises";
import { type Exercise } from "./exercise";
import { Failure } from "./Failure";
import {
  findLongFormulas,
  findMissingDollars,
  findMissingFunctions,
  findWrongFormulas,
  type MissingFunction,
} from "./match";
import { checkFormat, type FormatError } from "./match-format";
import { type Notion } from "./NotionList";
import { type Cells } from "./Sheet/engine/address";
import { type SheetFormat } from "./Sheet/engine/format";
import { useSolvedExercises } from "./solved";
import { type CellFormula, Success } from "./Success";
import { isTeacher, State } from "@/state";
import { MultiLang } from "@/utils/multilang";

/** The ids of the exercises in the order of their declaration. */
const EXERCISE_IDS = Object.keys(EXERCISES);

export function useSpreadsheetActivity() {
  const lang = useLangValue();
  const user = State.user.useValue();
  const solved = useSolvedExercises();
  const [index, setIndex] = React.useState(() => getFirstUnsolvedIndex(solved.ids));
  const exerciseId = EXERCISE_IDS[index] as string | undefined;
  const exercise = exerciseId ? (EXERCISES[exerciseId] as Exercise | undefined) : undefined;
  const [cells, setCells] = React.useState<Cells>(exercise?.initial ?? {});
  const [format, setFormat] = React.useState<SheetFormat>(exercise?.initialFormat ?? {});
  /** Cells of the student's sheet with a wrong formula, found by the last check. */
  const [wrongCells, setWrongCells] = React.useState<string[]>([]);
  /** Cells of the student's sheet with wrong merges, found by the last check. */
  const [wrongMerges, setWrongMerges] = React.useState<string[]>([]);
  const showSuccess = useShowSuccess();
  const showFailure = useShowFailure();
  const goTo = (next: number) => {
    setIndex(next);
    setCells(EXERCISES[EXERCISE_IDS[next]]?.initial ?? {});
    setFormat(EXERCISES[EXERCISE_IDS[next]]?.initialFormat ?? {});
    setWrongCells([]);
    setWrongMerges([]);
  };
  return {
    exercise,
    title: exercise ? MultiLang.get(exercise.title, lang) : "",
    progress: { index: index + 1, count: EXERCISE_IDS.length },
    cells,
    format,
    wrongCells: [...wrongCells, ...wrongMerges],
    navigation: {
      canGoPrevious: index > 0,
      // A teacher can always browse the exercises, solved or not.
      canGoNext: !!exerciseId && (isTeacher(user) || solved.ids.includes(exerciseId)),
      handlePrevious: () => goTo(index - 1),
      handleNext: () => goTo(index + 1),
    },
    handleChange(next: Cells) {
      setCells(next);
      // The highlight of a wrong formula goes away as soon as its cell is edited.
      setWrongCells((keys) => keys.filter((key) => next[key] === cells[key]));
      setWrongMerges((keys) => keys.filter((key) => next[key] === cells[key]));
    },
    handleFormatChange(next: SheetFormat) {
      setFormat(next);
      // The merges have changed: the highlight of the last check is not relevant anymore.
      setWrongMerges([]);
    },
    handleCheck() {
      if (!exerciseId || !exercise) return;

      const wrong = findWrongFormulas(cells, exercise.expected);
      const formatCheck = checkFormat(cells, format, exercise.expected, exercise.expectedFormat);
      setWrongCells(wrong);
      setWrongMerges(formatCheck.wrongCells);
      if (wrong.length > 0 || formatCheck.error) {
        showFailure({
          wrongCount: wrong.length,
          missingFunctions: findMissingFunctions(cells, exercise.expected),
          formatError: formatCheck.error,
          notions: exercise.notions,
        });
        return;
      }
      solved.markAsSolved(exerciseId);
      showSuccess({
        longFormulas: findLongFormulas(cells, exercise.expected).map((key) => ({
          key,
          formula: cells[key] ?? "",
        })),
        noDollar: findMissingDollars(cells, exercise.mustUseDollar).length > 0,
        notions: exercise.notions,
        onContinue: () => goTo(index + 1),
        onRestart: () => goTo(index),
      });
    },
    handleRestartAll: () => goTo(0),
  };
}

/** Index of the first exercise not solved yet (`EXERCISE_IDS.length` if all are solved). */
function getFirstUnsolvedIndex(solvedIds: string[]): number {
  const index = EXERCISE_IDS.findIndex((id) => !solvedIds.includes(id));
  return index < 0 ? EXERCISE_IDS.length : index;
}

interface ShowSuccessOptions {
  /** Formulas of the student that are longer than the expected ones. */
  longFormulas: CellFormula[];
  /** Some formulas of the student should use `$` in their references. */
  noDollar: boolean;
  /** Notions needed to solve the exercise. */
  notions?: Notion[];
  onContinue(): void;
  onRestart(): void;
}

function useShowSuccess() {
  const modal = useModal();
  return ({ longFormulas, noDollar, notions, onContinue, onRestart }: ShowSuccessOptions) => {
    const hide = modal.show({
      autoClosable: false,
      align: "TR",
      content: (
        <Success
          longFormulas={longFormulas}
          noDollar={noDollar}
          notions={notions}
          onContinue={() => {
            hide();
            onContinue();
          }}
          onRestart={() => {
            hide();
            onRestart();
          }}
        />
      ),
    });
  };
}

interface ShowFailureOptions {
  /** Number of wrong formulas in the student's sheet. */
  wrongCount: number;
  /** Cells that should use functions, but use none. */
  missingFunctions: MissingFunction[];
  /** Error in the merged cells of the student's sheet, if any. */
  formatError: FormatError | null;
  /** Notions needed to solve the exercise. */
  notions?: Notion[];
}

function useShowFailure() {
  const modal = useModal();
  return ({ wrongCount, missingFunctions, formatError, notions }: ShowFailureOptions) => {
    const hide = modal.show({
      autoClosable: true,
      align: "TR",
      content: (
        <Failure
          wrongCount={wrongCount}
          missingFunctions={missingFunctions}
          formatError={formatError}
          notions={notions}
          onClose={() => hide()}
        />
      ),
    });
  };
}
