import { COLS, ROWS, type Board } from "./board";
import type { ActivePiece } from "./pieces";

export function collides(board: Board, piece: ActivePiece): boolean {
  // Check each cell in the piece's shape
  for (let r = 0; r < piece.shape.length; r++) {
    for (let c = 0; c < piece.shape[r].length; c++) {
      if (piece.shape[r][c] === 0) continue; // Skip empty cells

      const cellRow = piece.row + r;
      const cellCol = piece.col + c;

      // Collision with board bounds (left, right, bottom)
      if (cellCol < 0 || cellCol >= COLS || cellRow >= ROWS) return true;

      // Collision with existing pieces
      if (cellRow >= 0 && board.grid[cellRow][cellCol] !== 0) return true;
    }
  }
  return false;
}
