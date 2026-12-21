import type { Components, Options } from "react-markdown";

import { remarkTemplateErrors, TEMPLATE_ERROR_ATTRIBUTE } from "../remark-template-errors";
import { TemplateError } from "./TemplateError";

/** Remark plugins of the markdown of the slides: the errors of the templates. */
export const TEMPLATE_ERROR_PLUGINS: Options["remarkPlugins"] = [remarkTemplateErrors];

/**
 * Components of the markdown of the slides: the `<span>` of the errors of the templates are
 * displayed by `<TemplateError>`. There is no other `<span>` (the HTML of the markdown is not
 * rendered).
 */
export const TEMPLATE_ERROR_COMPONENTS: Components = {
  span: ({ node: _node, ...props }) => {
    const value = (props as Record<string, unknown>)[TEMPLATE_ERROR_ATTRIBUTE];
    return typeof value === "string" ? <TemplateError value={value} /> : <span {...props} />;
  },
};
