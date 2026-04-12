// Points per lines cleared at once (multiplied by level)
const POINTS: Record<number, number> = {
  1: 100,
  2: 300,
  3: 500,
  4: 800,
};

const LINES_PER_LEVEL = 10;

// Interval of fall in ms per level — it reduces progressively
// Level 1: 1000ms, Level 5: 600ms, Level 10: 100ms
export function dropInterval(level: number): number {
  return Math.max(100, 1000 - (level - 1) * 100);
}

export class ScoreManager {
  score: number = 0;
  lines: number = 0;
  level: number = 1;

  // Registers cleared lines and returns whether the level has increased
  addLines(cleared: number): boolean {
    if (cleared === 0) return false;

    this.score += (POINTS[cleared] ?? 0) * this.level;
    this.lines += cleared;

    const newLevel = Math.floor(this.lines / LINES_PER_LEVEL) + 1;
    const levelUp = newLevel > this.level;
    this.level = newLevel;

    return levelUp;
  }

  reset(): void {
    this.score = 0;
    this.lines = 0;
    this.level = 1;
  }
}

// Updates the HUD DOM
export function updateHUD(score: number, lines: number, level: number): void {
  (document.getElementById("score") as HTMLElement).textContent = String(score);
  (document.getElementById("lines") as HTMLElement).textContent = String(lines);
  (document.getElementById("level") as HTMLElement).textContent = String(level);
}
