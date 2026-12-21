import { isType, isType$ } from "@tolokoban/type-guards";

import { sanitizeSlideStyle, type SlideStyle } from "@/components/ViewSlide";
import { resolveApiUrl } from "@/service/demo/links";

import { readAsBase64 } from "./chunks";
export * from "./presentation-activity";
export * from "./presentation-tags";
import { api, ApiError, ApiErrorTypeAssertion, throwIfError } from "./service";

/** A slides presentation of the current teacher (table `presentation`). */
export interface PresentationItem {
  id: number;
  /** Field `id` of table `presentation_folder`, or `null` if it is at the root. */
  folder: number | null;
  /** Not necessarily unique. */
  name: string;
  slideCount: number;
}

/** A folder of presentations (not related to the folders of the file library). */
export interface PresentationFolder {
  id: number;
  /** `null` for a root folder. */
  parent: number | null;
  /** Not necessarily unique. */
  name: string;
}

export interface PresentationTree {
  folders: PresentationFolder[];
  presentations: PresentationItem[];
}

/** All the presentations of the current teacher, with their folders (without the slides). */
export async function presentationTree(): Promise<PresentationTree> {
  const result = await api("presentation/tree");
  if (
    !isType$<PresentationTree>(result, {
      folders: ["array", { id: "number", parent: ["|", "null", "number"], name: "string" }],
      presentations: [
        "array",
        { id: "number", folder: ["|", "null", "number"], name: "string", slideCount: "number" },
      ],
    })
  ) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/tree"');
  }
  return result;
}

export interface PresentationAddInput {
  /** `null` for the root. */
  folder: number | null;
  name: string;
}

/**
 * Create an empty presentation.
 * @returns The ID of the new presentation.
 */
export async function presentationAdd(input: PresentationAddInput): Promise<number> {
  const result = await api("presentation/add", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_ADD_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_ADD_FOLDER_NOT_FOUND]: "This folder does not exist.",
    [ApiError.PRESENTATION_ADD_FORBIDDEN]: "You are not the owner of this folder.",
    [ApiError.PRESENTATION_ADD_DATABASE_ERROR]: "Database error while creating the presentation.",
  });
  if (!isType(result, { presentationId: "number" })) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/add"');
  }
  return result.presentationId;
}

export interface PresentationUpdateInput {
  presentationId: number;
  name?: string;
  /** `null` to move the presentation to the root. */
  folder?: number | null;
}

/** Rename or move a presentation. Only the given attributes are changed. */
export async function presentationUpdate(input: PresentationUpdateInput): Promise<void> {
  const result = await api("presentation/update", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_UPDATE_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_UPDATE_NOT_FOUND]: "This presentation or folder does not exist.",
    [ApiError.PRESENTATION_UPDATE_FORBIDDEN]:
      "You are not the owner of this presentation or folder.",
    [ApiError.PRESENTATION_UPDATE_DATABASE_ERROR]:
      "Database error while updating the presentation.",
  });
}

export interface PresentationDeleteInput {
  presentationId: number;
}

/**
 * Permanently delete a presentation, with its slides.
 * The class rooms where it is the current activity have no current activity anymore.
 */
export async function presentationDelete(input: PresentationDeleteInput): Promise<void> {
  const result = await api("presentation/delete", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_DELETE_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_DELETE_NOT_FOUND]: "This presentation does not exist.",
    [ApiError.PRESENTATION_DELETE_FORBIDDEN]: "You are not the owner of this presentation.",
    [ApiError.PRESENTATION_DELETE_DATABASE_ERROR]:
      "Database error while deleting the presentation.",
  });
}

export interface PresentationDuplicateInput {
  presentationId: number;
  /** No other presentation of the same folder can have this name. */
  name: string;
  /** `false` to copy only the images and the styles (with their tags), without any slide. */
  slides: boolean;
}

/**
 * Duplicate a presentation in the same folder (see `presentation/duplicate`).
 * @returns The ID of the copy.
 */
