import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../context";
import { DesktopIcons } from "../DesktopIcons";
import { Dock } from "../Dock";
import { FullscreenGuard } from "../FullscreenGuard";
import { LockScreen } from "../LockScreen";
import { Notifications } from "../Notifications";
import { PauseWindow } from "../PauseWindow";
import { RebootScreen } from "../RebootScreen";
import { SystemBar } from "../SystemBar";
import { Window } from "../Window";
import { useDesktopEffects } from "./hooks";

import Skins from "../skins.module.css";
import Styles from "./Desktop.module.css";

const $ = Theme.classNames;

export interface DesktopProps {
  className?: string;
}

/**
 * The fake operating system, in fullscreen: desktop, windows (and the Pause window, in front of
 * them), bars, notifications, and the screens that cover everything (lock, reboot, out of fullscreen).
 */
export function Desktop({ className }: DesktopProps) {
  const runtime = useRuntime();
  useDesktopEffects(runtime);
  const os = runtime.result?.os ?? "windows";

  return (
    <div className={$.join(className, Styles.desktop, Skins[os], Styles[os])}>
      <div className={Styles.area}>
        <DesktopIcons />
        {runtime.windows.map((win) => (
          <Window key={win.key} win={win} />
        ))}
        {runtime.result?.pause && <PauseWindow />}
        {os === "macos" && <Dock />}
      </div>
      <SystemBar os={os} />
      <Notifications os={os} />
      {runtime.locked && !runtime.rebooting && <LockScreen />}
      {runtime.rebooting && <RebootScreen />}
      <FullscreenGuard />
    </div>
  );
}
