import { DemoContext } from "../../context";
import { listFolders, listLibraryFiles, registerFileUrls } from "../../lib/file";

/**
 * Translation of `backend/www/api/entrypoint/file/tree/index.php`:
 * the whole file library of the current user.
 * It also registers the content of each file, so that the links
 * of `api/file/get?fileId=N` work in demo mode.
 */
export default async function fileTree(_input: unknown, ctx: DemoContext): Promise<unknown> {
  const user = ctx.user.id;
  const assignments = new Map<number, number[]>();
  const folders = await listFolders(ctx, user);
  const rows = await ctx.db.where("folder_assignment", (row) => folders.has(row.folder));
  for (const row of rows) {
    const classrooms = assignments.get(row.folder) ?? [];
    classrooms.push(row.classroom);
    assignments.set(row.folder, classrooms);
  }

  const files = await listLibraryFiles(ctx, user);
  await registerFileUrls(ctx, files);
  return {
    folders: [...folders.values()].map((folder) => ({
      id: folder.id,
      parent: folder.parent,
      name: folder.name,
      private: folder.private,
      classrooms: assignments.get(folder.id) ?? [],
    })),
    files,
  };
}
