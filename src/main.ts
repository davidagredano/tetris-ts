import "./style.css";
import { Board } from "./board";
import { Renderer } from "./renderer";
import { getRandomPiece } from "./pieces";

const canvas = document.getElementById("game") as HTMLCanvasElement;

const board = new Board();
const renderer = new Renderer(canvas);
const piece = getRandomPiece();

renderer.clear();
renderer.drawBoard(board);
renderer.drawPiece(piece);
