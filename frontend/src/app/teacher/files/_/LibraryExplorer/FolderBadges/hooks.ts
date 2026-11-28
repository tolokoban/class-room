import { getFolderVisibility } from "@/utils/library";

import { Library } from "../../../hooks";

/**
 * @returns The class rooms where a folder is visible, with their names,
 * and whether the folder is directly assigned to them.
 */
export function useFolderBadges(library: Library, folderId: number) {
  const folder = library.index.folders.get(folderId);
  if (!folder) return [];

  const { classrooms } = getFolderVisibility(library.index, folder.parent, folder);
  return classrooms.map((id) => ({
    id,
    name: library.classrooms.find((classroom) => classroom.id === id)?.name ?? `#${id}`,
    direct: folder.classrooms.includes(id),
  }));
}
