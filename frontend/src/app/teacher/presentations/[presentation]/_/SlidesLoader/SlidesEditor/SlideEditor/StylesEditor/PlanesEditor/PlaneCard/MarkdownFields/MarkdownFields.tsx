import { Theme, ViewTab, ViewTabs } from "@tolokoban/ui";

import { CodeEditor } from "@/components/CodeEditor";
import { CssEditor } from "@/components/CssEditor";
import { MAX_PAGE_CSS_LENGTH, MAX_PLANE_MARKDOWN_LENGTH, SlidePlane } from "@/components/ViewSlide";

import { setPlaneAttribute } from "../../planes";
import { useTranslation } from "./translation";

import Styles from "./MarkdownFields.module.css";

const $ = Theme.classNames;

export interface MarkdownFieldsProps {
  className?: string;
  value: SlidePlane;
  onChange(this: void, update: (plane: SlidePlane) => SlidePlane): void;
}

/** The markdown of a plane (tab "Content") and the CSS of its element (tab "Style"). */
export function MarkdownFields({ className, value, onChange }: MarkdownFieldsProps) {
  const tr = useTranslation();
  const set = (key: "markdown" | "css", text: string) =>
    onChange((plane) => setPlaneAttribute(plane, key, text === "" ? undefined : text));

  return (
    <ViewTabs className={$.join(className, Styles.markdownFields)} color="neutral-9">
      <ViewTab key="content" label={tr.content}>
        <CodeEditor
          value={value.markdown ?? ""}
          onChange={(text) => set("markdown", text.slice(0, MAX_PLANE_MARKDOWN_LENGTH))}
        />
      </ViewTab>
      <ViewTab key="style" label={tr.style}>
        <CssEditor
          value={value.css ?? ""}
          onChange={(text) => set("css", text)}
          maxLength={MAX_PAGE_CSS_LENGTH}
        />
      </ViewTab>
    </ViewTabs>
  );
}
