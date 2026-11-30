import { IconClose, Theme } from "@tolokoban/ui";

import { useAutoClose } from "./hooks";

import Styles from "./Toast.module.css";

const $ = Theme.classNames;

export interface ToastProps {
  className?: string;
  /** `"error"` is red, `"info"` (a hint) uses the colors of the theme. */
  type: "error" | "info";
  text: string;
  /** Called after a few seconds, or when the toast is clicked. */
  onClose(): void;
}

/**
 * A message for the bottom left corner of the page (its parent places it there).
 * It closes by itself after a few seconds, or when it is clicked.
 * Beware: give it a new `key` for each message, so that the delay starts over.
 */
export function Toast({ className, type, text, onClose }: ToastProps) {
  useAutoClose(onClose);
  return (
    <div
      className={$.join(className, Styles.toast)}
      data-type={type}
      role={type === "error" ? "alert" : "status"}
      onClick={onClose}
    >
      <div>{text}</div>
      {/* The whole toast closes on click: the cross only makes it obvious. */}
      <IconClose />
    </div>
  );
}
