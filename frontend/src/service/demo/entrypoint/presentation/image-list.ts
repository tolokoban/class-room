import { DemoContext, field, isInt } from "../../context";
import { registerImageUrl, resolvePresentation } from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/image-list/index.php`.
 * It also registers the URLs of the images, that are about to be displayed.
 */
export default async function presentationImageList(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const presentationId = field(input, "presentationId");
  if (!isInt(presentationId)) return -81201;

  const presentation = await resolvePresentation(ctx, presentationId, 81200);
  if (isInt(presentation)) return presentation;

  const images = await ctx.db.where("presentation_image", (r) => r.presentation === presentationId);
  images.sort((a, b) => a.id - b.id);
  for (const image of images) await registerImageUrl(ctx, image);
  return { images: images.map(({ id, mime, size }) => ({ id, mime, size })) };
}
