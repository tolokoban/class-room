import { DemoContext, field, isInt, isNonEmptyString } from "../../context";
import {
  findLibraryFile,
  getAssignedFolders,
  getClassroomFolders,
  listFolders,
  OwnedLibraryFile,
  resolveClassroomReader,
} from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/get/index.php`.
 * It is only used as a link (`api/file/get?fileId=N`): in demo mode, the links
 * are registered by `file/tree`, `file/classroom-tree` and `file/upload-complete`
 * (see `registerDemoUrl()`).
 * The input is the query string: `fileId` can be a string of digits.
 * @returns The content of the file, or an error code.
 */
export default async function fileGet(input: unknown, ctx: DemoContext): Promise<unknown> {
  let fileId = field(input, "fileId");
  if (typeof fileId === "string" && /^\d+$/.test(fileId)) fileId = Number(fileId);
  const classroomCode = field(input, "classroomCode");
  const computer = field(input, "computer");
  if (
    !isInt(fileId) ||
    (classroomCode !== null && typeof classroomCode !== "string") ||
    (computer !== null && typeof computer !== "string")
  ) {
    return -50501;
  }

  const file = await findLibraryFile(ctx, fileId);
  if (file === false) return -50502;
  if (!(await canGetLibraryFile(ctx, file, classroomCode, computer))) return -50503;

  const blob = await ctx.db.getContent("folder_file", fileId);
  if (!blob) return -50504;

  return blob.type === file.mime ? blob : new Blob([blob], { type: file.mime });
}

/**
 * Translation of `canGetLibraryFile()`: the owner can always get the file. A student only
 * if the file is visible (and not private) in a class room where they have a seat.
 */
async function canGetLibraryFile(
  ctx: DemoContext,
  file: OwnedLibraryFile,
  classroomCode: string | null,
  computer: string | null,
): Promise<boolean> {
  if (file.user === ctx.user.id) return true;
  if (!isNonEmptyString(classroomCode)) return false;

  const reader = await resolveClassroomReader(ctx, classroomCode, computer, -50500);
  if (typeof reader === "number" || reader.class.user !== file.user) return false;

  const folders = getClassroomFolders(
    await listFolders(ctx, file.user),
    await getAssignedFolders(ctx, reader.class.id),
    false,
  );
  return folders.has(file.folder);
}
