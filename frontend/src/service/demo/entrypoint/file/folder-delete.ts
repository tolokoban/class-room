import { DemoContext, field, isInt } from "../../context";
import {
  bumpFilesVersion,
  findFolder,
  forgetFileUrls,
  getFolderSubtree,
  listFolders,
  listLibraryFiles,
} from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/folder-delete/index.php`.
 * The sub-folders, files, assignments, uploads and contents are deleted by cascade
 * (instead of `deleteFolderUploads()` and `deleteFileContent()`).
 */
export default async function fileFolderDelete(input: unknown, ctx: DemoContext): Promise<unknown> {
  const folderId = field(input, "folderId");
  if (!isInt(folderId)) return -51401;

  const folder = await findFolder(ctx, folderId);
  if (folder === false) return -51402;
  const user = ctx.user.id;
  if (folder.user !== user) return -51403;

  const subtree = getFolderSubtree(await listFolders(ctx, user), folderId);
  const files = (await listLibraryFiles(ctx, user)).filter((file) => subtree.has(file.folder));

  await ctx.db.delete("folder", folderId);
  forgetFileUrls(files.map((file) => file.id));
  await bumpFilesVersion(ctx, user);
  return 0;
}
