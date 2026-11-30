import { Theme } from "@tolokoban/ui";

import Styles from "./GroupSwatch.module.css";

const $ = Theme.classNames;

export interface GroupSwatchProps {
  className?: string;
  /** Index of the color of the group (same colors as `[data-color]` in `CipherText.module.css`). */
  color: number;
  children: React.ReactNode;
}

/** The letters of a group, on the background color of this group. */
export function GroupSwatch({ className, color, children }: GroupSwatchProps) {
  return (
    <div className={$.join(className, Styles.groupSwatch)} data-color={color}>
      {children}
    </div>
  );
}
