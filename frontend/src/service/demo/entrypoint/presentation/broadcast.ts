import { DemoContext, field, isNonEmptyString } from "../../context";
import { findClassByCode } from "../../lib/activity";
import {
  decodePresentationStyle,
  getBroadcastPresentationId,
  listPresentationSlides,
  registerImageUrl,
} from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/broadcast/index.php`.
 * It also registers the URLs of the images, that are about to be displayed.
 */
export default async function presentationBroadcast(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const classroomCode = field(input, "classroomCode");
  if (!isNonEmptyString(classroomCode)) return -81501;

  const found = await findClassByCode(ctx, classroomCode);
  if (found === false) return -81502;

  const presentationId = getBroadcastPresentationId(found.activity);
  const presentation =
    presentationId === null ? undefined : await ctx.db.get("presentation", presentationId);
  if (!presentation || presentation.user !== found.user) return -81503;

  const images = await ctx.db.where(
    "presentation_image",
    (r) => r.presentation === presentation.id,
  );
  for (const image of images) await registerImageUrl(ctx, image);
  return {
    presentationId: presentation.id,
    name: presentation.name,
    // The disabled slides are not part of the slideshow.
    slides: (await listPresentationSlides(ctx, presentation.id)).filter(({ enabled }) => enabled),
    style: decodePresentationStyle(presentation.style),
  };
}
