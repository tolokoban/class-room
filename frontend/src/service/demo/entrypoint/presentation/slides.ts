import { DemoContext, field, isInt } from "../../context";
import {
  decodePresentationStyle,
  listPresentationSlides,
  registerImageUrl,
  resolvePresentation,
} from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/slides/index.php`.
 * It also registers the URLs of the images, that are about to be displayed.
 */
export default async function presentationSlides(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const presentationId = field(input, "presentationId");
  if (!isInt(presentationId)) return -80801;

  const presentation = await resolvePresentation(ctx, presentationId, 80800);
  if (isInt(presentation)) return presentation;

  const images = await ctx.db.where("presentation_image", (r) => r.presentation === presentationId);
  for (const image of images) await registerImageUrl(ctx, image);
  return {
    name: presentation.name,
    revision: presentation.revision ?? 0,
    slides: await listPresentationSlides(ctx, presentationId),
    style: decodePresentationStyle(presentation.style),
  };
}
