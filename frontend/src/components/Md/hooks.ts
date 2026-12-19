import React from "react";
import type { Options } from "react-markdown";
import remarkGfm from "remark-gfm";

import { extractImageStyles, remarkImageStyle } from "./remark-image-style";

/**
 * The source to give to `<Markdown>`, with the CSS of the images masked, and its remark
 * plugins: GFM, the styles of the images, then `remarkPlugins`.
 * Caveat: `remarkPlugins` must be stable between the renders, or the plugins are rebuilt.
 */
export function useMarkdownSource(value: string, remarkPlugins: Options["remarkPlugins"]) {
  const { source, styles } = React.useMemo(() => extractImageStyles(value), [value]);
  const plugins = React.useMemo(
    () => [remarkGfm, remarkImageStyle(styles), ...(remarkPlugins ?? [])],
    [styles, remarkPlugins],
  );
  return { source, plugins };
}
