import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../context";
import { useTranslation } from "../../translation";
import { LAUNCHER } from "../apps";
import { AppIcon } from "../AppIcon";
import { useLauncherLabel } from "../hooks";

import Styles from "./DesktopIcons.module.css";

const $ = Theme.classNames;

export interface DesktopIconsProps {
  className?: string;
}

/**
 * The icons of the desktop (and the USB drive when it's plugged). Double-click to open.
 */
export function DesktopIcons({ className }: DesktopIconsProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const label = useLauncherLabel();

  return (
    <div className={$.join(className, Styles.desktopIcons)}>
      {LAUNCHER.filter((item) => item.id !== "settings").map((item) => (
        <button
          key={item.id}
          type="button"
          onDoubleClick={() => runtime.openApp(item.app, item.target)}
          onKeyDown={(event) => event.key === "Enter" && runtime.openApp(item.app, item.target)}
        >
          <AppIcon id={item.id} />
          <span>{label(item.id)}</span>
        </button>
      ))}
      {runtime.result?.world.usbPlugged && (
        <button
          type="button"
          onDoubleClick={() => runtime.openApp("files", "USB")}
          onKeyDown={(event) => event.key === "Enter" && runtime.openApp("files", "USB")}
        >
          <AppIcon id="usb" />
          <span>{tr.usbDrive}</span>
        </button>
      )}
    </div>
  );
}
