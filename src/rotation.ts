import type { ActivePiece, Shape } from "./pieces";
import type { Board } from "./board";
import { collides } from "./collision";

// Rotate 90° clockwise
// Transpose the matrix and then reverse each row
export function rotateShape(shape: Shape): Shape {
  return shape[0].map((_, col) => shape.map((row) => row[col]).reverse());
}

// Wall kick offsets to test when there is a collision
// First without displacement, then left/right, then further away
const KICKS = [0, -1, 1, -2, 2];

export function tryRotate(
  board: Board,
  piece: ActivePiece,
): boolean {
  const rotated = rotateShape(piece.shape);

  // Try the rotation with each kick offset
  for (const offset of KICKS) {
    const nextCol = piece.col + offset;

    if (
      !collides(board, {
        ...piece,
        shape: rotated,
        col: nextCol,
      })
    ) {
      piece.shape = rotated;
      piece.col = nextCol;
      return true;
    }
  }

  // No kick worked — the rotation is not possible
  return false;
}
