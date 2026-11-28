import { DemoContext, field, isInt } from "../../context";
import { bumpFilesVersion, findFolder } from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/folder-assign/index.php`:
 * set the class rooms a folder is assigned to (the previous assignments are replaced).
 */
export default async function fileFolderAssign(input: unknown, ctx: DemoContext): Promise<unknown> {
  const folderId = field(input, "folderId");
  const classroomsInput = field(input, "classrooms");
  if (
    !isInt(folderId) ||
    !Array.isArray(classroomsInput) ||
    !classroomsInput.every((classroom) => isInt(classroom))
  ) {
    return -51501;
  }
  const classrooms = [...new Set(classroomsInput as number[])];

  const folder = await findFolder(ctx, folderId);
  if (folder === false) return -51502;
  const user = ctx.user.id;
  if (folder.user !== user) return -51503;
  for (const classroom of classrooms) {
    const row = await ctx.db.get("class", classroom);
    if (!row) return -51502;
    if (row.user !== user) return -51503;
  }

  await ctx.db.deleteWhere("folder_assignment", (row) => row.folder === folderId);
  for (const classroom of classrooms) {
    await ctx.db.put("folder_assignment", { folder: folderId, classroom });
  }
  await bumpFilesVersion(ctx, user);
  return 0;
}
