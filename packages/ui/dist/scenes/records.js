import { frames, pixels } from './pixel.js';
// The keeper of the archives has claimed the last patch of sun.
export function records(ctx, frame) {
    const { rect, dot, disc, pine, sky, ridge, cloud, random } = pixels(ctx, 834);
    const turn = ((frame % frames) * 2 * Math.PI) / frames;
    const ink = '#281c29';
    const wood = '#5b3030';
    const copper = '#c9753d';
    const gold = '#ffcb73';
    const cream = '#fff5d8';
    const ginger = '#f3913c';
    const rust = '#b54a28';
    sky('#f98273', '#ffe6a4', 46);
    for (const r of [22, 17, 12])
        disc(227, 22, r, '#ffe48355');
    disc(227, 22, 8, '#fffac8');
    cloud(188, 23, 32, '#ffc183', cream);
    cloud(236, 17, 26, '#ffbc82', cream);
    ridge(37, 7, 5, '#c66a5a', '#f69561');
    ridge(43, 8, 2, '#77455a', '#a15b62');
    for (let x = 190; x < 269; x += 6) {
        pine(x, 66, 17 + Math.abs(227 - x) * 0.42 + random() * 8, '#24313a', '#35484b', '#6f6552');
    }
    // Arched oak window, with the inner edges catching the light.
    for (const x of [212, 239]) {
        rect(x, 0, 4, 64, wood);
        rect(x === 212 ? x + 3 : x, 0, 1, 64, copper);
    }
    rect(188, 32, 79, 4, wood);
    rect(188, 32, 79, 1, gold);
    for (let x = 188; x <= 266; x++) {
        const y = 35 - Math.round(Math.sqrt(Math.max(0, 36 ** 2 - (x - 227) ** 2)) * 0.77);
        rect(x, 0, 1, y, ink);
        rect(x, y - 5, 1, 4, '#894130');
        rect(x, y - 2, 1, 1, copper);
        if (Math.abs(x - 227) >= 36)
            rect(x, y, 1, 65 - y, wood);
    }
    const bindings = ['#a83f38', '#337468', '#43557b', '#b46331', '#75354c', '#4c7041'];
    function stack(x, y) {
        for (let i = 0; i < 3; i++) {
            const left = x + [0, 2, 1][i];
            const top = y - 6 * (i + 1);
            rect(left, top, 18, 6, ink);
            rect(left + 1, top + 1, 16, 4, bindings[2 * i]);
            rect(left + 4, top + 2, 12, 2, '#da995f');
            rect(left + 4, top + 2, 9, 1, gold);
        }
    }
    for (const left of [0, 63, 126, 266]) {
        rect(left, 0, 63, 96, ink);
        for (const y of [16, 41, 66, 91]) {
            let x = left + 4;
            if ((left === 126 && y === 41) || (left === 266 && y === 66) || y === 91) {
                stack(x, y);
                x += 21;
            }
            while (x + 4 <= left + 59) {
                const w = Math.min(4 + Math.floor(random() * 5), left + 59 - x);
                const h = 12 + Math.floor(random() * 9);
                const binding = bindings[Math.floor(random() * bindings.length)];
                rect(x, y - h, w, h, binding);
                rect(x, y - h, 1, h, '#ffc3674a');
                rect(x + w - 1, y - h, 1, h, '#301a304f');
                for (const dy of [3, h - 3])
                    rect(x, y - dy, w - 1, 1, '#fabe6799');
                if (w > 5) {
                    rect(x + 1, y - h + 5, w - 3, 3, wood);
                    rect(x + 2, y - h + 6, w - 5, 1, gold);
                }
                x += w + 1;
            }
            rect(left, y, 63, 4, wood);
            rect(left, y, 63, 1, copper);
            rect(left + 2, y + 1, 59, 1, '#904630');
        }
        for (const x of [left, left + 59]) {
            rect(x, 0, 4, 96, wood);
            rect(x, 0, 1, 96, '#a35435');
        }
    }
    for (let i = 0; i < 6; i++)
        rect(0, 0, 181 - i * 15, 96, '#21192932');
    // Heart-shaped ivy leaves spill over the right side of the arch.
    for (const [start, length] of [[253, 21], [263, 46], [277, 28]]) {
        for (let i = 0; i < length; i++) {
            const x = start + Math.round(2 * Math.sin(i / 6));
            dot(x, i, '#203936');
            if (i % 5)
                continue;
            const left = x - (i % 10 ? 6 : 1);
            rect(left, i, 8, 5, '#203936');
            rect(left + 2, i + 5, 4, 2, '#203936');
            rect(left + 1, i, 6, 4, '#28544a');
            rect(left + 2, i + 2, 3, 4, '#387753');
            rect(left + 1, i, 3, 3, '#669748');
            rect(left + 1, i, 2, 1, '#a3c871');
        }
    }
    // A sloping ladder hangs from two brass rollers.
    rect(0, 12, 187, 4, ink);
    rect(0, 12, 187, 2, copper);
    for (let y = 22; y < 94; y += 10) {
        const x = 167 - Math.floor(y / 4);
        rect(x, y, 17, 5, ink);
        rect(x, y, 17, 3, '#a25031');
        rect(x, y, 17, 1, gold);
    }
    for (const start of [164, 180]) {
        for (let y = 12; y < 96; y += 4) {
            const x = start - (y - 12) / 4;
            rect(x - 1, y, 7, 4, ink);
            rect(x, y, 4, 4, '#99472f');
            rect(x + 2, y, 2, 4, copper);
            rect(x + 4, y, 1, 4, gold);
        }
        disc(start + 2, 12, 4, ink);
        disc(start + 2, 12, 3, copper);
        disc(start + 2, 12, 1, wood);
        rect(start + 1, 10, 3, 1, gold);
    }
    // Drawers and a tufted pine-green cushion.
    rect(189, 64, 77, 32, ink);
    for (const x of [190, 228]) {
        rect(x, 79, 37, 16, wood);
        rect(x + 2, 81, 33, 11, '#864032');
        rect(x + 2, 81, 33, 1, copper);
        rect(x + 13, 85, 11, 5, ink);
        rect(x + 14, 85, 9, 3, copper);
        rect(x + 15, 85, 7, 1, gold);
    }
    rect(181, 68, 93, 10, ink);
    rect(182, 69, 91, 7, '#904630');
    rect(182, 69, 91, 3, copper);
    rect(183, 69, 89, 1, gold);
    stack(180, 69);
    rect(200, 63, 57, 8, ink);
    rect(201, 64, 55, 6, '#28544a');
    rect(202, 64, 53, 3, '#478865');
    for (let x = 204; x < 254; x += 5)
        rect(x, 68, 2, 1, '#a3c871');
    // Bands of sunlight cross the shelves. Dust lifts and fades in each shaft.
    for (const [start, w] of [[200, 6], [207, 17], [235, 10]]) {
        for (let y = 20; y < 96; y++) {
            const x = start - Math.floor((y - 20) * 0.85);
            rect(x, y, w, 1, y < 70 ? '#ffd27826' : '#ffd27817');
        }
        for (let i = 0; i < 8; i++) {
            const age = ((frame + i * 12 + start) % frames) / frames;
            const y = 88 - 60 * age;
            const x = start - (y - 20) * 0.85 + w * random() + Math.sin(turn * 2 + i) * 2;
            if (age > 0.04 && age < 0.96)
                dot(x, y, age > 0.2 && age < 0.8 ? cream : '#ffcb7399');
        }
    }
    // The tabby's striped back rises one pixel with each breath.
    const breath = Math.sin(turn * 3) > 0.2 ? 1 : 0;
    for (let x = 212; x <= 246; x++) {
        const y = 45 + Math.floor(((x - 229) / 5) ** 2) - breath;
        rect(x, y, 1, 66 - y, ink);
        if (x === 246)
            continue;
        rect(x, y + 1, 1, 64 - y, rust);
        rect(x, y + 1, 1, 60 - y, ginger);
        if (x % 7 < 3)
            rect(x, y + 1, 1, x % 7 === 1 ? 7 : 5, rust);
        dot(x, y + 1, gold);
    }
    const fur = { k: ink, o: ginger, r: rust, y: gold, w: cream, p: '#ef7760' };
    const face = [
        '..kk..............kk..',
        '..kyk............kyk..',
        '..kyyk..........kyyk..',
        '..kypykkkkkkkkkkypyk..',
        '..kyppoyyyyyyyyoppyk..',
        '..kypporroorroorppok..',
        '..kyooorroorroorooork.',
        '.kyooooooorrooooooork.',
        '.kyoooooooooooooooorrk',
        'kyookooookwwkooookoork',
        'kyoookkkkowwokkkkooork',
        'kyoooooowwwwwwooooorrk',
        '.kwwwwwwwwppwwwwwwwwk.',
        '.kywwwwwwwwwwwwwwwwyk.',
        '..kkywwwwwwwwwwwwykk..',
        '....kkkkkkkkkkkkkk....',
    ];
    face.forEach((row, y) => {
        for (let x = 0; x < row.length; x++)
            if (fur[row[x]])
                dot(200 + x, 47 + y, fur[row[x]]);
    });
    for (const x of [202, 215]) {
        rect(x, 62, 9, 5, ink);
        rect(x + 1, 62, 7, 4, gold);
        rect(x + 1, 62, 6, 3, cream);
        dot(x + 3, 65, rust);
    }
    // The tip curls over the sill and flicks twice before settling.
    const flick = [0, 1, 2, 3, 3, 2, 0, -1, -2, -1, 0, 1, 1, 0][(frame + 28) % 48] ?? 0;
    for (const outline of [true, false]) {
        for (let i = 0; i <= 21; i++) {
            const x = 241 + Math.min(i, 8) * 0.4 + Math.max(0, i - 13) * 0.9 + flick * (i / 21) ** 2;
            const y = 59 + Math.min(i, 18) - Math.max(0, i - 18) * (1 + flick / 3);
            const color = i > 17 ? cream : i % 7 < 3 ? rust : ginger;
            disc(x, y, outline ? 4 : 3, outline ? ink : color);
            if (!outline)
                dot(x - 2, y, i > 17 ? cream : gold);
        }
    }
}
