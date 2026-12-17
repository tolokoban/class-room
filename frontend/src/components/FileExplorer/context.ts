import React from "react";

import { TreeFile, TreeFolder, TreeIndex, TreeSelection } from "@/utils/library";

import { DragController } from "./drag";

/**
 * Shared by the nodes of a `FileExplorer`, to avoid passing the same props at each level.
 */
export interface FileExplorerContextValue {
  index: TreeIndex;
  selection: TreeSelection;
  onSelect(selection: TreeSelection): void;
  isExpanded(folderId: number): boolean;
  toggle(folderId: number): void;
  expand(folderId: number): void;
  renderFolderExtra?(folder: TreeFolder): React.ReactNode;
  onFolderContextMenu?(event: React.MouseEvent, folder: TreeFolder): void;
  onFileContextMenu?(event: React.MouseEvent, file: TreeFile): void;
  dragController: DragController;
}

export const FileExplorerContext = React.createContext<FileExplorerContextValue | null>(null);

/**
 * @returns The context of the enclosing `FileExplorer`.
 * @throws If it is used outside a `FileExplorer`.
 */
export function useFileExplorerContext(): FileExplorerContextValue {
  const context = React.useContext(FileExplorerContext);
  if (!context) throw new Error("This component must be used inside a <FileExplorer>!");

  return context;
}
