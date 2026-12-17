import { Theme, ViewTab, ViewTabs } from "@tolokoban/ui";

import { ActivityPicker } from "@/components/ActivitiesList";

import { EditorSlide } from "../slides";
import { MarkdownEditor } from "./MarkdownEditor";
import { MarkdownHelp } from "./MarkdownHelp";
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
}

/**
 * Edition of the selected slide: the markdown and its online help in two tabs,
 * or the choice of the activity.
 */
export function SlideEditor({
  className,
  presentationId,
  slide,
  onChange,
  placeholders,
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
      />
    ),
    help: <MarkdownHelp />,
  };
  return (
    <ViewTabs className={$.join(className, Styles.tabs)} color="primary-3">
      <ViewTab key="slide" label={tr.slide}>
        <TabPanels panels={panels} active="slide" />
      </ViewTab>
      <ViewTab key="help" label={tr.help}>
        <TabPanels panels={panels} active="help" />
      </ViewTab>
    </ViewTabs>
  );
}
