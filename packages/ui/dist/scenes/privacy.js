import { pixels } from './pixel.js';
// The spring is just visible through a gap in the ferns.
export function privacy(ctx, frame) {
    const { rect, dot, disc, sky, lake, random } = pixels(ctx, 4271);
    const turn = (frame * Math.PI * 2) / 96;
    const ink = '#0e2027';
    const mist = '#b4f8ed';
    const ivory = '#fffbd9';
    sky('#ffe695', '#488865', 62);
    for (let x = 134; x < 268; x += 4) {
        const y = Math.round(14 - Math.abs(x - 195) / 3 + 4 * random());
        rect(x, y - 18, 2, 25, '#76944e');
        disc(x, y, 4 + random() * 5, '#87aa4e');
        disc(x, y + 5, 5 + random() * 3, '#417c50');
    }
    rect(0, 22, 320, 40, '#123340');
    for (let x = 118; x < 298; x += 4) {
        rect(x, 22, 4, 3 + 29 * random(), '#215253');
        rect(x, 22, 2, 3 + 18 * random(), '#337060');
        const h = Math.round(15 * random());
        rect(x, 62 - h, 4, h, '#1b4951');
    }
    // Broken rock shelves with a fringe of moss hanging over the lip.
    function ledge(x, y, w, h) {
        rect(x, y + 3, w, h - 3, ink);
        rect(x + 2, y + 1, w - 5, h - 3, '#18383d');
        rect(x + 2, y + 1, w * 0.43, h - 5, '#265054');
        rect(x + 3, y, w - 7, 4, '#387753');
        for (let i = 2; i < w - 3; i += 3) {
            const top = y - Math.floor(random() * 3);
            rect(x + i, top, 3, 4 + random() * h * 0.36, '#28544a');
            rect(x + i, top, 3, 2 + random() * 3, '#579443');
            rect(x + i, top, 3, 1, random() > 0.5 ? '#d3ed7b' : '#8fd357');
        }
    }
    ledge(131, 8, 48, 54);
    ledge(163, 17, 32, 45);
    ledge(183, 22, 32, 13);
    ledge(245, 7, 49, 55);
    ledge(236, 19, 23, 19);
    ledge(250, 38, 28, 24);
    ledge(173, 43, 24, 19);
    ledge(188, 55, 20, 7);
    lake(62, '#247672', '#123642', '#4cd4d74a', frame);
    for (let y = 62; y < 96; y++) {
        const half = 48 - (y - 69) ** 2 / 23 + random() * 7;
        rect(223 - half, y, 2 * half, 1, '#26b49e72');
        const w = 10 + 19 * random();
        const x = 220 - w / 2 + 11 * (random() - 0.5) + 2 * Math.sin(turn * 2 + y);
        rect(x - 5, y, w + 10, 1, '#4cd4d763');
        rect(x, y, w, 1, y % 3 ? '#64e2be' : mist);
        rect(186 + 18 * random(), y, 2 + random() * 9, 1, y % 3 ? '#9ed576' : '#ffe483');
    }
    // The main curtain splits into ribbons. Streaks accelerate into the foam.
    rect(211, 21, 27, 3, mist);
    for (const [left, w, top] of [[213, 19, 22], [234, 3, 23], [209, 2, 25]]) {
        rect(left, top, w, 64 - top, '#2489ac');
        rect(left, top, w - 1, 64 - top, '#4cd4d7');
        for (let i = 0; i < w; i++) {
            const x = left + i;
            const light = i < 4 || i === 8 || i === 9 || i === 14;
            rect(x, top, 1, 3 + random() * (light ? 33 : 8), light ? mist : '#81eee1');
            rect(x, top, 1, 1 + random() * 3, ivory);
            const phase = random();
            for (let j = 0; j < 2; j++) {
                const age = (frame / 16 + phase + j / 2) % 1;
                const y = top + Math.round((64 - top) * age ** 1.5);
                rect(x, y, 1, Math.min(64 - y, 1 + age * 7), light ? ivory : '#8ff9f0');
            }
        }
    }
    for (let i = 0; i < 19; i++) {
        const x = 202 + i * 2;
        const r = 2 + 2 * random() + Math.sin(turn * 5 + i);
        disc(x, 63, r, '#85ecdb');
        disc(x, 64, r - 1, ivory);
    }
    for (let i = 0; i < 26; i++) {
        const age = ((frame + i * 7) % 16) / 16;
        const x = 219 + (i % 2 ? 1 : -1) * (6 + random() * 9 + age * 12);
        dot(x, 64 - (6 + random() * 7) * 4 * age * (1 - age), mist);
    }
    rect(202, 66, 38, 1, ivory);
    for (let i = 0; i < 3; i++) {
        const age = ((frame + i * 8) % 24) / 24;
        const r = 22 + 9 * age;
        const w = 11 - 9 * age;
        const y = 66 + 7 * age;
        rect(221 - r, y, w, 1, mist);
        rect(221 + r - w, y, w, 1, mist);
    }
    // Late sun past the rim of the hollow.
    for (let y = 0; y < 70; y++) {
        const x = 165 + y * 0.59;
        rect(x - 7, y, 29 + y / 6, 1, '#ffe48318');
        rect(x, y, 4, 1, '#ffe48339');
        rect(x + 8, y, 10 + y / 8, 1, '#fff09736');
        rect(x + 26 + y / 7, y, 2, 1, '#fff1a745');
    }
    for (let i = 0; i < 20; i++) {
        const age = ((frame + i * 23) % 48) / 48;
        const y = random() * 55 + 12 - age * 12;
        const x = 167 + y * 0.59 + random() * 28 + Math.sin(turn + i) * 2;
        if (age > 0.1 && age < 0.9)
            dot(x, y, age > 0.4 && age < 0.7 ? ivory : '#ffe483');
    }
    // A dark overhang, trailing vines and two banks close around the pool.
    for (let x = 0; x < 320; x += 4) {
        const edge = Math.max(170 - x, x - 230);
        const roof = Math.max(-4, Math.round(edge * 0.55 + random() * 5));
        const bank = Math.round(100 - Math.max(0, edge) * 0.55 - random() * 4);
        rect(x, 0, 4, roof + 4, '#1c4940');
        rect(x, 0, 4, roof, ink);
        rect(x, bank - 4, 4, 100 - bank, '#28544a');
        rect(x, bank, 4, 96 - bank, ink);
        if (edge > -8 && random() < 0.38) {
            const n = 2 + Math.floor(random() * 6);
            rect(x, roof, 1, n * 3, '#387753');
            for (let i = 0; i < n; i++) {
                rect(x + (i % 2 ? 1 : -2), roof + i * 3, 2, 2, i % 3 ? '#579443' : '#8fd357');
            }
        }
    }
    ledge(141, 49, 36, 22);
    ledge(164, 63, 20, 11);
    ledge(256, 54, 33, 14);
    ledge(250, 63, 17, 8);
    function fern(x, y, reach, rise, color) {
        for (let i = 0; i <= rise; i++) {
            const t = i / rise;
            const px = x + reach * t;
            const py = y - rise * t * (2 - t);
            rect(px, py, 2, 2, color);
            if (i % 3)
                continue;
            const leaf = Math.ceil(4 * Math.sin(Math.PI * t));
            rect(px, py - leaf, 2, leaf * 2 + 1, color);
            rect(px, py - leaf, 1, leaf, '#8fd357');
        }
    }
    for (const [x, y, dir] of [[141, 54, 1], [281, 57, -1], [159, 88, 1], [277, 88, -1], [130, 95, 1]]) {
        fern(x, y, -dir * 13, 17, '#28544a');
        fern(x, y, dir * 9, 24, '#387753');
        fern(x, y, dir * 21, 15, '#4f954c');
        fern(x, y, dir * 16, 8, '#28544a');
    }
}
