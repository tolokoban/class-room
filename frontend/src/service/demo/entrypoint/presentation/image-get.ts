import { DemoContext, field, isInt, isNonEmptyString } from "../../context";
import { findClassByCode } from "../../lib/activity";
import { isCurrentPresentation } from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/image-get/index.php`.
 * It is only used as a link (see `getPresentationImageUrl()`): the input is the query string.
 * @returns The content of the image (or of its preview with `preview: "1"`), or an error code.
 */
export default async function presentationImageGet(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  let imageId = field(input, "imageId");
  if (typeof imageId === "string" && /^\d+$/.test(imageId)) imageId = Number(imageId);
  const classroomCode = field(input, "classroomCode");
  const preview = field(input, "preview");
  if (
    !isInt(imageId) ||
    (classroomCode !== null && typeof classroomCode !== "string") ||
    (preview !== null && preview !== "1" && preview !== true)
  ) {
    return -81101;
  }

  const image = await ctx.db.get("presentation_image", imageId);
  const presentation = image && (await ctx.db.get("presentation", image.presentation));
  if (!image || !presentation) return -81102;

  if (presentation.user !== ctx.user.id) {
    const found = isNonEmptyString(classroomCode) && (await findClassByCode(ctx, classroomCode));
    // The presentation must belong to the owner of the class room (see the PHP code).
    if (
      !found ||
      found.user !== presentation.user ||
      !isCurrentPresentation(presentation.id, found.activity)
    ) {
      return -81103;
    }
  }

  const previewContent =
    preview !== null && (await ctx.db.getContent("presentation_image", imageId, "preview"));
  if (previewContent) return new Blob([previewContent], { type: "image/webp" });

  const content = await ctx.db.getContent("presentation_image", imageId);
  return content ? new Blob([content], { type: image.mime }) : -81104;
}
