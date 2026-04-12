import type { Board } from "./board";
import type { ActivePiece } from "./pieces";
import { collides } from "./collision";

export type MoveDirection = "down" | "left" | "right";

const MOVE_OFFSETS: Record<MoveDirection, { row: number; col: number }> = {
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
};

export function tryMove(
  board: Board,
  piece: ActivePiece,
  direction: MoveDirection,
): boolean {
  const offset = MOVE_OFFSETS[direction];
  const nextRow = piece.row + offset.row;
  const nextCol = piece.col + offset.col;

  if (
    collides(board, {
      ...piece,
      row: nextRow,
      col: nextCol,
    })
  ) {
    return false;
  }

  piece.row = nextRow;
  piece.col = nextCol;
  return true;
}
