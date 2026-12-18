import { DemoContext, field, isInt } from "../../context";
import {
  checkPresentationImage,
  decodePresentationImageInput,
  registerImageUrl,
  resolvePresentationImage,
  writePresentationImageContents,
} from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/image-update/index.php`:
 * replace the content of an image, keeping its ID.
 */
export default async function presentationImageUpdate(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const imageId = field(input, "imageId");
  const decoded = decodePresentationImageInput(input);
  if (!isInt(imageId) || decoded === false) return -81301;

  const [content, preview] = decoded;
  const image = await resolvePresentationImage(ctx, imageId, 81300);
  if (isInt(image)) return image;

  const mime = checkPresentationImage(content, preview, 81300);
  if (isInt(mime)) return mime;

  await writePresentationImageContents(ctx, imageId, mime, content, preview);
  const row = { ...image, mime, size: content.length };
  await ctx.db.put("presentation_image", row);
  await registerImageUrl(ctx, row);
  return 0;
}
