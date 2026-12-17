import { isType, isType$ } from "@tolokoban/type-guards";

import { resolveApiUrl } from "@/service/demo/links";

import { readAsBase64 } from "./chunks";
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
}

export interface PresentationSlides {
  /** Name of the presentation. */
  name: string;
  /** Incremented by each save, to detect the changes made in another tab. */
  revision: number;
  slides: PresentationSlide[];
}

export interface PresentationSlidesInput {
  presentationId: number;
}

/** The slides of a presentation of the current teacher, in order. */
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
    !isType$<PresentationSlides>(result, {
      name: "string",
      revision: "number",
      slides: ["array", { markdown: ["|", "null", "string"], activity: ["|", "null", "string"] }],
    })
  ) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/slides"');
  }
  return result;
}

export interface PresentationSlidesSetInput {
  presentationId: number;
  /** The one returned by the last load or save. */
  revision: number;
  slides: PresentationSlide[];
}

/**
 * Replace all the slides of a presentation. It fails with `PRESENTATION_SLIDES_SET_CONFLICT`
 * if they have been changed since `revision`.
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
}

/**
 * Store an image for the slides of a presentation. It is deleted after 24 hours
 * if no slide uses it.
 * @returns The ID of the image (see `getPresentationImageUrl()`).
 */
export async function presentationImageAdd({
  presentationId,
  image,
}: PresentationImageAddInput): Promise<number> {
  const result = await api("presentation/image-add", {
    presentationId,
    data: await readAsBase64(image),
  });
  throwIfError(result, {
    [ApiError.PRESENTATION_IMAGE_ADD_INVALID_INPUT]: "Invalid input.",
    [ApiError.PRESENTATION_IMAGE_ADD_NOT_FOUND]: "This presentation does not exist.",
    [ApiError.PRESENTATION_IMAGE_ADD_FORBIDDEN]: "You are not the owner of this presentation.",
    [ApiError.PRESENTATION_IMAGE_ADD_TOO_LARGE]: "This image is too large.",
    [ApiError.PRESENTATION_IMAGE_ADD_BAD_TYPE]: "This type of image is not supported.",
    [ApiError.PRESENTATION_IMAGE_ADD_STORAGE_ERROR]: "Unable to store the image on the server.",
    [ApiError.PRESENTATION_IMAGE_ADD_DATABASE_ERROR]: "Database error while adding the image.",
  });
  if (!isType(result, { imageId: "number" })) {
    throw new ApiErrorTypeAssertion('Invalid response for "presentation/image-add"');
  }
  return result.imageId;
}

/**
 * URL of the content of an image.
 * @param classroomCode Needed if the current user is not the owner of the presentation:
 * it must be the current activity of this class room.
 */
export function getPresentationImageUrl(imageId: number, classroomCode?: string): string {
  const url = `api/presentation/image-get?imageId=${imageId}`;
  return resolveApiUrl(
    classroomCode ? `${url}&classroomCode=${encodeURIComponent(classroomCode)}` : url,
  );
}

/** In the markdown of a slide, `image:12` is the URL of image 12. */
const RX_PRESENTATION_IMAGE = /^image:(\d+)$/;

/**
 * @returns A function that converts the URLs `image:12` of the slides into real ones
 * (and returns `undefined` for the other URLs).
 */
export function makePresentationUrlResolver(classroomCode?: string) {
  return (url: string): string | undefined => {
    const match = RX_PRESENTATION_IMAGE.exec(url);
    if (!match) return undefined;

    return new URL(getPresentationImageUrl(Number(match[1]), classroomCode), document.baseURI).href;
  };
}
