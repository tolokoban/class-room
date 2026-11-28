import { Theme } from "@tolokoban/ui";
import React from "react";

import { TreeFolder, TreeIndex, TreeSelection } from "@/utils/library";

import { FileExplorerContext } from "./context";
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
}

/**
 * Hierarchy of folders and files, displayed like in a file explorer.
 * Clicking a folder selects it and expands it; its chevron only expands/collapses it.
 */
export function FileExplorer({
  className,
  index,
  selection,
  onSelect,
  renderFolderExtra,
}: FileExplorerProps) {
  const context = useFileExplorerContextValue(index, selection, onSelect, renderFolderExtra);

  return (
    <FileExplorerContext.Provider value={context}>
      <ul className={$.join(className, Styles.fileExplorer)} role="tree">
        {(index.subFolders.get(null) ?? []).map((folder) => (
          <FolderNode key={folder.id} folder={folder} />
        ))}
      </ul>
    </FileExplorerContext.Provider>
  );
}
