import { DemoContext } from "../../context";

/**
 * Translation of `backend/www/api/entrypoint/access/list/index.php`.
 */
export default async function accessList(_input: unknown, ctx: DemoContext): Promise<unknown> {
  const rows = await ctx.db.where("access", (row) => row.user === ctx.user.id);

  return rows
    .sort((a, b) => b.expiration - a.expiration)
    .map((row) => ({
      id: row.id,
      title: row.title,
      activity: row.activity,
      expiration: row.expiration,
    }));
}
