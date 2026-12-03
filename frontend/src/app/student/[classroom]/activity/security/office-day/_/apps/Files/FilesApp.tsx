import { Theme } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import { HumanSize } from "@/components/HumanSize";
import type { OsWindow } from "../../engine/runtime";
import { useTranslation } from "../../translation";
import { displayedName, iconKind } from "../fileKind";
import { useFiles } from "./hooks";

import App from "../app.module.css";
import Styles from "./FilesApp.module.css";

const $ = Theme.classNames;

export interface FilesAppProps {
  className?: string;
  win: OsWindow;
}

/**
 * The file explorer: Documents, Downloads and the USB drive (when plugged).
 * The extensions are hidden by default, like on Windows and macOS.
 */
export function FilesApp({ className, win }: FilesAppProps) {
  const tr = useTranslation();
  const f = useFiles(win);

  return (
    <div className={$.join(className, App.app, Styles.filesApp)}>
      <nav>
        {f.folders.map((folder) => (
          <button
            key={folder.id}
            type="button"
            className={$.join(folder.id === f.folder && Styles.selected)}
            onClick={() => f.setFolder(folder.id)}
          >
            <FileIcon kind={folder.id === f.folder ? "folder-open" : "folder"} /> {folder.label}
          </button>
        ))}
      </nav>
      <div className={Styles.main}>
        <div className={App.toolbar}>
          <label>
            <input
              type="checkbox"
              checked={f.showExtensions}
              onChange={(event) => f.setShowExtensions(event.target.checked)}
            />{" "}
            {tr.filesExtensions}
          </label>
          {f.folder === "USB" && (
            <button type="button" onClick={() => f.ejectUsb(false)}>
              {tr.filesEject}
            </button>
          )}
          {f.folder === "USB" && (
            <button type="button" onClick={() => f.ejectUsb(true)}>
              {tr.filesGiveToIt}
            </button>
          )}
        </div>
        {f.files.length === 0 && <p className={App.empty}>{tr.filesEmpty}</p>}
        <ul className={Styles.files}>
          {f.files.map((file) => (
            <li key={file.path}>
              <button
                type="button"
                onDoubleClick={() => f.open(file.path)}
                onKeyDown={(event) => event.key === "Enter" && f.open(file.path)}
              >
                <FileIcon kind={iconKind(file.def.kind)} />
                <span>{displayedName(file.def.name, f.showExtensions)}</span>
                <small>
                  <HumanSize bytes={file.def.size} />
                </small>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
