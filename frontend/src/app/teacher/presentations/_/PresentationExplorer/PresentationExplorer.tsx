import { IconAdd } from "@tolokoban/ui";

import { FileExplorer } from "@/components/FileExplorer";
import { UiButton } from "@/components/UiButton";

import { Presentations } from "../../hooks";
import { Panel } from "../Panel";
import { useExplorerActions, useMove } from "./hooks";
import { useTranslation } from "./translation";

export interface PresentationExplorerProps {
  className?: string;
  presentations: Presentations;
}

/**
 * Left column of `#/teacher/presentations`: the tree of folders and presentations.
 * All the items have a context menu, and they are moved with drag & drop.
 */
export function PresentationExplorer({ className, presentations }: PresentationExplorerProps) {
  const tr = useTranslation();
  const { index, selection, setSelection } = presentations;
  const { createRootFolder, openFolderMenu, openPresentationMenu, overlays } =
    useExplorerActions(presentations);
  const move = useMove(presentations);

  return (
    <Panel
      className={className}
      title={tr.title}
      footer={
        <UiButton variant="text" icon={IconAdd} onClick={createRootFolder}>
          {tr.newFolder}
        </UiButton>
      }
    >
      {index.folders.size + index.files.size === 0 && <em>{tr.empty}</em>}
      <FileExplorer
        index={index}
        selection={selection}
        onSelect={setSelection}
        onFolderContextMenu={openFolderMenu}
        onFileContextMenu={openPresentationMenu}
        onMove={move}
      />
      {overlays}
    </Panel>
  );
}
