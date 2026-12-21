import { Theme, ViewDialog } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useTranslation } from "./translation";

import Styles from "./RestartDialog.module.css";

const $ = Theme.classNames;

export interface RestartDialogProps {
  className?: string;
  onRandomGame(): void;
  onNewGame(): void;
  onCancel(): void;
}

export function RestartDialog({
  className,
  onRandomGame,
  onNewGame,
  onCancel,
}: RestartDialogProps) {
  const tr = useTranslation();
  return (
    <ViewDialog
      className={$.join(className, Styles.restartDialog)}
      title={tr.title}
      buttonCancel={{ children: tr.cancel, onClick: onCancel }}
    >
      <UiButton onClick={onRandomGame}>{tr.randomGame}</UiButton>
      <p>{tr.randomGameHint}</p>
      <UiButton onClick={onNewGame}>{tr.newGame}</UiButton>
      <p>{tr.newGameHint}</p>
    </ViewDialog>
  );
}
