import { Theme, ViewDialog, ViewSwitch } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";
import { State } from "@/state";
import { StudentsList } from "./StudentsList";
import { useClearResults, useQuizMenu, useStudentsAnswers } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./QuizMenu.module.css";

const $ = Theme.classNames;

export interface QuizMenuProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
  /** Code of the activity, like `"AI/usage"`. */
  activity: string;
  title: string;
  onClose(this: void): void;
}

export function QuizMenu({ className, classroom, activity, title, onClose }: QuizMenuProps) {
  const tr = useTranslation();
  const menu = useQuizMenu(classroom, activity, onClose);
  const { isLoading, students, hasAnswers, refresh } = useStudentsAnswers(classroom, activity);
  const handleClear = useClearResults(classroom, activity);
  const [showAnswers, setShowAnswers] = State.showQuizAnswers.useState();

  return (
    <ViewDialog className={$.join(className, Styles.quizMenu)} title={title}>
      <div className={Styles.content}>
        <UiButton variant="text" onClick={menu.results}>
          {tr.results}
        </UiButton>
        <ViewSwitch value={showAnswers} onChange={setShowAnswers}>
          {tr.showAnswers}
        </ViewSwitch>
        {menu.canSelect && (
          <UiButton waiting={menu.isPending} onClick={menu.select}>
            {tr.select}
          </UiButton>
        )}
        <StudentsList
          className={Styles.students}
          students={students}
          isLoading={isLoading}
          showCount={menu.isCurrent}
          onRefresh={refresh}
        />
        {hasAnswers && (
          <UiButton color="error" onClick={handleClear}>
            {tr.clear}
          </UiButton>
        )}
      </div>
    </ViewDialog>
  );
}
