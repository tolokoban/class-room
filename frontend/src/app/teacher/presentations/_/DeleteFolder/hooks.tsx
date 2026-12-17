import { useConfirm } from "@/components/Confirm";
import { useModalDialog } from "@/components/ModalDialog";
import { useApiAction } from "@/service/hooks/apiAction";
import { useServicePresentationFolderDelete } from "@/service/hooks/presentation";
import { countFolderContent, TreeFolder, TreeIndex } from "@/utils/library";

import { DeleteDialog } from "./DeleteDialog";
import { useTranslation } from "./translation";

/**
 * Deletion of a folder: a simple confirmation if it is empty, otherwise the teacher
 * chooses between deleting its content and moving it to the parent folder.
 */
export function useDeleteFolder(index: TreeIndex) {
  const tr = useTranslation();
  const run = useApiAction();
  const confirm = useConfirm();
  const deletion = useServicePresentationFolderDelete();
  const dialog = useModalDialog();
  const remove = (folderId: number, keepContent: boolean) => {
    dialog.hide();
    void run(() => deletion.mutate({ folderId, keepContent }));
  };
  const askDelete = async (folder: TreeFolder) => {
    const { id, name, parent } = folder;
    const content = countFolderContent(index, id);
    if (content.folders + content.files === 0) {
      const confirmed = await confirm({
        content: tr.deleteConfirm$(name),
        labelOK: tr.delete,
        accent: true,
      });
      if (confirmed) remove(id, false);
      return;
    }

    dialog.show(
      <DeleteDialog
        name={name}
        folderCount={content.folders}
        presentationCount={content.files}
        parentName={parent === null ? null : (index.folders.get(parent)?.name ?? null)}
        onCancel={dialog.hide}
        onDelete={(keepContent) => remove(id, keepContent)}
      />,
    );
  };

  return {
    deleting: deletion.isPending,
    askDelete: (folder: TreeFolder) => void askDelete(folder),
    /** Must be rendered, see `useModalDialog()`. */
    dialog: dialog.element,
  };
}
