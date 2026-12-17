import { DemoContext, isNonEmptyString } from "../context";
import { FolderRow, FolderFileRow, FolderUploadRow } from "../db/tables";
import { forgetDemoUrl, registerDemoUrl } from "../urls";
import { ClassInfo, findClassByCode } from "./activity";
import { sameText } from "./class";

/**
 * Translation of `backend/www/api/file.php` (file library of the teachers:
 * tables `folder`, `folder_file`, `folder_assignment` and `folder_upload`).
 * The contents are stored in the demo database (keys `folder_file/{id}` and
 * `folder_upload/{id}`), so the functions about paths on the disk are not translated.
 */

/** Maximum size (in bytes) of a file. */
export const FILE_MAX_SIZE = 100 * 1024 * 1024;

/** Maximum size (in bytes) of a decoded chunk. */
export const FILE_MAX_CHUNK_SIZE = 1024 * 1024;

/** Incomplete uploads are deleted after this number of seconds without any new chunk. */
export const FILE_UPLOAD_TIMEOUT = 3600;

/** A row of table `folder`, with PHP types (see `formatFolder()`). */
export interface Folder {
  id: number;
  user: number;
  parent: number | null;
  name: string;
  private: boolean;
}

/** A row of table `folder_file` (see `formatLibraryFile()`). */
export interface LibraryFile {
  id: number;
  folder: number;
  name: string;
  size: number;
  mime: string;
}

/** A file and the owner of its folder (see `findLibraryFile()`). */
export interface OwnedLibraryFile extends LibraryFile {
  user: number;
}

/** A folder as seen in a class room (see `getClassroomFolders()`). */
export interface ClassroomFolder {
  id: number;
  parent: number | null;
  name: string;
  private: boolean;
}

/**
 * Translation of `sanitizeFileName()`: remove any folder from a file name and check it is valid.
 * @returns The cleaned name, or `false` if it is invalid.
 */
export function sanitizeFileName(value: unknown): string | false {
  if (typeof value !== "string") return false;

  const parts = value.split(/[/\\]/);
  const name = (parts[parts.length - 1] ?? "").trim();
  if (
    name === "" ||
    name === "." ||
    name === ".." ||
    [...name].length > 255 ||
    // oxlint-disable-next-line no-control-regex
    /[\x00-\x1f\x7f]/.test(name)
  ) {
    return false;
  }
  return name;
}

/**
 * Translation of `formatFolder()`: convert a row of table `folder` into PHP types.
 */
export function formatFolder(row: FolderRow): Folder {
  return {
    id: row.id,
    user: row.user,
    parent: row.parent ?? null,
    name: row.name,
    private: row.private === 1,
  };
}

/**
 * Translation of `formatLibraryFile()`: keep only the columns of table `folder_file`.
 */
export function formatLibraryFile(row: FolderFileRow): LibraryFile {
  return { id: row.id, folder: row.folder, name: row.name, size: row.size, mime: row.mime };
}

/**
 * Translation of `findFolder()`.
 * @returns The folder, or `false` if there is no folder with this ID.
 */
export async function findFolder(ctx: DemoContext, id: number): Promise<Folder | false> {
  const row = await ctx.db.get("folder", id);
  return row ? formatFolder(row) : false;
}

/**
 * Translation of `findLibraryFile()`.
 * @returns The file with the owner of its folder (`user`),
 * or `false` if there is no file with this ID.
 */
export async function findLibraryFile(
  ctx: DemoContext,
  id: number,
): Promise<OwnedLibraryFile | false> {
  const row = await ctx.db.get("folder_file", id);
  if (!row) return false;

  // Like the SQL `JOIN`: a file without folder is not found.
  const folder = await ctx.db.get("folder", row.folder);
  if (!folder) return false;

  return { ...formatLibraryFile(row), user: folder.user };
}

/**
 * Translation of `isLibraryNameUsed()`: is this name already used by a file or a sub-folder
 * of a folder of the library of `user`? The comparison is case insensitive (like the
 * collation of the database). At the root (`parent` is `null`), there can only be folders.
 * IndexedDB has no unique constraint: this is the only check of the uniqueness of the names.
 * @param exceptFolderId Folder to ignore (the one being renamed or moved).
 * @param exceptFileId File to ignore (the one being renamed, moved or replaced).
 */
