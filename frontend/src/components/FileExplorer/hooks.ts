import React from "react";

import { getFolderPath, TreeIndex, TreeSelection } from "@/utils/library";

import { FileExplorerContextValue } from "./context";
import { useDrag } from "./drag";
import type { FileExplorerProps } from "./FileExplorer";

/**
 * State of a file explorer: the expanded folders. The ancestors of the selection
 * are expanded automatically, so that the selection is always visible.
 */
export function useFileExplorerContextValue({
  index,
  selection,
  onSelect,
  renderFolderExtra,
  onFolderContextMenu,
  onFileContextMenu,
  onMove,
}: FileExplorerProps): FileExplorerContextValue {
  const [expanded, setExpanded] = React.useState<Set<number>>(new Set());
  const selectedFolder = getSelectedFolder(index, selection);
  React.useEffect(() => {
    if (selectedFolder === null) return;

    const ancestors = getFolderPath(index, selectedFolder).map((folder) => folder.id);
    // The selected folder itself is expanded by `expand()` when it is clicked.
    if (selection?.type === "folder") ancestors.pop();
    setExpanded((current) =>
      ancestors.every((id) => current.has(id)) ? current : new Set([...current, ...ancestors]),
    );
  }, [index, selectedFolder, selection?.type]);

  const expand = (folderId: number) =>
    setExpanded((current) => (current.has(folderId) ? current : new Set([...current, folderId])));
  const dragController = useDrag(index, expand, onMove);

  return {
    index,
    selection,
    onSelect,
    renderFolderExtra,
    onFolderContextMenu,
    onFileContextMenu,
    dragController,
    isExpanded: (folderId) => expanded.has(folderId),
    toggle: (folderId) =>
      setExpanded((current) => {
        const next = new Set(current);
        if (!next.delete(folderId)) next.add(folderId);
        return next;
      }),
    expand,
  };
}

/**
 * @returns The selected folder, or the folder of the selected file, or `null`.
 */
function getSelectedFolder(index: TreeIndex, selection: TreeSelection): number | null {
  if (!selection) return null;
  if (selection.type === "folder") return selection.id;
  return index.files.get(selection.id)?.folder ?? null;
}
