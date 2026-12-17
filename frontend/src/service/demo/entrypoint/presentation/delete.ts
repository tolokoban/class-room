import { DemoContext, field, isInt } from "../../context";
import { deletePresentation, resolvePresentation } from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/delete/index.php`.
 */
export default async function presentationDelete(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const presentationId = field(input, "presentationId");
  if (!isInt(presentationId)) return -80401;

  const presentation = await resolvePresentation(ctx, presentationId, 80400);
  if (isInt(presentation)) return presentation;

  await deletePresentation(ctx, presentationId);
  return 0;
}
