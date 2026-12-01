import { goto } from "@/app/routes";
import { API } from "@/service/calls";
import { State } from "@/state";

import { CLASSROOM_CODE, getTemporaryAccessPath, STUDENT_NICKNAME } from "./mode";
import { prepareWorkshop } from "./workshop";

/**
 * Open a temporary access with its password, and enter the temporary-access mode
 * as the fake student "Stagiaire" of the fake class room "Atelier".
 * If a user was connected in this tab, they are replaced by the fake student.
 * @returns The path of the activity to display.
 * @throws An `ApiError` if the access does not exist, has expired, or if the password is wrong.
 */
export async function startTemporaryAccess(id: string, password: string): Promise<string> {
  const { activity, expiration } = await API.access.open({ id, password });
  // The class room must exist before the student pages are displayed.
  await prepareWorkshop(activity);
  State.temporaryAccess.value = { id, activity, expiration };
  State.classroom.value = CLASSROOM_CODE;
  State.user.value = STUDENT_NICKNAME;
  return getTemporaryAccessPath(activity);
}

/**
 * Leave the temporary-access mode: the fake student is disconnected,
 * and sent to the home page. Do nothing out of this mode.
 * The IndexedDB database is kept (it is shared with the demo mode).
 */
export function endTemporaryAccess() {
  if (State.temporaryAccess.value === null) return;

  State.user.value = null;
  State.temporaryAccess.value = null;
  goto("/");
}
