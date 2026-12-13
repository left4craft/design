import { frames, pixels } from './pixel.js';
// A night courier has just landed above the lake.
export function report(ctx, frame) {
    const { rect, dot, disc, ridge, pine, sky, lake, cloud, random } = pixels(ctx, 6709);
    const tick = frame % frames;
    const turn = (tick / frames) * Math.PI * 2;
    const ink = '#23192b';
    const gold = '#ffcb65';
    const cream = '#fff5d8';
    sky('#192047', '#aca0bc', 63);
    for (let i = 0; i < 64; i++) {
        const x = random() * 320;
        const y = random() * 39;
        const glow = Math.cos(turn * 2 + i * 7);
        dot(x, y, glow > 0 ? '#b3def0' : '#7d91c1');
        if (i % 6 === 0 && glow > 0.8) {
            rect(x - 1, y, 3, 1, '#95cde5');
            rect(x, y - 1, 1, 3, '#95cde5');
            dot(x, y, cream);
        }
    }
    for (const r of [29, 22, 16])
        disc(169, 24, r, '#8ee3ff20');
    disc(169, 24, 11, '#a9def0');
    disc(168, 23, 10, '#edfff0');
    rect(161, 23, 4, 2, '#cdf0e9');
    rect(164, 25, 3, 2, '#cdf0e9');
    rect(171, 17, 3, 2, '#cdf0e9');
    for (const [x, y, w] of [[13, 28, 67], [95, 15, 39], [132, 32, 40], [255, 27, 48]]) {
        cloud(x, y, w, '#6773a1', '#9ab7d1');
    }
    ridge(49, 11, 6, '#474a79', '#787ca8');
    ridge(55, 7, 1, '#303d63', '#475d83');
    for (let x = 0; x < 320; x += 3) {
        pine(x, 65, 5 + random() * 10, '#1a2c4d', '#253c5d', '#385472');
    }
    lake(64, '#517295', '#1c2f51', '#6a8fae', tick);
    for (let i = 0; i < 32; i++) {
        const w = 3 + random() * 13;
        const x = 169 + (random() - 0.5) * (10 + i) + Math.sin(turn * 3 + i) * 2;
        rect(x - w / 2, 64 + i, w, 1, i % 3 ? '#a6daed' : '#6daace');
    }
    for (const [x, h] of [[20, 94], [61, 73], [89, 60], [109, 76], [127, 46], [140, 30],
        [270, 42], [289, 64], [306, 83], [319, 95]]) {
        pine(x, 96, h, '#101d35', '#16354a', '#296060');
    }
    // A low fork, with moss along the illuminated lip.
    for (let x = 154; x < 320; x++) {
        const y = Math.round(71 - Math.max(0, 192 - x) * 0.32 - Math.max(0, x - 244) * 0.23);
        const h = 2 + Math.floor((x - 154) / 9);
        rect(x, y, 1, h, ink);
        if (h > 3)
            rect(x, y + 1, 1, h * 0.56, '#553344');
        if (h > 5)
            rect(x, y + 1, 1, 1 + random() * 2, '#905054');
        if (x < 180 || x > 243) {
            rect(x, y - random() * 2, 1, 2 + random() * 3, '#215255');
            dot(x, y - 1, '#71b481');
        }
    }
    for (let i = 0; i < 40; i++) {
        rect(269 + i, 39 + i * 0.6, 2, 2 + i * 0.18, ink);
        rect(269 + i, 39 + i * 0.6, 2, 1, '#765063');
    }
    for (const [x, y, side] of [[154, 59, -1], [160, 61, 1], [164, 62, -1],
        [269, 39, -1], [275, 42, 1], [279, 45, -1], [286, 49, 1], [265, 66, -1], [271, 65, 1]]) {
        for (let i = 0; i < 9; i++) {
            const w = Math.min(i + 1, 9 - i, 4);
            const dx = x + side * i;
            rect(dx, y - i - w, 1, 2 * w, '#10293a');
            rect(dx, y - i - w, 1, w, i < 4 ? '#28705e' : '#5fa978');
            rect(dx, y - i, 1, w - 1, '#1e514e');
        }
    }
    // Each row starts on the centre feather. Moonlight catches the left wing.
    const plumage = {
        k: ink, s: '#542937', b: '#8e4332', c: '#cc703c', g: '#f6b75e', t: '#ffda93', f: cream,
    };
    function feathers(top, rows) {
        rows.forEach((row, y) => {
            for (let i = 0; i < row.length; i++) {
                const color = plumage[row[i]];
                if (!color)
                    continue;
                dot(230 - i, top + y, color);
                if (i)
                    dot(230 + i, top + y, row[i] === 'g' ? plumage.c : color);
            }
        });
    }
    feathers(46, [
        'kkkkkkkkkkkkkkkkk',
        'ssssssssssssssssbk',
        'ssssssssssssssbbcgk',
        'bbbbbbbbbbbbbcccbcgk',
        'bbbbbbbbbbbsbcccbccgk',
        'ggggggggggbsbbcccbbgk',
        'tttttttttggsbgbbbbbcgk',
        'tttttttttggksccbbccbgk',
        'ftttcctttggksbbbsbbbgk',
        'fftttctttggksbbbbbbcgk',
        'fffttttttcgksbccbbbcgk',
        'ftttttttttgksbbbsbcbgk',
        'ctttttttttgksbbsbbcbgk',
        'tttttcttttgksbsbbcbsk',
        'ttttccctttgksbsbbcbsk',
        'tttttttttggksbsbcbssk',
        'ttttttttggksbsbcbssk',
        'ttttttttggksbsbbssk',
        'gtttttttggksbbbssk',
        'ggtttttggksbbbssk',
        'ggggggggbsbsssk',
        'cggggggbbssssk',
        'bcccccbbbsssk',
        'sbbbbbssssk',
        'kkkkkkkkkk',
    ]);
    const top = 17 + Math.round(0.65 * Math.sin(3 * turn));
    feathers(top, [
        '...................kkk',
        '.................kkggk',
        '...............kkggcbk',
        '.............kkggccbbk',
        'kkkkkkkkkk..kggcccbbsk',
        'ggggggggggkkgcccbbssk',
        'ccccccccccggccbbssbbk',
        'ccgbbccgbccccbbbbbcck',
        'cccbccccbccbbbbbcccgk',
        'bcccccbbbbbcccccbbbcgk',
        'bbbbbbccggggggggccbbgk',
        'bbbcggttttttttttggccgk',
        'sbcgttffffffffffttgcbgk',
        'bcgtfffffffffffffttgbgk',
        'bgtffffffffffffffftgcgk',
        'gtffffffffffffffffttcgk',
        'tfffffffffffffffffftcbk',
        'tfffffffffffffffffftcbk',
        'tfffffffffffffffffftcbk',
        'tfffffffffffffffffftcbk',
        'tfffffffffffffffffftcbk',
        'ttfffffffffffffffftgbsk',
        'ttfffffffffffffffttgbsk',
        'gttfffffffffffffttgbsk',
        'cgttffffffffffftggbbsk',
        'bcgttffffffffttggbcsk',
        'sbcgtttttttttggbbcsk',
        'bsbccgggggggcbbbssk',
        'bbsbbbbbbbbbbbsssk',
        'bbbssssssssssssk',
        'sssssssssssskk',
        'kkkkkkkkkkkk',
    ]);
    const blink = Math.min(Math.abs(tick - 19), Math.abs(tick - 67));
    const glance = tick > 19 && tick < 39;
    const eye = top + 18;
    for (const x of [221, 239]) {
        if (blink === 0) {
            rect(x - 5, eye + 1, 11, 2, ink);
            rect(x - 6, eye, 2, 2, ink);
            rect(x + 5, eye, 2, 2, ink);
        }
        else {
            disc(x, eye, 7, ink);
            disc(x, eye, 6, gold);
            const px = x + (glance ? -1 : 0);
            const py = eye + (glance ? 1 : 0);
            disc(px, py, 4, '#191425');
            rect(px - 2, py - 3, 3, 3, '#ffffff');
            dot(px + 2, py + 2, cream);
            if (blink === 1) {
                rect(x - 6, eye - 7, 13, 4, cream);
                rect(x - 6, eye - 3, 13, 2, ink);
            }
        }
        rect(x - 2, eye + 8, 4, 1, '#e89150');
    }
    for (let i = 0; i < 7; i++) {
        const w = Math.min(i + 1, 3, 6 - i);
        rect(230 - w, eye + 3 + i, 2 * w + 1, 1, ink);
        if (w && i)
            rect(231 - w, eye + 3 + i, 2 * w - 1, 1, i < 4 ? gold : '#ef8132');
    }
    // Rolled vellum tucked under one foot, with a coil visible at the left.
    rect(180, 57, 43, 15, ink);
    rect(181, 58, 41, 13, '#c47746');
    rect(181, 58, 40, 10, '#ffcf7a');
    rect(181, 59, 40, 4, cream);
    rect(181, 65, 40, 1, '#e59a51');
    rect(205, 62, 13, 1, '#ffdf92');
    for (const [w, h, color] of [[5, 7, ink], [4, 6, cream], [3, 5, '#9b5139'], [2, 4, gold], [1, 2, '#713542']]) {
        rect(180 - w, 66 - h, w * 2 + 1, h * 2 - 3, color);
        rect(181 - w, 64 - h, w * 2 - 1, h * 2 + 1, color);
    }
    rect(196, 57, 6, 15, '#861f34');
    rect(197, 58, 3, 13, '#f13c32');
    rect(197, 59, 2, 3, '#ff9360');
    for (const side of [-1, 1]) {
        for (let i = 0; i < 12; i++) {
            const x = 197 + side * (2 + i / 3) + Math.sin(turn * 2) * i / 11;
            rect(x, 68 + i, 5, 1, '#721f35');
            rect(x + 1, 68 + i, 3, 1, i < 5 ? '#b53336' : '#ee4230');
        }
    }
    disc(199, 66, 7, ink);
    disc(199, 66, 6, '#a42037');
    disc(199, 65, 5, '#ff693b');
    disc(199, 66, 4, '#d62732');
    rect(197, 66, 5, 1, '#ff9951');
    rect(199, 64, 1, 5, '#ff9951');
    for (const [x, y] of [[215, 57], [237, 70]]) {
        for (const dx of [-3, 0, 3]) {
            const base = dx ? y : y - 1;
            rect(x + dx - 2, base - 1, 4, 6, ink);
            rect(x + dx - 1, base, 2, 4, '#e78136');
            rect(x + dx - 1, base, 2, 2, gold);
        }
    }
}
