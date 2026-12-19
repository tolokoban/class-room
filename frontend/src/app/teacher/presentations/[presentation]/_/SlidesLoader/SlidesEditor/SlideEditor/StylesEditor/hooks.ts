import React from "react";

import { HeadingLevel, HeadingsStyle, SlideStyle } from "@/components/ViewSlide";

import { changeHeadings, EditedLayer, findLayer, formatStyleRules } from "./layers";

/** The title whose style is edited, in the default style (`layer` is `null`) or in a layer. */
export interface StyleSelection {
  /** Key of the layer (see `getStyleLayerKey()`), or `null` for the default style. */
  layer: EditedLayer;
  level: HeadingLevel;
}

/**
 * State of `StylesEditor`: the selected title, and what `HeadingEditor` edits.
 * When the selected layer is deleted, the same title of the default style is selected.
 * @param defaultCaption Name of the default style.
 */
export function useStylesEditor(
  value: SlideStyle,
  onChange: (update: (style: SlideStyle) => SlideStyle) => void,
  defaultCaption: string,
) {
  const [selected, setSelected] = React.useState<StyleSelection>({ layer: null, level: 1 });
  const layer = findLayer(value, selected.layer);
  const selection: StyleSelection = layer ? selected : { layer: null, level: selected.level };

  return {
    selection,
    select: (layer: EditedLayer, level: HeadingLevel) => setSelected({ layer, level }),
    /** The styles given to `HeadingEditor`. */
    edited: (layer ?? value) as HeadingsStyle,
    /** The default style, when a layer is edited. */
    base: layer ? value : undefined,
    caption: layer ? formatStyleRules(layer.rules) : defaultCaption,
    changeEdited: (update: (style: HeadingsStyle) => HeadingsStyle) =>
      onChange((style) => changeHeadings(style, selection.layer, update)),
  };
}
