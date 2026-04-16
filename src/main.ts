import "./style.css";
import { Game } from "./game";

const gameCanvas = document.getElementById("game") as HTMLCanvasElement;
const previewCanvas = document.getElementById("preview") as HTMLCanvasElement;

const game = new Game(gameCanvas, previewCanvas);
game.start();
