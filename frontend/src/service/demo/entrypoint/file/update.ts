import { DemoContext, field, hasField, isInt } from "../../context";
import {
  bumpFilesVersion,
  findFolder,
  findLibraryFile,
  isLibraryNameUsed,
  sanitizeFileName,
} from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/update/index.php`:
 * rename a file or move it to another folder.
 * The content is stored by ID: unlike the PHP version, nothing to rename when the
 * extension changes, and the link `api/file/get?fileId=N` stays valid.
 */
export default async function fileUpdate(input: unknown, ctx: DemoContext): Promise<unknown> {
  const fileId = field(input, "fileId");
  const name = hasField(input, "name") ? sanitizeFileName(field(input, "name")) : null;
  const folderId = field(input, "folder");
  if (!isInt(fileId) || name === false || (folderId !== null && !isInt(folderId))) {
    return -51601;
  }

  const file = await findLibraryFile(ctx, fileId);
  if (file === false) return -51602;
  const user = ctx.user.id;
  if (file.user !== user) return -51603;
  if (folderId !== null) {
    const folder = await findFolder(ctx, folderId);
    if (folder === false) return -51602;
    if (folder.user !== user) return -51603;
  }

  const newName = name ?? file.name;
  const newFolder = folderId ?? file.folder;
  if (await isLibraryNameUsed(ctx, user, newFolder, newName, null, fileId)) return -51604;

  await ctx.db.update("folder_file", fileId, { name: newName, folder: newFolder });
  await bumpFilesVersion(ctx, user);
  return 0;
}