export async function presentationDuplicate(input: PresentationDuplicateInput): Promise<number> {
  const result = await api("presentation/duplicate", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_DUPLICATE_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_DUPLICATE_NOT_FOUND]: "This presentation does not exist.",
    [ApiError.PRESENTATION_DUPLICATE_FORBIDDEN]: "You are not the owner of this presentation.",
    [ApiError.PRESENTATION_DUPLICATE_NAME_USED]:
      "There is already a presentation with this name in this folder.",
    [ApiError.PRESENTATION_DUPLICATE_STORAGE_ERROR]: "Unable to copy the images on the server.",
    [ApiError.PRESENTATION_DUPLICATE_DATABASE_ERROR]:
      "Database error while duplicating the presentation.",
  });
  if (!isType(result, { presentationId: "number" })) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/duplicate"');
  }
  return result.presentationId;
}

export interface PresentationFolderAddInput {
  /** `null` for a root folder. */
  parent: number | null;
  name: string;
}

/**
 * Create a folder of presentations.
 * @returns The ID of the new folder.
 */
export async function presentationFolderAdd(input: PresentationFolderAddInput): Promise<number> {
  const result = await api("presentation/folder-add", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_FOLDER_ADD_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_FOLDER_ADD_PARENT_NOT_FOUND]: "The parent folder does not exist.",
    [ApiError.PRESENTATION_FOLDER_ADD_FORBIDDEN]: "You are not the owner of the parent folder.",
    [ApiError.PRESENTATION_FOLDER_ADD_DATABASE_ERROR]: "Database error while creating the folder.",
  });
  if (!isType(result, { folderId: "number" })) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/folder-add"');
  }
  return result.folderId;
}

export interface PresentationFolderUpdateInput {
  folderId: number;
  name?: string;
  /** `null` to move the folder to the root. */
  parent?: number | null;
}

/** Rename or move a folder of presentations. Only the given attributes are changed. */
export async function presentationFolderUpdate(
  input: PresentationFolderUpdateInput,
): Promise<void> {
  const result = await api("presentation/folder-update", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_FOLDER_UPDATE_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_FOLDER_UPDATE_NOT_FOUND]: "This folder does not exist.",
    [ApiError.PRESENTATION_FOLDER_UPDATE_FORBIDDEN]: "You are not the owner of this folder.",
    [ApiError.PRESENTATION_FOLDER_UPDATE_CYCLE]: "A folder cannot be moved inside itself.",
    [ApiError.PRESENTATION_FOLDER_UPDATE_DATABASE_ERROR]:
      "Database error while updating the folder.",
  });
}

export interface PresentationFolderDeleteInput {
  folderId: number;
  /**
   * `true` to move the sub-folders and the presentations to the parent folder (or the root),
   * `false` to delete them, with all their descendants.
   */
  keepContent: boolean;
}

/** Permanently delete a folder of presentations, with or without its content. */
export async function presentationFolderDelete(
  input: PresentationFolderDeleteInput,
): Promise<void> {
  const result = await api("presentation/folder-delete", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_FOLDER_DELETE_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_FOLDER_DELETE_NOT_FOUND]: "This folder does not exist.",
    [ApiError.PRESENTATION_FOLDER_DELETE_FORBIDDEN]: "You are not the owner of this folder.",
    [ApiError.PRESENTATION_FOLDER_DELETE_DATABASE_ERROR]:
      "Database error while deleting the folder.",
  });
}

/** Exactly one of `markdown` and `activity` is not `null`. */
export interface PresentationSlide {
  markdown: string | null;
  /** Code of an activity (`AI/RAG`, `written/12`…), or "" if it has not been chosen yet. */
  activity: string | null;
  /** A disabled slide stays in the presentation, but is grayed out in the editor. */
  enabled: boolean;
  /**
   * Names made of uppercase letters (A-Z), digits and dashes (see `sanitizeSlideTag()`),
   * without duplicates. They will be used to apply custom styles.
   */
  tags: string[];
}

export interface PresentationSlides {
  /** Name of the presentation. */
  name: string;
  /** Incremented by each save, to detect the changes made in another tab. */
  revision: number;
  slides: PresentationSlide[];
  /** Styles of the whole presentation (titles…), already sanitized. `{}` for the default ones. */
  style: SlideStyle;
}

export interface PresentationSlidesInput {
  presentationId: number;
}

