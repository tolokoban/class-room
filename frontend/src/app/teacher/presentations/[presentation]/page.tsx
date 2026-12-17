import { useRouteParamAsInt } from "@/app/routes";
import { TeacherOnly } from "@/components/TeacherOnly";
import { isTeacher, State } from "@/state";

import { SlidesLoader } from "./_/SlidesLoader";

/** Editor of the slides of a presentation. */
export default function Page() {
  const user = State.user.useValue();
  const id = useRouteParamAsInt("presentation");
  if (!isTeacher(user)) return <TeacherOnly />;

  // The state of the editor must not be kept for another presentation.
  return <SlidesLoader key={id} presentationId={id} />;
}
