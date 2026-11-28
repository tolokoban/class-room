import { DemoContext, field, isInt } from "../../context";
import {
  collectFileUploadGarbage,
  FILE_MAX_CHUNK_SIZE,
  FILE_MAX_SIZE,
  findFolder,
  findLibraryFile,
  isLibraryNameUsed,
  sanitizeFileName,
} from "../../lib/file";
import { normalizeMime } from "../../lib/written";

/**
 * Translation of `backend/www/api/entrypoint/file/upload-init/index.php`.
 * There is no disk space to check in the browser.
 */
export default async function fileUploadInit(input: unknown, ctx: DemoContext): Promise<unknown> {
  const folderId = field(input, "folderId");
  const fileId = field(input, "fileId");
  const name = sanitizeFileName(field(input, "name"));
  const size = field(input, "size");
  // Exactly one of `folderId` and `fileId`.
  if (isInt(folderId) === isInt(fileId) || name === false || !isInt(size)) return -50801;
  const mime = normalizeMime(field(input, "mime"));
  if (size < 0 || size > FILE_MAX_SIZE) return -50808;

  const targetFolder = await resolveTargetFolder(ctx, folderId, fileId, mime);
  if (targetFolder < 0) return targetFolder;
  const replacedId = isInt(fileId) ? fileId : null;
  if (await isLibraryNameUsed(ctx, ctx.user.id, targetFolder, name, null, replacedId)) {
    return -50805;
  }

  await collectFileUploadGarbage(ctx);
  const uploadId = await ctx.db.insert("folder_upload", {
    user: ctx.user.id,
    folder: replacedId === null ? targetFolder : null,
    file: replacedId,
    name,
    mime,
    size,
    received: 0,
    time: ctx.now(),
  });
  await ctx.db.setContent("folder_upload", uploadId, new Blob([]));

  return { uploadId, chunkSize: FILE_MAX_CHUNK_SIZE };
}

/**
 * Check the target of the upload: the folder of a new file, or the file to replace
 * (whose mime type cannot change).
 * @returns The ID of the folder that will hold the file, or a negative error code.
 */
async function resolveTargetFolder(
  ctx: DemoContext,
  folderId: unknown,
  fileId: unknown,
  mime: string,
): Promise<number> {
  if (isInt(fileId)) {
    const file = await findLibraryFile(ctx, fileId);
    if (file === false) return -50803;
    if (file.user !== ctx.user.id) return -50804;
    if (mime !== file.mime) return -50807;
    return file.folder;
  }

  const folder = await findFolder(ctx, Number(folderId));
  if (folder === false) return -50802;
  if (folder.user !== ctx.user.id) return -50804;
  return folder.id;
}
