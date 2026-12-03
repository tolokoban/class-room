import { Theme } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import { useRuntime, useText } from "../../context";
import type { OsWindow } from "../../engine/runtime";
import { iconKind } from "../fileKind";

import Styles from "./ViewerApp.module.css";

const $ = Theme.classNames;

export interface ViewerAppProps {
  className?: string;
  win: OsWindow;
}

/**
 * Viewer of images and PDF: it shows the description of what the file contains.
 */
export function ViewerApp({ className, win }: ViewerAppProps) {
  const runtime = useRuntime();
  const t = useText();
  const file = win.target ? runtime.findFile(win.target) : undefined;
  if (!file) return null;

  return (
    <div className={$.join(className, Styles.viewerApp)}>
      <figure className={Styles[file.def.kind]}>
        <FileIcon kind={iconKind(file.def.kind)} />
        <figcaption>{file.def.content ? t(file.def.content) : file.def.name}</figcaption>
      </figure>
    </div>
  );
}
