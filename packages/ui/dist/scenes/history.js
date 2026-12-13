import { frames, pixels } from './pixel.js';
// Closing the books by the last light over the lake.
export function history(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, cloud, random } = pixels(ctx, 721);
    const turn = (frame * Math.PI * 2) / frames;
    const ink = '#35202a';
    const bark = '#5b3030';
    const copper = '#c9753d';
    const gold = '#ffcb73';
    const cream = '#fff5d8';
    sky('#de7374', '#ffe699', 27);
    for (const r of [20, 15, 11])
        disc(206, 16, r, '#ffde733d');
    disc(206, 16, 8, '#fff8b8');
    cloud(174, 11, 25, '#ffb479', '#ffe6a4');
    cloud(221, 7, 32, '#ffb479', '#ffe6a4');
    ridge(23, 6, 1, '#ae5860', '#eb8660');
    ridge(29, 5, 4, '#65425a', '#955467');
    rect(180, 30, 105, 9, '#ce7965');
    for (let i = 0; i < 6; i++)
        rect(199 + random() * 7 + Math.sin(turn * 2 + i), 30 + i, 11 - i, 1, gold);
    for (let x = 180; x < 292; x += 5) {
        if (x > 195 && x < 225)
            continue;
        const h = 6 + Math.abs(x - 208) * 0.24 + random() * 8;
        pine(x, 38, h, '#203936', '#355152', '#6d7061');
    }
    // Shadowed back shelves and the deep wooden sill.
    rect(0, 0, 181, 46, ink);
    rect(283, 0, 37, 46, ink);
    const spines = ['#71353a', '#28544a', '#874633', '#49334a'];
    for (const y of [13, 42]) {
        for (let x = 0; x < 134;) {
            const w = 5 + Math.floor(random() * 6);
            const h = 15 + Math.floor(random() * 8);
            rect(x, y - h, w, h, spines[Math.floor(random() * 4)]);
            rect(x, y - h, 1, h, '#c17b5044');
            for (const dy of [3, h - 4])
                rect(x + 1, y - dy, w - 2, 1, '#e6a25880');
            x += w + 1;
        }
        rect(0, y, 142, 5, bark);
        rect(0, y, 142, 1, '#925036');
    }
    for (const x of [141, 154, 167, 284, 297, 310]) {
        rect(x, 0, 12, 46, bark);
        rect(x, 0, 2, 46, '#804033');
    }
    for (const x of [179, 231, 281]) {
        rect(x, 0, 5, 39, ink);
        rect(x, 0, 1, 38, copper);
        rect(x + 4, 0, 1, 38, '#964632');
    }
    rect(175, 37, 115, 9, ink);
    rect(175, 37, 115, 3, copper);
    rect(178, 37, 101, 1, gold);
    rect(178, 41, 109, 3, bark);
    // Broad planks, lit from the window.
    rect(0, 46, 320, 50, bark);
    for (const [y, h] of [[46, 10], [56, 12], [68, 15], [83, 13]]) {
        rect(0, y, 320, h - 1, '#924432');
        rect(0, y, 320, 1, copper);
        for (let j = 0; j < h - 1; j++) {
            const spread = Math.round((y + j - 46) / 3 + random() * 9);
            rect(151 - spread, y + j, 130 + 2 * spread, 1, j === 0 ? '#ee8e49' : '#b55733');
        }
        for (let i = 0; i < 39; i++) {
            rect(random() * 320, y + 1 + random() * (h - 3), 3 + random() * 21, 1, i % 3 ? '#65293453' : '#ffb56369');
        }
    }
    for (let i = 0; i < 7; i++)
        rect(0, 0, 151 - i * 7, 96, '#241b2b29');
    // Wax drips over a little brass saucer. The core stays anchored to the wick.
    rect(147, 52, 31, 4, bark);
    rect(148, 48, 25, 5, ink);
    rect(151, 51, 19, 4, ink);
    rect(149, 49, 23, 3, gold);
    rect(152, 52, 17, 2, copper);
    rect(154, 31, 13, 20, ink);
    rect(155, 32, 11, 18, '#e79a51');
    rect(155, 32, 8, 17, '#ffe596');
    rect(156, 33, 2, 13, cream);
    rect(154, 31, 13, 3, '#fff0b4');
    rect(162, 32, 2, 7, '#fff0b4');
    rect(160, 28, 1, 4, ink);
    const flicker = Math.round(Math.sin(9 * turn) + Math.cos(13 * turn));
    for (const r of [23, 17, 12, 8])
        disc(160, 25, r + flicker, '#ff94252b');
    for (let i = 0; i < 12 + flicker; i++) {
        const x = 160 + Math.round(Math.sin(turn * 7) * i / 6);
        const half = Math.min(i + 1, Math.floor((12 + flicker - i) / 3));
        rect(x - half, 29 - i, half * 2 + 1, 1, '#ff7141');
        if (half)
            rect(x - half + 1, 29 - i, half * 2 - 1, 1, '#ffe483');
        if (i < 6)
            rect(x - 1, 29 - i, 3, 1, cream);
    }
    // A pine-green glazed mug with a gilt diamond band.
    rect(255, 52, 30, 4, bark);
    for (const [inset, color] of [[0, ink], [1, '#498d77']]) {
        rect(274, 35 + inset, 10 - inset, 4 - inset * 2, color);
        rect(282 + inset, 37, 5 - inset * 2, 10, color);
        rect(274, 45 + inset, 10 - inset, 5 - inset * 2, color);
    }
    rect(255, 31, 22, 20, ink);
    rect(257, 29, 18, 25, ink);
    rect(258, 34, 16, 19, '#203936');
    rect(256, 33, 20, 17, '#28544a');
    rect(256, 34, 14, 15, '#387e69');
    rect(258, 35, 2, 12, '#6fc192');
    rect(256, 31, 20, 3, gold);
    rect(258, 30, 16, 3, cream);
    rect(259, 31, 14, 2, bark);
    for (const x of [259, 265, 271]) {
        rect(x - 2, 42, 5, 1, gold);
        rect(x, 40, 1, 5, gold);
        dot(x, 42, cream);
    }
    for (const x of [262, 269]) {
        for (let i = 0; i < 17; i++) {
            const sway = Math.sin(i * 0.48 - turn * 3 + x) * 1.6;
            rect(x + sway + i * 0.15, 29 - i, 2, 1, i < 8 ? '#fff5d8bc' : '#fff5d868');
        }
    }
    // The pages bow away from the spine. The lower edge fans out toward the reader.
    rect(169, 73, 94, 7, bark);
    rect(178, 79, 78, 3, bark);
    for (let i = 0; i < 40; i++) {
        const w = 35 + Math.floor(i / 4);
        rect(213 - w, 39 + i, 2 * w + 1, 1, ink);
        if (i && i < 39)
            rect(215 - w, 39 + i, 2 * w - 3, 1, i < 37 ? '#ab3336' : '#722935');
    }
    const arch = (d) => Math.round(4 * ((d - 19) / 17) ** 2);
    for (const side of [-1, 1]) {
        for (let d = 1; d <= 40; d++) {
            const x = 213 + d * side;
            const top = 34 + arch(Math.min(d, 32)) + Math.max(0, d - 32) * 4;
            const edge = 67 + arch(d * 0.8);
            rect(x, top - 1, 1, edge - top + 8, ink);
            rect(x, edge, 1, 6, '#da8d4a');
            dot(x, edge + 2, gold);
            dot(x, edge + 4, '#a75a38');
            const page = d < 3 ? '#df9b59' : d < 6 || d > 35 ? '#ffd683' : side < 0 ? '#fff0b4' : '#ffe398';
            rect(x, top, 1, edge - top, page);
            dot(x, top, cream);
            dot(x, edge - 1, cream);
        }
        const corner = side < 0 ? 171 : 249;
        rect(corner, 75, 7, 3, copper);
        rect(corner, 75, 7, 1, gold);
        dot(corner + 2, 76, cream);
        // Ruled entries and a separate column for the amounts.
        for (let row = 0; row < 6; row++) {
            const start = side < 0 ? 185 - row : 220;
            const y = 40 + row * 4;
            const w = 22 + row;
            if (!row) {
                rect(start, y - 2, 12, 2, '#a44137');
                rect(start, y + 1, w, 1, '#d58747');
                continue;
            }
            if (side > 0 && row > 3)
                break;
            rect(start, y, 2, 2, copper);
            rect(start + 4, y, 6 + random() * 7, 1, '#97533b');
            rect(start + w - 6, y - 1, 1, 4, '#e2a65e');
            rect(start + w - 4, y + (side < 0 ? 1 : 0), 4, 1, '#884339');
        }
    }
    rect(212, 40, 2, 33, '#b56c41');
    rect(207, 78, 13, 3, ink);
    for (let i = 0; i < 18; i++) {
        const x = 211 - Math.floor(i / 4);
        rect(x, 69 + i, 6, 1, '#812534');
        rect(x, 69 + i, 4, 1, '#e64237');
        dot(x, 69 + i, '#ff8951');
    }
    // A little stamped rosette.
    disc(237, 61, 5, '#a43e34');
    disc(236, 60, 5, '#d84532');
    disc(236, 60, 3, '#ad2832');
    rect(234, 60, 5, 1, gold);
    rect(236, 58, 1, 5, gold);
    dot(236, 60, cream);
    function coins(x, y, count) {
        rect(x - 6, y, 17, 3, bark);
        for (let i = 0; i < count; i++) {
            const left = x - 7 + (i % 3 === 1 ? 1 : 0);
            const top = y - 5 - i * 3;
            rect(left, top + 1, 15, 5, ink);
            rect(left + 2, top, 11, 7, ink);
            rect(left + 1, top + 2, 13, 3, '#d76c20');
            rect(left + 2, top + 3, 10, 2, '#ffb527');
            rect(left + 3, top + 3, 2, 2, '#fff182');
            rect(left + 1, top + 1, 12, 2, '#ffe665');
            rect(left + 3, top, 9, 1, cream);
            rect(left + 5, top + 1, 6, 1, '#ffb527');
        }
        const flash = Math.sin(turn * 2 + x);
        if (flash > 0.91) {
            const top = y - 2 - count * 3;
            const r = flash > 0.98 ? 2 : 1;
            rect(x - 4 - r, top, 2 * r + 1, 1, cream);
            rect(x - 4, top - r, 1, 2 * r + 1, cream);
        }
    }
    coins(159, 74, 4);
    coins(144, 79, 2);
    coins(166, 82, 1);
    coins(280, 73, 5);
    coins(266, 77, 3);
    coins(287, 81, 1);
    coins(255, 85, 1);
    // Trailing ivy in the near corner.
    for (let i = 0; i < 32; i++) {
        const x = 316 - random() * 23;
        const y = random() * 44 - (316 - x) * 0.9;
        disc(x, y, 5, '#102625');
        rect(x - 4, y - 3, 7, 5, '#28544a');
        rect(x - 3, y - 4, 4, 3, '#528d4b');
        rect(x - 4, y - 3, 2, 2, '#9ac154');
    }
}
