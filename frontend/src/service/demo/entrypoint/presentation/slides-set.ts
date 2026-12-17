import { DemoContext, field, isInt } from "../../context";
import {
  collectPresentationGarbage,
  DemoSlide,
  listPresentationSlides,
  markUnusedPresentationImages,
  resolvePresentation,
} from "../../lib/presentation";

const PRESENTATION_MAX_SLIDES = 1000;
const PRESENTATION_MAX_MARKDOWN_SIZE = 1024 * 1024;

/**
 * Translation of `backend/www/api/entrypoint/presentation/slides-set/index.php`:
 * replace all the slides, if they have not been changed since `revision`.
 */
export default async function presentationSlidesSet(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const presentationId = field(input, "presentationId");
  const revision = field(input, "revision");
  const slides = parseSlides(field(input, "slides"));
  if (!isInt(presentationId) || !isInt(revision) || slides === false) return -80901;

  const presentation = await resolvePresentation(ctx, presentationId, 80900);
  if (isInt(presentation)) return presentation;

  const current = presentation.revision ?? 0;
  if (current !== revision) {
    const saved = await listPresentationSlides(ctx, presentationId);
    return JSON.stringify(saved) === JSON.stringify(slides) ? { revision: current } : -80904;
  }

  await ctx.db.deleteWhere("presentation_slide", (row) => row.presentation === presentationId);
  for (const [position, slide] of slides.entries()) {
    await ctx.db.insert("presentation_slide", { presentation: presentationId, position, ...slide });
  }
  await markUnusedPresentationImages(ctx, presentationId, slides);
  await ctx.db.update("presentation", presentationId, { revision: revision + 1 });
  await collectPresentationGarbage(ctx);
  return { revision: revision + 1 };
}

/** Translation of `parsePresentationSlides()`. @returns `false` if the slides are invalid. */
function parseSlides(value: unknown): DemoSlide[] | false {
  if (!Array.isArray(value) || value.length > PRESENTATION_MAX_SLIDES) return false;

  const slides: DemoSlide[] = [];
  for (const item of value) {
    const markdown = field(item, "markdown");
    const activity = field(item, "activity");
    if (activity === null) {
      if (typeof markdown !== "string") return false;
      if (new Blob([markdown]).size > PRESENTATION_MAX_MARKDOWN_SIZE) return false;

      slides.push({ markdown, activity });
    } else {
      if (markdown !== null || typeof activity !== "string" || activity.length > 255) return false;
      if (!/^([\w-]+(\/[\w-]+)*)?$/.test(activity)) return false;

      slides.push({ markdown, activity });
    }
  }
  return slides;
}
