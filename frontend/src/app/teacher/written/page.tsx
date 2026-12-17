import { useRouteParamAsInt } from "@/app/routes";
import { TeacherOnly } from "@/components/TeacherOnly";
import { WrittenManager } from "@/components/WrittenManager";
import { isTeacher, State } from "@/state";

import Styles from "./page.module.css";

/**
 * Management of the written productions of the teacher (for all the class rooms).
 */
export default function Page() {
  const user = State.user.useValue();
  /** Given by the route `/teacher/written/[written]`, if any. */
  const writtenId = useRouteParamAsInt("written") || null;

  if (!isTeacher(user)) return <TeacherOnly />;

  return (
    <div className={Styles.page}>
      <WrittenManager initial={writtenId} />
    </div>
  );
}
