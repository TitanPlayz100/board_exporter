const TABLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const PIECES = ['_', 'I', 'L', 'O', 'Z', 'T', 'J', 'S', 'X']

const WIDTH = 10;
const FIELD_TOP = 23;
const HEIGHT = 23;
const FULL_HEIGHT = 24;
const NUM_BLOCKS = WIDTH * FULL_HEIGHT;

function extract(fumen) {
    const base = fumen.split('&')[0];
    const i = base.search(/[vmd]115@/);
    if (i === -1) throw new Error('Not v115');
    return base.slice(i + 5).replace(/[?\s]+/g, '');
}

export function decode_fumen(fumen) {
    let data;
    try { data = extract(fumen); }
    catch (error) { return Array.from({ length: 2 }, () => Array(10).fill('_')); }
    let pos = 0;

    // little-endian decoder
    const read = (n) => {
        let value = 0;
        for (let i = 0; i < n; i++) {
            const v = TABLE.indexOf(data[pos++]);
            value += v * Math.pow(64, i);
        }
        return value;
    };

    const field = Array.from({ length: HEIGHT }, () => Array(WIDTH).fill(0));
    let index = 0;

    // diff
    while (index < NUM_BLOCKS) {
        const diffBlock = read(2);
        const diff = Math.floor(diffBlock / NUM_BLOCKS);
        const run = diffBlock % NUM_BLOCKS;

        for (let i = 0; i <= run; i++) {
            const x = index % WIDTH;
            const yFull = FIELD_TOP - Math.floor(index / WIDTH) - 1;

            if (yFull >= 0 && yFull < HEIGHT) {
                field[yFull][x] += diff - 8;
            }
            index++;
        }
    }

    read(3);
    return field.map(r => r.map(n => PIECES[n]));
}

export function decode_tetrio(field) {
    const board = field.split('?')[0].replaceAll('#', 'X').toUpperCase();
    if (!board) return Array.from({ length: 2 }, () => Array(10).fill('_'));

    return board.match(/.{1,10}/g).toReversed().map(row => row.split(''))
}