import { splitTemplateErrors } from "../../template-error";
import { TemplateError } from "../../TemplateError";

export interface TemplateTextProps {
  /** Plain text (not markdown), that may contain errors of the templates. */
  value: string;
}

/** Display a plain text, with its errors of the templates (see `template-error.ts`). */
export function TemplateText({ value }: TemplateTextProps) {
  return splitTemplateErrors(value).map((part, index) =>
    "text" in part ? part.text : <TemplateError key={index} value={part.error} />,
  );
}
