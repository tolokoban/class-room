import { isNumber, isString, isType, isType$, TypeDef } from "@tolokoban/type-guards";

import { resolveApiUrl } from "@/service/demo/links";

import { sendChunks } from "./chunks";
import { api, ApiError, ApiErrorTypeAssertion, throwIfError } from "./service";

/**
 * File library of the teachers: folders (visible in the class rooms they are assigned to)
 * and files. See `frontend/PROMPT.md` for the rules of visibility.
 */

export interface LibraryFile {
  /** Field `id` of table `folder_file`. */
  id: number;
  /** Field `id` of table `folder`. */
  folder: number;
  /** Name of the file, with its extension. */
  name: string;
  /** Size in bytes. */
  size: number;
  mime: string;
}

/** A folder of the library of the current teacher (see `fileTree()`). */
export interface LibraryFolder {
  /** Field `id` of table `folder`. */
  id: number;
  /** `null` for a root folder. */
  parent: number | null;
  name: string;
  /** Marked as private (not inherited from its ancestors). */
  private: boolean;
  /** IDs of the class rooms it is directly assigned to (not inherited). */
  classrooms: number[];
}

export interface LibraryTree {
  folders: LibraryFolder[];
  files: LibraryFile[];
}

/** A folder as seen in a class room (see `fileClassroomTree()`). */
export interface ClassroomFolder {
  id: number;
  /** `null` for the highest folders assigned to the class room. */
  parent: number | null;
  name: string;
  /** Private, or inside a private folder (only the teacher sees them). */
  private: boolean;
}

export interface ClassroomTree {
  folders: ClassroomFolder[];
  files: LibraryFile[];
}

/**
 * Identify a student reading the library of a class room.
 * A teacher reading one of their class rooms does not need `computer`.
 */
export interface ClassroomReader {
  /** Field `code` of table `class`. */
  classroomCode: string;
  /** Unique identifier of the student's computer. */
  computer?: string;
}

const FILE_TYPE: TypeDef = {
  id: "number",
  folder: "number",
  name: "string",
  size: "number",
  mime: "string",
};

/**
 * The whole library of the current teacher.
 */
export async function fileTree(): Promise<LibraryTree> {
  const result = await api("file/tree");
  if (
    !isType$<LibraryTree>(result, {
      folders: [
        "array",
        {
          id: "number",
          parent: ["|", "null", "number"],
          name: "string",
          private: "boolean",
          classrooms: ["array", "number"],
        },
      ],
      files: ["array", FILE_TYPE],
    })
  ) {
    throw new ApiErrorTypeAssertion('Invalid response for "file/tree"');
  }
  return result;
}

/**
 * The library of the owner of a class room, as it is seen in this class room.
 * The private folders are only sent to the owner.
 */
export async function fileClassroomTree(input: ClassroomReader): Promise<ClassroomTree> {
  const result = await api("file/classroom-tree", input);
  throwIfError(result, {
    [ApiError.FILE_CLASSROOM_TREE_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_CLASSROOM_TREE_CLASS_NOT_FOUND]: `Class room "${input.classroomCode}" does not exist.`,
    [ApiError.FILE_CLASSROOM_TREE_FORBIDDEN]: "You cannot read the files of this class room.",
  });
  if (
    !isType$<ClassroomTree>(result, {
      folders: [
        "array",
        { id: "number", parent: ["|", "null", "number"], name: "string", private: "boolean" },
      ],
      files: ["array", FILE_TYPE],
    })
  ) {
    throw new ApiErrorTypeAssertion('Invalid response for "file/classroom-tree"');
  }
  return result;
}

/**
 * Version of a library: it changes each time something changes in it.
 * Without input, the library of the current teacher.
 */
export async function fileVersion(input: Partial<ClassroomReader> = {}): Promise<number> {
  const result = await api("file/version", input);
  throwIfError(result, {
    [ApiError.FILE_VERSION_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_VERSION_CLASS_NOT_FOUND]: `Class room "${input.classroomCode}" does not exist.`,
    [ApiError.FILE_VERSION_FORBIDDEN]: "You cannot read these files.",
  });
  if (!isNumber(result)) {
    throw new ApiErrorTypeAssertion('Invalid response for "file/version"');
  }
  return result;
}

