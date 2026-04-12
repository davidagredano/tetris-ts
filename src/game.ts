import { Board } from "./board";
import { ActivePiece, getRandomPiece } from "./pieces";
import { Renderer } from "./renderer";
import { tryMove } from "./movement";
import { collides } from "./collision";
import { setupInput } from "./input";

const DROP_INTERVAL = 500; // ms between automatic piece drops

export class Game {
  // Game objects
  private board: Board;
  private piece: ActivePiece;
  private renderer: Renderer;

  // Loop lifecycle
  private lastTime: number = 0;
  private dropCounter: number = 0;
  private rafId: number = 0;
  private isOver: boolean = false;

  constructor(canvas: HTMLCanvasElement) {
    this.board = new Board();
    this.piece = getRandomPiece();
    this.renderer = new Renderer(canvas);

    setupInput(
      () => ({ board: this.board, piece: this.piece }),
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
    if (tryMove(this.board, this.piece, "down")) {
      return;
    }

    this.lock();
  }

  private lock(): void {
    this.board.lockPiece(this.piece);

    const cleared = this.board.clearLines();
    if (cleared > 0) {
      console.log(`${cleared} línea(s) eliminada(s)`);
    }

    if (!this.spawn()) {
      this.gameOver();
    }
  }

  private spawn(): boolean {
    const nextPiece = getRandomPiece();

    if (collides(this.board, nextPiece)) {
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
