import type { Shape } from "./pieces";
import type { Grid } from "./board";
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
  grid: Grid,
  shape: Shape,
  row: number,
  col: number,
): { shape: Shape; col: number } | null {
  const rotated = rotateShape(shape);

  // Try the rotation with each kick offset
  for (const offset of KICKS) {
    if (!collides(grid, rotated, row, col + offset)) {
      return { shape: rotated, col: col + offset };
    }
  }

  // No kick worked — the rotation is not possible
  return null;
}
