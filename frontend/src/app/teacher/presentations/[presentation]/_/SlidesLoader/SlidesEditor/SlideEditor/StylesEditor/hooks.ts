import React from "react";

import { CssVariable } from "@/components/CssEditor";
import {
  getTagVariable,
  HeadingsStyle,
  SLIDE_COUNT_VARIABLE,
  SLIDE_INDEX_VARIABLE,
  SlideStyle,
} from "@/components/ViewSlide";

import { getClassName, hasStyleClass } from "./classes";
import { changeLayerStyle, EditedLayer, findLayer, formatStyleRules, StyleItem } from "./layers";
import { useTranslation } from "./translation";

/**
 * The title, or the page, whose style is edited, in the default style (`layer` is `null`)
 * or in a layer.
 */
export interface StyleSelection {
  /** Key of the layer (see `getStyleLayerKey()`), or `null` for the default style. */
  layer: EditedLayer;
  item: StyleItem;
}

/**
 * State of `StylesEditor`: the selected item, and what `HeadingEditor` or `PageEditor` edit.
 * When the selected layer is deleted, the same item of the default style is selected.
 * When the selected class is deleted, the page of its style is selected.
 * @param defaultCaption Name of the default style.
 */
export function useStylesEditor(
  value: SlideStyle,
  onChange: (update: (style: SlideStyle) => SlideStyle) => void,
  defaultCaption: string,
) {
  const [selected, setSelected] = React.useState<StyleSelection>({ layer: null, item: 1 });
  const layer = findLayer(value, selected.layer);
  const edited: HeadingsStyle = layer ?? value;
  const className = getClassName(selected.item);
  const item = className === null || hasStyleClass(edited, className) ? selected.item : "page";
  const selection: StyleSelection = { layer: layer ? selected.layer : null, item };

  return {
    selection,
    /** Name of the selected CSS class, or `null` if the selection is not a class. */
    cssClass: getClassName(item),
    select: (layer: EditedLayer, item: StyleItem) => setSelected({ layer, item }),
    /** The styles given to `HeadingEditor` or `PageEditor`. */
    edited,
    /** The default style, when a layer is edited. */
    base: layer ? value : undefined,
    caption: layer ? formatStyleRules(layer.rules) : defaultCaption,
    changeEdited: (update: (style: HeadingsStyle) => HeadingsStyle) =>
      onChange((style) => changeLayerStyle(style, selection.layer, update)),
  };
}

/**
 * @returns The CSS variables defined on the slides (`--slide-index`…), with their description,
 * suggested by the CSS editors of the styles.
 * @param tags All the tags of the slides.
 */
export function useSlideCssVariables(tags: string[]): CssVariable[] {
  const tr = useTranslation();
  return React.useMemo(
    () => [
      { name: SLIDE_INDEX_VARIABLE, description: tr.varSlideIndex },
      { name: SLIDE_COUNT_VARIABLE, description: tr.varSlideCount },
      ...tags.flatMap((tag) => [
        { name: getTagVariable(tag, "index"), description: tr.varTagIndex$(tag) },
        { name: getTagVariable(tag, "count"), description: tr.varTagCount$(tag) },
      ]),
    ],
    [tags, tr],
  );
}
