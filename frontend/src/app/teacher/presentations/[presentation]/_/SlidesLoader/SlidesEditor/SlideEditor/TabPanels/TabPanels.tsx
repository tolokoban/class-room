import { Theme } from "@tolokoban/ui";

import Styles from "./TabPanels.module.css";

const $ = Theme.classNames;

export interface TabPanelsProps<Key extends string> {
  className?: string;
  /** The content of all the tabs. */
  panels: Record<Key, React.ReactNode>;
  /** The only visible one. */
  active: NoInfer<Key>;
}

/**
 * Content of every `<ViewTab>` of a `<ViewTabs>`, which only renders the active tab: as they all
 * contain this same component, React updates it instead of creating a new one. The hidden panels
 * then keep their state (cursor, scroll, undo history…).
 * Caveat: it only works if it is the direct child of each `<ViewTab>`, without a `key`.
 */
export function TabPanels<Key extends string>({ className, panels, active }: TabPanelsProps<Key>) {
  const keys = Object.keys(panels) as Key[];

  return (
    <div className={$.join(className, Styles.tabPanels)}>
      {keys.map((key) => (
        <div key={key} className={$.join(key !== active && Styles.hidden)}>
          {panels[key]}
        </div>
      ))}
    </div>
  );
}
