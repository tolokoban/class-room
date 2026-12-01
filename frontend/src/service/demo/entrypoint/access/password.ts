import { DemoContext, field } from "../../context";
import { getAccess, hashAccessPassword, isAccessId } from "../../lib/access";

/**
 * Translation of `backend/www/api/entrypoint/access/password/index.php`.
 */
export default async function accessPassword(input: unknown, ctx: DemoContext): Promise<unknown> {
  const id = field(input, "id");
  const password = field(input, "password");
  if (!isAccessId(id) || typeof password !== "string" || password === "") return -70701;

  const row = await getAccess(ctx, id);
  if (!row) return -70702;
  if (row.user !== ctx.user.id) return -70703;

  await ctx.db.update("access", id, { password: await hashAccessPassword(password) });
  return 0;
}
