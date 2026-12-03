import { Theme } from "@tolokoban/ui";

import { TaskButtons } from "../SystemBar/TaskButtons";

import Styles from "./Dock.module.css";

const $ = Theme.classNames;

export interface DockProps {
  className?: string;
}

/**
 * The dock of macOS, at the bottom of the screen.
 */
export function Dock({ className }: DockProps) {
  return (
    <div className={$.join(className, Styles.dock)}>
      <TaskButtons />
    </div>
  );
}