export interface FileFolderCreateInput {
  /** `null` for a root folder. */
  parent: number | null;
  name: string;
}

/**
 * Create a folder in the library of the current teacher.
 * @returns The ID of the new folder.
 */
export async function fileFolderCreate(input: FileFolderCreateInput): Promise<number> {
  const result = await api("file/folder-create", input);
  throwIfError(result, {
    [ApiError.FILE_FOLDER_CREATE_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_FOLDER_CREATE_PARENT_NOT_FOUND]: "The parent folder does not exist.",
    [ApiError.FILE_FOLDER_CREATE_FORBIDDEN]: "You are not the owner of the parent folder.",
    [ApiError.FILE_FOLDER_CREATE_NAME_USED]: `The name "${input.name}" is already used here.`,
    [ApiError.FILE_FOLDER_CREATE_DATABASE_ERROR]: "Database error while creating the folder.",
  });
  if (!isType(result, { folderId: "number" })) {
    throw new ApiErrorTypeAssertion('Invalid response for "file/folder-create"');
  }
  return result.folderId;
}

export interface FileFolderUpdateInput {
  folderId: number;
  name?: string;
  /** `null` to move the folder to the root. */
  parent?: number | null;
  private?: boolean;
}

/**
 * Rename, move, or mark as private a folder. Only the given attributes are changed.
 */
export async function fileFolderUpdate(input: FileFolderUpdateInput): Promise<void> {
  const result = await api("file/folder-update", input);
  throwIfError(result, {
    [ApiError.FILE_FOLDER_UPDATE_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_FOLDER_UPDATE_NOT_FOUND]: "This folder does not exist.",
    [ApiError.FILE_FOLDER_UPDATE_FORBIDDEN]: "You are not the owner of this folder.",
    [ApiError.FILE_FOLDER_UPDATE_NAME_USED]: "This name is already used here.",
    [ApiError.FILE_FOLDER_UPDATE_CYCLE]: "A folder cannot be moved inside itself.",
    [ApiError.FILE_FOLDER_UPDATE_DATABASE_ERROR]: "Database error while updating the folder.",
  });
}

export interface FileFolderDeleteInput {
  folderId: number;
}

/**
 * Permanently delete a folder, with all its sub-folders and files.
 */
export async function fileFolderDelete(input: FileFolderDeleteInput): Promise<void> {
  const result = await api("file/folder-delete", input);
  throwIfError(result, {
    [ApiError.FILE_FOLDER_DELETE_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_FOLDER_DELETE_NOT_FOUND]: "This folder does not exist.",
    [ApiError.FILE_FOLDER_DELETE_FORBIDDEN]: "You are not the owner of this folder.",
    [ApiError.FILE_FOLDER_DELETE_DATABASE_ERROR]: "Database error while deleting the folder.",
  });
}

export interface FileFolderAssignInput {
  folderId: number;
  /** IDs of the class rooms (it replaces the previous assignments of this folder). */
  classrooms: number[];
}

/**
 * Set the class rooms a folder is visible in (with all its descendants).
 */
export async function fileFolderAssign(input: FileFolderAssignInput): Promise<void> {
  const result = await api("file/folder-assign", input);
  throwIfError(result, {
    [ApiError.FILE_FOLDER_ASSIGN_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_FOLDER_ASSIGN_NOT_FOUND]:
      "This folder or one of these class rooms does not exist.",
    [ApiError.FILE_FOLDER_ASSIGN_FORBIDDEN]: "You are not the owner of this folder or class room.",
    [ApiError.FILE_FOLDER_ASSIGN_DATABASE_ERROR]: "Database error while assigning the folder.",
  });
}

export interface FileUpdateInput {
  fileId: number;
  name?: string;
  /** ID of the target folder. */
  folder?: number;
}

