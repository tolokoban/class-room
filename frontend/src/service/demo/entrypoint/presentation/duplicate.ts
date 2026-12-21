import { DemoContext, field, isInt } from "../../context";
import { PresentationRow } from "../../db/tables";
import {
  encodePresentationSlideTags,
  isPresentationNameUsed,
  listPresentationSlides,
  replacePresentationImageIds,
  resolvePresentation,
  sanitizePresentationName,
} from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/duplicate/index.php`: copy a presentation
 * in the same folder, with its images and its styles, and its slides if `slides` is `true`.
 */
export default async function presentationDuplicate(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const presentationId = field(input, "presentationId");
  const name = sanitizePresentationName(field(input, "name"));
  const withSlides = field(input, "slides");
  if (!isInt(presentationId) || name === false || typeof withSlides !== "boolean") return -81601;

  const presentation = await resolvePresentation(ctx, presentationId, 81600);
  if (isInt(presentation)) return presentation;
  if (await isPresentationNameUsed(ctx, presentation.folder, name)) return -81604;

  const copyId = await ctx.db.insert("presentation", {
    user: presentation.user,
    folder: presentation.folder,
    name,
    revision: 0,
  });
  const ids = await copyImages(ctx, presentationId, copyId);
  const style = presentation.style ?? null;
  await ctx.db.update("presentation", copyId, {
    style: style === null ? null : replacePresentationImageIds(style, ids),
  });
  if (withSlides) await copySlides(ctx, presentation, copyId, ids);
  return { presentationId: copyId };
}

/** @returns The IDs of the copies of the images, indexed by the IDs of the originals. */
async function copyImages(
  ctx: DemoContext,
  from: number,
  to: number,
): Promise<Map<number, number>> {
  const table = "presentation_image";
  const images = await ctx.db.where(table, (row) => row.presentation === from);
  images.sort((a, b) => a.id - b.id);
  const ids = new Map<number, number>();
  for (const { id, mime, size } of images) {
    const imageId = await ctx.db.insert(table, { presentation: to, mime, size });
    ids.set(id, imageId);
    const content = await ctx.db.getContent(table, id);
    if (content) await ctx.db.setContent(table, imageId, content);
    const preview = await ctx.db.getContent(table, id, "preview");
    if (preview) await ctx.db.setContent(table, imageId, preview, "preview");
  }
  return ids;
}

async function copySlides(
  ctx: DemoContext,
  presentation: PresentationRow,
  to: number,
  ids: Map<number, number>,
) {
  const slides = await listPresentationSlides(ctx, presentation.id);
  for (const [position, { markdown, tags, ...slide }] of slides.entries()) {
    await ctx.db.insert("presentation_slide", {
      presentation: to,
      position,
      ...slide,
      markdown: markdown === null ? null : replacePresentationImageIds(markdown, ids),
      tags: encodePresentationSlideTags(tags),
    });
  }
}
