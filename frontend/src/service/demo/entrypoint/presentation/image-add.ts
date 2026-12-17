import { DemoContext, field, isInt } from "../../context";
import {
  collectPresentationGarbage,
  PRESENTATION_MAX_IMAGE_SIZE,
  registerImageUrl,
  resolvePresentation,
} from "../../lib/presentation";
import { decodeBase64 } from "../../lib/written";

/**
 * Translation of `backend/www/api/entrypoint/presentation/image-add/index.php`.
 */
export default async function presentationImageAdd(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const presentationId = field(input, "presentationId");
  const content = decodeBase64(field(input, "data"));
  if (!isInt(presentationId) || content === false || content.length === 0) return -81001;

  const presentation = await resolvePresentation(ctx, presentationId, 81000);
  if (isInt(presentation)) return presentation;
  if (content.length > PRESENTATION_MAX_IMAGE_SIZE) return -81004;

  const mime = detectImageType(content);
  if (!mime) return -81005;

  await collectPresentationGarbage(ctx);
  const row = {
    presentation: presentationId,
    mime,
    size: content.length,
    unused_since: ctx.now(),
  };
  const imageId = await ctx.db.insert("presentation_image", row);
  await ctx.db.setContent(
    "presentation_image",
    imageId,
    new Blob([content as Uint8Array<ArrayBuffer>], { type: mime }),
  );
  await registerImageUrl(ctx, { id: imageId, ...row });
  return { imageId };
}

/** Like `getimagesizefromstring()`, for the accepted types only. */
function detectImageType(content: Uint8Array): string | null {
  const header = String.fromCharCode(...content.slice(0, 12));
  if (/^RIFF[^]{4}WEBP/.test(header)) return "image/webp";
  if (header.startsWith("\x89PNG\r\n")) return "image/png";
  if (header.startsWith("\xff\xd8\xff")) return "image/jpeg";
  return null;
}
