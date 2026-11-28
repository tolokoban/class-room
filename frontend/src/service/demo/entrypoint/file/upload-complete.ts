import { DemoContext, field, isInt } from "../../context";
import {
  bumpFilesVersion,
  findLibraryFile,
  findOwnedFileUpload,
  isLibraryNameUsed,
  registerFileUrl,
} from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/upload-complete/index.php`.
 * The uniqueness of the name is checked by `isLibraryNameUsed()` only.
 * It also registers the link of the new (or replaced) file.
 */
export default async function fileUploadComplete(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const uploadId = field(input, "uploadId");
  if (!isInt(uploadId)) return -51001;

  const upload = await findOwnedFileUpload(ctx, uploadId);
  if (upload === false) return -51002;

  const content = await ctx.db.getContent("folder_upload", uploadId);
  const { name, size, mime } = upload;
  if (upload.received !== size || content?.size !== size) return -51003;

  // `null` for a new file.
  const replaced = upload.file === null ? null : await findLibraryFile(ctx, upload.file);
  if (replaced === false) return -51002;
  const folder = replaced === null ? upload.folder : replaced.folder;
  if (await isLibraryNameUsed(ctx, upload.user, folder, name, null, upload.file)) return -51004;
  // A new file always has a folder (`file/upload-init` checks it).
  if (folder === null) return -51006;

  let fileId: number;
  if (replaced === null) {
    fileId = await ctx.db.insert("folder_file", { folder, name, size, mime });
  } else {
    fileId = replaced.id;
    await ctx.db.update("folder_file", fileId, { name, size });
  }
  const blob = new Blob([content], { type: mime });
  await ctx.db.setContent("folder_file", fileId, blob);
  await ctx.db.delete("folder_upload", uploadId);
  registerFileUrl(fileId, blob, mime);
  await bumpFilesVersion(ctx, upload.user);

  return { fileId };
}
