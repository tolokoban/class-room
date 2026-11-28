import { DemoContext, field, isInt } from "../../context";
import { bumpFilesVersion } from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/class/delete/index.php`.
 * The notes, uploads, seats, results, folder assignments... are deleted by cascade.
 * The folders of the file library assigned to it are kept.
 */
export default async function classDelete(input: unknown, ctx: DemoContext): Promise<unknown> {
  const id = field(input, "id");
  if (!isInt(id)) return -20401;

  const row = await ctx.db.get("class", id);
  if (!row) return -20402;
  if (row.user !== ctx.user.id) return -20403;

  await ctx.db.delete("class", id);
  // The folders assigned to this class room are not visible in it anymore.
  await bumpFilesVersion(ctx, ctx.user.id);
  return 0;
}
