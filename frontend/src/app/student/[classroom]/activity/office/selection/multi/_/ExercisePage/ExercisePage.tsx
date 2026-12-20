import { useLangValue } from "@tolokoban/react-state";
import { Theme, ViewButton, ViewSpinner } from "@tolokoban/ui";

import { Explorer } from "../../../_/Explorer/index";
import { useTranslation as useSelectionTranslation } from "../../../_/translation";
import { AllDone } from "./AllDone";
import { useExercisePage } from "./hooks";
import { useTranslation } from "./translation";
import { MultiLang } from "@/utils/multilang";

import Styles from "./ExercisePage.module.css";

const $ = Theme.classNames;

export interface ExercisePageProps {
  className?: string;
  /** Ids of the exercises of the page, in order. */
  exercises: string[];
  /** Tell the student when there is a solution with fewer clicks. */
  checkMinClicks: boolean;
}

/**
 * The exercises of a page, one after the other, with the selection of the student
 * on the left and the selection to reproduce on the right.
 * The student validates with the context menu "Compresser vers...".
 */
export function ExercisePage({ className, exercises, checkMinClicks }: ExercisePageProps) {
  const tr = useTranslation();
  const trSelection = useSelectionTranslation();
  const lang = useLangValue();
  const page = useExercisePage(exercises, checkMinClicks);
  if (page.isLoading) return <ViewSpinner />;
  if (!page.exercise) return <AllDone onRestart={page.handleRestartAll} />;

  return (
    <div className={$.join(className, Styles.exercisePage)}>
      <header>
        <span>
          <b>{page.index + 1}</b> / {exercises.length}
        </span>
        <h2>{MultiLang.get(page.exercise.title, lang)}</h2>
        <div>{tr.clicks$(`${page.attempt.clicks}`)}</div>
        <ViewButton color="secondary-5" onClick={page.handleRestart}>
          {tr.restart}
        </ViewButton>
      </header>
      <p>{tr.goal}</p>
      <main>
        <section>
          <header>{trSelection.yourSelection}</header>
          <Explorer
            mask={page.attempt.state.mask}
            anchor={page.attempt.state.anchor}
            onClick={page.handleClick}
            onCompress={page.handleCompress}
          />
        </section>
        <section>
          <header>{trSelection.expected}</header>
          <Explorer mask={page.expectedMask} anchor={null} />
        </section>
      </main>
      {page.dialog}
    </div>
  );
}
