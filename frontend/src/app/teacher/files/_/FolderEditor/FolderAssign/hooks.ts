import { useApiAction } from "@/service/hooks/apiAction";
import { useServiceFolderAssign } from "@/service/hooks/file";
import { AssignableFolder, getFolderVisibility } from "@/utils/library";

import { Library } from "../../../hooks";

/**
 * The class rooms of a folder (as strings, for `ViewOptionsMultiple`), saved on each change,
 * and the names of the class rooms it inherits from its parents.
 */
export function useFolderAssign(library: Library, folder: AssignableFolder) {
  const run = useApiAction();
  const assign = useServiceFolderAssign();
  const inheritedIds = getFolderVisibility(library.index, folder.parent, null).classrooms;

  return {
    value: folder.classrooms.map(String),
    change: (value: string[]) =>
      void run(() => assign.mutate({ folderId: folder.id, classrooms: value.map(Number) })),
    inherited: library.classrooms
      .filter((classroom) => inheritedIds.includes(classroom.id))
      .map((classroom) => classroom.name),
  };
}
