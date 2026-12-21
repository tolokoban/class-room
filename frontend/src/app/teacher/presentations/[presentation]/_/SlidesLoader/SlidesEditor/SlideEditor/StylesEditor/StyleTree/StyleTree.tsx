import { IconAdd, Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";
import { SlideStyle } from "@/components/ViewSlide";

import { changeLayerStyle, EditedLayer, StyleItem } from "../layers";
import { useStyleTree } from "./hooks";
import { LayerSection } from "./LayerSection";
import { StyleItems } from "./StyleItems";
import { useTranslation } from "./translation";

import Styles from "./StyleTree.module.css";

const $ = Theme.classNames;

export interface StyleTreeProps {
  className?: string;
  /** Styles of the whole presentation. */
  value: SlideStyle;
  /** All the tags of the slides, sorted: they are suggested for the rules of a new layer. */
  tags: string[];
  /** Name of the default style. */
  defaultCaption: string;
  /** The title, or the page, whose style is edited. */
  selection: { layer: EditedLayer; item: StyleItem };
  onSelect(this: void, layer: EditedLayer, item: StyleItem): void;
  onChange(this: void, update: (style: SlideStyle) => SlideStyle): void;
}

/**
 * Collapsible sections of the styles (each one with its backgrounds, titles, page, classes and overlays):
 * the default one, always first, then the layers, that can be reordered with drag & drop, deleted, and added with the button at the bottom.
 * The sections of a same level share a `name`: expanding one collapses the others.
 */
export function StyleTree({
  className,
  value,
  tags,
  defaultCaption,
  selection,
  onSelect,
  onChange,
}: StyleTreeProps) {
  const tr = useTranslation();
  const tree = useStyleTree(value, tags, onSelect, onChange);

  return (
    <nav className={$.join(className, Styles.styleTree)}>
      <div>
        <details name={tree.group} open onDragOver={tree.dragOverDefault} onDrop={tree.drop}>
          <summary>{defaultCaption}</summary>
          <StyleItems
            name={`${tree.group}-default`}
            preview={value}
            value={value}
            selected={selection.layer === null ? selection.item : null}
            onSelect={(item) => onSelect(null, item)}
            onChange={(update) => onChange((style) => changeLayerStyle(style, null, update))}
          />
        </details>
        {tree.layers.map(({ key, layer, preview }, index) => (
          <LayerSection
            key={key}
            group={tree.group}
            layer={layer}
            preview={preview}
            selected={selection.layer === key ? selection.item : null}
            autoOpen={key === tree.added}
            drag={tree.getDrag(key, index)}
            onSelect={(level) => onSelect(key, level)}
            onChange={(update) => onChange((style) => changeLayerStyle(style, key, update))}
            onDelete={() => void tree.remove(key, layer.rules)}
          />
        ))}
      </div>
      <footer>
        <UiButton icon={IconAdd} onClick={tree.add}>
          {tr.add}
        </UiButton>
      </footer>
      {tree.dialogElement}
    </nav>
  );
}
