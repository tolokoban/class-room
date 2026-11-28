import { DemoContext, field, isNonEmptyString } from "../../context";
import { findClassByCode } from "../../lib/activity";

/**
 * Translation of `backend/www/api/entrypoint/file/notes-set/index.php`.
 */
export default async function fileNotesSet(input: unknown, ctx: DemoContext): Promise<unknown> {
  const classroomCode = field(input, "classroomCode");
  const content = field(input, "content");
  if (!isNonEmptyString(classroomCode) || typeof content !== "string") return -50701;

  const classroom = await findClassByCode(ctx, classroomCode);
  if (classroom === false) return -50702;
  if (classroom.user !== ctx.user.id) return -50703;

  await ctx.db.put("notes", { classroom: classroom.id, content });
  return 0;
}
