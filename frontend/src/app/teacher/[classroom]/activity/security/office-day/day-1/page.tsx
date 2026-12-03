import { SCENARIO } from "@/app/student/[classroom]/activity/security/office-day/day-1/_/scenario";
import { OfficeDayResults } from "@/app/student/[classroom]/activity/security/office-day/_/teacher/OfficeDayResults";
import { gotoTarget, useRouteParamAsString } from "@/app/routes";
import { TeacherOnly } from "@/components/TeacherOnly";
import { isTeacher, State } from "@/state";

/**
 * Results of day 1 of "A day at the office", live.
 */
export default function Page() {
  const classroom = useRouteParamAsString("classroom");
  const user = State.user.useValue();
  if (!isTeacher(user)) return <TeacherOnly />;

  return (
    <OfficeDayResults
      classroom={classroom}
      scenario={SCENARIO}
      onBack={() =>
        gotoTarget(null, "/student/[classroom]/activity/security/office-day/day-1", classroom)
      }
    />
  );
}
