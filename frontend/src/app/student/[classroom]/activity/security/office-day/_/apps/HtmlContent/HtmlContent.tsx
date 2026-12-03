import { Theme } from "@tolokoban/ui";
import React from "react";

import Styles from "./HtmlContent.module.css";

const $ = Theme.classNames;

export interface HtmlContentProps {
  className?: string;
  /** HTML made by `markupToHtml()`: only texts of this folder, never what a user typed. */
  html: string;
  /** A link has been clicked (links are never followed by the real browser). */
  onLink(url: string): void;
  /** The link under the mouse (`null` when leaving it): the real address is in the status bar. */
  onHover?(url: string | null): void;
}

/**
 * HTML of an email, a chat message or a page, with the links intercepted.
 */
export function HtmlContent({ className, html, onLink, onHover }: HtmlContentProps) {
  const findLink = (target: EventTarget) =>
    target instanceof Element ? target.closest("a")?.getAttribute("href") : null;
  const handleClick = (event: React.MouseEvent) => {
    const href = findLink(event.target);
    if (!href) return;

    event.preventDefault();
    onLink(href);
  };

  return (
    <div
      className={$.join(className, Styles.htmlContent)}
      onClick={handleClick}
      onMouseOver={(event) => onHover?.(findLink(event.target) ?? null)}
      onMouseLeave={() => onHover?.(null)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
