import type { Grid } from "./board";
import type { Shape } from "./pieces";
import { collides } from "./collision";

export type MoveDirection = "down" | "left" | "right";

const MOVE_OFFSETS: Record<MoveDirection, { row: number; col: number }> = {
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
};

export function canMove(
  grid: Grid,
  shape: Shape,
  row: number,
  col: number,
  direction: MoveDirection,
): boolean {
  const offset = MOVE_OFFSETS[direction];

  return !collides(grid, shape, row + offset.row, col + offset.col);
}
