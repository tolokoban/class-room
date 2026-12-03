import { IconMenu, Theme } from "@tolokoban/ui";
import React from "react";

import { useRuntime } from "../../context";
import type { OsKind } from "../../types";
import { StartMenu } from "../StartMenu";
import { useAppLabel } from "../hooks";
import { TaskButtons } from "./TaskButtons";
import { Tray } from "./Tray";

import Styles from "./SystemBar.module.css";

const $ = Theme.classNames;

export interface SystemBarProps {
  className?: string;
  os: OsKind;
}

/**
 * The taskbar (Windows), the panel (Cinnamon) or the menu bar (macOS),
 * with the start menu, the open apps, and the tray (notifications, lock, clock).
 */
export function SystemBar({ className, os }: SystemBarProps) {
  const runtime = useRuntime();
  const appLabel = useAppLabel();
  const [menu, setMenu] = React.useState(false);
  const active = [...runtime.windows].sort((a, b) => b.z - a.z).find((win) => !win.minimized);

  return (
    <div className={$.join(className, Styles.systemBar, Styles[os])}>
      <button type="button" className={Styles.start} onClick={() => setMenu(!menu)}>
        {os === "windows" ? (
          <div className={Styles.logo}>
            {[1, 2, 3, 4].map((n) => (
              <span key={n} />
            ))}
          </div>
        ) : (
          <IconMenu />
        )}
      </button>
      {os === "macos" ? <strong>{active ? appLabel(active.app) : ""}</strong> : <TaskButtons />}
      <span className={Styles.space} />
      <Tray />
      {menu && <StartMenu os={os} onClose={() => setMenu(false)} />}
    </div>
  );
}
