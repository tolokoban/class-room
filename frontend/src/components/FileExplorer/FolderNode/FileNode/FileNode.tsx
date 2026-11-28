import { Theme } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import { getFileKind, TreeFile } from "@/utils/library";

import { useFileExplorerContext } from "../../context";

import Styles from "./FileNode.module.css";

const $ = Theme.classNames;

export interface FileNodeProps {
  className?: string;
  file: TreeFile;
}

/**
 * A file of a `FileExplorer`, with an icon depending on its type.
 */
export function FileNode({ className, file }: FileNodeProps) {
  const { selection, onSelect } = useFileExplorerContext();
  const selected = selection?.type === "file" && selection.id === file.id;

  return (
    <li className={$.join(className, Styles.fileNode)} role="treeitem">
      <button
        type="button"
        className={$.join(selected && Styles.selected)}
        onClick={() => onSelect({ type: "file", id: file.id })}
      >
        <FileIcon kind={getFileKind(file.name, file.mime)} />
        <span>{file.name}</span>
      </button>
    </li>
  );
}