/** The slides of a presentation of the current teacher, in order, with its styles. */
export async function presentationSlides(
  input: PresentationSlidesInput,
): Promise<PresentationSlides> {
  const result = await api("presentation/slides", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_SLIDES_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_SLIDES_NOT_FOUND]: "This presentation does not exist.",
    [ApiError.PRESENTATION_SLIDES_FORBIDDEN]: "You are not the owner of this presentation.",
  });
  if (
    !isType$<Omit<PresentationSlides, "style">>(result, {
      name: "string",
      revision: "number",
      slides: [
        "array",
        {
          markdown: ["|", "null", "string"],
          activity: ["|", "null", "string"],
          enabled: "boolean",
          tags: ["array", "string"],
        },
      ],
    })
  ) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/slides"');
  }
  const { name, revision, slides } = result;
  // The styles end up in CSS rules: anything unexpected is dropped.
  const style = sanitizeSlideStyle((result as { style?: unknown }).style);
  return { name, revision, slides, style };
}

export interface PresentationBroadcast {
  presentationId: number;
  /** Name of the presentation. */
  name: string;
  slides: PresentationSlide[];
  /** Styles of the whole presentation (titles…), already sanitized. `{}` for the default ones. */
  style: SlideStyle;
}

export interface PresentationBroadcastInput {
  /** Field `code` of table `class`. */
  classroomCode: string;
}

/**
 * The slides of the presentation broadcast to the students of a class room
 * (its current activity is `presentation/{id}/{page}`, see `makePresentationActivityCode()`).
 * Anybody can call it: the students use it.
 */
export async function presentationBroadcast(
  input: PresentationBroadcastInput,
): Promise<PresentationBroadcast> {
  const result = await api("presentation/broadcast", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_BROADCAST_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_BROADCAST_CLASS_NOT_FOUND]: "This class room does not exist.",
    [ApiError.PRESENTATION_BROADCAST_NONE]: "No presentation is broadcast in this class room.",
  });
  if (
    !isType$<Omit<PresentationBroadcast, "style">>(result, {
      presentationId: "number",
      name: "string",
      slides: [
        "array",
        {
          markdown: ["|", "null", "string"],
          activity: ["|", "null", "string"],
          enabled: "boolean",
          tags: ["array", "string"],
        },
      ],
    })
  ) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/broadcast"');
  }
  const { presentationId, name, slides } = result;
  // The styles end up in CSS rules: anything unexpected is dropped.
  const style = sanitizeSlideStyle((result as { style?: unknown }).style);
  return { presentationId, name, slides, style };
}

export interface PresentationSlidesSetInput {
  presentationId: number;
  /** The one returned by the last load or save. */
  revision: number;
  slides: PresentationSlide[];
  /** Styles of the whole presentation (`{}` for the default ones). Unchanged if missing. */
  style?: SlideStyle;
}

/**
 * Replace all the slides of a presentation, and its styles. It fails with
 * `PRESENTATION_SLIDES_SET_CONFLICT` if they have been changed since `revision`.
 * @returns The new revision.
 */
export async function presentationSlidesSet(input: PresentationSlidesSetInput): Promise<number> {
  const result = await api("presentation/slides-set", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_SLIDES_SET_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_SLIDES_SET_NOT_FOUND]: "This presentation does not exist.",
    [ApiError.PRESENTATION_SLIDES_SET_FORBIDDEN]: "You are not the owner of this presentation.",
    [ApiError.PRESENTATION_SLIDES_SET_CONFLICT]: "The slides have been changed in another tab.",
    [ApiError.PRESENTATION_SLIDES_SET_DATABASE_ERROR]: "Database error while saving the slides.",
  });
  if (!isType(result, { revision: "number" })) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/slides-set"');
  }
  return result.revision;
}

export interface PresentationImageAddInput {
  presentationId: number;
  /** WebP, PNG or JPEG. */
  image: Blob;
  /**
   * WebP, at most 240 pixels wide (see `createWebpPreview()`), displayed while the image
   * is loading. Without it, the image itself is used as its preview.
   */
  preview?: Blob;
}

/**
 * Store an image for the slides of a presentation. It is only deleted with
 * `presentationImageDelete()`, or with its presentation.
 * @returns The ID of the image (see `getPresentationImageUrl()`).
 */