export async function isLibraryNameUsed(
  ctx: DemoContext,
  user: number,
  parent: number | null,
  name: string,
  exceptFolderId: number | null = null,
  exceptFileId: number | null = null,
): Promise<boolean> {
  if (parent === null) {
    const folder = await ctx.db.findOne(
      "folder",
      (row) =>
        row.user === user &&
        (row.parent ?? null) === null &&
        sameText(row.name, name) &&
        row.id !== (exceptFolderId ?? 0),
    );
    return folder !== undefined;
  }

  const folder = await ctx.db.findOne(
    "folder",
    (row) => row.parent === parent && sameText(row.name, name) && row.id !== (exceptFolderId ?? 0),
  );
  if (folder) return true;

  const file = await ctx.db.findOne(
    "folder_file",
    (row) => row.folder === parent && sameText(row.name, name) && row.id !== (exceptFileId ?? 0),
  );
  return file !== undefined;
}

/**
 * Translation of `listFolders()`: all the folders of the library of a user.
 * @returns Folders indexed by their ID (sorted by ID, like the rows of a SQL `SELECT`).
 */
export async function listFolders(ctx: DemoContext, user: number): Promise<Map<number, Folder>> {
  const rows = await ctx.db.where("folder", (row) => row.user === user);
  rows.sort((a, b) => a.id - b.id);
  return new Map(rows.map((row) => [row.id, formatFolder(row)]));
}

/**
 * Translation of `listLibraryFiles()`: all the files of the library of a user.
 */
export async function listLibraryFiles(ctx: DemoContext, user: number): Promise<LibraryFile[]> {
  const folders = await listFolders(ctx, user);
  const rows = await ctx.db.where("folder_file", (row) => folders.has(row.folder));
  rows.sort((a, b) => a.id - b.id);
  return rows.map(formatLibraryFile);
}

/**
 * Translation of `getAssignedFolders()`: IDs of the folders directly assigned to a class room.
 */
export async function getAssignedFolders(
  ctx: DemoContext,
  classroom: number,
): Promise<Set<number>> {
  const rows = await ctx.db.where("folder_assignment", (row) => row.classroom === classroom);
  return new Set(rows.map((row) => row.folder));
}

/**
 * Translation of `getClassroomFolders()`: the folders of a library as seen in a class room,
 * i.e. the folders assigned to it and their descendants. A folder appears only once,
 * under its highest visible ancestor: the highest assigned folders become roots
 * (`parent` is `null`). A folder is private if it is marked as private, or if one of its
 * ancestors is.
 * @param folders See `listFolders()`.
 * @param assigned See `getAssignedFolders()`.
 * @param withPrivate If `false` (for the students), the private folders are removed.
 * @returns The visible folders indexed by ID.
 */
export function getClassroomFolders(
  folders: Map<number, Folder>,
  assigned: Set<number>,
  withPrivate: boolean,
): Map<number, ClassroomFolder> {
  const result = new Map<number, ClassroomFolder>();
  for (const [id, folder] of folders) {
    const chain = getFolderAncestors(folders, id);
    let visibleIndex: number | null = null;
    for (let index = 0; index < chain.length; index++) {
      // Keep the highest one.
      if (assigned.has(chain[index])) visibleIndex = index;
    }
    if (visibleIndex === null) continue;

    const isPrivate = chain.some((ancestorId) => folders.get(ancestorId)?.private === true);
    if (isPrivate && !withPrivate) continue;

    result.set(id, {
      id,
      // The highest visible folder becomes a root.
      parent: visibleIndex === 0 ? null : folder.parent,
      name: folder.name,
      private: isPrivate,
    });
  }
  return result;
}

/**
 * Translation of `getFolderAncestors()`: the IDs of a folder and its ancestors,
 * from itself (index 0) to its root.
 * The length is limited to the number of folders, to prevent an infinite loop
 * on a corrupted hierarchy.
 */
export function getFolderAncestors(
  folders: Map<number, Pick<Folder, "parent">>,
  id: number,
): number[] {
  const chain: number[] = [];
  let current: number | null = id;
  while (current !== null && chain.length <= folders.size) {
    const folder = folders.get(current);
    if (!folder) break;

    chain.push(current);
    current = folder.parent;
  }
  return chain;
}

/**
 * Translation of `getFolderSubtree()`: the IDs of a folder and all its descendants.
 */
export function getFolderSubtree(
  folders: Map<number, Pick<Folder, "parent">>,
  id: number,
): Set<number> {
  const subtree = new Set<number>();
  for (const folderId of folders.keys()) {
    if (getFolderAncestors(folders, folderId).includes(id)) subtree.add(folderId);
  }
  return subtree;
}

