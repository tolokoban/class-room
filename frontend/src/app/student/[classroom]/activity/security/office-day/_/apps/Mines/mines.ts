/** Size of the grid (cells per side). */
export const GRID_SIZE = 24;

/** Number of mines: about 17% of the cells, like the "expert" level. */
export const MINE_COUNT = 99;

export interface MinesCellState {
  mine: boolean;
  /** Number of mines around (0 to 8). */
  adjacent: number;
  revealed: boolean;
  flagged: boolean;
}

export type MinesStatus = "ready" | "playing" | "won" | "lost";

export interface MinesGame {
  size: number;
  mineCount: number;
  cells: MinesCellState[];
  status: MinesStatus;
  /** Index of the mine that exploded, if lost. */
  exploded?: number;
}

/**
 * @returns A new game. The mines are only placed at the first click (see `revealCell()`),
 * so that the first click is never on a mine.
 */
export function createGame(size = GRID_SIZE, mineCount = MINE_COUNT): MinesGame {
  return {
    size,
    mineCount,
    status: "ready",
    cells: Array.from({ length: size * size }, () => ({
      mine: false,
      adjacent: 0,
      revealed: false,
      flagged: false,
    })),
  };
}

/** @returns The indexes of the (up to 8) cells around `index`. */
export function neighbors(size: number, index: number): number[] {
  const row = Math.floor(index / size);
  const col = index % size;
  const result: number[] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const r = row + dr;
      const c = col + dc;
      if ((dr !== 0 || dc !== 0) && r >= 0 && r < size && c >= 0 && c < size)
        result.push(r * size + c);
    }
  }
  return result;
}

/**
 * Place the mines at random, never on `safe` nor around it (the first click opens an area).
 * @returns The new cells.
 */
export function placeMines(
  game: MinesGame,
  safe: number,
  random: () => number = Math.random,
): MinesCellState[] {
  const forbidden = new Set([safe, ...neighbors(game.size, safe)]);
  const candidates = game.cells.map((_, index) => index).filter((index) => !forbidden.has(index));
  // Partial Fisher-Yates shuffle: the first `mineCount` candidates get a mine.
  const count = Math.min(game.mineCount, candidates.length);
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(random() * (candidates.length - i));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  const mines = new Set(candidates.slice(0, count));
  return game.cells.map((cell, index) => ({
    ...cell,
    mine: mines.has(index),
    adjacent: neighbors(game.size, index).filter((other) => mines.has(other)).length,
  }));
}

/**
 * Reveal a cell: a mine loses the game, a cell without mines around reveals its neighbors
 * (flood fill), and revealing every cell without a mine wins.
 * @returns The new game (the same object if nothing changed).
 */
export function revealCell(
  game: MinesGame,
  index: number,
  random: () => number = Math.random,
): MinesGame {
  if (game.status === "won" || game.status === "lost") return game;

  const start = game.cells[index];
  if (!start || start.revealed || start.flagged) return game;

  const cells =
    game.status === "ready"
      ? placeMines(game, index, random)
      : game.cells.map((cell) => ({ ...cell }));
  if (cells[index].mine) {
    return {
      ...game,
      status: "lost",
      exploded: index,
      cells: cells.map((cell) => (cell.mine ? { ...cell, revealed: true } : cell)),
    };
  }
  const queue = [index];
  while (queue.length > 0) {
    const current = queue.pop() ?? 0;
    const cell = cells[current];
    if (cell.revealed || cell.flagged) continue;

    cell.revealed = true;
    if (cell.adjacent === 0) queue.push(...neighbors(game.size, current));
  }
  const won = cells.every((cell) => cell.mine || cell.revealed);
  return { ...game, cells, status: won ? "won" : "playing" };
}

/** @returns The game with a flag put on (or removed from) a hidden cell. */
export function toggleFlag(game: MinesGame, index: number): MinesGame {
  if (game.status === "won" || game.status === "lost") return game;

  const cell = game.cells[index];
  if (!cell || cell.revealed) return game;

  const cells = [...game.cells];
  cells[index] = { ...cell, flagged: !cell.flagged };
  return { ...game, cells };
}

/** @returns The number of mines minus the number of flags (can be negative). */
export function minesLeft(game: MinesGame): number {
  return game.mineCount - game.cells.filter((cell) => cell.flagged).length;
}
