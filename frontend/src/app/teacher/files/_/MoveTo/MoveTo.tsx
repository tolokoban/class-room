import { IconMove, Theme, ViewCombo } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { Library } from "../../hooks";
import { ROOT, useMoveTo } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./MoveTo.module.css";

const $ = Theme.classNames;

export interface MoveToProps {
  className?: string;
  library: Library;
  /** What is moved. */
  item: { type: "folder"; id: number } | { type: "file"; id: number };
}

/**
 * Move a folder or a file to another folder (or a folder to the root).
 * If the move changes who can see it, the teacher must confirm it.
 */
export function MoveTo({ className, library, item }: MoveToProps) {
  const tr = useTranslation();
  const move = useMoveTo(library, item);

  return (
    <div className={$.join(className, Styles.moveTo)}>
      <ViewCombo label={tr.label} value={move.target} onChange={move.setTarget}>
        {[
          ...(item.type === "folder" ? [<div key={ROOT}>{tr.root}</div>] : []),
          ...move.targets.map((target) => <div key={String(target.id)}>{target.label}</div>),
        ]}
      </ViewCombo>
      <UiButton icon={IconMove} enabled={move.canMove} waiting={move.pending} onClick={move.move}>
        {tr.move}
      </UiButton>
    </div>
  );
}
