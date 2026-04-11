import "./style.css";
import { Board } from "./board";
import { Renderer } from "./renderer";

const canvas = document.getElementById("game") as HTMLCanvasElement;

const board = new Board();
const renderer = new Renderer(canvas);

board.setCell(0, 0, 1);
board.setCell(4, 1, 1);
board.setCell(18, 6, 1);
board.setCell(19, 5, 1);
board.setCell(19, 6, 1);
board.setCell(19, 7, 1);

renderer.drawBoard(board);
