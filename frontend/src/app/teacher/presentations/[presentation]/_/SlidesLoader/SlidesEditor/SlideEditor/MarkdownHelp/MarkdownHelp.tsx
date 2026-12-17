import { Theme } from "@tolokoban/ui";

import { Md } from "@/components/Md";

import { useTranslation } from "./translation";

import Styles from "./MarkdownHelp.module.css";

const $ = Theme.classNames;

export interface MarkdownHelpProps {
  className?: string;
}

/**
 * Online help of the markdown of the slides: the basic syntax, and the one of `<ViewSlide>`
 * (see `components/ViewSlide/README.md`: keep them in sync).
 */
export function MarkdownHelp({ className }: MarkdownHelpProps) {
  const tr = useTranslation();

  return (
    <section className={$.join(className, Styles.markdownHelp)}>
      <details open>
        <summary>{tr.basicTitle}</summary>
        <Md value={tr.basic} />
      </details>
      <details>
        <summary>{tr.titlesTitle}</summary>
        <Md value={tr.titles} />
      </details>
      <details>
        <summary>{tr.backgroundTitle}</summary>
        <Md value={tr.background} />
      </details>
      <details>
        <summary>{tr.layoutTitle}</summary>
        <Md value={tr.layout} />
      </details>
      <details>
        <summary>{tr.boxesTitle}</summary>
        <Md value={tr.boxes} />
      </details>
    </section>
  );
}
