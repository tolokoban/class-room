import { DemoContext, field, isInt } from "../../context";
import { bumpFilesVersion, findLibraryFile, forgetFileUrls } from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/delete/index.php`.
 * The uploads replacing this file and the content are deleted by cascade
 * (instead of `deleteFolderUploads()` and `deleteFileContent()`).
 */
export default async function fileDelete(input: unknown, ctx: DemoContext): Promise<unknown> {
  const fileId = field(input, "fileId");
  if (!isInt(fileId)) return -50301;

  const file = await findLibraryFile(ctx, fileId);
  if (file === false) return -50302;
  if (file.user !== ctx.user.id) return -50303;

  await ctx.db.delete("folder_file", fileId);
  forgetFileUrls([fileId]);
  await bumpFilesVersion(ctx, ctx.user.id);
  return true;
}
