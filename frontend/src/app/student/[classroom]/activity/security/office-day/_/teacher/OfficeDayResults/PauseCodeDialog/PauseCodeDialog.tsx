import { Theme, ViewButton, ViewPanel } from "@tolokoban/ui";

import { useTranslation } from "../translation";

import Styles from "./PauseCodeDialog.module.css";

const $ = Theme.classNames;

export interface PauseCodeDialogProps {
  className?: string;
  nickname: string;
  code: string;
  onClose(): void;
}

/**
 * The pause code to give to a student, in big.
 */
export function PauseCodeDialog({ className, nickname, code, onClose }: PauseCodeDialogProps) {
  const tr = useTranslation();

  return (
    <ViewPanel className={$.join(className, Styles.pauseCodeDialog)} color="neutral-9">
      <header>{tr.pauseCodeTitle$(nickname)}</header>
      <strong>{code}</strong>
      <p>{tr.pauseCodeHint}</p>
      <footer>
        <ViewButton onClick={onClose}>{tr.close}</ViewButton>
      </footer>
    </ViewPanel>
  );
}
