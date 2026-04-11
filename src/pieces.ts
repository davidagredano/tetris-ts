import { COLS } from "./board";

export type Shape = number[][];

export interface Tetromino {
  shape: Shape;
  colorId: number;
}

export const TETROMINOES: Record<string, Tetromino> = {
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

export function getRandomPiece(): ActivePiece {
  const keys = Object.keys(TETROMINOES);
  const key = keys[Math.floor(Math.random() * keys.length)];
  return new ActivePiece(TETROMINOES[key]);
}
