import { Board, COLS, ROWS, CELL_SIZE } from "./board";

const COLORS: Record<number, string> = {
  0: "#111",
  1: "#0ea5e9",
};

export class Renderer {
  private ctx: CanvasRenderingContext2D;

  constructor(canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d")!;
    canvas.width = COLS * CELL_SIZE;
    canvas.height = ROWS * CELL_SIZE;
  }

  drawBoard(board: Board): void {
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        this.drawCell(row, col, board.grid[row][col]);
      }
    }
  }

  private drawCell(row: number, col: number, value: number): void {
    const x = col * CELL_SIZE;
    const y = row * CELL_SIZE;
    const color = COLORS[value] || "#111";

    // Cell background
    this.ctx.fillStyle = color;
    this.ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);

    // Cell border
    this.ctx.strokeStyle = "#171717";
    this.ctx.lineWidth = 0.5;
    this.ctx.strokeRect(x + 0.25, y + 0.25, CELL_SIZE - 0.5, CELL_SIZE - 0.5);
  }
}
