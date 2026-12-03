import { Theme } from "@tolokoban/ui";
import type React from "react";

import type { MinesCellState } from "../mines";

import Styles from "./MinesCell.module.css";

const $ = Theme.classNames;

export interface MinesCellProps {
  className?: string;
  cell: MinesCellState;
  /** Is it the mine that exploded? */
  exploded: boolean;
  onReveal(): void;
  onFlag(event: React.MouseEvent): void;
}

/**
 * A cell of the minesweeper: hidden, flagged, or revealed (a mine, or the number of mines around).
 */
export function MinesCell({ className, cell, exploded, onReveal, onFlag }: MinesCellProps) {
  const content = cell.revealed
    ? cell.mine
      ? "💣"
      : cell.adjacent || ""
    : cell.flagged
      ? "🚩"
      : "";

  return (
    <button
      type="button"
      tabIndex={-1}
      className={$.join(
        className,
        Styles.minesCell,
        cell.revealed && Styles.revealed,
        exploded && Styles.exploded,
        cell.revealed && !cell.mine && Styles[`n${cell.adjacent}`],
      )}
      onClick={onReveal}
      onContextMenu={onFlag}
    >
      {content}
    </button>
  );
}
