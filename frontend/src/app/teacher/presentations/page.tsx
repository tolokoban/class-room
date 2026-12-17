import { ViewSpinner } from "@tolokoban/ui";

import { TeacherOnly } from "@/components/TeacherOnly";
import { isTeacher, State } from "@/state";

import { PresentationExplorer } from "./_/PresentationExplorer";
import { SlidesPreview } from "./_/SlidesPreview";
import { usePresentations } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./page.module.css";

/**
 * Management of the slides presentations of the teacher, organized in folders.
 */
export default function Page() {
  const tr = useTranslation();
  const user = State.user.useValue();
  const { isLoading, error, presentations } = usePresentations();
  if (!isTeacher(user)) return <TeacherOnly />;

  const selection = presentations?.selection;
  return (
    <div className={Styles.page}>
      {isLoading && <ViewSpinner />}
      {error && <p className={Styles.error}>{error.message}</p>}
      {presentations && <PresentationExplorer presentations={presentations} />}
      {presentations && (
        <div>
          {selection?.type === "file" ? (
            <SlidesPreview key={selection.id} presentationId={selection.id} />
          ) : (
            <ul className={Styles.hint}>
              <li>{tr.hintMove}</li>
              <li>{tr.hintMenu}</li>
              <li>{tr.hintPreview}</li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
