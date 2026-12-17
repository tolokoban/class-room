import { Theme } from "@tolokoban/ui";

import { useSplitView } from "./hooks";

import Styles from "./SplitView.module.css";

const $ = Theme.classNames;

export interface SplitViewProps {
  className?: string;
  /** Size of the first panel, in percents, until the user changes it. */
  initial: number;
  /** The size is remembered in the local storage under this key. */
  storageKey: string;
  /** Accessible name of the separator (translated). */
  label: string;
  /** The two panels. They must handle their own overflow. */
  children: [React.ReactNode, React.ReactNode];
}

/**
 * Two panels side by side that fill the parent, with a separator to resize them with the mouse
 * (or with the arrow keys when it has the focus).
 */
export function SplitView({
  className,
  initial,
  storageKey,
  label,
  children: [first, second],
}: SplitViewProps) {
  const { ref, size, separatorHandlers } = useSplitView(initial, storageKey);

  return (
    <div
      ref={ref}
      className={$.join(className, Styles.splitView)}
      style={{ "--custom-size": `${size}%` } as React.CSSProperties}
    >
      <div>{first}</div>
      <div
        className={Styles.separator}
        role="separator"
        tabIndex={0}
        aria-label={label}
        aria-orientation="vertical"
        aria-valuenow={Math.round(size)}
        {...separatorHandlers}
      />
      <div>{second}</div>
    </div>
  );
}
