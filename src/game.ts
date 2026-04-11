import { Board } from "./board";
import { Renderer } from "./renderer";
import { ActivePiece, getRandomPiece } from "./pieces";
import { collides } from "./collision";
import { setupInput } from "./input";

const DROP_INTERVAL = 500; // ms between automatic piece drops

export class Game {
  // Game objects
  private board: Board;
  private renderer: Renderer;
  private piece: ActivePiece;

  // Loop lifecycle
  private lastTime: number = 0;
  private dropCounter: number = 0;
  private rafId: number = 0;
  private isOver: boolean = false;

  constructor(canvas: HTMLCanvasElement) {
    this.board = new Board();
    this.renderer = new Renderer(canvas);
    this.piece = getRandomPiece();

    setupInput(
      () => ({ piece: this.piece, grid: this.board.grid }),
      () => this.render(),
    );
  }

  start(): void {
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  // =========================================================================
  // Main loop
  // =========================================================================

  private loop(timestamp: number): void {
    if (this.isOver) return;

    const delta = timestamp - this.lastTime;
    this.lastTime = timestamp;
    this.dropCounter += delta;

    if (this.dropCounter >= DROP_INTERVAL) {
      this.dropCounter = 0;
      this.gravityTick();
    }

    this.render();
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  // =========================================================================
  // Game logic
  // =========================================================================

  private gravityTick(): void {
    if (this.canMoveDown()) {
      this.piece.row++;
      return;
    }

    this.lockAndResolveTurn();
  }

  private canMoveDown(): boolean {
    return !collides(
      this.board.grid,
      this.piece.shape,
      this.piece.row + 1,
      this.piece.col,
    );
  }

  private lockAndResolveTurn(): void {
    this.board.lockPiece(this.piece);

    if (!this.spawnNextPiece()) {
      this.gameOver();
    }
  }

  private spawnNextPiece(): boolean {
    const nextPiece = getRandomPiece();

    if (
      collides(this.board.grid, nextPiece.shape, nextPiece.row, nextPiece.col)
    ) {
      return false;
    }

    this.piece = nextPiece;
    return true;
  }

  // =========================================================================
  // Game Over
  // =========================================================================

  private gameOver(): void {
    this.isOver = true;
    cancelAnimationFrame(this.rafId);
    console.log("GAME OVER");
  }

  // =========================================================================
  // Render
  // =========================================================================

  private render(): void {
    this.renderer.clear();
    this.renderer.drawBoard(this.board);
    this.renderer.drawPiece(this.piece);
  }
}
