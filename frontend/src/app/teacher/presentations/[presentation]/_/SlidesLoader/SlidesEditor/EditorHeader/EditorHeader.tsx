import { IconBack, Theme } from "@tolokoban/ui";

import type { HelpPageId } from "@/app/help/_/pages";
import { makeGoto } from "@/app/routes";
import { HelpButton } from "@/components/HelpButton";
import { UiButton } from "@/components/UiButton";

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
      <UiButton variant="text" icon={IconBack} onClick={makeGoto("/teacher/presentations")}>
        {tr.back}
      </UiButton>
      <h1>{name}</h1>
      <div data-state={saveState} role="status">
        {tr[saveState]}
      </div>
      <BroadcastButton presentationId={presentationId} />
      {saveState === "error" && <UiButton onClick={onRetry}>{tr.retry}</UiButton>}
      {saveState === "conflict" && <UiButton onClick={onReload}>{tr.reload}</UiButton>}
    </header>
  );
}
