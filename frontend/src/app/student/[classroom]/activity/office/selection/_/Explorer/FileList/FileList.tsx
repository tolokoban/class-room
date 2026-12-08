import { Theme } from "@tolokoban/ui";

import { type Click, isSelected } from "../../explorer";
import { FILES } from "../../files";
import { ContextMenu } from "./ContextMenu";
import { FileRow } from "./FileRow";
import { useFileList } from "./hooks";

import Styles from "./FileList.module.css";

const $ = Theme.classNames;

export interface FileListProps {
  className?: string;
  mask: number;
  anchor: number | null;
  /** If not defined, the selection cannot be changed. */
  onClick?(click: Click): void;
  /** If defined, a right-click on a selected file opens a context menu to compress the selection. */
  onCompress?(): void;
}

/** List of the files of the folder, in "details" view. */
export function FileList({ className, mask, anchor, onClick, onCompress }: FileListProps) {
  const list = useFileList(mask, onClick, onCompress);
  const { tr } = list;
  return (
    <div
      className={$.join(className, Styles.fileList)}
      data-interactive={onClick !== undefined}
      onClick={list.handleClick(null)}
      onContextMenu={list.handleContextMenu(null)}
    >
      <header>
        <div>{tr.name}</div>
        <div>{tr.type}</div>
        <div>{tr.size}</div>
      </header>
      {FILES.map((file, index) => (
        <FileRow
          key={index}
          file={file}
          selected={isSelected(mask, index)}
          anchor={index === anchor}
          onClick={list.handleClick(index)}
          onContextMenu={list.handleContextMenu(index)}
        />
      ))}
      {list.menu && onCompress && (
        <ContextMenu
          x={list.menu.x}
          y={list.menu.y}
          onCompress={onCompress}
          onClose={list.closeMenu}
        />
      )}
    </div>
  );
}
