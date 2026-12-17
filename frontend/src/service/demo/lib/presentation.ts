import { DemoContext } from "../context";
import { PresentationFolderRow, PresentationImageRow, PresentationRow } from "../db/tables";
import { registerDemoUrl } from "../urls";

/**
 * Translation of `backend/www/api/presentation.php`
 * (tables `presentation_folder`, `presentation`, `presentation_slide` and `presentation_image`).
 */

/** Prefix of the activity code of a presentation: `presentation/{id}/{page}`. */
export const PRESENTATION_ACTIVITY_PREFIX = "presentation/";

export const PRESENTATION_MAX_IMAGE_SIZE = 10 * 1024 * 1024;
/** An image is deleted when no slide has used it for this duration (in seconds). */
export const PRESENTATION_UNUSED_IMAGE_TIMEOUT = 24 * 3600;

/** The content of a slide, as sent by the API. */
export interface DemoSlide {
  markdown: string | null;
  activity: string | null;
}

/**
 * Translation of `sanitizePresentationName()`.
 * @returns The trimmed name (slashes are allowed), or `false` if it is invalid.
 */
export function sanitizePresentationName(value: unknown): string | false {
  if (typeof value !== "string") return false;

  const name = value.trim();
  // oxlint-disable-next-line no-control-regex
  if (name === "" || [...name].length > 255 || /[\x00-\x1f\x7f]/.test(name)) return false;

  return name;
}

/**
 * Translation of `listPresentationFolders()`: the folders of a user, indexed and sorted by ID.
 */
export async function listPresentationFolders(
  ctx: DemoContext,
  user: number,
): Promise<Map<number, PresentationFolderRow>> {
  const rows = await ctx.db.where("presentation_folder", (row) => row.user === user);
  rows.sort((a, b) => a.id - b.id);
  return new Map(rows.map((row) => [row.id, row]));
}

/**
 * Translation of `resolvePresentationFolder()`.
 * @param base Base of the error codes of the entrypoint (80600 for instance).
 * @returns The folder, or `-(base + 2)` if it does not exist,
 * or `-(base + 3)` if it belongs to someone else.
 */
export async function resolvePresentationFolder(
  ctx: DemoContext,
  id: number,
  base: number,
): Promise<PresentationFolderRow | number> {
  const folder = await ctx.db.get("presentation_folder", id);
  if (!folder) return -(base + 2);
  if (folder.user !== ctx.user.id) return -(base + 3);

  return folder;
}

/**
 * Translation of `resolvePresentation()`. Same errors as `resolvePresentationFolder()`.
 */
export async function resolvePresentation(
  ctx: DemoContext,
  id: number,
  base: number,
): Promise<PresentationRow | number> {
  const presentation = await ctx.db.get("presentation", id);
  if (!presentation) return -(base + 2);
  if (presentation.user !== ctx.user.id) return -(base + 3);

  return presentation;
}

/**
 * Translation of `deletePresentation()`: the slides and images are deleted by cascade, and the class rooms
 * where this presentation is the current activity have no current activity anymore.
 */
export async function deletePresentation(ctx: DemoContext, id: number): Promise<void> {
  const code = `${PRESENTATION_ACTIVITY_PREFIX}${id}`;
  const classes = await ctx.db.where(
    "class",
    (row) => row.activity === code || row.activity?.startsWith(`${code}/`) === true,
  );
  for (const row of classes) await ctx.db.update("class", row.id, { activity: null });
  await ctx.db.delete("presentation", id);
}

/** Translation of `listPresentationSlides()`: the slides of a presentation, in order. */
export async function listPresentationSlides(
  ctx: DemoContext,
  presentation: number,
): Promise<DemoSlide[]> {
  const rows = await ctx.db.where("presentation_slide", (row) => row.presentation === presentation);
  return rows
    .sort((a, b) => a.position - b.position || a.id - b.id)
    .map(({ markdown, activity }) => ({ markdown, activity }));
}

/**
 * Translation of `markUnusedPresentationImages()`: an image is used if `image:{id}`
 * is in the markdown of a slide.
 */
export async function markUnusedPresentationImages(
  ctx: DemoContext,
  presentation: number,
  slides: DemoSlide[],
): Promise<void> {
  const used = new Set(
    slides.flatMap(({ markdown }) =>
      [...(markdown ?? "").matchAll(/\bimage:(\d+)/g)].map((match) => Number(match[1])),
    ),
  );
  const images = await ctx.db.where("presentation_image", (r) => r.presentation === presentation);
  for (const { id, unused_since } of images) {
    if (used.has(id) && unused_since !== null) {
      await ctx.db.update("presentation_image", id, { unused_since: null });
    } else if (!used.has(id) && unused_since === null) {
      await ctx.db.update("presentation_image", id, { unused_since: ctx.now() });
    }
  }
}

/** Translation of `collectPresentationGarbage()`. */
export async function collectPresentationGarbage(ctx: DemoContext): Promise<void> {
  const limit = ctx.now() - PRESENTATION_UNUSED_IMAGE_TIMEOUT;
  await ctx.db.deleteWhere(
    "presentation_image",
    (row) => row.unused_since !== null && row.unused_since < limit,
  );
}

/** Translation of `isCurrentPresentation()`. */
export function isCurrentPresentation(presentation: number, activity: string | null): boolean {
  const code = `${PRESENTATION_ACTIVITY_PREFIX}${presentation}`;
  return activity !== null && (activity === code || activity.startsWith(`${code}/`));
}

/** Make the URL of an image (see `getPresentationImageUrl()`) point to its content. */
export async function registerImageUrl(ctx: DemoContext, row: PresentationImageRow): Promise<void> {
  const content = await ctx.db.getContent("presentation_image", row.id);
  if (!content) return;

  registerDemoUrl(
    `api/presentation/image-get?imageId=${row.id}`,
    new Blob([content], { type: row.mime }),
  );
}
