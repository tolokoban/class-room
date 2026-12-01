import { DemoContext, field } from "../../context";
import { ACCESS_SECONDS_PER_DAY, getAccess, isAccessDays, isAccessId } from "../../lib/access";

/**
 * Translation of `backend/www/api/entrypoint/access/extend/index.php`.
 */
export default async function accessExtend(input: unknown, ctx: DemoContext): Promise<unknown> {
  const id = field(input, "id");
  const days = field(input, "days");
  if (!isAccessId(id) || !isAccessDays(days)) return -70401;

  const row = await getAccess(ctx, id);
  if (!row) return -70402;
  if (row.user !== ctx.user.id) return -70403;

  const expiration = ctx.now() + days * ACCESS_SECONDS_PER_DAY;
  await ctx.db.update("access", id, { expiration });
  return expiration;
}
