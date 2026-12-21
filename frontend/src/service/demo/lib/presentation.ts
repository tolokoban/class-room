import { DemoContext, field } from "../context";
import { PresentationFolderRow, PresentationImageRow, PresentationRow } from "../db/tables";
import { registerDemoUrl } from "../urls";
import { decodeBase64 } from "./written";

/**
 * Translation of `backend/www/api/presentation.php`
 * (tables `presentation_folder`, `presentation`, `presentation_slide` and `presentation_image`).
 */

/** Prefix of the activity code of a presentation: `presentation/{id}/{page}`. */
export const PRESENTATION_ACTIVITY_PREFIX = "presentation/";

export const PRESENTATION_MAX_IMAGE_SIZE = 10 * 1024 * 1024;
/** Maximum width (in pixels) of the preview of an image. */
export const PRESENTATION_PREVIEW_MAX_WIDTH = 240;
/** Maximum size of the preview of an image in bytes. */
export const PRESENTATION_MAX_PREVIEW_SIZE = 512 * 1024;

/** Maximum size of the styles of a presentation, in JSON. */
const PRESENTATION_MAX_STYLE_SIZE = 65535;

/**
 * Translation of `encodePresentationStyle()`: the content of the styles is not checked.
 * @returns The JSON to store in the column `style` (`null` for the default styles), or `false`
 * if they are not a JSON object, or too large.
 */
export function encodePresentationStyle(style: unknown): string | null | false {
  if (typeof style !== "object" || style === null || Array.isArray(style)) return false;
  if (Object.keys(style).length === 0) return null;

  const json = JSON.stringify(style);
  return new Blob([json]).size > PRESENTATION_MAX_STYLE_SIZE ? false : json;
}

/** Translation of `decodePresentationStyle()`. @returns `{}` for the default styles. */
export function decodePresentationStyle(json: string | null | undefined): object {
  if (!json) return {};

  try {
    const style: unknown = JSON.parse(json);
    return typeof style === "object" && style !== null && !Array.isArray(style) ? style : {};
  } catch {
    return {};
  }
}

/** The content of a slide, as sent by the API. */
export interface DemoSlide {
  markdown: string | null;
  activity: string | null;
  enabled: boolean;
  tags: string[];
}

/** Maximum number of tags of a slide. */
const PRESENTATION_MAX_TAGS = 20;

/**
 * Translation of `parsePresentationSlideTags()`: uppercase letters (A-Z), digits and dashes,
 * 32 characters at most. The duplicates are removed (the order is kept).
 * @returns The tags, or `false` if they are invalid.
 */
export function parsePresentationSlideTags(value: unknown): string[] | false {
  if (!Array.isArray(value) || value.length > PRESENTATION_MAX_TAGS) return false;

  for (const tag of value) {
    if (typeof tag !== "string" || !/^[A-Z0-9-]{1,32}$/.test(tag)) return false;
  }
  return [...new Set(value as string[])];
}

/** Translation of `encodePresentationSlideTags()`: content of the column `tags`. */
export function encodePresentationSlideTags(tags: string[]): string {
  return tags.join(" ");
}

/** Translation of `decodePresentationSlideTags()`. */
export function decodePresentationSlideTags(tags: string | undefined): string[] {
  return tags ? tags.split(" ") : [];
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
    .map(({ markdown, activity, enabled, tags }) => ({
      markdown,
      activity,
      enabled: enabled ?? true,
      tags: decodePresentationSlideTags(tags),
    }));
}

/**
 * Translation of `resolvePresentationImage()`. Same errors as `resolvePresentationFolder()`.
 */
export async function resolvePresentationImage(
  ctx: DemoContext,
  id: number,
  base: number,
): Promise<PresentationImageRow | number> {
  const image = await ctx.db.get("presentation_image", id);
  const presentation = image && (await ctx.db.get("presentation", image.presentation));
  if (!image || !presentation) return -(base + 2);
  if (presentation.user !== ctx.user.id) return -(base + 3);

  return image;
}

/**
 * Translation of `decodePresentationImageInput()`.
 * @returns `[content, preview]`, or `false` if they are invalid.
 */
export function decodePresentationImageInput(
  input: unknown,
): [Uint8Array, Uint8Array | null] | false {
  const content = decodeBase64(field(input, "data"));
  const previewData = field(input, "preview");
  const preview = typeof previewData === "string" ? decodeBase64(previewData) : null;
  if (content === false || content.length === 0 || preview === false || preview?.length === 0) {
    return false;
  }
  return [content, preview];
}

/**
 * Translation of `checkPresentationImage()`.
 * @returns The MIME type of the image, or `-(base + 4)` if it is too large, `-(base + 5)`
 * if its type is not accepted, `-(base + 8)` if the preview is invalid.
 */
export function checkPresentationImage(
  content: Uint8Array,
  preview: Uint8Array | null,
  base: number,
): string | number {
  if (content.length > PRESENTATION_MAX_IMAGE_SIZE) return -(base + 4);

  const mime = detectImageType(content);
  if (!mime) return -(base + 5);
  if (preview && !isValidPreview(preview)) return -(base + 8);

  return mime;
}

/**
 * Translation of `writePresentationImageFiles()`: without preview, the previous one is deleted.
 */
