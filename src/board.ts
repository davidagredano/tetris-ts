import type { ActivePiece } from "./pieces";

export const COLS = 10;
export const ROWS = 20;
export const CELL_SIZE = 32;

export type Grid = number[][];

export class Board {
  grid: Grid;

  constructor() {
    this.grid = this.empty();
  }

  private empty(): Grid {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  }

  reset(): void {
    this.grid = this.empty();
  }

  setCell(row: number, col: number, value: number): void {
    this.grid[row][col] = value;
  }

  lockPiece(piece: ActivePiece): void {
    piece.shape.forEach((rowArr, r) => {
      rowArr.forEach((cell, c) => {
        if (cell !== 0) {
          this.grid[piece.row + r][piece.col + c] = piece.colorId;
        }
      });
    });
  }

  // Removes completed lines and returns how many were cleared
  clearLines(): number {
    const before = this.grid.length;

    // Filter out the rows that are NOT complete
    this.grid = this.grid.filter((row) => row.some((cell) => cell === 0));

    // Add empty rows at the top to maintain ROWS rows
    const cleared = before - this.grid.length;
    const emptyRows = Array.from({ length: cleared }, () =>
      Array(COLS).fill(0),
    );
    this.grid = [...emptyRows, ...this.grid];

    return cleared;
  }
}
