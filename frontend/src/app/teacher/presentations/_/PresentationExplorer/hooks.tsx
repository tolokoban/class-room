import { IconCopy, IconDelete, IconEdit, IconLayout } from "@tolokoban/ui";
import React from "react";

import { makeGoto } from "@/app/routes";
import { useConfirm } from "@/components/Confirm";
import { useContextMenu } from "@/components/ContextMenu";
import { TreeItem } from "@/components/FileExplorer";
import { FileIcon } from "@/components/FileIcon";
import { useModalDialog } from "@/components/ModalDialog";
import { useApiAction } from "@/service/hooks/apiAction";
import {
  useServicePresentationAdd,
  useServicePresentationDelete,
  useServicePresentationDuplicate,
  useServicePresentationFolderAdd,
  useServicePresentationFolderUpdate,
  useServicePresentationUpdate,
} from "@/service/hooks/presentation";
import { TreeFile, TreeFolder } from "@/utils/library";

import { Presentations } from "../../hooks";
import { useDeleteFolder } from "../DeleteFolder";
import { DuplicateDialog } from "./DuplicateDialog";
import { NameDialog } from "./NameDialog";
import { useTranslation } from "./translation";

/**
 * Creation of folders and presentations, in a dialog. The new item is selected.
 */
function useCreate({ index, setSelection }: Presentations) {
  const tr = useTranslation();
  const run = useApiAction();
  const addFolder = useServicePresentationFolderAdd();
  const addPresentation = useServicePresentationAdd();
  const dialog = useModalDialog();
  const create = (type: TreeItem["type"], parent: number | null, name: string) => {
    dialog.hide();
    void run(async () => {
      const id =
        type === "folder"
          ? await addFolder.mutate({ parent, name })
          : await addPresentation.mutate({ folder: parent, name });
      setSelection({ type, id });
    });
  };

  return {
    /** @param parent Where to create the item, `null` for the root. */
    askCreate: (type: TreeItem["type"], parent: number | null) => {
      dialog.show(
        <NameDialog
          title={type === "folder" ? tr.newFolder : tr.newPresentation}
          action={tr.create}
          parentName={parent === null ? null : (index.folders.get(parent)?.name ?? null)}
          onCancel={dialog.hide}
          onSubmit={(name) => create(type, parent, name)}
        />,
      );
    },
    /** Must be rendered, see `useModalDialog()`. */
    dialog: dialog.element,
  };
}

/** Renaming of folders and presentations, in a dialog. */
function useRename() {
  const tr = useTranslation();
  const run = useApiAction();
  const updateFolder = useServicePresentationFolderUpdate();
  const updatePresentation = useServicePresentationUpdate();
  const dialog = useModalDialog();
  const rename = ({ type, id }: TreeItem, name: string) =>
    void run(() =>
      type === "folder"
        ? updateFolder.mutate({ folderId: id, name })
        : updatePresentation.mutate({ presentationId: id, name }),
    );

  return {
    /** @param current Current name of the item. */
    askRename: (item: TreeItem, current: string) => {
      dialog.show(
        <NameDialog
          title={item.type === "folder" ? tr.renameFolder : tr.renamePresentation}
          action={tr.rename}
          initial={current}
          onCancel={dialog.hide}
          onSubmit={(name) => {
            dialog.hide();
            if (name !== current) rename(item, name);
          }}
        />,
      );
    },
    /** Must be rendered, see `useModalDialog()`. */
    dialog: dialog.element,
  };
}

/**
 * Duplication of a presentation, in the same folder, after a dialog that asks the name of the copy.
 * The copy is selected.
 */