export async function writePresentationImageContents(
  ctx: DemoContext,
  id: number,
  mime: string,
  content: Uint8Array,
  preview: Uint8Array | null,
): Promise<void> {
  const table = "presentation_image";
  await ctx.db.setContent(
    table,
    id,
    new Blob([content as Uint8Array<ArrayBuffer>], { type: mime }),
  );
  if (preview) {
    const blob = new Blob([preview as Uint8Array<ArrayBuffer>], { type: "image/webp" });
    await ctx.db.setContent(table, id, blob, "preview");
  } else {
    await ctx.db.deleteContentVariant(table, id, "preview");
  }
}

/**
 * Translation of `isPresentationNameUsed()`: is there already a presentation with this name
 * in this folder (`null` for the root) of the current user?
 */
export async function isPresentationNameUsed(
  ctx: DemoContext,
  folder: number | null,
  name: string,
): Promise<boolean> {
  const rows = await ctx.db.where(
    "presentation",
    (row) => row.user === ctx.user.id && row.folder === folder && row.name === name,
  );
  return rows.length > 0;
}

/**
 * Translation of `replacePresentationImageIds()`: replace the IDs of the images (`image:12`)
 * in a markdown or in the JSON of the styles. The images missing in `ids` are left unchanged.
 */
export function replacePresentationImageIds(text: string, ids: Map<number, number>): string {
  return text.replace(/\bimage:(\d+)/g, (match, id: string) => {
    const copy = ids.get(Number(id));
    return copy === undefined ? match : `image:${copy}`;
  });
}

/** Translation of `getPresentationImageIds()`: the IDs of the images used in a markdown. */
export function getPresentationImageIds(markdown: string): number[] {
  return [...markdown.matchAll(/\bimage:(\d+)/g)].map((match) => Number(match[1]));
}

/** Translation of `isPresentationImageUsed()`: is it used by a (saved) slide, or by the styles? */
export async function isPresentationImageUsed(
  ctx: DemoContext,
  presentation: number,
  imageId: number,
): Promise<boolean> {
  const slides = await listPresentationSlides(ctx, presentation);
  if (slides.some(({ markdown }) => getPresentationImageIds(markdown ?? "").includes(imageId))) {
    return true;
  }
  const row = await ctx.db.get("presentation", presentation);
  return getPresentationImageIds(row?.style ?? "").includes(imageId);
}

/** Like `getimagesizefromstring()`, for the accepted types only. */
function detectImageType(content: Uint8Array): string | null {
  const header = String.fromCharCode(...content.slice(0, 12));
  if (/^RIFF[^]{4}WEBP/.test(header)) return "image/webp";
  if (header.startsWith("\x89PNG\r\n")) return "image/png";
  if (header.startsWith("\xff\xd8\xff")) return "image/jpeg";
  return null;
}

/** Translation of `isValidPresentationPreview()`: a WebP image, small enough. */
function isValidPreview(preview: Uint8Array): boolean {
  if (preview.length > PRESENTATION_MAX_PREVIEW_SIZE) return false;

  const width = getWebpWidth(preview);
  return width !== null && width <= PRESENTATION_PREVIEW_MAX_WIDTH;
}

/**
 * @returns The width (in pixels) of a WebP image, read in its header (lossy, lossless
 * or extended format), or `null` if it is not a WebP image.
 */
function getWebpWidth(content: Uint8Array): number | null {
  if (content.length < 30 || detectImageType(content) !== "image/webp") return null;

  const b = content;
  const chunk = String.fromCharCode(...b.slice(12, 16));
  if (chunk === "VP8 ") return (b[26] | (b[27] << 8)) & 0x3fff;
  if (chunk === "VP8L") return 1 + (b[21] | ((b[22] & 0x3f) << 8));
  if (chunk === "VP8X") return 1 + (b[24] | (b[25] << 8) | (b[26] << 16));
  return null;
}

/** Translation of `isCurrentPresentation()`. */
export function isCurrentPresentation(presentation: number, activity: string | null): boolean {
  const code = `${PRESENTATION_ACTIVITY_PREFIX}${presentation}`;
  return activity !== null && (activity === code || activity.startsWith(`${code}/`));
}

/**
 * Make the URL of an image (see `getPresentationImageUrl()`) point to its content,
 * and the URL of its preview to the preview (or to the content if it has none).
 */
/**
 * Translation of `getBroadcastPresentationId()` of `backend/www/api/presentation.php`.
 * @returns The ID of the presentation broadcast to a class room whose current activity
 * is `activity` (`presentation/{id}/{page}`), or `null` if it is not a presentation.
 * Caveat: the presentation may not exist, nor belong to the owner of the class room.
 */
export function getBroadcastPresentationId(activity: string | null): number | null {
  const match = activity === null ? null : /^presentation\/(\d+)(\/\d+)?$/.exec(activity);
  return match ? Number(match[1]) : null;
}

export async function registerImageUrl(ctx: DemoContext, row: PresentationImageRow): Promise<void> {
  const content = await ctx.db.getContent("presentation_image", row.id);
  if (!content) return;

  const url = `api/presentation/image-get?imageId=${row.id}`;
  const blob = new Blob([content], { type: row.mime });
  registerDemoUrl(url, blob);
  const preview = await ctx.db.getContent("presentation_image", row.id, "preview");
  registerDemoUrl(`${url}&preview=1`, preview ? new Blob([preview], { type: "image/webp" }) : blob);
}
