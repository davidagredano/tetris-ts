import { ActivePiece } from "./pieces";
import { canMove } from "./movement";
import { tryRotate } from "./rotation";
import type { Grid } from "./board";

export function setupInput(
  getState: () => { piece: ActivePiece; grid: Grid },
  onUpdate: () => void,
): void {
  document.addEventListener("keydown", (e) => {
    const { piece, grid } = getState();

    switch (e.key) {
      case "ArrowLeft":
        if (canMove(grid, piece.shape, piece.row, piece.col, "left")) {
          piece.col--;
        }
        break;

      case "ArrowRight":
        if (canMove(grid, piece.shape, piece.row, piece.col, "right")) {
          piece.col++;
        }
        break;

      case "ArrowDown":
        if (canMove(grid, piece.shape, piece.row, piece.col, "down")) {
          piece.row++;
        }
        break;

      case "ArrowUp":
      case "z":
      case "Z":
        const result = tryRotate(grid, piece.shape, piece.row, piece.col);
        if (result) {
          piece.shape = result.shape;
          piece.col = result.col;
        }
        break;
    }

    onUpdate();
  });
}
