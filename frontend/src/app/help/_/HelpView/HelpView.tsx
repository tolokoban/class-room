import { Theme, ViewSpinner } from "@tolokoban/ui";

import { Md } from "@/components/Md";

import { HELP_SECTIONS, HelpSection } from "../pages";
import { useHelpPage } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./HelpView.module.css";

const $ = Theme.classNames;

export interface HelpViewProps {
  className?: string;
  /** Id of the page to display (see `HELP_SECTIONS`). An unknown one displays an error. */
  page: string;
}

/** The help: the table of contents on the left, and the markdown of the page on the right. */
export function HelpView({ className, page }: HelpViewProps) {
  const tr = useTranslation();
  const help = useHelpPage(page);

  return (
    <div className={$.join(className, Styles.helpView)}>
      <nav>
        <a href="#/help" aria-current={page === "index" ? "page" : undefined}>
          {tr.index}
        </a>
        {(Object.keys(HELP_SECTIONS) as HelpSection[]).map((section) => (
          <section key={section}>
            <h2>{tr[section]}</h2>
            {HELP_SECTIONS[section].map((id) => (
              <a key={id} href={`#/help/${id}`} aria-current={id === page ? "page" : undefined}>
                {tr[id]}
              </a>
            ))}
          </section>
        ))}
      </nav>
      <article>
        {help.isLoading && <ViewSpinner />}
        {help.error && <p className={Styles.error}>{help.notFound ? tr.notFound : tr.error}</p>}
        {help.markdown !== undefined && <Md value={help.markdown} />}
      </article>
    </div>
  );
}
