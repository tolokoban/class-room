import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../context";
import type { OsWindow } from "../../engine/runtime";
import { launcherOf } from "../apps";
import { AppIcon } from "../AppIcon";
import { useAppLabel } from "../hooks";
import { useWindowDrag } from "./hooks";
import { WindowButtons } from "./WindowButtons";
import { WindowContent } from "./WindowContent";

import Styles from "./Window.module.css";

const $ = Theme.classNames;

export interface WindowProps {
  className?: string;
  win: OsWindow;
}

/**
 * A window of the fake OS: title bar (drag to move, double-click to maximize) and app.
 */
export function Window({ className, win }: WindowProps) {
  const runtime = useRuntime();
  const appLabel = useAppLabel();
  const handleDrag = useWindowDrag(runtime, win);
  const file =
    win.app === "writer" || win.app === "viewer" || win.app === "program"
      ? win.target?.split("/").pop()
      : undefined;
  if (win.minimized) return null;

  return (
    <section
      className={$.join(
        className,
        Styles.window,
        win.app === "calculator" && Styles.small,
        win.app === "mines" && Styles.mines,
        win.maximized && Styles.maximized,
      )}
      style={
        win.maximized ? { zIndex: win.z } : { zIndex: win.z, left: `${win.x}%`, top: `${win.y}%` }
      }
      onPointerDown={() => runtime.focusWindow(win.key)}
    >
      <header
        onPointerDown={handleDrag}
        onDoubleClick={() => runtime.toggleMaximizeWindow(win.key)}
      >
        <WindowButtons os={runtime.result?.os ?? "windows"} win={win} />
        <AppIcon className={Styles.icon} id={launcherOf(win.app)} />
        <span>{file ? `${file} — ${appLabel(win.app)}` : appLabel(win.app)}</span>
      </header>
      <div className={Styles.content}>
        <WindowContent win={win} />
      </div>
    </section>
  );
}
