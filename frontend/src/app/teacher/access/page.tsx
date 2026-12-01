import { ViewSpinner } from "@tolokoban/ui";

import { TeacherOnly } from "@/components/TeacherOnly";
import { useServiceAccessList } from "@/service/hooks/access";
import { isTeacher, State } from "@/state";

import { AccessRow } from "./_/AccessRow";
import { useTranslation } from "./translation";

import Styles from "./page.module.css";

/**
 * Management of the temporary accesses of the teacher: copy their links,
 * extend or delete them. They are created from the page of an activity.
 */
export default function Page() {
  const tr = useTranslation();
  const user = State.user.useValue();
  const { data, isLoading, error } = useServiceAccessList();

  if (!isTeacher(user)) return <TeacherOnly />;

  return (
    <div className={Styles.page}>
      <section>
        <header>{tr.title}</header>
        <div>
          {isLoading && <ViewSpinner />}
          {error && <div className={Styles.error}>{error.message}</div>}
          {data?.length === 0 && <em>{tr.empty}</em>}
          {data?.map((item) => (
            <AccessRow key={item.id} item={item} />
          ))}
        </div>
        <footer>{tr.hint}</footer>
      </section>
    </div>
  );
}
