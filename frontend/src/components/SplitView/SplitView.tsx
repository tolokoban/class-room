import { Theme } from "@tolokoban/ui";

import { DEFAULT_SIZING, SplitViewSizing, useSplitView } from "./hooks";

import Styles from "./SplitView.module.css";

const $ = Theme.classNames;

export interface SplitViewProps {
  className?: string;
  /** Size of the sized panel (see `sizing`), until the user changes it. */
  initial: number;
  /** Default to the first panel, in percents, between 10 and 90. */
  sizing?: SplitViewSizing;
  /** The size is remembered in the local storage under this key. */
  storageKey: string;
  /** Accessible name of the separator (translated). */
  label: string;
  /** The two panels. They must handle their own overflow. */
  children: [React.ReactNode, React.ReactNode];
}

/**
 * Two panels side by side that fill the parent, with a separator to resize them with the mouse
 * (or with the arrow keys when it has the focus). One panel has a size (see `sizing`),
 * the other one takes the remaining space.
 */
export function SplitView({
  className,
  initial,
  storageKey,
  label,
  sizing = DEFAULT_SIZING,
  children: [first, second],
}: SplitViewProps) {
  const { ref, size, separatorHandlers } = useSplitView(initial, storageKey, sizing);

  return (
    <div
      ref={ref}
      className={$.join(className, Styles.splitView)}
      data-side={sizing.side}
      style={{ "--custom-size": `${size}${sizing.unit}` } as React.CSSProperties}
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