/**
 * Rename a file, or move it to another folder. Only the given attributes are changed.
 */
export async function fileUpdate(input: FileUpdateInput): Promise<void> {
  const result = await api("file/update", input);
  throwIfError(result, {
    [ApiError.FILE_UPDATE_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_UPDATE_NOT_FOUND]: "This file or folder does not exist.",
    [ApiError.FILE_UPDATE_FORBIDDEN]: "You are not the owner of this file or folder.",
    [ApiError.FILE_UPDATE_NAME_USED]: "This name is already used here.",
    [ApiError.FILE_UPDATE_DATABASE_ERROR]: "Error while updating the file.",
  });
}

/** Maximum size (in bytes) of a file (see `FILE_MAX_SIZE` in `backend/www/api/file.php`). */
export const FILE_MAX_SIZE = 100 * 1024 * 1024;

/** Add a new file in a folder. */
export interface FileUploadNew {
  /** Field `id` of table `folder`. */
  folderId: number;
}

/** Replace the content and the name of a file. The new content must have the same mime type. */
export interface FileUploadReplace {
  /** Field `id` of table `folder_file`. */
  fileId: number;
}

export type FileUploadInput = (FileUploadNew | FileUploadReplace) & {
  /** Its name must be unique in the folder. */
  file: File;
  /** Called after each chunk with a value between 0 and 1. */
  onProgress?(progress: number): void;
  /** Abort the upload. */
  signal?: AbortSignal;
};

/**
 * Upload a file in the library of the current teacher, by chunks: `file/upload-init`,
 * `file/upload-chunk` (as many as needed) and `file/upload-complete`.
 * With `fileId`, the file replaces an existing one (which keeps its ID).
 * @returns The ID of the file.
 */
export async function fileUpload({
  file,
  onProgress,
  signal,
  ...target
}: FileUploadInput): Promise<number> {
  const init = await api("file/upload-init", {
    ...target,
    name: file.name,
    size: file.size,
    mime: getFileMime(file),
  });
  throwIfError(init, {
    [ApiError.FILE_UPLOAD_INIT_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_UPLOAD_INIT_FOLDER_NOT_FOUND]: "This folder does not exist.",
    [ApiError.FILE_UPLOAD_INIT_FILE_NOT_FOUND]: "This file does not exist.",
    [ApiError.FILE_UPLOAD_INIT_FORBIDDEN]: "You are not the owner of this folder.",
    [ApiError.FILE_UPLOAD_INIT_NAME_USED]: `The name "${file.name}" is already used in this folder.`,
    [ApiError.FILE_UPLOAD_INIT_MIME_MISMATCH]:
      "The new file must have the same type as the replaced one.",
    [ApiError.FILE_UPLOAD_INIT_TOO_LARGE]: "The file is too large.",
    [ApiError.FILE_UPLOAD_INIT_STORAGE_ERROR]: "Unable to store the file on the server.",
    [ApiError.FILE_UPLOAD_INIT_DATABASE_ERROR]: "Database error while adding the file.",
  });
  if (!isType(init, { uploadId: "number", chunkSize: "number" })) {
    throw new ApiErrorTypeAssertion('Invalid response for "file/upload-init"');
  }

  const { uploadId, chunkSize } = init;
  await sendChunks({ file, chunkSize, onProgress, signal }, async (offset, data) => {
    const result = await api("file/upload-chunk", { uploadId, offset, data });
    throwIfError(result, {
      [ApiError.FILE_UPLOAD_CHUNK_INVALID_INPUT]: "Invalid input.",
      [ApiError.FILE_UPLOAD_CHUNK_NOT_FOUND]: "This upload does not exist.",
      [ApiError.FILE_UPLOAD_CHUNK_BAD_CHUNK]: "Invalid chunk.",
      [ApiError.FILE_UPLOAD_CHUNK_STORAGE_ERROR]: "Unable to store the file on the server.",
    });
  });

  const result = await api("file/upload-complete", { uploadId });
  throwIfError(result, {
    [ApiError.FILE_UPLOAD_COMPLETE_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_UPLOAD_COMPLETE_NOT_FOUND]: "This upload does not exist.",
    [ApiError.FILE_UPLOAD_COMPLETE_INCOMPLETE]: "Some parts of the file are missing.",
    [ApiError.FILE_UPLOAD_COMPLETE_NAME_USED]: `The name "${file.name}" is already used in this folder.`,
    [ApiError.FILE_UPLOAD_COMPLETE_STORAGE_ERROR]: "Unable to store the file on the server.",
    [ApiError.FILE_UPLOAD_COMPLETE_DATABASE_ERROR]: "Database error while adding the file.",
  });
  if (!isType(result, { fileId: "number" })) {
    throw new ApiErrorTypeAssertion('Invalid response for "file/upload-complete"');
  }
  return result.fileId;
}

