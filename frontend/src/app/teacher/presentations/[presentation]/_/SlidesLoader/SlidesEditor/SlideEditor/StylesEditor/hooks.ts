import React from "react";

import { HeadingsStyle, SlideStyle } from "@/components/ViewSlide";

import { getClassName, hasStyleClass } from "./classes";
import { changeLayerStyle, EditedLayer, findLayer, formatStyleRules, StyleItem } from "./layers";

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
