import React from "react";

import { createGame, minesLeft, revealCell, toggleFlag } from "./mines";

/**
 * @returns The state of the minesweeper and its handlers. A new random game starts each time the
 * window is opened (the mines are placed at the first click), or with "New game".
 */
export function useMines() {
  const [game, setGame] = React.useState(() => createGame());
  const [flagMode, setFlagMode] = React.useState(false);
  return {
    game,
    minesLeft: minesLeft(game),
    flagMode,
    toggleFlagMode: () => setFlagMode(!flagMode),
    newGame: () => setGame(createGame()),
    reveal: (index: number) =>
      setGame((current) => (flagMode ? toggleFlag(current, index) : revealCell(current, index))),
    flag(event: React.MouseEvent, index: number) {
      event.preventDefault();
      setGame((current) => toggleFlag(current, index));
    },
  };
}
