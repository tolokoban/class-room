import { Theme } from "@tolokoban/ui";

import { useForwardKeysToParent } from "./hooks";

import Styles from "./EmbeddedLayout.module.css";

const $ = Theme.classNames;

export interface EmbeddedLayoutProps {
  className?: string;
  children: React.ReactNode;
}

/**
 * Layout of the app displayed in a frame (an activity slide of a broadcast presentation,
 * see `isEmbedded()`): the page fills the frame, without header.
 */
export function EmbeddedLayout({ className, children }: EmbeddedLayoutProps) {
  useForwardKeysToParent();

  return <div className={$.join(className, Styles.embeddedLayout)}>{children}</div>;
}