function useDuplicate({ index, setSelection }: Presentations) {
  const run = useApiAction();
  const duplication = useServicePresentationDuplicate();
  const dialog = useModalDialog();
  const duplicate = (presentationId: number, name: string, slides: boolean) => {
    dialog.hide();
    void run(async () => {
      const id = await duplication.mutate({ presentationId, name, slides });
      setSelection({ type: "file", id });
    });
  };

  return {
    askDuplicate: ({ id, name, folder }: TreeFile) => {
      const usedNames = (index.folderFiles.get(folder) ?? []).map((file) => file.name);
      dialog.show(
        <DuplicateDialog
          source={name}
          usedNames={usedNames}
          onCancel={dialog.hide}
          onSubmit={(copyName, slides) => duplicate(id, copyName, slides)}
        />,
      );
    },
    /** Must be rendered, see `useModalDialog()`. */
    dialog: dialog.element,
  };
}

/** @returns A function to delete a presentation, after a confirmation. */
function useDeletePresentation() {
  const tr = useTranslation();
  const run = useApiAction();
  const confirm = useConfirm();
  const deletion = useServicePresentationDelete();
  const askDelete = async ({ id, name }: TreeFile) => {
    const confirmed = await confirm({
      content: tr.deleteConfirm$(name),
      labelOK: tr.delete,
      accent: true,
    });
    if (confirmed) void run(() => deletion.mutate({ presentationId: id }));
  };

  return (file: TreeFile) => void askDelete(file);
}

/**
 * Actions of `PresentationExplorer`: creation of a folder at the root, and context menus of the
 * folders and presentations. A right click also selects the item, to show which one is concerned.
 */
export function useExplorerActions(presentations: Presentations) {
  const tr = useTranslation();
  const { askCreate, dialog } = useCreate(presentations);
  const deletion = useDeleteFolder(presentations.index);
  const { askRename, dialog: renameDialog } = useRename();
  const { askDuplicate, dialog: duplicateDialog } = useDuplicate(presentations);
  const deletePresentation = useDeletePresentation();
  const menu = useContextMenu();

  return {
    openPresentationMenu: (event: React.MouseEvent, file: TreeFile) => {
      presentations.setSelection({ type: "file", id: file.id });
      menu.open(event, [
        {
          label: tr.edit,
          icon: <IconLayout />,
          onClick: makeGoto("/teacher/presentations/[presentation]", file.id),
        },
        {
          label: tr.rename,
          icon: <IconEdit />,
          onClick: () => askRename({ type: "file", id: file.id }, file.name),
        },
        { label: tr.duplicate, icon: <IconCopy />, onClick: () => askDuplicate(file) },
        "separator",
        { label: tr.delete, icon: <IconDelete />, onClick: () => deletePresentation(file) },
      ]);
    },
    createRootFolder: () => askCreate("folder", null),
    openFolderMenu: (event: React.MouseEvent, folder: TreeFolder) => {
      presentations.setSelection({ type: "folder", id: folder.id });
      menu.open(event, [
        {
          label: tr.newFolder,
          icon: <FileIcon kind="folder" />,
          onClick: () => askCreate("folder", folder.id),
        },
        {
          label: tr.newPresentation,
          icon: <FileIcon kind="presentation" />,
          onClick: () => askCreate("file", folder.id),
        },
        {
          label: tr.rename,
          icon: <IconEdit />,
          onClick: () => askRename({ type: "folder", id: folder.id }, folder.name),
        },
        "separator",
        {
          label: tr.deleteFolder,
          icon: <IconDelete />,
          onClick: () => deletion.askDelete(folder),
        },
      ]);
    },
    /** The menu and the dialogs: must be rendered. */
    overlays: (
      <>
        {menu.element}
        {dialog}
        {deletion.dialog}
        {renameDialog}
        {duplicateDialog}
      </>
    ),
  };
}

/**
 * @returns A function to move a folder or a presentation into `folder` (`null` for the root).
 * The moved item is selected, so that its new location is visible.
 */
export function useMove({ setSelection }: Presentations) {
  const run = useApiAction();
  const updateFolder = useServicePresentationFolderUpdate();
  const updatePresentation = useServicePresentationUpdate();

  return (item: TreeItem, folder: number | null) => {
    void run(async () => {
      if (item.type === "folder") {
        await updateFolder.mutate({ folderId: item.id, parent: folder });
      } else {
        await updatePresentation.mutate({ presentationId: item.id, folder });
      }
      setSelection(item);
    });
  };
}
