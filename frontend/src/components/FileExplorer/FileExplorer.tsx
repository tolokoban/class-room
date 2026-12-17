import { Theme } from "@tolokoban/ui";
import React from "react";

import { TreeFile, TreeFolder, TreeIndex, TreeSelection } from "@/utils/library";

import { FileExplorerContext } from "./context";
import { DROP_ATTRIBUTE, ROOT, TreeItem } from "./drag";
import { DragGhost } from "./DragGhost";
import { FileNode } from "./FileNode";
import { FolderNode } from "./FolderNode";
import { useFileExplorerContextValue } from "./hooks";

import Styles from "./FileExplorer.module.css";

const $ = Theme.classNames;

export interface FileExplorerProps {
  className?: string;
  /** The folders and files to display (see `indexTree()`). */
  index: TreeIndex;
  selection: TreeSelection;
  onSelect(selection: TreeSelection): void;
  /** Extra content displayed after the name of a folder (badges, for instance). */
  renderFolderExtra?(folder: TreeFolder): React.ReactNode;
  /** Right click on a folder. The menu of the browser is displayed if the event is not prevented. */
  onFolderContextMenu?(event: React.MouseEvent, folder: TreeFolder): void;
  /** Same as `onFolderContextMenu`, for a file. */
  onFileContextMenu?(event: React.MouseEvent, file: TreeFile): void;
  /**
   * If defined, folders and files can be moved with drag & drop.
   * It is only called for a valid move (see `canMoveInto()`).
   */
  onMove?(item: TreeItem, folder: number | null): void;
}

/**
 * Hierarchy of folders and files, displayed like in a file explorer.
 * Clicking a folder selects it and expands it; its chevron only expands/collapses it.
 */
export function FileExplorer(props: FileExplorerProps) {
  const { className, index, onMove } = props;
  const context = useFileExplorerContextValue(props);
  const { drag, rootHandlers } = context.dragController;

  return (
    <FileExplorerContext.Provider value={context}>
      <ul
        className={$.join(
          className,
          Styles.fileExplorer,
          onMove && Styles.movable,
          drag?.target === null && Styles.dropTarget,
        )}
        role="tree"
        {...{ [DROP_ATTRIBUTE]: ROOT }}
        {...rootHandlers}
      >
        {(index.subFolders.get(null) ?? []).map((folder) => (
          <FolderNode key={folder.id} folder={folder} />
        ))}
        {(index.folderFiles.get(null) ?? []).map((file) => (
          <FileNode key={file.id} file={file} />
        ))}
      </ul>
      {drag && <DragGhost drag={drag} index={index} />}
    </FileExplorerContext.Provider>
  );
}
