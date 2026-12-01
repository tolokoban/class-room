import { DemoContext, field } from "../../context";
import { getAccess, isAccessId } from "../../lib/access";

/**
 * Translation of `backend/www/api/entrypoint/access/check/index.php`.
 */
export default async function accessCheck(input: unknown, ctx: DemoContext): Promise<unknown> {
  const id = field(input, "id");
  if (!isAccessId(id)) return -70501;

  const row = await getAccess(ctx, id);
  if (!row) return -70502;
  if (row.expiration <= ctx.now()) return -70503;

  return row.expiration;
}
