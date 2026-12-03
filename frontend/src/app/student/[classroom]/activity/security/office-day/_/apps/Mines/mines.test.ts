import { describe, expect, it } from "vitest";

import { createGame, minesLeft, neighbors, placeMines, revealCell, toggleFlag } from "./mines";

/** A predictable "random" generator. */
function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

describe("office-day/mines", () => {
  it("should create a 24 × 24 grid with 99 mines", () => {
    const game = createGame();
    expect(game.cells).toHaveLength(576);
    const cells = placeMines(game, 0, seeded(1));
    expect(cells.filter((cell) => cell.mine)).toHaveLength(99);
  });
  it("should never put a mine on the first click nor around it", () => {
    for (let seed = 1; seed < 20; seed++) {
      const game = revealCell(createGame(), 300, seeded(seed));
      expect(game.status).not.toBe("lost");
      for (const index of [300, ...neighbors(24, 300)]) expect(game.cells[index].mine).toBe(false);
    }
  });
  it("should give different grids", () => {
    const a = placeMines(createGame(), 0, seeded(1)).map((cell) => cell.mine);
    const b = placeMines(createGame(), 0, seeded(2)).map((cell) => cell.mine);
    expect(a).not.toEqual(b);
  });
  it("should count the mines around", () => {
    expect(neighbors(24, 0)).toHaveLength(3);
    expect(neighbors(24, 25)).toHaveLength(8);
    const cells = placeMines(createGame(), 0, seeded(3));
    cells.forEach((cell, index) => {
      expect(cell.adjacent).toBe(neighbors(24, index).filter((other) => cells[other].mine).length);
    });
  });
  it("should open an area from a cell without mines around", () => {
    const game = revealCell(createGame(), 0, seeded(4));
    expect(game.cells.filter((cell) => cell.revealed).length).toBeGreaterThan(1);
  });
  it("should lose on a mine, and win when every safe cell is revealed", () => {
    let game = revealCell(createGame(4, 2), 0, seeded(5));
    const mine = game.cells.findIndex((cell) => cell.mine);
    expect(revealCell(game, mine).status).toBe("lost");
    game.cells.forEach((cell, index) => {
      if (!cell.mine) game = revealCell(game, index);
    });
    expect(game.status).toBe("won");
  });
  it("should put and remove flags, which protect the cells", () => {
    let game = revealCell(createGame(), 0, seeded(6));
    const hidden = game.cells.findIndex((cell) => !cell.revealed);
    game = toggleFlag(game, hidden);
    expect(minesLeft(game)).toBe(98);
    expect(revealCell(game, hidden)).toBe(game);
    expect(minesLeft(toggleFlag(game, hidden))).toBe(99);
  });
});
