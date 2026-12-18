import { useRouteParamAsInt, useRouteParamAsString } from "@/app/routes";
import { TeacherOnly } from "@/components/TeacherOnly";
import { isTeacher, State } from "@/state";

import { SlideshowControl } from "./_/SlideshowControl";

/**
 * Tab opened by the teacher when they broadcast a presentation to a class room
 * (see `BroadcastButton` in the editor of the slides). It fills the whole tab, without header.
 */
export default function Page() {
  const user = State.user.useValue();
  const presentationId = useRouteParamAsInt("presentation");
  const classroom = useRouteParamAsString("classroom");
  if (!isTeacher(user)) return <TeacherOnly />;

  return (
    <SlideshowControl
      key={`${presentationId}/${classroom}`}
      presentationId={presentationId}
      classroom={classroom}
    />
  );
}
