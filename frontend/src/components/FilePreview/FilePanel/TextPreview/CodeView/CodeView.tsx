import { Theme } from "@tolokoban/ui";

import { useHighlightedCode } from "./hooks";

import "highlight.js/styles/atom-one-dark.css";
import Styles from "./CodeView.module.css";

const $ = Theme.classNames;

export interface CodeViewProps {
  className?: string;
  /** Language of `highlight.js`, or `undefined` for plain text. */
  language?: string;
  children: string;
}

/**
 * A text in a `<pre>`, highlighted with `highlight.js` when a language is given.
 */
export function CodeView({ className, language, children }: CodeViewProps) {
  const html = useHighlightedCode(children, language);

  return (
    <pre className={$.join(className, Styles.codeView, "hljs")}>
      {html === null ? (
        <code>{children}</code>
      ) : (
        // `highlight.js` escapes the code: the HTML only contains its own `<span>` elements.
        <code dangerouslySetInnerHTML={{ __html: html }} />
      )}
    </pre>
  );
}
