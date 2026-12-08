import { DemoContext, field, isNonEmptyString } from "../../context";
import { findClassByCode } from "../../lib/activity";

const FOLDER_PATH_PATTERN = /^[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)*$/;
const MAX_EXPANDED_FOLDERS = 1000;

/**
 * Translation of `backend/www/api/entrypoint/activity/tree-set/index.php`.
 */
export default async function activityTreeSet(input: unknown, ctx: DemoContext): Promise<unknown> {
  const classroomCode = field(input, "classroomCode");
  const expanded = field(input, "expanded");
  if (!isNonEmptyString(classroomCode) || !isFolderPathList(expanded)) return -30801;

  const classroom = await findClassByCode(ctx, classroomCode);
  if (classroom === false) return -30802;
  if (classroom.user !== ctx.user.id) return -30803;

  await ctx.db.put("activity_tree", {
    classroom: classroom.id,
    expanded: JSON.stringify([...new Set(expanded)]),
  });
  return 0;
}

/**
 * @returns `true` if `value` is an array of at most `MAX_EXPANDED_FOLDERS`
 * folder paths matching `FOLDER_PATH_PATTERN`.
 */
function isFolderPathList(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.length <= MAX_EXPANDED_FOLDERS &&
    value.every((path) => typeof path === "string" && FOLDER_PATH_PATTERN.test(path))
  );
}
