import { DemoContext, field, isNonEmptyString } from "../../context";
import { findClassByCode } from "../../lib/activity";
import { SCREEN_ROOM_PATTERN } from "../../lib/screen";

/**
 * Translation of `backend/www/api/entrypoint/class/screen-set/index.php`.
 */
export default async function classScreenSet(input: unknown, ctx: DemoContext): Promise<unknown> {
  const classroomCode = field(input, "classroomCode");
  const screen = field(input, "screen") ?? null;
  if (
    !isNonEmptyString(classroomCode) ||
    (screen !== null && (typeof screen !== "string" || !SCREEN_ROOM_PATTERN.test(screen)))
  ) {
    return -20501;
  }

  const found = await findClassByCode(ctx, classroomCode);
  if (found === false) return -20502;
  if (found.user !== ctx.user.id) return -20503;

  await ctx.db.update("class", found.id, {
    screen,
    screen_heartbeat: screen === null ? null : Math.floor(Date.now() / 1000),
  });
  return 0;
}
