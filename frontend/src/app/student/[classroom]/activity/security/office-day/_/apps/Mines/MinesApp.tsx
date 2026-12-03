import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../translation";
import { useMines } from "./hooks";
import { MinesCell } from "./MinesCell";

import App from "../app.module.css";
import Styles from "./MinesApp.module.css";

const $ = Theme.classNames;

export interface MinesAppProps {
  className?: string;
}

/**
 * The minesweeper, to wait for the next task: a 24 × 24 grid with 99 mines.
 * Click to reveal, right click (or the flag mode, for touch screens) to put a flag.
 */
export function MinesApp({ className }: MinesAppProps) {
  const tr = useTranslation();
  const m = useMines();
  const status =
    m.game.status === "won" ? tr.minesWon : m.game.status === "lost" ? tr.minesLost : "";

  return (
    <div className={$.join(className, App.app, Styles.minesApp)}>
      <div className={App.toolbar}>
        <strong className={Styles.counter}>💣 {m.minesLeft}</strong>
        <button type="button" onClick={m.newGame}>
          {tr.minesNew}
        </button>
        <button
          type="button"
          className={$.join(m.flagMode && Styles.active)}
          onClick={m.toggleFlagMode}
        >
          🚩 {tr.minesFlagMode}
        </button>
        <span className={Styles.status}>{status}</span>
      </div>
      <div className={Styles.grid} style={{ gridTemplateColumns: `repeat(${m.game.size}, 1fr)` }}>
        {m.game.cells.map((cell, index) => (
          <MinesCell
            key={index}
            cell={cell}
            exploded={m.game.exploded === index}
            onReveal={() => m.reveal(index)}
            onFlag={(event) => m.flag(event, index)}
          />
        ))}
      </div>
      <small className={Styles.help}>{tr.minesHelp}</small>
    </div>
  );
}
