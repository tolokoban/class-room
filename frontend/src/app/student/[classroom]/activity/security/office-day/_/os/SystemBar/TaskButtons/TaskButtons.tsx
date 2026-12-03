import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../../context";
import { LAUNCHER } from "../../apps";
import { AppIcon } from "../../AppIcon";
import { useLauncherLabel } from "../../hooks";

import Styles from "./TaskButtons.module.css";

const $ = Theme.classNames;

export interface TaskButtonsProps {
  className?: string;
}

/**
 * The apps pinned to the taskbar or the dock: a dot under the ones that are open.
 * Clicking an app opens it, or brings it to the front if it's already open.
 */
export function TaskButtons({ className }: TaskButtonsProps) {
  const runtime = useRuntime();
  const label = useLauncherLabel();
  const handleClick = (app: (typeof LAUNCHER)[number]["app"]) => {
    const win = [...runtime.windows].sort((a, b) => b.z - a.z).find((item) => item.app === app);
    // An open app comes to the front (restored if it was minimized); it's never closed.
    if (win) runtime.focusWindow(win.key);
    else runtime.openApp(app);
  };

  return (
    <div className={$.join(className, Styles.taskButtons)}>
      {LAUNCHER.filter((item) => item.id !== "guide" && item.id !== "settings").map((item) => (
        <button
          key={item.id}
          type="button"
          aria-label={label(item.id)}
          className={runtime.windows.some((win) => win.app === item.app) ? Styles.open : undefined}
          onClick={() => handleClick(item.app)}
        >
          <AppIcon id={item.id} />
        </button>
      ))}
    </div>
  );
}
