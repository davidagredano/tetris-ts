import './style.css';

const canvas = document.getElementById('game') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

const COLS = 10;
const ROWS = 20;
const CELL_SIZE_PX = 30;

canvas.width  = COLS * CELL_SIZE_PX;
canvas.height = ROWS * CELL_SIZE_PX;

ctx.fillStyle = '#000';
ctx.fillRect(0, 0, canvas.width, canvas.height);