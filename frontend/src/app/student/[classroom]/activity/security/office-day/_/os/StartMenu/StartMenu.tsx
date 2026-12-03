import { IconGear, IconLockClose, IconLogout, Theme } from "@tolokoban/ui";

import { useRuntime } from "../../context";
import { useTranslation } from "../../translation";
import type { OsKind } from "../../types";
import { LAUNCHER } from "../apps";
import { AppIcon } from "../AppIcon";
import { useLauncherLabel } from "../hooks";
import { useShutdownHandler } from "./hooks";

import Styles from "./StartMenu.module.css";

const $ = Theme.classNames;

export interface StartMenuProps {
  className?: string;
  os: OsKind;
  onClose(): void;
}

/**
 * The start menu (or the system menu of macOS): the apps, the settings,
 * lock the session and shut the computer down.
 */
export function StartMenu({ className, os, onClose }: StartMenuProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const label = useLauncherLabel();
  const handleShutdown = useShutdownHandler(onClose);
  const run = (action: () => void) => () => {
    action();
    onClose();
  };

  return (
    <div className={$.join(className, Styles.startMenu, Styles[os])}>
      <header>{runtime.me.name}</header>
      <div className={Styles.apps}>
        {LAUNCHER.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={run(() => runtime.openApp(item.app, item.target))}
          >
            <AppIcon id={item.id} />
            <span>{label(item.id)}</span>
          </button>
        ))}
      </div>
      <footer>
        <button type="button" onClick={run(() => runtime.openApp("settings"))}>
          <IconGear />
          <span>{tr.appSettings}</span>
        </button>
        <button type="button" onClick={run(() => runtime.lock())}>
          <IconLockClose />
          <span>{tr.lock}</span>
        </button>
        <button type="button" onClick={handleShutdown}>
          <IconLogout />
          <span>{tr.shutdown}</span>
        </button>
      </footer>
    </div>
  );
}
