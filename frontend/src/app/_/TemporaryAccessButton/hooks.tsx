import { useModal } from "@tolokoban/ui";

import { useRouteContext, useRouteParamAsString } from "@/app/routes";
import { isDemoUser } from "@/service/demo/user";
import { getShareableActivityCode } from "@/service/temporary-access";
import { isTeacher, State } from "@/state";
import { getStudentActivityPath } from "@/utils/activity";

import { CreateAccessDialog } from "./CreateAccessDialog";

/**
 * The button is visible for a real teacher (not the "Demo Teacher": the links would
 * not work outside of their browser) on the page of an activity that can be shared.
 */
export function useTemporaryAccessButton() {
  const modal = useModal();
  const user = State.user.useValue();
  const context = useRouteContext();
  const classroom = useRouteParamAsString("classroom");
  const activity = getShareableActivityCode(context?.route ?? "");
  const visible =
    isTeacher(user) &&
    !isDemoUser(user) &&
    activity !== null &&
    getStudentActivityPath(classroom, activity) !== null;
  const open = () => {
    if (activity === null) return;

    const hide = modal.show({
      content: <CreateAccessDialog activity={activity} onClose={() => hide()} />,
    });
  };

  return { visible, open };
}
