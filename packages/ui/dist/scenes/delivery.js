import { frames, pixels } from './pixel.js';
// The morning parcel run, high above the snow line.
export function delivery(ctx, frame) {
    const { sky, rect, dot, disc, ridge, cloud, random } = pixels(ctx, 587);
    const turn = (frame / frames) * Math.PI * 2;
    const ink = '#35202a';
    const gold = '#ffcb63';
    const cream = '#fff5d8';
    sky('#58add5', '#ffdfa3', 96);
    for (const r of [31, 23, 17])
        disc(146, 28, r, '#ffec9e40');
    disc(146, 28, 12, '#fffad1');
    for (const [x, y, w] of [[46, 32, 60], [115, 18, 32], [162, 10, 45], [247, 14, 40], [276, 37, 57]]) {
        cloud(x + 3 * Math.sin(turn + x), y, w, '#d6f3ed', cream);
    }
    ridge(74, 16, 4, '#ad8ca0', '#f6b696');
    for (const [peak, top] of [[18, 51], [64, 57], [111, 44], [158, 63], [252, 68], [294, 30]]) {
        for (let dx = -42; dx <= 42; dx++) {
            const y = top + Math.round(Math.abs(dx) * 0.88 + Math.sin(dx * 0.6) * 1.5 + random());
            const snow = Math.max(0, 13 - (y - top) + 3 * Math.cos(dx * 0.9));
            const lit = dx < 0 || (dx > 7 && dx % 12 < 3);
            if (y >= 96)
                continue;
            rect(peak + dx, y, 1, 96 - y, lit ? '#dc8c7a' : '#84658a');
            rect(peak + dx, y, 1, snow, lit ? cream : '#d1cadb');
        }
    }
    ridge(85, 11, 1, '#555178', '#a46c82');
    ridge(94, 9, 3, '#344460', '#715073');
    // Stagger the lobes and their sunlit rims. Nearer banks drift a little farther.
    function bank(x, y, size) {
        x += Math.round(size * 0.4 * Math.sin(turn + x));
        for (const [rise, color] of [[0, '#d5918f'], [2, '#ffc997'], [4, cream]]) {
            for (const [dx, scale] of [[-2, 0.4], [-1.2, 0.7], [0, 1], [1, 0.6], [1.7, 0.35]]) {
                const r = Math.round(size * scale);
                const cx = x + dx * size - rise / 2;
                for (let i = -r; i <= r; i++) {
                    const h = Math.round(Math.sqrt(r * r - i * i)) + rise + 1;
                    rect(cx + i, y - rise - h, 1, h, color);
                }
            }
        }
        rect(x - 2.6 * size, y, size * 5, 1, '#ffc997');
        rect(x - size, y + 3, size * 2, 1, cream);
    }
    bank(49, 59, 20);
    bank(126, 67, 10);
    bank(280, 57, 13);
    bank(317, 62, 21);
    bank(139, 102, 21);
    bank(180, 105, 12);
    bank(295, 104, 23);
    const x = 224 + Math.round(3 * Math.sin(turn));
    const y = 32 + Math.round(2 * Math.sin(turn * 2));
    // A streaming pennant between the paired tail fins.
    for (let i = 0; i < 29; i++) {
        const wave = y + (i / 10) * Math.sin(turn * 4 - i / 4);
        rect(x - 37 - i, wave - 2, 1, i > 24 ? 2 : 5, '#bd3941');
        rect(x - 37 - i, wave - 2, 1, 2, '#ff7541');
        dot(x - 37 - i, wave + 2, '#bd3941');
    }
    for (const side of [-1, 1]) {
        for (let i = 0; i < 14; i++) {
            const row = y + side * (3 + i);
            const left = x - 41 - Math.floor(i / 2);
            rect(left, row, 22 - i, 1, ink);
            if (i === 0 || i === 13)
                continue;
            rect(left + 1, row, 19 - i, 1, i > 9 ? gold : '#2489ac');
            rect(left + 1, row, 2, 1, '#ff9743');
        }
        for (let j = 0; j < 25; j++) {
            dot(x + side * (32 - j / 4), y + 7 + j, ink);
            dot(x + side * (14 - j / 6), y + 9 + j, ink);
        }
    }
    // Curved brass bands follow the rounded gas bag.
    const widths = [41, 41, 41, 40, 40, 39, 38, 36, 34, 32, 29, 26, 22, 17, 10];
    widths.forEach((half, i) => rect(x - half - 1, y - i - 1, half * 2 + 3, i * 2 + 3, ink));
    for (let j = -14; j <= 14; j++) {
        const half = widths[Math.abs(j)];
        const row = y + j;
        const sea = j < -10 ? '#b4f8ed' : j < -4 ? '#50dcd3' : j < 3 ? '#18b5bc' : j < 9 ? '#2489ac' : '#315783';
        rect(x - half, row, half * 2 + 1, 1, sea);
        rect(x + half - 3, row, 4, 1, j < 2 ? gold : '#c9753d');
        for (const rib of [-32, -14, 14, 32]) {
            const bx = x + Math.round(rib * (1 - j * j / 550));
            if (Math.abs(bx - x) + 2 > half)
                continue;
            rect(bx - 2, row, 5, 1, '#31516c');
            rect(bx - 1, row, 3, 1, j < -6 ? '#ffe483' : j < 5 ? gold : '#c9753d');
            dot(bx - 1, row, j < 0 ? cream : gold);
        }
    }
    for (const side of [-1, 1]) {
        for (let i = 0; i < 3; i++)
            rect(x + (side < 0 ? -10 + i * 2 : 1), y - 3 + i * 2, 9 - i * 2, 1, cream);
    }
    disc(x, y - 1, 6, '#243759');
    disc(x, y - 1, 5, gold);
    disc(x, y - 1, 3, '#ec4b2f');
    rect(x - 2, y - 3, 3, 2, cream);
    // A two-blade screw on a brass shaft, seen almost edge on.
    const angle = turn * 6;
    rect(x - 42, y + 32, 15, 4, ink);
    rect(x - 41, y + 33, 13, 1, gold);
    for (const edge of [1, 0]) {
        for (let i = -11; i <= 11; i++) {
            const px = x - 41 + i * 0.38 * Math.sin(angle);
            const py = y + 33 + i * Math.cos(angle);
            const blade = Math.abs(i) > 8 ? cream : '#e77a38';
            rect(px - 1 - edge, py - edge, 2 + 2 * edge, 1 + 2 * edge, edge ? ink : blade);
        }
    }
    disc(x - 41, y + 33, 3, ink);
    disc(x - 41, y + 33, 2, gold);
    // Ribbon-wrapped parcels sit just behind the rail.
    for (const [dx, w, h, paper, tie] of [
        [-24, 13, 10, '#e4853d', cream], [-10, 17, 14, gold, '#c43244'], [8, 12, 9, '#48c7c5', cream],
    ]) {
        const left = x + dx;
        const top = y + 32 - h;
        rect(left, top, w, h, ink);
        rect(left + 1, top + 1, w - 2, h - 1, paper);
        rect(left + 1, top + 1, w - 2, 2, cream);
        rect(left + w - 4, top + 3, 3, h - 3, '#35202a4d');
        rect(left + 1, top + 5, w - 2, 2, tie);
        rect(left + w / 2 - 2, top + 1, 2, h - 1, tie);
    }
    // A clinker-built hull with a raised prow and three lit portholes.
    rect(x - 33, y + 30, 69, 1, ink);
    for (let i = 0; i < 14; i++) {
        const left = x - 32 + Math.floor(i * i / 11);
        const w = x + 35 - i - Math.floor(i * i / 23) - left;
        rect(left - 1, y + 31 + i, w + 2, 2, ink);
        rect(left, y + 31 + i, w, 1, i < 2 ? gold : i % 3 ? '#904630' : '#c9753d');
    }
    for (const dx of [-15, -2, 11]) {
        disc(x + dx, y + 38, 4, ink);
        disc(x + dx, y + 38, 3, '#c9753d');
        disc(x + dx, y + 38, 2, gold);
        rect(x + dx - 1, y + 37, 2, 2, cream);
    }
    for (let i = 0; i < 8; i++) {
        rect(x + 21 + i * 2, y + 30 - i, 4, 5, ink);
        rect(x + 21 + i * 2, y + 31 - i, 4, 2, gold);
    }
    disc(x + 37, y + 24, 3, ink);
    disc(x + 37, y + 24, 2, gold);
    dot(x + 36, y + 23, cream);
}
