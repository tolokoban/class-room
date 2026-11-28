import { DemoContext, field, hasField, isInt } from "../../context";
import {
  bumpFilesVersion,
  findFolder,
  getFolderAncestors,
  isLibraryNameUsed,
  listFolders,
  sanitizeFileName,
} from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/folder-update/index.php`:
 * rename, move, or mark as private a folder. Only the given attributes are changed.
 */
export default async function fileFolderUpdate(input: unknown, ctx: DemoContext): Promise<unknown> {
  const folderId = field(input, "folderId");
  const hasName = hasField(input, "name");
  const hasParent = hasField(input, "parent");
  const hasPrivate = hasField(input, "private");
  const name = hasName ? sanitizeFileName(field(input, "name")) : null;
  const parent = hasParent ? field(input, "parent") : null;
  const isPrivate = hasPrivate ? field(input, "private") : null;
  if (
    !isInt(folderId) ||
    name === false ||
    (parent !== null && !isInt(parent)) ||
    (hasPrivate && typeof isPrivate !== "boolean")
  ) {
    return -51301;
  }

  const folder = await findFolder(ctx, folderId);
  if (folder === false) return -51302;
  const user = ctx.user.id;
  if (folder.user !== user) return -51303;

  const newName = name ?? folder.name;
  const newParent = hasParent ? (parent as number | null) : folder.parent;
  if (newParent !== null) {
    const target = await findFolder(ctx, newParent);
    if (target === false) return -51302;
    if (target.user !== user) return -51303;
    if (getFolderAncestors(await listFolders(ctx, user), newParent).includes(folderId)) {
      return -51305;
    }
  }
  if (await isLibraryNameUsed(ctx, user, newParent, newName, folderId)) return -51304;

  await ctx.db.update("folder", folderId, {
    name: newName,
    parent: newParent,
    private: (hasPrivate ? isPrivate === true : folder.private) ? 1 : 0,
  });
  await bumpFilesVersion(ctx, user);
  return 0;
}
