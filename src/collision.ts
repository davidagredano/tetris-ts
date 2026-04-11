import { COLS, ROWS, type Grid } from "./board";
import type { Shape } from "./pieces";

export function collides(
  grid: Grid,
  shape: Shape,
  row: number,
  col: number,
): boolean {
  // Check each cell in the piece's shape
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c] === 0) continue; // Skip empty cells

      const cellRow = row + r;
      const cellCol = col + c;

      // Collision with board bounds (left, right, bottom)
      if (cellCol < 0 || cellCol >= COLS || cellRow >= ROWS) return true;

      // Collision with existing pieces
      if (cellRow >= 0 && grid[cellRow][cellCol] !== 0) return true;
    }
  }
  return false;
}
