import { matchRoute } from "@/app/routes";
import { isRoutePath } from "@/app/types";

/** For instance `AI/RAG` or `written/12`, but not `written/[written]`. */
const ACTIVITY_CODE_PATTERN = /^[\w-]+(\/[\w-]+)*$/;

/**
 * @returns The path of the page of an activity for a student
 * (for instance `/student/3A/activity/written/12`),
 * or `null` if there is no page for this activity code.
 */
export function getStudentActivityPath(classroom: string, activityCode: string): string | null {
  if (!ACTIVITY_CODE_PATTERN.test(activityCode)) return null;

  const path = `/student/${classroom}/activity/${activityCode}`;
  const match = matchRoute(path);
  return match?.full ? path : null;
}

/** An activity code ending with a page number, like `office/selection/multi/3`. */
const RX_PAGE_CODE = /^(.+)\/(\d+)$/;

/**
 * @returns `true` if the activity has several pages followed by the students:
 * its route is `/student/[classroom]/activity/{code}/[page]`, and the current activity
 * code of the class room holds the page (for instance `office/selection/multi/3`).
 */
export function isPagedActivity(code: string): boolean {
  return isRoutePath(`/student/[classroom]/activity/${code}/[page]`);
}

/**
 * @returns The code to set as current activity to start `code`:
 * its first page for a paged activity (`office/selection/multi/1`), otherwise `code` itself.
 */
export function getActivityStartCode(code: string): string {
  return isPagedActivity(code) ? `${code}/1` : code;
}

/**
 * @returns The code of the activity without its page (`office/selection/multi` for
 * `office/selection/multi/3`), or `code` itself if it is not the page of a paged activity.
 */
export function getActivityBaseCode(code: string): string {
  const match = RX_PAGE_CODE.exec(code);
  return match && isPagedActivity(match[1]) ? match[1] : code;
}
