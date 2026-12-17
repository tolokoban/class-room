import { TeacherOnly } from "@/components/TeacherOnly";
import { isTeacher, State } from "@/state";

import { ClassList } from "./_/ClassList";
import { NewClass } from "./_/NewClass";
import { useTranslation } from "./translation";

import Styles from "./layout.module.css";

/**
 * Two columns: the classes of the teacher (and a form to create a new one) on the left,
 * the details of the selected class on the right.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  const tr = useTranslation();
  const user = State.user.useValue();

  if (!isTeacher(user)) return <TeacherOnly />;

  return (
    <div className={Styles.layout}>
      <section>
        <header>{tr.title}</header>
        <ClassList />
        <footer>
          <NewClass />
        </footer>
      </section>
      <div>{children}</div>
    </div>
  );
}
