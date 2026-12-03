import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../../context";
import type { OsWindow } from "../../../engine/runtime";
import { useTranslation } from "../../../translation";
import type { OsKind } from "../../../types";

import Styles from "./WindowButtons.module.css";

const $ = Theme.classNames;

export interface WindowButtonsProps {
  className?: string;
  os: OsKind;
  win: OsWindow;
}

/**
 * Minimize, maximize and close: three colored dots on the left for macOS,
 * three icons on the right for Windows and Cinnamon.
 */
export function WindowButtons({ className, os, win }: WindowButtonsProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const buttons = [
    { id: "close", label: tr.close, text: "✕", action: () => runtime.closeWindow(win.key) },
    {
      id: "minimize",
      label: tr.minimize,
      text: "—",
      action: () => runtime.minimizeWindow(win.key),
    },
    {
      id: "maximize",
      label: tr.maximize,
      text: "▢",
      action: () => runtime.toggleMaximizeWindow(win.key),
    },
  ];

  return (
    <div className={$.join(className, Styles.windowButtons, Styles[os])}>
      {(os === "macos" ? buttons : [buttons[1], buttons[2], buttons[0]]).map((button) => (
        <button
          key={button.id}
          type="button"
          aria-label={button.label}
          className={Styles[button.id]}
          onClick={button.action}
        >
          {os === "macos" ? null : button.text}
        </button>
      ))}
    </div>
  );
}
