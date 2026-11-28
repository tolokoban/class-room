import { Theme, ViewTab, ViewTabs } from "@tolokoban/ui";

import { Md } from "@/components/Md";
import { useHumanSize } from "@/components/HumanSize";
import { FileKind, getCodeLanguage, TEXT_HIGHLIGHT_MAX_SIZE, TreeFile } from "@/utils/library";

import { CodeView } from "./CodeView";
import { useTextPreviewTab } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./TextPreview.module.css";

const $ = Theme.classNames;

export interface TextPreviewProps {
  className?: string;
  file: TreeFile;
  /** "markdown", "code" or "text". */
  kind: FileKind;
  text: string;
}

/**
 * Content of a text file: highlighted source code, Markdown with two tabs ("Source" and "Preview"),
 * or plain text. Above `TEXT_HIGHLIGHT_MAX_SIZE`, it is always displayed as plain text.
 */
export function TextPreview({ className, file, kind, text }: TextPreviewProps) {
  const tr = useTranslation();
  const formatSize = useHumanSize();
  const [tab, setTab] = useTextPreviewTab();
  const tooLarge = file.size >= TEXT_HIGHLIGHT_MAX_SIZE && kind !== "text";

  return (
    <div className={$.join(className, Styles.textPreview)}>
      {tooLarge && (
        <p className={Styles.notice}>{tr.tooLarge$(formatSize(TEXT_HIGHLIGHT_MAX_SIZE))}</p>
      )}
      {!tooLarge && kind === "markdown" ? (
        <ViewTabs value={tab} onChange={setTab}>
          <ViewTab key="source" label={tr.source}>
            <CodeView language="markdown">{text}</CodeView>
          </ViewTab>
          <ViewTab key="preview" label={tr.preview}>
            <Md value={text} />
          </ViewTab>
        </ViewTabs>
      ) : (
        <CodeView language={tooLarge ? undefined : getCodeLanguage(file.name)}>{text}</CodeView>
      )}
    </div>
  );
}
