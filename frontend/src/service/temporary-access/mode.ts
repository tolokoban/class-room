import { State } from "@/state";

/**
 * In temporary-access mode, a visitor has opened the link `#/access/{id}` created by a teacher
 * (table `access`). They see one activity as the fake student `STUDENT_NICKNAME`
 * of the fake class room `CLASSROOM_CODE`, and everything is stored in their browser
 * (IndexedDB, like the demo mode): nothing is sent to the backend, except `access/check`.
 *
 * This module is imported by `service/calls/service.ts`: it must stay light.
 */

/** Nickname of the fake student of the temporary-access mode. */
export const STUDENT_NICKNAME = "Stagiaire";

/** Code (and name) of the fake class room of the temporary-access mode. */
export const CLASSROOM_CODE = "Atelier";

/** Prefix of the paths of the activities for a student. */
const ACTIVITY_PREFIX = "/student/[classroom]/activity/";

/** End of the routes of the pages of a paged activity, like `office/selection/multi/[page]`. */
const PAGE_SUFFIX = /\/\[page\]$/;

/** Activities that can not be shared: they depend on data of a class room. */
const WRITTEN_PREFIX = `${ACTIVITY_PREFIX}written`;

/** Are we in temporary-access mode? */
export function isTemporaryAccessMode(): boolean {
  return State.temporaryAccess.value !== null;
}

/**
 * @returns The path of the activity of a temporary access,
 * e.g. `/student/Atelier/activity/security/cypher/vigenere`.
 */
export function getTemporaryAccessPath(activity: string): string {
  return `/student/${CLASSROOM_CODE}/activity/${activity}`;
}

/**
 * In temporary-access mode, the visitor can only see the page of the activity
 * (and its sub-pages), and the pages `#/access/*` (to open another access).
 */
export function isPathAllowedInTemporaryAccess(path: string, activity: string): boolean {
  const target = getTemporaryAccessPath(activity);
  return path === target || path.startsWith(`${target}/`) || path.startsWith("/access/");
}

/**
 * @param route Generic route of the current page, e.g. `/student/[classroom]/activity/AI/chess`.
 * @returns The code of the activity of this page (e.g. `AI/chess`) if it can be shared
 * with a temporary access, or `null`: not an activity, or an activity that depends on data
 * of a class room (a written production, or any route with a param like `[written]`).
 * The pages of a paged activity (route ending with `/[page]`) share the whole activity.
 */
export function getShareableActivityCode(route: string): string | null {
  if (!route.startsWith(ACTIVITY_PREFIX) || route.startsWith(WRITTEN_PREFIX)) return null;

  const code = route.substring(ACTIVITY_PREFIX.length).replace(PAGE_SUFFIX, "");
  return code === "" || code.includes("[") ? null : code;
}
