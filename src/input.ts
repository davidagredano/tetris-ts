import type { Board } from "./board";
import { ActivePiece } from "./pieces";
import { tryMove } from "./movement";
import { tryRotate } from "./rotation";

export function setupInput(
  getState: () => { board: Board; piece: ActivePiece },
  onUpdate: () => void,
): void {
  document.addEventListener("keydown", (e) => {
    const { board, piece } = getState();

    switch (e.key) {
      case "ArrowLeft":
        tryMove(board, piece, "left");
        break;

      case "ArrowRight":
        tryMove(board, piece, "right");
        break;

      case "ArrowDown":
        tryMove(board, piece, "down");
        break;

      case "ArrowUp":
      case "z":
      case "Z":
        tryRotate(board, piece);
        break;
    }

    onUpdate();
  });
}
