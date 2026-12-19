import React from "react";

import { useConfirm } from "@/components/Confirm";
import { useModalDialog } from "@/components/ModalDialog";
import {
  getStyleLayerKey,
  HeadingLevel,
  mergeHeadingsStyles,
  SlideStyle,
} from "@/components/ViewSlide";

import { addLayer, EditedLayer, formatStyleRules, moveLayer, removeLayer } from "../layers";
import { LayerDialog } from "./LayerDialog";
import { LayerDrag } from "./LayerSection";
import { useTranslation } from "./translation";

/**
 * State and handlers of `StyleTree`: the layers with their previews, their drag & drop,
 * their creation (with a dialog) and their deletion (once confirmed).
 */
export function useStyleTree(
  value: SlideStyle,
  tags: string[],
  onSelect: (layer: EditedLayer, level: HeadingLevel) => void,
  onChange: (update: (style: SlideStyle) => SlideStyle) => void,
) {
  const tr = useTranslation();
  const confirm = useConfirm();
  const dialog = useModalDialog();
  /** Key of the last added layer: its section is expanded when it appears. */
  const [added, setAdded] = React.useState<string | null>(null);
  const layers = (value.layers ?? []).map((layer) => ({
    key: getStyleLayerKey(layer.rules),
    layer,
    /** The styles of the slides of this layer, for the previews of the titles. */
    preview: mergeHeadingsStyles(value, layer),
  }));
  const reorder = useLayerReorder((key, gap) => onChange((style) => moveLayer(style, key, gap)));

  return {
    /** Name of the sections of the first level. */
    group: React.useId(),
    layers,
    added,
    ...reorder,
    add: () =>
      dialog.show(
        <LayerDialog
          suggestions={tags}
          existing={layers.map(({ key }) => key)}
          onCancel={dialog.hide}
          onValidate={(rules) => {
            dialog.hide();
            const key = getStyleLayerKey(rules);
            onChange((style) => addLayer(style, rules));
            setAdded(key);
            onSelect(key, 1);
          }}
        />,
      ),
    remove: async (key: string, rules: string[]) => {
      const confirmed = await confirm({
        content: tr.deleteConfirm$(formatStyleRules(rules)),
        labelOK: tr.delete,
        accent: true,
      });
      if (confirmed) onChange((style) => removeLayer(style, key));
    },
    dialogElement: dialog.element,
  };
}

interface Reorder {
  key: string;
  /** The layer will be moved before the one at this index, or `null` if it is not over the list. */
  gap: number | null;
}

/**
 * Drag & drop of the layers (with the native API: the summary of a layer is draggable).
 * The default style can't be dragged: dropping a layer on it puts the layer first.
 * @param onMove Called when a layer is dropped: it must go before the layer at `gap`.
 */
function useLayerReorder(onMove: (key: string, gap: number) => void) {
  const [drag, setDrag] = React.useState<Reorder | null>(null);
  const over = (event: React.DragEvent, gap: number) => {
    if (!drag) return;

    // Allows the drop.
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (drag.gap !== gap) setDrag({ ...drag, gap });
  };
  const drop = (event: React.DragEvent) => {
    if (!drag) return;

    event.preventDefault();
    if (drag.gap !== null) onMove(drag.key, drag.gap);
    setDrag(null);
  };

  return {
    dragOverDefault: (event: React.DragEvent) => over(event, 0),
    drop,
    /** Properties of the layer `key`, currently at `index`, for its drag & drop. */
    getDrag: (key: string, index: number): LayerDrag => ({
      dragged: drag?.key === key,
      drop: drag?.gap === index ? "before" : drag?.gap === index + 1 ? "after" : undefined,
      onDragStart: (event) => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", key);
        setDrag({ key, gap: null });
      },
      onDragOver: (event) => {
        const { top, height } = event.currentTarget.getBoundingClientRect();
        over(event, event.clientY < top + height / 2 ? index : index + 1);
      },
      onDrop: drop,
      onDragEnd: () => setDrag(null),
    }),
  };
}
