import { DemoContext, field } from "../../context";
import { getAccess, hashAccessPassword, isAccessId } from "../../lib/access";

/**
 * Translation of `backend/www/api/entrypoint/access/open/index.php`.
 * Unlike the backend, there is no delay after a wrong password.
 */
export default async function accessOpen(input: unknown, ctx: DemoContext): Promise<unknown> {
  const id = field(input, "id");
  const password = field(input, "password");
  if (!isAccessId(id) || typeof password !== "string") return -70601;

  const row = await getAccess(ctx, id);
  if (!row) return -70602;
  if (row.expiration <= ctx.now()) return -70603;
  if (row.password !== (await hashAccessPassword(password))) return -70604;

  return { activity: row.activity, expiration: row.expiration };
}
