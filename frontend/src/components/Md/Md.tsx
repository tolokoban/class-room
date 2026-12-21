import React from "react";
import { Theme } from "@tolokoban/ui";
import Markdown, { type Components, defaultUrlTransform, type Options } from "react-markdown";

import { isAbsoluteUrl } from "@/utils/url";

import { useMarkdownSource } from "./hooks";
import { ProgressiveImage } from "./ProgressiveImage";

import Styles from "./Md.module.css";

const $ = Theme.classNames;

export interface MdProps {
  className?: string;
  /** Markdown source to display. */
  value: string;
  /**
   * Extra remark plugins, applied after GFM and the styles of the images
   * (`![alt](image.png){width: 3em}`, see `remarkImageStyle`).
   */
  remarkPlugins?: Options["remarkPlugins"];
  /**
   * Extra components, merged with the default ones (the links and the images).
   * Caveat: they must be stable between the renders.
   */
  components?: Components;
  /**
   * Custom resolution of the URLs of links and images (`attachment:name.pdf` for instance).
   * Return `undefined` to let the default (safe) transformation handle the URL.
   */
  resolveUrl?(this: void, url: string): string | undefined;
  /**
   * URL of a small preview of an image (`src` is the URL given by `resolveUrl`),
   * displayed until the image is loaded. `undefined` if it has no preview.
   * The function must be stable between the renders.
   */
  resolvePreviewUrl?(this: void, src: string): string | undefined;
}

/** Absolute links open in a new tab, relative ones stay in the application. */
const COMPONENTS: Components = {
  a: ({ node: _node, ...props }) =>
    isAbsoluteUrl(props.href) ? (
      <a {...props} target="_blank" rel="noopener noreferrer" />
    ) : (
      <a {...props} />
    ),
};

export function Md({
  className,
  value,
  remarkPlugins,
  components: extraComponents,
  resolveUrl,
  resolvePreviewUrl,
}: MdProps) {
  const components = useComponents(resolvePreviewUrl, extraComponents);
  const { source, plugins } = useMarkdownSource(value, remarkPlugins);
  const urlTransform = resolveUrl
    ? (url: string) => resolveUrl(url) ?? defaultUrlTransform(url)
    : defaultUrlTransform;
  return (
    <div className={$.join(className, Styles.md)}>
      <Markdown components={components} remarkPlugins={plugins} urlTransform={urlTransform}>
        {source}
      </Markdown>
    </div>
  );
}

/**
 * @returns `COMPONENTS` and `extraComponents`, with the images that have a preview displayed by
 * `<ProgressiveImage>`.
 */
function useComponents(
  resolvePreviewUrl: MdProps["resolvePreviewUrl"],
  extraComponents: Components | undefined,
): Components {
  return React.useMemo(() => {
    const components = extraComponents ? { ...COMPONENTS, ...extraComponents } : COMPONENTS;
    if (!resolvePreviewUrl) return components;

    return {
      ...components,
      img: ({ node: _node, ...props }) => {
        const preview = props.src ? resolvePreviewUrl(props.src) : undefined;
        return preview ? <ProgressiveImage {...props} preview={preview} /> : <img {...props} />;
      },
    };
  }, [resolvePreviewUrl, extraComponents]);
}
