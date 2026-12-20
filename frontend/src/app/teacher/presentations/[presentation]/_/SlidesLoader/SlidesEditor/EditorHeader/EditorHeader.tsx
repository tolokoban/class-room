import { IconBack, Theme, ViewButton } from "@tolokoban/ui";

import type { HelpPageId } from "@/app/help/_/pages";
import { makeGoto } from "@/app/routes";
import { HelpButton } from "@/components/HelpButton";

import { SaveState } from "../saver";
import { BroadcastButton } from "./BroadcastButton";
import { useTranslation } from "./translation";

import Styles from "./EditorHeader.module.css";

const $ = Theme.classNames;

export interface EditorHeaderProps {
  className?: string;
  presentationId: number;
  /** Name of the presentation. */
  name: string;
  /** The page of the help about what is displayed (see `HelpButton`). */
  helpPage: HelpPageId;
  saveState: SaveState;
  /** Save again immediately, after an error. */
  onRetry(this: void): void;
  /** Load the slides changed in another tab. */
  onReload(this: void): void;
}

/**
 * Help, name of the presentation, state of the automatic save, and broadcast to the students.
 */
export function EditorHeader({
  className,
  presentationId,
  name,
  helpPage,
  saveState,
  onRetry,
  onReload,
}: EditorHeaderProps) {
  const tr = useTranslation();

  return (
    <header className={$.join(className, Styles.editorHeader)}>
      <HelpButton page={helpPage} />
      <ViewButton variant="text" icon={IconBack} onClick={makeGoto("/teacher/presentations")}>
        {tr.back}
      </ViewButton>
      <h1>{name}</h1>
      <div data-state={saveState} role="status">
        {tr[saveState]}
      </div>
      <BroadcastButton presentationId={presentationId} />
      {saveState === "error" && <ViewButton onClick={onRetry}>{tr.retry}</ViewButton>}
      {saveState === "conflict" && <ViewButton onClick={onReload}>{tr.reload}</ViewButton>}
    </header>
  );
}
