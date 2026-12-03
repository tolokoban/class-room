import { gotoTarget, useRouteParamAsString } from "@/app/routes";
import { isTeacher, State } from "@/state";
import { OfficeDay } from "../_/OfficeDay";
import { SCENARIO } from "./_/scenario";

/**
 * Day 1 of "A day at the office" (see `README.md` and `../README.md`).
 */
export default function Page() {
  const user = State.user.useValue();
  const classroom = useRouteParamAsString("classroom");
  const handleResults = isTeacher(user)
    ? () => gotoTarget(null, "/teacher/[classroom]/activity/security/office-day/day-1", classroom)
    : undefined;

  return <OfficeDay scenario={SCENARIO} onResults={handleResults} />;
}
