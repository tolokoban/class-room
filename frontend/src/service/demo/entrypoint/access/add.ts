import { DemoContext, field } from "../../context";
import {
  ACCESS_SECONDS_PER_DAY,
  createAccessId,
  hashAccessPassword,
  isAccessDays,
  isShareableActivityCode,
} from "../../lib/access";

const TITLE_MAX_LENGTH = 255;

/**
 * Translation of `backend/www/api/entrypoint/access/add/index.php`.
 */
export default async function accessAdd(input: unknown, ctx: DemoContext): Promise<unknown> {
  const title = field(input, "title");
  const activity = field(input, "activity");
  const password = field(input, "password");
  const days = field(input, "days");
  if (
    typeof title !== "string" ||
    title.trim() === "" ||
    title.trim().length > TITLE_MAX_LENGTH ||
    !isShareableActivityCode(activity) ||
    typeof password !== "string" ||
    password === "" ||
    !isAccessDays(days)
  ) {
    return -70101;
  }

  const id = createAccessId();
  await ctx.db.put("access", {
    id,
    user: ctx.user.id,
    title: title.trim(),
    activity,
    password: await hashAccessPassword(password),
    expiration: ctx.now() + days * ACCESS_SECONDS_PER_DAY,
  });
  return id;
}
