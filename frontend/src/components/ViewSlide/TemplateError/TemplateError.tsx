import { Theme } from "@tolokoban/ui";

import { decodeTemplateError } from "../template-error";
import { useTranslation } from "./translation";

import Styles from "./TemplateError.module.css";

const $ = Theme.classNames;

export interface TemplateErrorProps {
  className?: string;
  /** The error, encoded (see `template-error.ts`). */
  value: string;
}

/**
 * Display an error of the templates of a slide (`${…}`, `@for`…), translated:
 * inline for an expression, on its own line for a statement.
 */
export function TemplateError({ className, value }: TemplateErrorProps) {
  const tr = useTranslation();
  const error = decodeTemplateError(value);
  const detail =
    error && `${error.code}$` in tr ? tr[`${error.code}$`](...error.args) : tr.unknownError;
  return (
    <span className={$.join(className, Styles.templateError)} data-kind={error?.kind}>
      {tr.errorIn$(error?.source ?? "?", detail)}
    </span>
  );
}
