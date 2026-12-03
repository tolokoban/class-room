import { Theme } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import { HumanSize } from "@/components/HumanSize";
import { useRuntime } from "../../../../context";
import type { FileDef } from "../../../../types";
import { iconKind } from "../../../fileKind";

import Styles from "./Attachments.module.css";

const $ = Theme.classNames;

export interface AttachmentsProps {
  className?: string;
  mail: string;
  files: FileDef[];
}

/**
 * The attachments of an email: click to open (they are copied to the Downloads folder).
 */
export function Attachments({ className, mail, files }: AttachmentsProps) {
  const runtime = useRuntime();

  return (
    <div className={$.join(className, Styles.attachments)}>
      {files.map((file) => (
        <button key={file.name} type="button" onClick={() => runtime.openAttachment(mail, file)}>
          <FileIcon kind={iconKind(file.kind)} />
          <span>{file.name}</span>
          <small>
            <HumanSize bytes={file.size} />
          </small>
        </button>
      ))}
    </div>
  );
}
