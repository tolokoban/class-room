import { goto, useRouteContext, useRouteParamAsString } from "@/app/routes";
import { State } from "@/state";

/**
 * The button is visible for a student logged in a class room (on any page, even before
 * the teacher opens an activity), and for a teacher in the student pages of a class room.
 * It is hidden in the files page itself, and in temporary-access mode
 * (the fake student can only see the page of the activity).
 */
export function useFilesButton() {
  const routeClassroom = useRouteParamAsString("classroom");
  const user = State.user.useValue();
  const temporaryAccess = State.temporaryAccess.useValue();
  const studentClassroom = State.classroom.useValue();
  const context = useRouteContext();
  const route = context?.route ?? "";
  const isStudent = typeof user === "string" && user !== "";
  const inStudentPages = route.startsWith("/student/[classroom]");
  const classroom = inStudentPages ? routeClassroom : isStudent ? studentClassroom : "";
  const visible =
    temporaryAccess === null &&
    classroom !== "" &&
    (isStudent || inStudentPages) &&
    route !== "/student/[classroom]/files";

  return {
    visible,
    open: () => goto("/student/[classroom]/files", classroom),
  };
}
