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

export class Renderer {
  private ctx: CanvasRenderingContext2D;

  constructor(canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d")!;
    canvas.width = COLS * CELL_SIZE;
    canvas.height = ROWS * CELL_SIZE;
  }

  clear(): void {
    this.ctx.fillStyle = "#111";
    this.ctx.fillRect(0, 0, COLS * CELL_SIZE, ROWS * CELL_SIZE);
  }

  drawBoard(board: Board): void {
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        this.drawCell(row, col, board.grid[row][col]);
      }
    }
  }

  drawPiece(piece: ActivePiece): void {
    piece.shape.forEach((row, r) => {
      row.forEach((value, c) => {
        if (value) {
          this.drawCell(piece.row + r, piece.col + c, piece.colorId);
        }
      });
    });
  }

  private drawCell(row: number, col: number, value: number): void {
    if (value === 0) return; // Skip empty cells

    const x = col * CELL_SIZE;
    const y = row * CELL_SIZE;
    const color = COLORS[value] || "#111";
    const bevel_size = CELL_SIZE * 0.1; // Bevel thickness (15% of the cell)

    // Cell background
    this.ctx.fillStyle = color;
    this.ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);

    // Top side (Strong light)
    this.ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
    this.ctx.lineTo(x + CELL_SIZE, y);
    this.ctx.lineTo(x + CELL_SIZE - bevel_size, y + bevel_size);
    this.ctx.lineTo(x + bevel_size, y + bevel_size);
    this.ctx.fill();

    // Left side (Medium light)
    this.ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
    this.ctx.lineTo(x, y + CELL_SIZE);
    this.ctx.lineTo(x + bevel_size, y + CELL_SIZE - bevel_size);
    this.ctx.lineTo(x + bevel_size, y + bevel_size);
    this.ctx.fill();

    // Bottom and right sides (Shadows)
    this.ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
    this.ctx.beginPath();
    // Right side
    this.ctx.moveTo(x + CELL_SIZE, y);
    this.ctx.lineTo(x + CELL_SIZE, y + CELL_SIZE);
    this.ctx.lineTo(x + CELL_SIZE - bevel_size, y + CELL_SIZE - bevel_size);
    this.ctx.lineTo(x + CELL_SIZE - bevel_size, y + bevel_size);
    // Bottom side
    this.ctx.moveTo(x, y + CELL_SIZE);
    this.ctx.lineTo(x + CELL_SIZE, y + CELL_SIZE);
    this.ctx.lineTo(x + CELL_SIZE - bevel_size, y + CELL_SIZE - bevel_size);
    this.ctx.lineTo(x + bevel_size, y + CELL_SIZE - bevel_size);
    this.ctx.fill();
  }
}
