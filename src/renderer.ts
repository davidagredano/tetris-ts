import { Board, COLS, ROWS, CELL_SIZE } from "./board";
import type { ActivePiece } from "./pieces";

const COLORS: Record<number, string> = {
  0: "#111",
  1: "#06b6d4", // I — cyan
  2: "#eab308", // O — yellow
  3: "#a855f7", // T — purple
  4: "#22c55e", // S — green
  5: "#ef4444", // Z — red
  6: "#3b82f6", // J — blue
  7: "#f97316", // L — orange
};

const PREVIEW_COLS = 4;
const PREVIEW_ROWS = 4;
const PREVIEW_CELL_SIZE = 30;

export class Renderer {
  private gameCtx: CanvasRenderingContext2D;
  private previewCtx: CanvasRenderingContext2D;

  constructor(gameCanvas: HTMLCanvasElement, previewCanvas: HTMLCanvasElement) {
    this.gameCtx = gameCanvas.getContext("2d")!;
    gameCanvas.width = COLS * CELL_SIZE;
    gameCanvas.height = ROWS * CELL_SIZE;

    this.previewCtx = previewCanvas.getContext("2d")!;
    previewCanvas.width = PREVIEW_COLS * PREVIEW_CELL_SIZE;
    previewCanvas.height = PREVIEW_ROWS * PREVIEW_CELL_SIZE;
  }

  clear(): void {
    this.gameCtx.fillStyle = "#111";
    this.gameCtx.fillRect(0, 0, COLS * CELL_SIZE, ROWS * CELL_SIZE);
  }

  drawBoard(board: Board): void {
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        this.drawCell(this.gameCtx, CELL_SIZE, row, col, board.grid[row][col]);
      }
    }
  }

  drawPiece(piece: ActivePiece): void {
    piece.shape.forEach((row, r) => {
      row.forEach((value, c) => {
        if (value) {
          this.drawCell(
            this.gameCtx,
            CELL_SIZE,
            piece.row + r,
            piece.col + c,
            piece.colorId,
          );
        }
      });
    });
  }

  drawPreview(piece: ActivePiece): void {
    if (!this.previewCtx) return;

    // Clear preview canvas
    this.previewCtx.fillStyle = "#111";
    this.previewCtx.fillRect(
      0,
      0,
      PREVIEW_COLS * PREVIEW_CELL_SIZE,
      PREVIEW_ROWS * PREVIEW_CELL_SIZE,
    );

    // Center the piece in the preview canvas
    const offsetCol = Math.floor((PREVIEW_COLS - piece.shape[0].length) / 2);
    const offsetRow = Math.floor((PREVIEW_ROWS - piece.shape.length) / 2);

    piece.shape.forEach((rowArr, r) => {
      rowArr.forEach((cell, c) => {
        if (cell !== 0) {
          this.drawCell(
            this.previewCtx!,
            PREVIEW_CELL_SIZE,
            offsetRow + r,
            offsetCol + c,
            piece.colorId,
          );
        }
      });
    });
  }

  private drawCell(
    ctx: CanvasRenderingContext2D,
    cellSize: number,
    row: number,
    col: number,
    value: number,
  ): void {
    if (value === 0) return; // Skip empty cells

    const x = col * cellSize;
    const y = row * cellSize;
    const color = COLORS[value] || "#111";
    const bevelSize = cellSize * 0.1; // Bevel thickness

    // Cell background
    ctx.fillStyle = color;
    ctx.fillRect(x, y, cellSize, cellSize);

    // Top side (Strong light)
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + cellSize, y);
    ctx.lineTo(x + cellSize - bevelSize, y + bevelSize);
    ctx.lineTo(x + bevelSize, y + bevelSize);
    ctx.fill();

    // Left side (Medium light)
    ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + cellSize);
    ctx.lineTo(x + bevelSize, y + cellSize - bevelSize);
    ctx.lineTo(x + bevelSize, y + bevelSize);
    ctx.fill();

    // Bottom and right sides (Shadows)
    ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
    ctx.beginPath();
    // Right side
    ctx.moveTo(x + cellSize, y);
    ctx.lineTo(x + cellSize, y + cellSize);
    ctx.lineTo(x + cellSize - bevelSize, y + cellSize - bevelSize);
    ctx.lineTo(x + cellSize - bevelSize, y + bevelSize);
    // Bottom side
    ctx.moveTo(x, y + cellSize);
    ctx.lineTo(x + cellSize, y + cellSize);
    ctx.lineTo(x + cellSize - bevelSize, y + cellSize - bevelSize);
    ctx.lineTo(x + bevelSize, y + cellSize - bevelSize);
    ctx.fill();
  }
}
