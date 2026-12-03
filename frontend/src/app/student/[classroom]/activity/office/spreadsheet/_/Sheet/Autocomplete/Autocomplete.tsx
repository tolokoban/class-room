import { Theme } from "@tolokoban/ui";
import { createPortal } from "react-dom";

import { CANONICAL, type FunctionName, type Locale } from "../engine/locale";
import { type AutocompleteController, useAnchorStyle } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./Autocomplete.module.css";

const $ = Theme.classNames;

export interface AutocompleteProps {
  className?: string;
  autocomplete: AutocompleteController;
  locale: Locale;
}

/**
 * List of the functions that can complete the word being typed.
 *
 * It is rendered in `document.body` (portal), under the input, so that it is not cut
 * by the edges of the sheet (and can go over the other sheet).
 */
export function Autocomplete({ className, autocomplete, locale }: AutocompleteProps) {
  const tr = useTranslation();
  const { completion, index, accept } = autocomplete;
  const style = useAnchorStyle(autocomplete.ref, Boolean(completion));
  if (!completion) return null;

  const descriptions: Record<FunctionName, string> = {
    SUM: tr.sum,
    COUNT: tr.count,
    COUNTA: tr.countA,
    COUNTIF: tr.countIf,
    COUNTIFS: tr.countIfs,
    AVERAGE: tr.average,
    IF: tr.if,
    AND: tr.and,
    OR: tr.or,
    NOT: tr.not,
    XLOOKUP: tr.xlookup,
  };
  return createPortal(
    <ul
      className={$.join(className, Styles.autocomplete)}
      style={style}
      // Keep the focus in the input.
      onPointerDown={(evt) => evt.preventDefault()}
    >
      {completion.functions.map((fn, i) => (
        <li key={fn} data-highlighted={i === index} onClick={() => accept(fn)}>
          <b>{locale.functions[fn]}</b>
          <span>
            <span>{descriptions[fn]}</span>
            {locale.functions[fn] !== CANONICAL.functions[fn] && (
              <em> {tr.seeAlso$(CANONICAL.functions[fn])}</em>
            )}
          </span>
        </li>
      ))}
    </ul>,
    document.body,
  );
}
