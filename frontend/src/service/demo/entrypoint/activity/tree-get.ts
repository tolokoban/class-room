import { isStringArray } from "@tolokoban/type-guards";

import { DemoContext, field, isNonEmptyString } from "../../context";
import { findClassByCode } from "../../lib/activity";

/**
 * Translation of `backend/www/api/entrypoint/activity/tree-get/index.php`.
 */
export default async function activityTreeGet(input: unknown, ctx: DemoContext): Promise<unknown> {
  const classroomCode = field(input, "classroomCode");
  if (!isNonEmptyString(classroomCode)) return -30701;

  const classroom = await findClassByCode(ctx, classroomCode);
  if (classroom === false) return -30702;
  if (classroom.user !== ctx.user.id) return -30703;

  const row = await ctx.db.get("activity_tree", classroom.id);
  if (!row) return [];

  return parseExpanded(row.expanded);
}

/**
 * A corrupted value is considered as "all collapsed".
 */
function parseExpanded(json: string): string[] {
  try {
    const expanded: unknown = JSON.parse(json);
    return isStringArray(expanded) ? expanded : [];
  } catch {
    return [];
  }
}
