import { frames, pixels } from './pixel.js';
// The fair's first balloon lifts off above the lake.
export function vote(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, lake, cloud, random } = pixels(ctx, 753);
    const turn = (frame / frames) * Math.PI * 2;
    const ink = '#35202a';
    const cream = '#fff5d8';
    const gold = '#ffcb73';
    sky('#ef8873', '#ffe6a4', 62);
    for (const r of [36, 27, 20, 15])
        disc(161, 32, r, '#ffe98b4d');
    disc(161, 32, 10, '#fffbd2');
    for (const [x, y, w] of [[23, 27, 59], [86, 21, 36], [128, 14, 46], [170, 38, 24], [230, 21, 49], [270, 13, 31]]) {
        cloud(x, y, w, '#ffcb90', cream);
    }
    for (const [x, y] of [[123, 32], [132, 27], [141, 29]]) {
        rect(x, y, 2, 1, '#824754');
        dot(x + 2, y + 1, '#824754');
        rect(x + 3, y, 2, 1, '#824754');
    }
    ridge(47, 11, 5, '#da7967', '#ffa96b');
    ridge(52, 8, 2, '#88546a', '#b86963');
    ridge(57, 5, 4, '#425365', '#70556a');
    for (let x = 0; x < 320; x += 3) {
        pine(x, 62, 3 + random() * 5, '#274048', '#355456', '#55695a');
    }
    lake(62, '#7fc8ae', '#295267', '#a8e2c5', frame);
    for (let y = 62; y < 96; y++) {
        const x = 161 + 2 * Math.sin(turn * 3 + y) + random() * 10 - 5;
        const w = 4 + random() * 13;
        rect(x - w, y, 2 * w, 1, '#ffcc786e');
        rect(x - w / 2, y, w, 1, y % 3 ? '#ffdb88' : cream);
    }
    for (const [x, h] of [
        [29, 55], [72, 69], [96, 43], [116, 37], [126, 23], [135, 18],
        [224, 20], [267, 32], [278, 24], [292, 47], [311, 72],
    ]) {
        pine(x, 66, h, '#203936', '#28544a', '#78a953');
    }
    for (let x = 0; x < 142; x++) {
        const y = 67 + Math.floor((142 - x) / 13);
        rect(x, 62, 1, y - 61, '#203936');
        rect(x, y + 1, 1, random() * 4, '#23536499');
    }
    // Grass and a winding trail down to the landing.
    rect(257, 62, 63, 6, '#28544a');
    for (let y = 64; y < 96; y++) {
        const x = Math.round(197 + (y - 79) ** 2 / 10 + random() * 3);
        rect(x, y, 320 - x, 1, '#203936');
        rect(x + 4, y, 320 - x, 1, y < 83 ? '#659d47' : '#387753');
        rect(x + 4, y, 3 + random() * 9, 1, '#b4dc5d');
    }
    for (let i = 0; i < 100; i++) {
        const y = 69 + random() * 26;
        rect(217 + random() * 99, y, 2 + random() * 5, 1, y < 83 ? '#a0c94a' : '#28544a');
    }
    for (let i = 0; i < 23; i++) {
        const x = 245 - i / 2 + 7 * Math.sin(i / 4);
        rect(x - i / 2, 73 + i, 7 + i + random() * 4, 1, i % 4 ? '#db8d4b' : gold);
    }
    for (const x of [171, 185, 199]) {
        rect(x, 75, 3, 7, ink);
        rect(x, 78, 1, 3, '#b36540');
        rect(x - 2, 82, 7, 1, '#244355');
    }
    rect(167, 74, 44, 4, ink);
    for (let x = 168; x < 211; x += 5) {
        rect(x, 74, 4, 3, '#a25332');
        rect(x, 74, 4, 1, gold);
    }
    // The pennants lift slightly in the breeze.
    function bunting(x, top, end, rise) {
        for (const [px, py] of [[x, top], [end, top - rise]]) {
            rect(px - 1, py, 3, 75 - py, ink);
            rect(px, py, 1, 74 - py, '#cf7139');
            rect(px - 2, py - 4, 5, 5, ink);
            rect(px - 1, py - 3, 3, 3, gold);
            dot(px - 1, py - 3, cream);
        }
        const colors = ['#ff6240', '#ffcb46', '#40d3cd', '#ee5068'];
        const cord = (t) => top - rise * t + 36 * t * (1 - t);
        const span = end - x;
        for (let dx = 4; dx < span; dx += 8) {
            const y = cord(dx / span);
            const color = colors[Math.floor(dx / 8) % 4];
            for (let k = -2; k <= 2; k++) {
                const edge = cord((dx + k) / span);
                rect(x + dx + k, edge, 1, 3, color);
                if (k < 1)
                    dot(x + dx + k, edge + 1, cream);
            }
            rect(x + dx - 1, y + 3, 3, 2, color);
            dot(x + dx + Math.round(Math.sin(turn * 3 - dx)), y + 5, color);
        }
        for (let dx = 1; dx < span; dx++)
            dot(x + dx, cord(dx / span), ink);
    }
    bunting(169, 56, 217, -1);
    bunting(271, 49, 303, 13);
    // Striped canvas, an open flap, and a scalloped valance.
    rect(224, 72, 46, 4, '#28544a');
    rect(226, 56, 39, 18, ink);
    rect(237, 63, 16, 10, '#74313b');
    rect(241, 63, 8, 10, ink);
    rect(241, 74, 10, 1, gold);
    rect(241, 75, 12, 1, '#b36540');
    for (let i = 0; i < 14; i++) {
        const fold = Math.floor(i / 2);
        rect(227, 59 + i, 17 - fold, 1, '#ffe394');
        rect(248 + fold, 59 + i, 16 - fold, 1, '#d47952');
        rect(240 - fold, 59 + i, 4, 1, '#e34836');
        rect(248 + fold, 59 + i, 4, 1, '#ab3242');
    }
    for (const x of [229, 259])
        rect(x, 62, 3, 11, '#b53336');
    rect(245, 31, 1, 12, ink);
    for (let i = 0; i < 11; i++) {
        const wave = (i / 9) * Math.sin(turn * 3 - i / 2);
        const top = Math.round(31 + wave + i / 5);
        rect(246 + i, top, 1, 37 + wave - i * 0.3 - top, '#c63350');
        dot(246 + i, top, '#ff7741');
    }
    disc(245, 40, 2, ink);
    disc(245, 40, 1, gold);
    function stripes(x, y, w, cloth, shade = cloth, shadow = 7) {
        for (let j = 0; j < 7; j++) {
            const a = Math.round(w * j / 7);
            const b = Math.round(w * (j + 1) / 7);
            rect(x + a, y, b - a, 1, j >= shadow ? shade[j] : cloth[j]);
            if (shade !== cloth && b - a >= 4)
                dot(x + b - 1, y, shade[j]);
        }
    }
    const fabric = ['#ff7141', cream, '#f64735', '#ffe7a1', '#cc3045', '#ffcb73', '#902d48'];
    for (let row = 0; row < 17; row++) {
        const w = 3 + Math.round(39 * (row / 16) ** 1.4);
        const left = 245 - Math.floor(w / 2);
        rect(left - 1, 41 + row, w + 2, 1, ink);
        stripes(left, 41 + row, w, fabric);
    }
    for (let j = 0; j < 7; j++) {
        const x = 224 + j * 6;
        rect(x - 1, 58, 8, 4, ink);
        rect(x, 62, 6, 1, ink);
        rect(x, 58, 6, 2, fabric[j]);
        rect(x + 1, 60, 4, 2, fabric[j]);
        rect(x, 58, 6, 1, gold);
    }
    for (const x of [241, 249]) {
        rect(x - 1, 63, 3, 4, ink);
        rect(x - 1, 64, 3, 2, '#ff913c');
        rect(x, 64, 1, 2, cream);
    }
    // The balloon's gores taper toward the burner. The basket rides with the envelope.
    const bx = 200 + Math.round(2 * Math.sin(turn));
    const by = 22 + Math.round(2 * Math.sin(2 * turn));
    const shape = [
        5, 7, 9, 10, 11, 12, 13, 13, 14, 14, 14, 14, 14, 14,
        13, 13, 12, 11, 10, 9, 8, 7, 6, 5, 5, 4, 4,
    ];
    const bright = ['#a13b61', '#4cd4d7', cream, '#ff6341', '#ffe483', '#279db5', '#723557'];
    const shade = ['#6d2c4a', '#2489ac', '#f8b764', '#cb3041', '#f49349', '#315783', '#51374b'];
    shape.forEach((half, row) => {
        const w = half * 2 - 1;
        const left = bx - half + 1;
        rect(left - 1, by + row, w + 2, 1, ink);
        if (row === 0 || row === shape.length - 1)
            return;
        stripes(left, by + row, w, bright, shade, (23 - row) / 2);
        if (row > 3 && row < 13)
            rect(left, by + row, 2, 1, '#ff7856');
    });
    rect(bx - 6, by + 5, 2, 1, cream);
    rect(bx - 9, by + 7, 2, 3, '#b4f8ed');
    const burner = by + shape.length;
    for (const dx of [-3, 3])
        rect(bx + dx, burner, 1, 5, ink);
    rect(bx - 2, burner - 1, 5, 1, '#b53336');
    rect(bx - 1, burner, 3, 2, '#ff7141');
    dot(bx, burner, cream);
    rect(bx - 4, burner + 4, 9, 2, ink);
    rect(bx - 3, burner + 6, 7, 4, ink);
    rect(bx - 3, burner + 5, 7, 1, gold);
    rect(bx - 2, burner + 6, 5, 3, '#c9753d');
    rect(bx - 2, burner + 6, 2, 2, '#ffb253');
    for (const [x, h] of [[60, 82], [89, 49], [319, 77]]) {
        pine(x, 89, h, '#102625', '#28544a', '#78a953');
    }
    for (const [x, y] of [[211, 81], [219, 85], [266, 80], [282, 76], [274, 89]]) {
        for (let i = 0; i < 4; i++) {
            const h = Math.round(2 + random() * 4);
            rect(x + i * 3, y - h, 1, h, '#8fd357');
            rect(x + i * 3 - 1, y - h, 3, 2, i % 3 ? '#ff7141' : '#ffd34e');
            dot(x + i * 3 - 1, y - h, cream);
        }
    }
    for (let x = 0; x < 320; x++) {
        const y = Math.min(96, 100 - ((x - 201) / 29) ** 2 - random() * 3);
        rect(x, y, 1, 96 - y, '#102625');
    }
}
