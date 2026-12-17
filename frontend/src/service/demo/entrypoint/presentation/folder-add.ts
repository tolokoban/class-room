import { DemoContext, field, hasField, isInt } from "../../context";
import { resolvePresentationFolder, sanitizePresentationName } from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/folder-add/index.php`.
 */
export default async function presentationFolderAdd(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const parent = field(input, "parent");
  const name = sanitizePresentationName(field(input, "name"));
  if (!hasField(input, "parent") || (parent !== null && !isInt(parent)) || name === false) {
    return -80501;
  }
  if (parent !== null) {
    const resolved = await resolvePresentationFolder(ctx, parent, 80500);
    if (isInt(resolved)) return resolved;
  }

  const folderId = await ctx.db.insert("presentation_folder", { user: ctx.user.id, parent, name });
  return { folderId };
}
