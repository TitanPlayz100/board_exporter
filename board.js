import { colours, draw, minosize } from "./script.js";

const palette = document.getElementById('palette');
const canvas = document.querySelector('.boardCanvasDraw');

const COLS = 10;
const ROWS = 15;

let field = Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => '_')
);

// add colours
let selectedBlock = 'X';

export function init_board() {
    Object.entries(colours).forEach(([key, color]) => {
        const swatch = document.createElement('div');
        swatch.dataset.block = key;
        swatch.style.background = color.normal;
        if (key == "X") swatch.classList.add("selected")

        swatch.addEventListener('click', () => {
            selectedBlock = key;
            palette.childNodes.forEach(e => e.classList.remove("selected"))
            swatch.classList.add("selected")
        });

        palette.appendChild(swatch);
    });

    draw(field, canvas, true);
}

// drawing
let isDrawing = false;

canvas.addEventListener('mousedown', e => {
    isDrawing = true;
    paintCell(e);
});

canvas.addEventListener('mousemove', e => {
    if (isDrawing) paintCell(e);
});

canvas.addEventListener('mouseup', () => isDrawing = false);
canvas.addEventListener('mouseleave', () => isDrawing = false);

function paintCell(e) {
    const rect = canvas.getBoundingClientRect();

    const x = (e.clientX - rect.left);
    const y = (e.clientY - rect.top);

    const col = Math.floor(x / minosize);
    const rowFromTop = Math.floor(y / minosize);
    const row = field.length - 1 - rowFromTop;

    if (row >= 0 && row < ROWS && col >= 0 && col < COLS) {
        field[row][col] = selectedBlock;
        draw(field, canvas, true);
    }
}
