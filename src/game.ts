import { Board } from "./board";
import { ActivePiece, getRandomPiece } from "./pieces";
import { Renderer } from "./renderer";
import { tryMove } from "./movement";
import { collides } from "./collision";
import { type InputController, setupInput } from "./input";
import { ScoreManager, updateHUD, dropInterval } from "./score";

export type GameState = {
  board: Board;
  piece: ActivePiece;
};

export class Game {
  // Game objects
  private board: Board;
  private piece: ActivePiece;

  // Systems
  private input: InputController;
  private renderer: Renderer;
  private score: ScoreManager;

  // Loop lifecycle
  private lastTime: number = 0;
  private dropCounter: number = 0;
  private rafId: number = 0;
  private isOver: boolean = false;

  constructor(canvas: HTMLCanvasElement) {
    this.board = new Board();
    this.piece = getRandomPiece();
    this.input = setupInput(() => ({ board: this.board, piece: this.piece }));
    this.renderer = new Renderer(canvas);
    this.score = new ScoreManager();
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
    this.input.tick(delta);

    if (this.dropCounter >= dropInterval(this.score.level)) {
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
    const levelUp = this.score.addLines(cleared);

    updateHUD(this.score.score, this.score.lines, this.score.level);

    if (levelUp) {
      console.log(`Level Up! Now at level ${this.score.level}`);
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
    this.input.destroy();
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
