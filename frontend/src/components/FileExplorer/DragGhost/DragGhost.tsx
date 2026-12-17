import { Theme } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import { getFileKind, TreeIndex } from "@/utils/library";

import { DragState } from "../drag";

import Styles from "./DragGhost.module.css";

const $ = Theme.classNames;

export interface DragGhostProps {
  className?: string;
  index: TreeIndex;
  drag: DragState;
}

/** Icon and name of the dragged item, next to the mouse. */
export function DragGhost({ className, index, drag }: DragGhostProps) {
  const { item, target, x, y } = drag;
  const file = item.type === "file" ? index.files.get(item.id) : undefined;
  const name = file?.name ?? index.folders.get(item.id)?.name;

  return (
    <div
      className={$.join(className, Styles.dragGhost, target === undefined && Styles.forbidden)}
      style={{ left: x, top: y }}
    >
      <FileIcon kind={file ? (file.kind ?? getFileKind(file.name, file.mime)) : "folder"} />
      <span>{name}</span>
    </div>
  );
}
