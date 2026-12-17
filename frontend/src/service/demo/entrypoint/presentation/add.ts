import { DemoContext, field, hasField, isInt } from "../../context";
import { resolvePresentationFolder, sanitizePresentationName } from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/add/index.php`.
 */
export default async function presentationAdd(input: unknown, ctx: DemoContext): Promise<unknown> {
  const folder = field(input, "folder");
  const name = sanitizePresentationName(field(input, "name"));
  if (!hasField(input, "folder") || (folder !== null && !isInt(folder)) || name === false) {
    return -80201;
  }
  if (folder !== null) {
    const resolved = await resolvePresentationFolder(ctx, folder, 80200);
    if (isInt(resolved)) return resolved;
  }

  const presentationId = await ctx.db.insert("presentation", {
    user: ctx.user.id,
    folder,
    name,
    revision: 0,
  });
  return { presentationId };
}
