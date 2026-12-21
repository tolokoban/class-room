import React from "react";

import { CssImagePicker, PastedImage } from "@/components/CssEditor";
import { HeadingsStyle, isSlideCentered } from "@/components/ViewSlide";
import { useServicePresentationImages } from "@/service/hooks/presentation";

import { useImageUpload } from "../../hooks";
import { getEditedCss, setEditedCss } from "../classes";
import { useTranslation } from "./translation";

/** To give a different placeholder to each image, even with the same name. */
let uploadCount = 0;

/**
 * The CSS of the page of `style` (`cssClass` is `null`) or of one of its classes, and the
 * functions that change it. And the vertical centering of the slides of `style`.
 * @param base The default style, when `style` is a layer.
 */
export function usePageEditor(
  presentationId: number,
  style: HeadingsStyle,
  base: HeadingsStyle | undefined,
  cssClass: string | null,
  onChange: (update: (style: HeadingsStyle) => HeadingsStyle) => void,
) {
  const css = getEditedCss(style, cssClass);

  return {
    css,
    set: (text: string) => onChange((current) => setEditedCss(current, cssClass, text)),
    /** Vertical centering of the content: the one of `style`, or else inherited. */
    centered: isSlideCentered({ centered: style.centered ?? base?.centered }),
    setCentered: (centered: boolean) => onChange((current) => setCentered(current, base, centered)),
    pasteImage: usePasteImage(presentationId, cssClass, onChange),
    picker: useImagePicker(presentationId),
  };
}

/**
 * @returns `style` with this vertical centering. It is only stored when it differs from the
 * inherited one (the one of `base`, or `true`): a layer then follows the default style.
 */
function setCentered(
  style: HeadingsStyle,
  base: HeadingsStyle | undefined,
  centered: boolean,
): HeadingsStyle {
  const { centered: _, ...rest } = style;
  return centered === isSlideCentered(base) ? rest : { ...rest, centered };
}

/**
 * The choice of an image of the library with `Tab` in the CSS editor (see `ImagePicker`).
 * There is nothing to choose while the library is empty.
 */
function useImagePicker(presentationId: number) {
  const tr = useTranslation();
  const { data } = useServicePresentationImages(presentationId);
  const images = React.useMemo(() => (data ?? []).map(({ id }) => id), [data]);
  /** Resolves the promise of `pick()` while the dialog is open, `null` otherwise. */
  const [resolve, setResolve] = React.useState<((text: string | null) => void) | null>(null);
  const editorPicker = React.useMemo<CssImagePicker | undefined>(
    () =>
      images.length === 0
        ? undefined
        : {
            hint: tr.tabHint,
            pick: () => new Promise<string | null>((resolvePick) => setResolve(() => resolvePick)),
          },
    [images.length, tr.tabHint],
  );
  const close = (text: string | null) => {
    resolve?.(text);
    setResolve(null);
  };

  return {
    /** For `CssEditor`, or `undefined` if the library is empty. */
    editorPicker,
    images,
    isOpen: resolve !== null,
    select: (imageId: number) => close(`url(image:${imageId})`),
    cancel: () => close(null),
  };
}

/**
 * @returns The function given to `CssEditor` to add a pasted image to the library of the
 * presentation: a comment is displayed during the upload, then it becomes `url(image:12)`.
 */
function usePasteImage(
  presentationId: number,
  cssClass: string | null,
  onChange: (update: (style: HeadingsStyle) => HeadingsStyle) => void,
) {
  const tr = useTranslation();
  const upload = useImageUpload(presentationId);

  return (image: File): PastedImage => {
    const name = image.name.replace(/[*/]/g, " ").trim();
    const placeholder = `/* ${tr.uploading$(`${name} #${++uploadCount}`)} */`;
    const value = upload(image).then((id) => {
      const text = id === null ? "" : `url(image:${id})`;
      // The editor replaces the placeholder itself, unless it has been closed in the meantime.
      onChange((current) => {
        const css = getEditedCss(current, cssClass);
        return css.includes(placeholder)
          ? setEditedCss(
              current,
              cssClass,
              css.replace(placeholder, () => text),
            )
          : current;
      });
      return text;
    });
    return { placeholder, value };
  };
}
