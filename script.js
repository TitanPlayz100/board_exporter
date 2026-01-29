import { init_board } from "./board.js";
import { decode_fumen, decode_tetrio } from "./decoder.js"

export const colours = {
    I: { normal: '#41afde', light: '#43d3ff' },
    T: { normal: '#b451ac', light: '#e56add' },
    S: { normal: '#66c65c', light: '#88ee86' },
    Z: { normal: '#ef624d', light: '#ff9484' },
    L: { normal: '#ef9535', light: '#ffbf60' },
    J: { normal: '#1983bf', light: '#1ba6f9' },
    O: { normal: '#f7d33e', light: '#fff952' },
    X: { normal: '#686868', light: '#949494' },
    _: { normal: '#00000000', light: '#00000000' }
};

export let minosize = 22;
const offset = minosize / 5;
const fixed_rows = 15;

// generate image in canvas
export function draw(field, canvas, fixed = false) {
    let rows = Math.max(...field.map((row, i) => row.some(cell => cell !== '_') ? i + 2 : 0), 2);
    if (fixed) rows = fixed_rows;
    const width = minosize * 10;
    const height = rows * minosize;

    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');

    context.clearRect(0, 0, width, height);

    field.forEach((r, j) => {
        r.forEach((p, i) => {
            context.fillStyle = colours[p]?.light || '#00000000';
            context.fillRect(i * minosize, height - (j + 1) * minosize - offset, minosize, minosize + offset);
            context.fillStyle = colours[p]?.normal || '#00000000';
            context.fillRect(i * minosize, height - (j + 1) * minosize, minosize, minosize);
        });
    });
}

function renderFumen(e) {
    const field = decode_fumen(e.value.trim())
    const canvas = e.parentNode.children[1]
    draw(field, canvas)
}

function renderTetrio(e) {
    const field = decode_tetrio(e.value.trim())
    const canvas = e.parentNode.children[1]
    draw(field, canvas)
}

function downloadPNG(e) {
    const canvas = e.parentNode.children[1]
    const link = document.createElement('a');
    link.download = 'board.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

// function changeMinosize(value) {
//     minosize = value;
// }

window.renderFumen = renderFumen;
window.renderTetrio = renderTetrio;
window.downloadPNG = downloadPNG;
// window.changeMinosize = changeMinosize;

init_board();

// test data
// https://fumen.sixwi.de/?v115@7gQ4AewhGeR4whh0CeywQ4whg0ilBtwwRpwhg0glCe?BtRpJeAgH
// ______________________________________________________________________________________________________________________________________________________________s_i_______ssilj___tttsiljjjzztooill___zzoo?t,s,l,j,z,t,i,l,j,i,z,t,s,o?o


// segmented control
const options = document.querySelectorAll(".option");
const pages = document.querySelectorAll(".page")
const slider = document.querySelector(".slider");

let cur_index = 0;

options.forEach(option => {
    option.addEventListener("click", () => {
        options.forEach(o => o.classList.remove("active"));
        option.classList.add("active");

        const index = option.dataset.index;
        cur_index = index;
        slider.style.transform = `translateX(${index * 100}%)`;

        pages.forEach(p => p.classList.remove("active"));
        pages[index].classList.add("active")
    });
});

[...pages].slice(0, 2).forEach(p => draw(decode_fumen(''), p.children[1]))