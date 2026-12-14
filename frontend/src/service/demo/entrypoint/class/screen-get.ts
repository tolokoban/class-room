import { DemoContext, field, isNonEmptyString } from "../../context";
import { findClassByCode } from "../../lib/activity";
import { SCREEN_TIMEOUT } from "../../lib/screen";

/**
 * Translation of `backend/www/api/entrypoint/class/screen-get/index.php`.
 */
export default async function classScreenGet(input: unknown, ctx: DemoContext): Promise<unknown> {
  const classroomCode = field(input, "classroomCode");
  if (!isNonEmptyString(classroomCode)) return -20601;

  const found = await findClassByCode(ctx, classroomCode);
  if (found === false) return -20602;

  const row = await ctx.db.get("class", found.id);
  const screen = row?.screen ?? null;
  const heartbeat = row?.screen_heartbeat ?? null;
  if (screen === null || heartbeat === null) return null;
  if (Math.floor(Date.now() / 1000) - heartbeat > SCREEN_TIMEOUT) return null;

  return screen;
}
