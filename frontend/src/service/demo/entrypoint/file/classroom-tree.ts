import { DemoContext, field, isNonEmptyString } from "../../context";
import {
  getAssignedFolders,
  getClassroomFolders,
  listFolders,
  listLibraryFiles,
  registerFileUrls,
  resolveClassroomReader,
} from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/classroom-tree/index.php`:
 * the file library of the owner of a class room, as it is seen in this class room.
 * It also registers the content of each file, so that the links
 * of `api/file/get?fileId=N` work in demo mode.
 */
export default async function fileClassroomTree(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const classroomCode = field(input, "classroomCode");
  const computer = field(input, "computer");
  if (!isNonEmptyString(classroomCode) || (computer !== null && typeof computer !== "string")) {
    return -51701;
  }

  const reader = await resolveClassroomReader(ctx, classroomCode, computer, -51700);
  if (typeof reader === "number") return reader;

  const owner = reader.class.user;
  const folders = getClassroomFolders(
    await listFolders(ctx, owner),
    await getAssignedFolders(ctx, reader.class.id),
    reader.isOwner,
  );
  const files = (await listLibraryFiles(ctx, owner)).filter((file) => folders.has(file.folder));
  await registerFileUrls(ctx, files);

  return { folders: [...folders.values()], files };
}
