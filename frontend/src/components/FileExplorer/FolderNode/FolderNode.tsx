import { IconChevronDown, IconChevronRight, IconLockClose, Theme } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import { TreeFolder } from "@/utils/library";

import { useFileExplorerContext } from "../context";
import { DROP_ATTRIBUTE } from "../drag";
import { FileNode } from "../FileNode";
import { useTranslation } from "./translation";

import Styles from "./FolderNode.module.css";

const $ = Theme.classNames;

export interface FolderNodeProps {
  className?: string;
  folder: TreeFolder;
}

/**
 * A folder of a `FileExplorer`, with its sub-folders and files when it is expanded.
 */
export function FolderNode({ className, folder }: FolderNodeProps) {
  const tr = useTranslation();
  const {
    index,
    selection,
    onSelect,
    isExpanded,
    toggle,
    expand,
    renderFolderExtra,
    onFolderContextMenu,
    dragController,
  } = useFileExplorerContext();
  const { drag, start } = dragController;
  const dragged = drag?.item.type === "folder" && drag.item.id === folder.id;
  const expanded = isExpanded(folder.id);
  const selected = selection?.type === "folder" && selection.id === folder.id;
  const subFolders = index.subFolders.get(folder.id) ?? [];
  const files = index.folderFiles.get(folder.id) ?? [];
  const Chevron = expanded ? IconChevronDown : IconChevronRight;
  const handleSelect = () => {
    if (selected) toggle(folder.id);
    else expand(folder.id);
    onSelect({ type: "folder", id: folder.id });
  };

  return (
    <li
      className={$.join(className, Styles.folderNode)}
      role="treeitem"
      aria-expanded={expanded}
      {...{ [DROP_ATTRIBUTE]: folder.id }}
    >
      <div
        className={$.join(
          selected && Styles.selected,
          folder.private && Styles.private,
          dragged && Styles.dragged,
          drag?.target === folder.id && Styles.dropTarget,
        )}
        onPointerDown={(event) => start(event, { type: "folder", id: folder.id })}
        onContextMenu={(event) => onFolderContextMenu?.(event, folder)}
      >
        <button type="button" className={Styles.chevron} onClick={() => toggle(folder.id)}>
          <Chevron />
        </button>
        <button type="button" className={Styles.name} onClick={handleSelect}>
          <FileIcon kind={expanded ? "folder-open" : "folder"} />
          <span>{folder.name}</span>
          {folder.private && (
            <span title={tr.private}>
              <IconLockClose />
            </span>
          )}
        </button>
        {renderFolderExtra?.(folder)}
      </div>
      {expanded && (subFolders.length > 0 || files.length > 0) && (
        <ul role="group">
          {subFolders.map((sub) => (
            <FolderNode key={sub.id} folder={sub} />
          ))}
          {files.map((file) => (
            <FileNode key={file.id} file={file} />
          ))}
        </ul>
      )}
    </li>
  );
}
