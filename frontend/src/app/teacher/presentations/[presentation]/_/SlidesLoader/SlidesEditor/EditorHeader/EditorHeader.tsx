import { IconBack, Theme, ViewButton } from "@tolokoban/ui";

import { makeGoto } from "@/app/routes";

import { SaveState } from "../saver";
import { useTranslation } from "./translation";

import Styles from "./EditorHeader.module.css";

const $ = Theme.classNames;

export interface EditorHeaderProps {
  className?: string;
  /** Name of the presentation. */
  name: string;
  saveState: SaveState;
  /** Save again immediately, after an error. */
  onRetry(this: void): void;
  /** Load the slides changed in another tab. */
  onReload(this: void): void;
}

/** Name of the presentation, and state of the automatic save. */
export function EditorHeader({ className, name, saveState, onRetry, onReload }: EditorHeaderProps) {
  const tr = useTranslation();

  return (
    <header className={$.join(className, Styles.editorHeader)}>
      <ViewButton variant="text" icon={IconBack} onClick={makeGoto("/teacher/presentations")}>
        {tr.back}
      </ViewButton>
      <h1>{name}</h1>
      <div data-state={saveState} role="status">
        {tr[saveState]}
      </div>
      {saveState === "error" && <ViewButton onClick={onRetry}>{tr.retry}</ViewButton>}
      {saveState === "conflict" && <ViewButton onClick={onReload}>{tr.reload}</ViewButton>}
    </header>
  );
}
