import { Theme } from "@tolokoban/ui";
import React from "react";

import { HeadingLevel, SlideStyle } from "@/components/ViewSlide";

import { HeadingEditor } from "./HeadingEditor";
import { HeadingList } from "./HeadingList";

import Styles from "./StylesEditor.module.css";

const $ = Theme.classNames;

export interface StylesEditorProps {
  className?: string;
  /** Styles of the whole presentation. */
  value: SlideStyle;
  onChange(this: void, update: (style: SlideStyle) => SlideStyle): void;
}

/**
 * Edition of the styles of the whole presentation: the types of styles on the left
 * (for now, the titles), and the details of the selected one on the right.
 */
export function StylesEditor({ className, value, onChange }: StylesEditorProps) {
  const [level, setLevel] = React.useState<HeadingLevel>(1);

  return (
    <div className={$.join(className, Styles.stylesEditor)}>
      <HeadingList value={value} selected={level} onSelect={setLevel} />
      <HeadingEditor level={level} value={value} onChange={onChange} />
    </div>
  );
}
