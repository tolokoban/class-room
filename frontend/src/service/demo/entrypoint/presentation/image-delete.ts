import { DemoContext, field, isInt } from "../../context";
import { isPresentationImageUsed, resolvePresentationImage } from "../../lib/presentation";
import { forgetDemoUrl } from "../../urls";

/**
 * Translation of `backend/www/api/entrypoint/presentation/image-delete/index.php`:
 * delete an image that no saved slide uses.
 */
export default async function presentationImageDelete(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const imageId = field(input, "imageId");
  if (!isInt(imageId)) return -81401;

  const image = await resolvePresentationImage(ctx, imageId, 81400);
  if (isInt(image)) return image;
  if (await isPresentationImageUsed(ctx, image.presentation, imageId)) return -81404;

  await ctx.db.delete("presentation_image", imageId);
  const url = `api/presentation/image-get?imageId=${imageId}`;
  forgetDemoUrl(url);
  forgetDemoUrl(`${url}&preview=1`);
  return 0;
}
