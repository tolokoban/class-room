import { DemoContext, field, isInt, isNonEmptyString } from "../../context";
import { findClassByCode } from "../../lib/activity";
import { isCurrentPresentation } from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/image-get/index.php`.
 * It is only used as a link (see `getPresentationImageUrl()`): the input is the query string.
 * @returns The content of the image, or an error code.
 */
export default async function presentationImageGet(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  let imageId = field(input, "imageId");
  if (typeof imageId === "string" && /^\d+$/.test(imageId)) imageId = Number(imageId);
  const classroomCode = field(input, "classroomCode");
  if (!isInt(imageId) || (classroomCode !== null && typeof classroomCode !== "string")) {
    return -81101;
  }

  const image = await ctx.db.get("presentation_image", imageId);
  const presentation = image && (await ctx.db.get("presentation", image.presentation));
  if (!image || !presentation) return -81102;

  if (presentation.user !== ctx.user.id) {
    const found = isNonEmptyString(classroomCode) && (await findClassByCode(ctx, classroomCode));
    if (!found || !isCurrentPresentation(presentation.id, found.activity)) return -81103;
  }

  const content = await ctx.db.getContent("presentation_image", imageId);
  return content ? new Blob([content], { type: image.mime }) : -81104;
}
