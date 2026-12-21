import { IconDelete, IconMenu, Theme, ViewTooltip } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";
import { getStyleLayerKey, HeadingsStyle, SlideStyleLayer } from "@/components/ViewSlide";

import { StyleItem } from "../../layers";
import { StyleItems } from "../StyleItems";
import { useAutoOpen } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./LayerSection.module.css";

const $ = Theme.classNames;

/** Drag & drop of a layer (see `useStyleTree()`). */
export interface LayerDrag {
  /** This layer is being moved. */
  dragged: boolean;
  /** Display a line where the dragged layer will be dropped. */
  drop?: "before" | "after";
  onDragStart(this: void, event: React.DragEvent): void;
  onDragOver(this: void, event: React.DragEvent<HTMLElement>): void;
  onDrop(this: void, event: React.DragEvent): void;
  onDragEnd(this: void): void;
}

export interface LayerSectionProps {
  className?: string;
  /** Name shared with the sections of the same level: only one of them can be expanded. */
  group: string;
  layer: SlideStyleLayer;
  /** The styles of the slides of this layer (default style + layer), for the previews. */
  preview: HeadingsStyle;
  /** The item whose style is being edited, or `null` if it is in another section. */
  selected: StyleItem | null;
  /** Expand the section when it appears (for a new layer). */
  autoOpen: boolean;
  drag: LayerDrag;
  onSelect(this: void, item: StyleItem): void;
  /** Changes the styles of this layer (its classes). */
  onChange(this: void, update: (style: HeadingsStyle) => HeadingsStyle): void;
  onDelete(this: void): void;
}

/**
 * Collapsible section of a layer of styles: its rules in the summary (that can be dragged
 * to reorder the layers), its items (see `StyleItems`), and a button to delete it.
 */
export function LayerSection({
  className,
  group,
  layer,
  preview,
  selected,
  autoOpen,
  drag,
  onSelect,
  onChange,
  onDelete,
}: LayerSectionProps) {
  const tr = useTranslation();
  const ref = useAutoOpen(autoOpen);
  const name = `${group}-${getStyleLayerKey(layer.rules)}`;

  return (
    <details
      ref={ref}
      name={group}
      className={$.join(className, Styles.layerSection, drag.dragged && Styles.dragged)}
      data-drop={drag.drop}
      onDragOver={drag.onDragOver}
      onDrop={drag.onDrop}
    >
      <summary draggable onDragStart={drag.onDragStart} onDragEnd={drag.onDragEnd}>
        <ViewTooltip content={tr.drag}>
          <IconMenu />
        </ViewTooltip>
        <span>
          {layer.rules.map((rule) => (
            <span key={rule} data-sign={rule.charAt(0)}>
              {rule}
            </span>
          ))}
        </span>
      </summary>
      <StyleItems
        name={name}
        preview={preview}
        value={layer}
        selected={selected}
        onSelect={onSelect}
        onChange={onChange}
      />
      <footer>
        <UiButton variant="text" icon={IconDelete} onClick={onDelete}>
          {tr.delete}
        </UiButton>
      </footer>
    </details>
  );
}
