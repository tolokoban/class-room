import { useApiAction } from "@/service/hooks/apiAction";
import {
  useServiceFolderCreate,
  useServiceFolderDelete,
  useServiceFolderUpdate,
} from "@/service/hooks/file";
import { collectFolderFiles, getFolderLabel, getFolderVisibility } from "@/utils/library";

import { Library } from "../../hooks";
import { useTranslation } from "./translation";

/**
 * Data and handlers of `FolderEditor`.
 */
export function useFolderEditor(library: Library, folderId: number) {
  const tr = useTranslation();
  const run = useApiAction();
  const update = useServiceFolderUpdate();
  const create = useServiceFolderCreate();
  const deletion = useServiceFolderDelete();
  const { index } = library;
  const folder = index.folders.get(folderId);
  const parentVisibility = getFolderVisibility(index, folder?.parent ?? null, null);
  const fileCount = collectFolderFiles(index, folderId).length;

  return {
    folder,
    label: getFolderLabel(index, folderId),
    inheritedPrivate: parentVisibility.private,
    rename: (name: string) => run(() => update.mutate({ folderId, name })),
    setPrivate: (value: boolean) => void run(() => update.mutate({ folderId, private: value })),
    createSubFolder: (name: string) =>
      run(async () => {
        const id = await create.mutate({ parent: folderId, name });
        library.setSelection({ type: "folder", id });
      }),
    deleteConfirm:
      fileCount > 0
        ? tr.deleteConfirmFiles$(folder?.name ?? "", String(fileCount))
        : tr.deleteConfirm$(folder?.name ?? ""),
    deleting: deletion.isPending,
    remove: () =>
      void run(async () => {
        await deletion.mutate({ folderId });
        library.setSelection(null);
      }),
  };
}