/** Result of `resolveClassroomReader()`. */
export interface ClassroomReader {
  class: ClassInfo;
  isOwner: boolean;
}

/**
 * Translation of `resolveClassroomReader()`: check that the current user can read the
 * library of a class room as it is seen in this class room: the owner of the class room,
 * or a student with a seat in it (`computer`).
 * In demo mode, the caller is always the teacher: the seat check only matters for the
 * class rooms of other users (which only exist in the tests).
 * @param base Base of the error codes of the entrypoint (`-51700` for instance):
 * `base - 2` if the class room does not exist, `base - 3` if the user cannot read it.
 * @returns The class room and whether the current user owns it, or a negative error code.
 */
export async function resolveClassroomReader(
  ctx: DemoContext,
  classroomCode: string,
  computer: unknown,
  base: number,
): Promise<ClassroomReader | number> {
  const found = await findClassByCode(ctx, classroomCode);
  if (found === false) return base - 2;
  if (found.user === ctx.user.id) return { class: found, isOwner: true };
  if (!isNonEmptyString(computer) || !(await hasSeat(ctx, found.id, computer))) return base - 3;

  return { class: found, isOwner: false };
}

/**
 * Translation of `hasSeat()`: has this computer a seat in this class room?
 */
export async function hasSeat(
  ctx: DemoContext,
  classroom: number,
  computer: string,
): Promise<boolean> {
  return (await ctx.db.get("seat", [classroom, computer])) !== undefined;
}

/**
 * Translation of `bumpFilesVersion()`: tell the pages showing the library of a user that
 * it has changed (see `file/version`).
 * Unlike the SQL `UPDATE`, the row of table `user` is created if it does not exist yet
 * (the demo database has no user rows at start).
 */
export async function bumpFilesVersion(ctx: DemoContext, user: number): Promise<void> {
  const version = await getFilesVersion(ctx, user);
  await ctx.db.put("user", { id: user, files_version: version + 1 });
}

/**
 * Column `files_version` of table `user` (see `file/version`).
 * @returns 0 if the user has no row yet.
 */
export async function getFilesVersion(ctx: DemoContext, user: number): Promise<number> {
  return (await ctx.db.get("user", user))?.files_version ?? 0;
}

/**
 * Translation of `findOwnedFileUpload()`.
 * @returns An upload in progress if it belongs to the current user, `false` otherwise.
 */
export async function findOwnedFileUpload(
  ctx: DemoContext,
  id: number,
): Promise<FolderUploadRow | false> {
  const upload = await ctx.db.get("folder_upload", id);
  if (!upload || upload.user !== ctx.user.id) return false;

  return { ...upload, folder: upload.folder ?? null, file: upload.file ?? null };
}

/**
 * Translation of `collectFileUploadGarbage()`: delete the uploads in progress that have not
 * received any chunk for `FILE_UPLOAD_TIMEOUT` seconds (rows and contents).
 */
export async function collectFileUploadGarbage(ctx: DemoContext): Promise<void> {
  const limit = ctx.now() - FILE_UPLOAD_TIMEOUT;
  await ctx.db.deleteWhere("folder_upload", (row) => row.time < limit);
}

/**
 * URL of the link to a file, as used by the frontend in demo mode
 * (without `classroomCode` nor `computer`: the demo user is always the owner).
 */
export function getFileApiUrl(fileId: number): string {
  return `api/file/get?fileId=${fileId}`;
}

/** Make the link to a file work in demo mode (see `registerDemoUrl()`). */
export function registerFileUrl(fileId: number, blob: Blob, mime: string) {
  registerDemoUrl(
    getFileApiUrl(fileId),
    blob.type === mime ? blob : new Blob([blob], { type: mime }),
  );
}

/**
 * Register the links of these files (see `registerFileUrl()`), before returning them
 * to the frontend. Files without content are skipped (their link stays empty).
 */
export async function registerFileUrls(ctx: DemoContext, files: LibraryFile[]): Promise<void> {
  for (const file of files) {
    const blob = await ctx.db.getContent("folder_file", file.id);
    if (blob) registerFileUrl(file.id, blob, file.mime);
  }
}

/** Forget the links of deleted files (see `registerFileUrl()`). */
export function forgetFileUrls(fileIds: number[]) {
  for (const fileId of fileIds) forgetDemoUrl(getFileApiUrl(fileId));
}
