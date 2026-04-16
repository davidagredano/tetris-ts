import { COLS } from "./board";

const TETROMINO_KEYS = ["I", "O", "T", "S", "Z", "J", "L"] as const;

export type TetrominoKey = (typeof TETROMINO_KEYS)[number];

export type Shape = number[][];

export interface Tetromino {
  shape: Shape;
  colorId: number;
}

export const TETROMINOES: Record<TetrominoKey, Tetromino> = {
  I: {
    colorId: 1,
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  },
  O: {
    colorId: 2,
    shape: [
      [1, 1],
      [1, 1],
    ],
  },
  T: {
    colorId: 3,
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  S: {
    colorId: 4,
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
  },
  Z: {
    colorId: 5,
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
  },
  J: {
    colorId: 6,
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  L: {
    colorId: 7,
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
};

function shuffle<T>(items: T[], random: () => number): T[] {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export class ActivePiece {
  shape: Shape;
  colorId: number;
  row: number;
  col: number;

  constructor(tetromino: Tetromino) {
    this.shape = tetromino.shape;
    this.colorId = tetromino.colorId;
    this.row = 0;
    this.col = Math.floor((COLS - tetromino.shape[0].length) / 2);
  }
}

export class PieceGenerator {
  private readonly keys: TetrominoKey[];
  private readonly random: () => number;
  private bag: TetrominoKey[] = [];

  constructor(random: () => number = Math.random) {
    this.random = random;
    this.keys = [...TETROMINO_KEYS];
  }

  drawNextPiece(): ActivePiece {
    if (this.bag.length === 0) {
      this.bag = shuffle(this.keys, this.random);
    }

    const key = this.bag.pop();

    if (!key) {
      throw new Error("Piece bag is unexpectedly empty");
    }

    return new ActivePiece(TETROMINOES[key]);
  }

  reset(): void {
    this.bag = [];
  }
}
