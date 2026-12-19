import { DemoContext, field, hasField, isInt } from "../../context";
import {
  DemoSlide,
  encodePresentationSlideTags,
  encodePresentationStyle,
  listPresentationSlides,
  parsePresentationSlideTags,
  resolvePresentation,
} from "../../lib/presentation";

const PRESENTATION_MAX_SLIDES = 1000;
const PRESENTATION_MAX_MARKDOWN_SIZE = 1024 * 1024;

/**
 * Translation of `backend/www/api/entrypoint/presentation/slides-set/index.php`:
 * replace all the slides (and the styles, if they are given), if they have not been changed
 * since `revision`.
 */
export default async function presentationSlidesSet(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const presentationId = field(input, "presentationId");
  const revision = field(input, "revision");
  const slides = parseSlides(field(input, "slides"));
  const hasStyle = hasField(input, "style");
  const style = hasStyle ? encodePresentationStyle(field(input, "style")) : null;
  if (!isInt(presentationId) || !isInt(revision) || slides === false || style === false) {
    return -80901;
  }

  const presentation = await resolvePresentation(ctx, presentationId, 80900);
  if (isInt(presentation)) return presentation;

  const current = presentation.revision ?? 0;
  if (current !== revision) {
    const saved = await listPresentationSlides(ctx, presentationId);
    const isSame =
      JSON.stringify(saved) === JSON.stringify(slides) &&
      (!hasStyle || (presentation.style ?? null) === style);
    return isSame ? { revision: current } : -80904;
  }

  await ctx.db.deleteWhere("presentation_slide", (row) => row.presentation === presentationId);
  for (const [position, { tags, ...slide }] of slides.entries()) {
    await ctx.db.insert("presentation_slide", {
      presentation: presentationId,
      position,
      ...slide,
      tags: encodePresentationSlideTags(tags),
    });
  }
  await ctx.db.update("presentation", presentationId, {
    revision: revision + 1,
    ...(hasStyle ? { style } : {}),
  });
  return { revision: revision + 1 };
}

/** Translation of `parsePresentationSlides()`. @returns `false` if the slides are invalid. */
function parseSlides(value: unknown): DemoSlide[] | false {
  if (!Array.isArray(value) || value.length > PRESENTATION_MAX_SLIDES) return false;

  const slides: DemoSlide[] = [];
  for (const item of value) {
    const markdown = field(item, "markdown");
    const activity = field(item, "activity");
    const enabled = field(item, "enabled") ?? true;
    const tags = parsePresentationSlideTags(field(item, "tags") ?? []);
    if (typeof enabled !== "boolean" || tags === false) return false;

    if (activity === null) {
      if (typeof markdown !== "string") return false;
      if (new Blob([markdown]).size > PRESENTATION_MAX_MARKDOWN_SIZE) return false;

      slides.push({ markdown, activity, enabled, tags });
    } else {
      if (markdown !== null || typeof activity !== "string" || activity.length > 255) return false;
      if (!/^([\w-]+(\/[\w-]+)*)?$/.test(activity)) return false;

      slides.push({ markdown, activity, enabled, tags });
    }
  }
  return slides;
}
