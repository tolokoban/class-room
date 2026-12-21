import type { Nodes, PhrasingContent, Root } from "mdast";

import { hasTemplateErrors, splitTemplateErrors } from "./template-error";

/** Attribute of the `<span>` of an error: the error, encoded (see `template-error.ts`). */
export const TEMPLATE_ERROR_ATTRIBUTE = "data-template-error";

/**
 * Remark plugin: the markers of the errors of the templates, in the texts of the markdown,
 * become `<span data-template-error="…">` (see `template-error.ts`).
 */
export function remarkTemplateErrors() {
  return (tree: Root) => {
    transform(tree);
  };
}

function transform(node: Nodes) {
  if (!("children" in node)) return;

  const children: Nodes[] = [];
  for (const child of node.children) {
    if (child.type === "text" && hasTemplateErrors(child.value)) {
      children.push(...splitTemplateErrors(child.value).map(toNode));
    } else {
      transform(child);
      children.push(child);
    }
  }
  node.children = children as typeof node.children;
}

function toNode(part: { text: string } | { error: string }): PhrasingContent {
  if ("text" in part) return { type: "text", value: part.text };

  // An unknown node, displayed by its `hName` (see `mdast-util-to-hast`).
  return {
    type: "templateError",
    data: { hName: "span", hProperties: { [TEMPLATE_ERROR_ATTRIBUTE]: part.error } },
    children: [],
  } as unknown as PhrasingContent;
}
