import { DemoContext, field } from "../../context";
import { getAccess, isAccessId } from "../../lib/access";

/**
 * Translation of `backend/www/api/entrypoint/access/delete/index.php`.
 */
export default async function accessDelete(input: unknown, ctx: DemoContext): Promise<unknown> {
  const id = field(input, "id");
  if (!isAccessId(id)) return -70301;

  const row = await getAccess(ctx, id);
  if (!row) return -70302;
  if (row.user !== ctx.user.id) return -70303;

  await ctx.db.delete("access", id);
  return 0;
}