export async function presentationImageAdd({
  presentationId,
  image,
  preview,
}: PresentationImageAddInput): Promise<number> {
  const result = await api("presentation/image-add", {
    presentationId,
    data: await readAsBase64(image),
    ...(preview ? { preview: await readAsBase64(preview) } : {}),
  });
  throwIfError(result, {
    [ApiError.PRESENTATION_IMAGE_ADD_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_IMAGE_ADD_NOT_FOUND]: "This presentation does not exist.",
    [ApiError.PRESENTATION_IMAGE_ADD_FORBIDDEN]: "You are not the owner of this presentation.",
    [ApiError.PRESENTATION_IMAGE_ADD_TOO_LARGE]: "This image is too large.",
    [ApiError.PRESENTATION_IMAGE_ADD_BAD_TYPE]: "This type of image is not supported.",
    [ApiError.PRESENTATION_IMAGE_ADD_STORAGE_ERROR]: "Unable to store the image on the server.",
    [ApiError.PRESENTATION_IMAGE_ADD_DATABASE_ERROR]: "Database error while adding the image.",
    [ApiError.PRESENTATION_IMAGE_ADD_BAD_PREVIEW]: "The preview of the image is not valid.",
  });
  if (!isType(result, { imageId: "number" })) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/image-add"');
  }
  return result.imageId;
}

/** An image stored for the slides of a presentation (table `presentation_image`). */
export interface PresentationImage {
  id: number;
  mime: string;
  /** In bytes. */
  size: number;
}

export interface PresentationImageListInput {
  presentationId: number;
}

/** The images of a presentation, in the order they have been added. */
export async function presentationImageList(
  input: PresentationImageListInput,
): Promise<PresentationImage[]> {
  const result = await api("presentation/image-list", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_IMAGE_LIST_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_IMAGE_LIST_NOT_FOUND]: "This presentation does not exist.",
    [ApiError.PRESENTATION_IMAGE_LIST_FORBIDDEN]: "You are not the owner of this presentation.",
  });
  if (
    !isType$<{ images: PresentationImage[] }>(result, {
      images: ["array", { id: "number", mime: "string", size: "number" }],
    })
  ) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/image-list"');
  }
  return result.images;
}

export interface PresentationImageUpdateInput {
  imageId: number;
  /** WebP, PNG or JPEG. */
  image: Blob;
  /** See `PresentationImageAddInput`. */
  preview?: Blob;
}

/**
 * Replace the content of an image. Its ID does not change: the slides display the new content
 * (the URLs of this image change, see `getPresentationImageUrl()`).
 */
export async function presentationImageUpdate({
  imageId,
  image,
  preview,
}: PresentationImageUpdateInput): Promise<void> {
  const result = await api("presentation/image-update", {
    imageId,
    data: await readAsBase64(image),
    ...(preview ? { preview: await readAsBase64(preview) } : {}),
  });
  throwIfError(result, {
    [ApiError.PRESENTATION_IMAGE_UPDATE_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_IMAGE_UPDATE_NOT_FOUND]: "This image does not exist.",
    [ApiError.PRESENTATION_IMAGE_UPDATE_FORBIDDEN]: "You are not the owner of this image.",
    [ApiError.PRESENTATION_IMAGE_UPDATE_TOO_LARGE]: "This image is too large.",
    [ApiError.PRESENTATION_IMAGE_UPDATE_BAD_TYPE]: "This type of image is not supported.",
    [ApiError.PRESENTATION_IMAGE_UPDATE_STORAGE_ERROR]: "Unable to store the image on the server.",
    [ApiError.PRESENTATION_IMAGE_UPDATE_DATABASE_ERROR]:
      "Database error while replacing the image.",
    [ApiError.PRESENTATION_IMAGE_UPDATE_BAD_PREVIEW]: "The preview of the image is not valid.",
  });
  bumpImageVersion(imageId);
}

export interface PresentationImageDeleteInput {
  imageId: number;
}

