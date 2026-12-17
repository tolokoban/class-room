import { Theme } from "@tolokoban/ui";

import Styles from "./Panel.module.css";

const $ = Theme.classNames;

export interface PanelProps {
  className?: string;
  title: React.ReactNode;
  children: React.ReactNode;
  /** Usually for the buttons. */
  footer?: React.ReactNode;
}

/** A section of the page: header, body (in a column) and optional footer. */
export function Panel({ className, title, children, footer }: PanelProps) {
  return (
    <section className={$.join(className, Styles.panel)}>
      <header>{title}</header>
      <div>{children}</div>
      {footer && <footer>{footer}</footer>}
    </section>
  );
}
