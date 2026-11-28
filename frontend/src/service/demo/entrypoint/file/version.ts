import { DemoContext, field, isNonEmptyString } from "../../context";
import { getFilesVersion, resolveClassroomReader } from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/version/index.php`:
 * version of a file library (it changes each time something changes in it).
 * In demo mode, somebody (the demo teacher) is always logged in.
 */
export default async function fileVersion(input: unknown, ctx: DemoContext): Promise<unknown> {
  const classroomCode = field(input, "classroomCode");
  const computer = field(input, "computer");
  if (
    (classroomCode !== null && !isNonEmptyString(classroomCode)) ||
    (computer !== null && typeof computer !== "string")
  ) {
    return -51801;
  }

  let owner = ctx.user.id;
  if (classroomCode !== null) {
    const reader = await resolveClassroomReader(ctx, classroomCode, computer, -51800);
    if (typeof reader === "number") return reader;

    owner = reader.class.user;
  }

  return getFilesVersion(ctx, owner);
}
