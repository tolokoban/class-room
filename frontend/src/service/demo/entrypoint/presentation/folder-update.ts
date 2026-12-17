import { DemoContext, field, hasField, isInt } from "../../context";
import { getFolderAncestors } from "../../lib/file";
import {
  listPresentationFolders,
  resolvePresentationFolder,
  sanitizePresentationName,
} from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/folder-update/index.php`:
 * rename or move a folder. Only the given attributes are changed.
 */
export default async function presentationFolderUpdate(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const folderId = field(input, "folderId");
  const name = hasField(input, "name") ? sanitizePresentationName(field(input, "name")) : null;
  const parent = field(input, "parent");
  if (!isInt(folderId) || name === false || (parent !== null && !isInt(parent))) return -80601;

  const folder = await resolvePresentationFolder(ctx, folderId, 80600);
  if (isInt(folder)) return folder;
  if (parent !== null) {
    const target = await resolvePresentationFolder(ctx, parent, 80600);
    if (isInt(target)) return target;

    const folders = await listPresentationFolders(ctx, ctx.user.id);
    if (getFolderAncestors(folders, parent).includes(folderId)) return -80604;
  }

  await ctx.db.update("presentation_folder", folderId, {
    name: name ?? folder.name,
    parent: hasField(input, "parent") ? parent : folder.parent,
  });
  return 0;
}
