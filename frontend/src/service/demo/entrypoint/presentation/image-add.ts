import { DemoContext, field, isInt } from "../../context";
import {
  checkPresentationImage,
  decodePresentationImageInput,
  registerImageUrl,
  resolvePresentation,
  writePresentationImageContents,
} from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/image-add/index.php`.
 */
export default async function presentationImageAdd(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const presentationId = field(input, "presentationId");
  const decoded = decodePresentationImageInput(input);
  if (!isInt(presentationId) || decoded === false) return -81001;

  const [content, preview] = decoded;
  const presentation = await resolvePresentation(ctx, presentationId, 81000);
  if (isInt(presentation)) return presentation;

  const mime = checkPresentationImage(content, preview, 81000);
  if (isInt(mime)) return mime;

  const row = { presentation: presentationId, mime, size: content.length };
  const imageId = await ctx.db.insert("presentation_image", row);
  await writePresentationImageContents(ctx, imageId, mime, content, preview);
  await registerImageUrl(ctx, { id: imageId, ...row });
  return { imageId };
}
