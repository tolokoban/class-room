import { IconAdd, Theme, ViewButton } from "@tolokoban/ui";

import { SlideStyle } from "@/components/ViewSlide";

import { EditedLayer, StyleItem } from "../layers";
import { HeadingList } from "./HeadingList";
import { useStyleTree } from "./hooks";
import { LayerSection } from "./LayerSection";
import { PageItem } from "./PageItem";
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
 * Collapsible sections of the styles: the default one, always first, then the layers, that can
 * be reordered with drag & drop, deleted, and added with the button at the bottom.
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
          <HeadingList
            name={`${tree.group}-default`}
            value={value}
            selected={selection.layer === null ? selection.item : null}
            onSelect={(level) => onSelect(null, level)}
          />
          <PageItem
            selected={selection.layer === null && selection.item === "page"}
            onSelect={() => onSelect(null, "page")}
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
            onDelete={() => void tree.remove(key, layer.rules)}
          />
        ))}
      </div>
      <footer>
        <ViewButton icon={IconAdd} onClick={tree.add}>
          {tr.add}
        </ViewButton>
      </footer>
      {tree.dialogElement}
    </nav>
  );
}
