import {
  IconChevronLeft,
  IconChevronRight,
  IconFullscreen,
  IconMenu,
  Theme,
  ViewFloatingButton,
  ViewTooltip,
} from "@tolokoban/ui";

import { PAGES } from "../../pages";
import { useMultiLayout } from "./hooks";

import Styles from "./MultiLayout.module.css";

const $ = Theme.classNames;

export interface MultiLayoutProps {
  className?: string;
  /** Number (starting at 1) of the current page. */
  page: number;
  children: React.ReactNode;
}

/**
 * A header with floating buttons (results, previous and next pages, fullscreen) and a body.
 * Only the teachers (and the visitors of a temporary access) can change the page.
 */
export function MultiLayout({ className, page, children }: MultiLayoutProps) {
  const layout = useMultiLayout(page);
  const { tr } = layout;
  return (
    <div ref={layout.ref} className={$.join(className, Styles.multiLayout)}>
      <header>
        {layout.showResults && (
          <ViewTooltip content={tr.results}>
            <ViewFloatingButton size="S" icon={IconMenu} onClick={layout.showResults} />
          </ViewTooltip>
        )}
        <h1>{tr.title}</h1>
        {layout.canNavigate && (
          <>
            <span>
              {page} / {PAGES.length}
            </span>
            <ViewTooltip content={tr.previous}>
              <ViewFloatingButton
                size="S"
                icon={IconChevronLeft}
                enabled={page > 1}
                onClick={() => layout.goToPage(page - 1)}
              />
            </ViewTooltip>
            <ViewTooltip content={tr.next}>
              <ViewFloatingButton
                size="S"
                icon={IconChevronRight}
                enabled={page < PAGES.length}
                onClick={() => layout.goToPage(page + 1)}
              />
            </ViewTooltip>
          </>
        )}
        <ViewTooltip content={tr.fullscreen}>
          <ViewFloatingButton size="S" icon={IconFullscreen} onClick={layout.toggleFullscreen} />
        </ViewTooltip>
      </header>
      <main>{children}</main>
      {layout.resultsDialog}
    </div>
  );
}
