import { DemoContext, field, hasField, isInt } from "../../context";
import { bumpFilesVersion, findFolder, isLibraryNameUsed, sanitizeFileName } from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/folder-create/index.php`.
 * The uniqueness of the name is checked by `isLibraryNameUsed()` only.
 */
export default async function fileFolderCreate(input: unknown, ctx: DemoContext): Promise<unknown> {
  const parent = field(input, "parent");
  const name = sanitizeFileName(field(input, "name"));
  if (!hasField(input, "parent") || (parent !== null && !isInt(parent)) || name === false) {
    return -51201;
  }

  const user = ctx.user.id;
  if (parent !== null) {
    const folder = await findFolder(ctx, parent);
    if (folder === false) return -51202;
    if (folder.user !== user) return -51203;
  }

  if (await isLibraryNameUsed(ctx, user, parent, name)) return -51204;

  const folderId = await ctx.db.insert("folder", { user, parent, name, private: 0 });
  await bumpFilesVersion(ctx, user);
  return { folderId };
}
