import { IconAdd, Theme } from "@tolokoban/ui";

import { FileExplorer } from "@/components/FileExplorer";
import { NameForm } from "@/components/NameForm";

import { Library } from "../../hooks";
import { FolderBadges } from "./FolderBadges";
import { useCreateRootFolder } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./LibraryExplorer.module.css";

const $ = Theme.classNames;

export interface LibraryExplorerProps {
  className?: string;
  library: Library;
}

/**
 * Left column of `#/teacher/files`: the whole library, with the class rooms where each folder
 * is visible, and a form to create a root folder.
 */
export function LibraryExplorer({ className, library }: LibraryExplorerProps) {
  const tr = useTranslation();
  const createRootFolder = useCreateRootFolder(library);

  return (
    <section className={$.join(className, Styles.libraryExplorer)}>
      <header>{tr.title}</header>
      <div>
        {library.index.folders.size === 0 && <em>{tr.empty}</em>}
        <FileExplorer
          index={library.explorerIndex}
          selection={library.selection}
          onSelect={library.setSelection}
          renderFolderExtra={(folder) => <FolderBadges library={library} folderId={folder.id} />}
        />
      </div>
      <footer>
        <NameForm
          label={tr.newFolder}
          action={tr.create}
          icon={IconAdd}
          resetOnSuccess
          onSubmit={createRootFolder}
        />
      </footer>
    </section>
  );
}
