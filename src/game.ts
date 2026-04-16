import { Board } from "./board";
import { ActivePiece, PieceGenerator } from "./pieces";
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
  private pieceGenerator: PieceGenerator;
  private nextPiece: ActivePiece;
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

  // UI Elements
  private overlay: HTMLElement;
  private finalScore: HTMLElement;
  private restartButton: HTMLButtonElement;

  constructor(canvas: HTMLCanvasElement, previewCanvas: HTMLCanvasElement) {
    this.board = new Board();
    this.pieceGenerator = new PieceGenerator();
    this.nextPiece = this.pieceGenerator.drawNextPiece();
    this.piece = this.popNextPiece();
    this.input = setupInput(() => ({ board: this.board, piece: this.piece }));
    this.renderer = new Renderer(canvas, previewCanvas);
    this.score = new ScoreManager();

    this.overlay = document.getElementById("overlay")!;
    this.finalScore = document.getElementById("final-score")!;
    this.restartButton = document.getElementById(
      "restart",
    ) as HTMLButtonElement;

    this.restartButton.addEventListener("click", () => this.restart());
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

  private popNextPiece(): ActivePiece {
    const current = this.nextPiece ?? this.pieceGenerator.drawNextPiece();
    this.nextPiece = this.pieceGenerator.drawNextPiece();
    return current;
  }

  private spawn(): boolean {
    const nextPiece = this.popNextPiece();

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

    this.finalScore.textContent = `Final Score: ${this.score.score}`;
    this.overlay.classList.remove("hidden");
  }

  private restart(): void {
    if (!this.isOver) {
      return;
    }

    this.board.reset();
    this.score.reset();
    this.pieceGenerator.reset();
    this.nextPiece = this.pieceGenerator.drawNextPiece();
    this.piece = this.popNextPiece();

    this.lastTime = 0;
    this.dropCounter = 0;
    this.isOver = false;

    this.input = setupInput(() => ({ board: this.board, piece: this.piece }));

    updateHUD(this.score.score, this.score.lines, this.score.level);
    this.overlay.classList.add("hidden");
    this.render();

    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  // =========================================================================
  // Render
  // =========================================================================

  private render(): void {
    this.renderer.clear();
    this.renderer.drawBoard(this.board);
    this.renderer.drawPiece(this.piece);
    this.renderer.drawPreview(this.nextPiece);
  }
}
