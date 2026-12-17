import { Theme } from "@tolokoban/ui";

import Styles from "./Vignette.module.css";

const $ = Theme.classNames;

export interface VignetteProps {
  className?: string;
  /** Called on a click, or when `Space` or `Enter` is pressed while the card has the focus. */
  onClick(this: void): void;
  /**
   * Content of the card. It is a bit taller than the card (see `--slide` in the CSS),
   * because it slides vertically when hovered: keep the important things in the center.
   */
  children: React.ReactNode;
}

/**
 * A button displayed as a card in perspective that swings when hovered,
 * with a light reflection sweeping across it.
 * The card fills its root element: the parent must define its width and height.
 */
export function Vignette({ className, onClick, children }: VignetteProps) {
  return (
    <div className={$.join(className, Styles.vignette)}>
      <button type="button" onClick={onClick}>
        <div>{children}</div>
      </button>
    </div>
  );
}
