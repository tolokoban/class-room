import React from "react";

import { applyClick, type Click, type ExplorerState, maskOf } from "../../../_/explorer";
import { type Exercise } from "../../../_/exercise";
import { initialState } from "../../../_/state";
import { useShowWrongSelection } from "../../../_/WrongSelection";
import { EXERCISES } from "../../exercises";
import { useMultiProgress } from "../progress";
import { Outcome } from "./Outcome";
import { type ModalDialogController, useModalDialog } from "@/components/ModalDialog";

interface Attempt {
  state: ExplorerState;
  /** Number of clicks (left button) since the beginning of the exercise. */
  clicks: number;
}

/**
 * Sequence of the exercises of a page: the student must succeed in one
 * to get the next one. The page starts at the first exercise not done yet.
 */
export function useExercisePage(ids: string[], checkMinClicks: boolean) {
  const progress = useMultiProgress();
  const [index, setIndex] = React.useState<number | null>(null);
  const [attempt, setAttempt] = React.useState<Attempt>(() => createAttempt(undefined));
  React.useEffect(() => {
    if (progress.isLoading || index !== null) return;

    const first = ids.findIndex((id) => !progress.done.includes(id));
    goTo(first < 0 ? ids.length : first);
    // We only need to know where to start once the stored results are loaded.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [progress.isLoading]);
  const current = index ?? 0;
  const id = ids[current];
  const exercise = id ? EXERCISES[id] : undefined;
  const dialog = useModalDialog();
  const showWrongSelection = useShowWrongSelection(dialog);
  const showOutcome = useShowOutcome(dialog);
  function goTo(next: number) {
    setIndex(next);
    setAttempt(createAttempt(EXERCISES[ids[next]]));
  }
  const handleRestart = () => setAttempt(createAttempt(exercise));
  return {
    isLoading: index === null,
    /** Must be rendered inside the layout, to be visible in fullscreen mode. */
    dialog: dialog.element,
    index: current,
    exercise,
    attempt,
    expectedMask: maskOf(exercise?.expected ?? []),
    handleRestart,
    handleRestartAll: () => goTo(0),
    handleClick(click: Click) {
      setAttempt({ state: applyClick(attempt.state, click), clicks: attempt.clicks + 1 });
    },
    handleCompress() {
      if (!exercise) return;

      const expected = maskOf(exercise.expected);
      if (attempt.state.mask !== expected) {
        showWrongSelection(attempt.state.mask, expected, handleRestart);
        return;
      }

      const best = checkMinClicks ? exercise.solution.length : null;
      // Not stored if the student can find a shorter solution.
      if (best === null || attempt.clicks <= best) progress.markDone(id);
      showOutcome(attempt.clicks, best, {
        onRetry: handleRestart,
        onContinue: () => goTo(current + 1),
      });
    },
  };
}

function createAttempt(exercise: Exercise | undefined): Attempt {
  return {
    state: exercise ? initialState(exercise) : { mask: 0, anchor: null },
    clicks: 0,
  };
}

interface OutcomeHandlers {
  onRetry(): void;
  onContinue(): void;
}

function useShowOutcome(dialog: ModalDialogController) {
  return (clicks: number, best: number | null, { onRetry, onContinue }: OutcomeHandlers) => {
    dialog.show(
      <Outcome
        clicks={clicks}
        best={best}
        onRetry={() => {
          dialog.hide();
          onRetry();
        }}
        onContinue={() => {
          dialog.hide();
          onContinue();
        }}
      />,
      { autoClosable: false },
    );
  };
}
