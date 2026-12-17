import { IconAdd, IconEdit, Theme, ViewSwitch } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import { FilePreview } from "@/components/FilePreview";
import { NameForm } from "@/components/NameForm";
import { UiActionDelete } from "@/components/UiActionDelete";

import { Library } from "../../hooks";
import { MoveTo } from "../MoveTo";
import { FolderAssign } from "./FolderAssign";
import { FolderUpload } from "./FolderUpload";
import { useFolderEditor } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./FolderEditor.module.css";

const $ = Theme.classNames;

export interface FolderEditorProps {
  className?: string;
  library: Library;
  folderId: number;
}

/**
 * Management of the selected folder: name, private flag, class rooms, move, sub-folders,
 * upload of files and deletion. Below, the download of the folder as a ZIP file.
 */
export function FolderEditor({ className, library, folderId }: FolderEditorProps) {
  const tr = useTranslation();
  const editor = useFolderEditor(library, folderId);
  if (!editor.folder) return null;

  return (
    <>
      <section className={$.join(className, Styles.folderEditor)}>
        <header>
          <FileIcon kind="folder-open" />
          <strong>{editor.label}</strong>
        </header>
        <div>
          <NameForm
            label={tr.name}
            action={tr.rename}
            icon={IconEdit}
            initial={editor.folder.name}
            onSubmit={editor.rename}
          />
          <ViewSwitch value={editor.folder.private} onChange={editor.setPrivate}>
            {tr.private}
          </ViewSwitch>
          {editor.inheritedPrivate && <p className={Styles.note}>{tr.inheritedPrivate}</p>}
          <FolderAssign library={library} folder={editor.folder} />
          <MoveTo library={library} item={{ type: "folder", id: folderId }} />
          <NameForm
            label={tr.subFolder}
            action={tr.create}
            icon={IconAdd}
            resetOnSuccess
            onSubmit={editor.createSubFolder}
          />
          <FolderUpload folderId={folderId} />
        </div>
        <footer>
          <UiActionDelete
            label={tr.delete}
            confirm={editor.deleteConfirm}
            waiting={editor.deleting}
            onDelete={editor.remove}
          />
        </footer>
      </section>
      <FilePreview index={library.explorerIndex} selection={library.selection} />
    </>
  );
}
