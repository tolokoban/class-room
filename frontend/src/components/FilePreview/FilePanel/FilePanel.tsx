import { IconCopy, IconExport, Theme, ViewSpinner } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import { useHumanSize } from "@/components/HumanSize";
import { UiButton } from "@/components/UiButton";
import { ClassroomReader } from "@/service/calls/file";
import { TreeFile } from "@/utils/library";

import { useFilePanel } from "./hooks";
import { MediaPreview } from "./MediaPreview";
import { TextPreview } from "./TextPreview";
import { useTranslation } from "./translation";

import Styles from "./FilePanel.module.css";

const $ = Theme.classNames;

export interface FilePanelProps {
  className?: string;
  file: TreeFile;
  reader?: ClassroomReader;
}

/**
 * A selected file: a header with its name and the buttons to download it
 * (and to copy it for a text), then its preview when its type allows it.
 */
export function FilePanel({ className, file, reader }: FilePanelProps) {
  const tr = useTranslation();
  const formatSize = useHumanSize();
  const panel = useFilePanel(file, reader);

  return (
    <section className={$.join(className, Styles.filePanel)}>
      <header>
        <FileIcon kind={panel.kind} />
        <strong>{file.name}</strong>
        <small>{formatSize(file.size)}</small>
        <div>
          {panel.text !== undefined && (
            <UiButton variant="text" icon={IconCopy} onClick={panel.copy}>
              {tr.copy}
            </UiButton>
          )}
          <UiButton icon={IconExport} onClick={panel.download}>
            {tr.download}
          </UiButton>
        </div>
      </header>
      <div>
        {panel.loading && <ViewSpinner />}
        {panel.error && <p className={Styles.error}>{tr.loadError}</p>}
        {panel.text !== undefined && (
          <TextPreview file={file} kind={panel.kind} text={panel.text} />
        )}
        {panel.media && <MediaPreview kind={panel.kind} url={panel.url} name={file.name} />}
        {panel.downloadOnly && <p>{tr.downloadOnly$(formatSize(file.size))}</p>}
      </div>
    </section>
  );
}
