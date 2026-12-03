import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../../../translation";

import Styles from "./NotFoundSite.module.css";

const $ = Theme.classNames;

export interface NotFoundSiteProps {
  className?: string;
  url: string;
}

/**
 * "This site can't be reached": the fake OS has no real internet access.
 */
export function NotFoundSite({ className, url }: NotFoundSiteProps) {
  const tr = useTranslation();

  return (
    <div className={$.join(className, Styles.notFoundSite)}>
      <h2>{tr.notFoundTitle}</h2>
      <p>{tr.notFoundText}</p>
      <code>{url}</code>
    </div>
  );
}
