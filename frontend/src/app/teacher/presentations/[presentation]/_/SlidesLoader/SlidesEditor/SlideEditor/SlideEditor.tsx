import { Theme, ViewTab, ViewTabs } from "@tolokoban/ui";

import { ActivityPicker } from "@/components/ActivitiesList";
import { SlideStyle } from "@/components/ViewSlide";

import { EditorSlide } from "../slides";
import { MarkdownEditor } from "./MarkdownEditor";
import { MarkdownHelp } from "./MarkdownHelp";
import { StylesEditor } from "./StylesEditor";
import { TabPanels } from "./TabPanels";
import { useTranslation } from "./translation";

import Styles from "./SlideEditor.module.css";

const $ = Theme.classNames;

export interface SlideEditorProps {
  className?: string;
  presentationId: number;
  /** The selected slide, or `null` if there is none. */
  slide: EditorSlide | null;
  onChange(this: void, key: number, update: (slide: EditorSlide) => Partial<EditorSlide>): void;
  /** To fill with the texts displayed during the upload of the images. */
  placeholders: Set<string>;
  /** IDs of the images used by the slides (even the ones that are not saved yet). */
  usedImages: ReadonlySet<number>;
  /** Save the slides now. It never rejects. */
  onSaveNow(this: void): Promise<void>;
  /** Styles of the whole presentation. */
  slideStyle: SlideStyle;
  /** All the tags of the slides, sorted (see `StylesEditor`). */
  tags: string[];
  onSlideStyleChange(this: void, update: (style: SlideStyle) => SlideStyle): void;
}

/**
 * Edition of the selected slide: the markdown, the styles of the whole presentation
 * and the online help in three tabs, or the choice of the activity.
 */
export function SlideEditor({
  className,
  presentationId,
  slide,
  onChange,
  placeholders,
  usedImages,
  onSaveNow,
  slideStyle,
  tags,
  onSlideStyleChange,
}: SlideEditorProps) {
  const tr = useTranslation();
  if (!slide) return <p className={$.join(className, Styles.empty)}>{tr.empty}</p>;

  if (slide.activity !== null) {
    return (
      <div className={$.join(className, Styles.activity)}>
        <ActivityPicker
          key={slide.key}
          value={slide.activity}
          onChange={(activity) => onChange(slide.key, () => ({ activity }))}
        />
      </div>
    );
  }

  const panels = {
    slide: (
      <MarkdownEditor
        presentationId={presentationId}
        slideKey={slide.key}
        value={slide.markdown ?? ""}
        onChange={(key, update) =>
          onChange(key, ({ markdown }) => ({ markdown: update(markdown ?? "") }))
        }
        placeholders={placeholders}
        usedImages={usedImages}
        onSaveNow={onSaveNow}
      />
    ),
    styles: <StylesEditor value={slideStyle} tags={tags} onChange={onSlideStyleChange} />,
    help: <MarkdownHelp />,
  };
  return (
    <ViewTabs className={$.join(className, Styles.tabs)} color="primary-3">
      <ViewTab key="slide" label={tr.slide}>
        <TabPanels panels={panels} active="slide" />
      </ViewTab>
      <ViewTab key="styles" label={tr.styles}>
        <TabPanels panels={panels} active="styles" />
      </ViewTab>
      <ViewTab key="help" label={tr.help}>
        <TabPanels panels={panels} active="help" />
      </ViewTab>
    </ViewTabs>
  );
}
