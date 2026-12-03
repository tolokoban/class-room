import { Theme } from "@tolokoban/ui";

import { OS_NAMES } from "../../../os/names";
import type { OsKind } from "../../../types";

import Skins from "../../../os/skins.module.css";
import Styles from "./OsCard.module.css";

const $ = Theme.classNames;

export interface OsCardProps {
  className?: string;
  os: OsKind;
  onClick(): void;
}

/**
 * A button showing a tiny preview of an OS (wallpaper and bars), and its name.
 */
export function OsCard({ className, os, onClick }: OsCardProps) {
  return (
    <button type="button" className={$.join(className, Styles.osCard, Skins[os])} onClick={onClick}>
      <div className={Styles.preview}>
        {os === "macos" && <div className={Styles.menuBar} />}
        <div className={Styles.window} />
        <div className={os === "macos" ? Styles.dock : Styles.taskbar} />
      </div>
      <strong>{OS_NAMES[os]}</strong>
    </button>
  );
}
