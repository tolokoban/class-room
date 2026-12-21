import { Theme } from "@tolokoban/ui";

import { type BreadcrumbItem } from "../deck";
import { TEMPLATE_ERROR_COMPONENTS, TEMPLATE_ERROR_PLUGINS } from "../TemplateError";
import { TemplateText } from "./TemplateText";
import { Md } from "@/components/Md";

import Styles from "./SlideHeader.module.css";

const $ = Theme.classNames;

export interface SlideHeaderProps {
  className?: string;
  /** Titles repeated from the previous slides. */
  breadcrumb: BreadcrumbItem[];
  /** Markdown of the titles at the top of the slide (see `ParsedSlide.headings`). */
  headings: string;
  /** Resolution of the relative URLs of the content (images, links). */
  resolveUrl(this: void, url: string): string | undefined;
}

/**
 * Display the top of a slide: the breadcrumb, then its first titles.
 * Caveat: nothing is rendered if both are empty.
 */
export function SlideHeader({ className, breadcrumb, headings, resolveUrl }: SlideHeaderProps) {
  if (breadcrumb.length === 0 && headings === "") return null;

  return (
    <header className={$.join(className, Styles.slideHeader)}>
      {breadcrumb.length > 0 && (
        <nav>
          {breadcrumb.map(({ level, label }) => (
            <div key={label} data-level={level}>
              <TemplateText value={label} />
            </div>
          ))}
        </nav>
      )}
      {headings !== "" && (
        <Md
          value={headings}
          remarkPlugins={TEMPLATE_ERROR_PLUGINS}
          components={TEMPLATE_ERROR_COMPONENTS}
          resolveUrl={resolveUrl}
        />
      )}
    </header>
  );
}
