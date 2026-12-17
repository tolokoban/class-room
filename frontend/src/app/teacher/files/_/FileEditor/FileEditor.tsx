import { IconEdit, IconRefresh, Theme, ViewInputFile } from "@tolokoban/ui";

import { FilePreview } from "@/components/FilePreview";
import { NameForm } from "@/components/NameForm";
import { UiActionDelete } from "@/components/UiActionDelete";

import { Library } from "../../hooks";
import { MoveTo } from "../MoveTo";
import { UploadProgress } from "../UploadProgress";
import { useFileEditor } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./FileEditor.module.css";

const $ = Theme.classNames;

export interface FileEditorProps {
  className?: string;
  library: Library;
  fileId: number;
}

/**
 * Management of the selected file (rename, move, replace, delete), and its preview below.
 */
export function FileEditor({ className, library, fileId }: FileEditorProps) {
  const tr = useTranslation();
  const editor = useFileEditor(library, fileId);
  if (!editor.file) return null;

  return (
    <>
      <section className={$.join(className, Styles.fileEditor)}>
        <header>{editor.label}</header>
        <div>
          <NameForm
            label={tr.name}
            action={tr.rename}
            icon={IconEdit}
            initial={editor.file.name}
            onSubmit={editor.rename}
          />
          <MoveTo library={library} item={{ type: "file", id: fileId }} />
          {editor.progress && <UploadProgress progress={editor.progress} />}
        </div>
        <footer>
          <ViewInputFile
            variant="text"
            icon={IconRefresh}
            enabled={editor.progress === null}
            waiting={editor.progress !== null}
            onLoad={editor.replace}
          >
            {tr.replace}
          </ViewInputFile>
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