/** Permanently delete an image. It fails if a saved slide uses it. */
export async function presentationImageDelete(input: PresentationImageDeleteInput): Promise<void> {
  const result = await api("presentation/image-delete", input);
  throwIfError(result, {
    [ApiError.PRESENTATION_IMAGE_DELETE_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_IMAGE_DELETE_NOT_FOUND]: "This image does not exist.",
    [ApiError.PRESENTATION_IMAGE_DELETE_FORBIDDEN]: "You are not the owner of this image.",
    [ApiError.PRESENTATION_IMAGE_DELETE_USED]: "This image is used by a slide, or by the styles.",
    [ApiError.PRESENTATION_IMAGE_DELETE_DATABASE_ERROR]: "Database error while deleting the image.",
  });
}

/**
 * Versions of the images replaced by `presentationImageUpdate()` since the page has been loaded:
 * they are added to their URLs, otherwise the browser would keep displaying the previous content.
 */
const imageVersions = new Map<number, number>();
/** Incremented by each change of `imageVersions`. */
let imageVersionsRevision = 0;
const imageVersionsListeners = new Set<() => void>();

function bumpImageVersion(imageId: number) {
  imageVersions.set(imageId, (imageVersions.get(imageId) ?? 0) + 1);
  imageVersionsRevision++;
  for (const listener of imageVersionsListeners) listener();
}

/**
 * For `React.useSyncExternalStore()`: be notified when an image is replaced
 * (its URLs change).
 * @returns The function that unsubscribes.
 */
export function subscribePresentationImageVersions(listener: () => void): () => void {
  imageVersionsListeners.add(listener);
  return () => imageVersionsListeners.delete(listener);
}

/** For `React.useSyncExternalStore()`: changes each time an image is replaced. */
export function getPresentationImageVersionsRevision(): number {
  return imageVersionsRevision;
}

/**
 * URL of the content of an image.
 * @param classroomCode Needed if the current user is not the owner of the presentation:
 * it must be the current activity of this class room.
 * @param preview To get the URL of its preview (WebP, at most 240 pixels wide) instead.
 * The images without preview send their full content.
 * Caveat: the URL changes when the image is replaced (see `presentationImageUpdate()`).
 */
export function getPresentationImageUrl(
  imageId: number,
  classroomCode?: string,
  preview = false,
): string {
  let url = `api/presentation/image-get?imageId=${imageId}`;
  if (classroomCode) url += `&classroomCode=${encodeURIComponent(classroomCode)}`;
  if (preview) url += "&preview=1";
  const resolved = resolveApiUrl(url);
  const version = imageVersions.get(imageId);
  // In demo mode, the URL is a blob URL, that already changes with the content.
  return version && resolved === url ? `${url}&v=${version}` : resolved;
}

/** In the markdown of a slide, `image:12` is the URL of image 12. */
const RX_PRESENTATION_IMAGE = /^image:(\d+)$/;

/**
 * @returns The IDs of the images used in the markdown of a slide (`image:12`), like
 * `getPresentationImageIds()` of the backend.
 */
export function getPresentationImageIds(markdown: string): number[] {
  return [...markdown.matchAll(/\bimage:(\d+)/g)].map((match) => Number(match[1]));
}

/**
 * The absolute URLs of the previews, indexed by the absolute URLs of their images,
 * as returned by the resolvers of `makePresentationUrlResolver()`.
 */
const previewUrls = new Map<string, string>();

/**
 * @returns A function that converts the URLs `image:12` of the slides into real ones
 * (and returns `undefined` for the other URLs).
 * Their previews are then given by `getPresentationPreviewUrl()`.
 */
export function makePresentationUrlResolver(classroomCode?: string) {
  return (url: string): string | undefined => {
    const match = RX_PRESENTATION_IMAGE.exec(url);
    if (!match) return undefined;

    const imageId = Number(match[1]);
    const full = new URL(getPresentationImageUrl(imageId, classroomCode), document.baseURI).href;
    const preview = new URL(getPresentationImageUrl(imageId, classroomCode, true), document.baseURI)
      .href;
    // In demo mode, the URLs of the images that are not registered are all "about:blank".
    if (full !== preview) previewUrls.set(full, preview);
    return full;
  };
}

/**
 * @param url The URL of an image, as returned by a resolver of `makePresentationUrlResolver()`.
 * @returns The URL of its preview, or `undefined` if it is not the image of a presentation.
 * Meant for the property `resolvePreviewUrl` of `<ViewSlide />`.
 */
export function getPresentationPreviewUrl(url: string): string | undefined {
  return previewUrls.get(url);
}
