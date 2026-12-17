import { useApiAction } from "@/service/hooks/apiAction";
import { useServiceFileDelete, useServiceFileUpdate } from "@/service/hooks/file";
import { getFolderLabel } from "@/utils/library";

import { Library } from "../../hooks";
import { useFileUploader } from "../UploadProgress";
import { useTranslation } from "./translation";

/**
 * Data and handlers of `FileEditor`.
 * Replacing a file keeps its ID: it stays at the same place, but takes the name of the new file.
 */
export function useFileEditor(library: Library, fileId: number) {
  const tr = useTranslation();
  const run = useApiAction();
  const update = useServiceFileUpdate();
  const deletion = useServiceFileDelete();
  const uploader = useFileUploader();
  const file = library.index.files.get(fileId);
  // There is no file at the root of the library: `folder` is only `null` without file.
  const folder = file?.folder ?? null;

  return {
    file,
    label: file && folder !== null ? `${getFolderLabel(library.index, folder)} / ${file.name}` : "",
    rename: (name: string) => run(() => update.mutate({ fileId, name })),
    progress: uploader.progress,
    replace: (files: File[]) => {
      if (files.length > 0) void uploader.upload({ fileId }, files.slice(0, 1));
    },
    deleteConfirm: tr.deleteConfirm$(file?.name ?? ""),
    deleting: deletion.isPending,
    remove: () =>
      void run(async () => {
        await deletion.mutate({ fileId });
        library.setSelection(folder === null ? null : { type: "folder", id: folder });
      }),
  };
}
