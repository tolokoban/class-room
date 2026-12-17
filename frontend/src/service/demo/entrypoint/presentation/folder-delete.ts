import { DemoContext, field, isInt } from "../../context";
import { getFolderSubtree } from "../../lib/file";
import {
  deletePresentation,
  listPresentationFolders,
  resolvePresentationFolder,
} from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/folder-delete/index.php`:
 * the content of the folder is moved to its parent (`keepContent`), or deleted too.
 */
export default async function presentationFolderDelete(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const folderId = field(input, "folderId");
  const keepContent = field(input, "keepContent");
  if (!isInt(folderId) || typeof keepContent !== "boolean") return -80701;

  const folder = await resolvePresentationFolder(ctx, folderId, 80700);
  if (isInt(folder)) return folder;

  if (keepContent) await moveFolderContent(ctx, folderId, folder.parent);
  else await deleteFolderPresentations(ctx, folderId);
  // The sub-folders that are still inside are deleted by cascade.
  await ctx.db.delete("presentation_folder", folderId);
  return 0;
}

/** Move the direct sub-folders and presentations of a folder to `target` (`null` for the root). */
async function moveFolderContent(ctx: DemoContext, folderId: number, target: number | null) {
  for (const row of await ctx.db.where("presentation_folder", (row) => row.parent === folderId)) {
    await ctx.db.update("presentation_folder", row.id, { parent: target });
  }
  for (const row of await ctx.db.where("presentation", (row) => row.folder === folderId)) {
    await ctx.db.update("presentation", row.id, { folder: target });
  }
}

/** Delete the presentations of a folder and of all its descendants. */
async function deleteFolderPresentations(ctx: DemoContext, folderId: number) {
  const subtree = getFolderSubtree(await listPresentationFolders(ctx, ctx.user.id), folderId);
  const rows = await ctx.db.where(
    "presentation",
    (row) => row.folder !== null && subtree.has(row.folder),
  );
  for (const row of rows) await deletePresentation(ctx, row.id);
}