export interface FileDeleteInput {
  /** Field `id` of table `folder_file`. */
  fileId: number;
}

/**
 * Permanently delete a file.
 */
export async function fileDelete(input: FileDeleteInput): Promise<void> {
  const result = await api("file/delete", input);
  throwIfError(result, {
    [ApiError.FILE_DELETE_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_DELETE_NOT_FOUND]: `There is no file with ID #${input.fileId}.`,
    [ApiError.FILE_DELETE_FORBIDDEN]: `You are not the owner of file #${input.fileId}.`,
    [ApiError.FILE_DELETE_DATABASE_ERROR]: "Database error while deleting the file.",
  });
  if (result !== true) {
    throw new ApiErrorTypeAssertion('Invalid response for "file/delete"');
  }
}

export interface FileNotesGetInput {
  /** Field `code` of table `class`. */
  classroomCode: string;
}

/**
 * @returns The Markdown notes of a class room (`""` if there are none yet).
 */
export async function fileNotesGet(input: FileNotesGetInput): Promise<string> {
  const result = await api("file/notes-get", input);
  throwIfError(result, {
    [ApiError.FILE_NOTES_GET_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_NOTES_GET_CLASS_NOT_FOUND]: `Class room "${input.classroomCode}" does not exist.`,
    [ApiError.FILE_NOTES_GET_FORBIDDEN]: `You are not the owner of class room "${input.classroomCode}".`,
  });
  if (!isString(result)) {
    throw new ApiErrorTypeAssertion('Invalid response for "file/notes-get"');
  }
  return result;
}

export interface FileNotesSetInput {
  /** Field `code` of table `class`. */
  classroomCode: string;
  /** Markdown. */
  content: string;
}

/**
 * Save the Markdown notes of a class room.
 */
export async function fileNotesSet(input: FileNotesSetInput): Promise<void> {
  const result = await api("file/notes-set", input);
  throwIfError(result, {
    [ApiError.FILE_NOTES_SET_INVALID_INPUT]: "Invalid input.",
    [ApiError.FILE_NOTES_SET_CLASS_NOT_FOUND]: `Class room "${input.classroomCode}" does not exist.`,
    [ApiError.FILE_NOTES_SET_FORBIDDEN]: `You are not the owner of class room "${input.classroomCode}".`,
    [ApiError.FILE_NOTES_SET_DATABASE_ERROR]: "Database error while saving the notes.",
  });
}

/**
 * URL to open, download or fetch the content of a file of the library.
 * A student must give the class room and their computer (the server checks that
 * the file is visible for them); the owner of the file does not need `reader`.
 * In demo mode, it is a blob URL registered by `file/tree` or `file/classroom-tree`.
 */
export function getFileUrl(fileId: number, reader?: ClassroomReader): string {
  const params = new URLSearchParams({ fileId: String(fileId) });
  if (reader?.computer) {
    params.set("classroomCode", reader.classroomCode);
    params.set("computer", reader.computer);
  }
  return resolveApiUrl(`api/file/get?${params.toString()}`);
}

/**
 * The mime type the backend will store for this file
 * (the browser uses this default when the type is unknown).
 */
export function getFileMime(file: File): string {
  return file.type.trim().toLowerCase() || "application/octet-stream";
}
