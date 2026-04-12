import { ActivePiece } from "./pieces";
import { collides } from "./collision";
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
        if (!collides(grid, piece.shape, piece.row, piece.col - 1)) {
          piece.col--;
        }
        break;

      case "ArrowRight":
        if (!collides(grid, piece.shape, piece.row, piece.col + 1)) {
          piece.col++;
        }
        break;

      case "ArrowDown":
        if (!collides(grid, piece.shape, piece.row + 1, piece.col)) {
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
