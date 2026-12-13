import { frames, pixels } from './pixel.js';
// The pass is clouded over. A signal fire burns above the tree line.
export function moderation(ctx, frame) {
    const { rect, dot, disc, sky, ridge, pine, cloud, random } = pixels(ctx, 1847);
    const turn = ((frame % frames) * Math.PI * 2) / frames;
    const ink = '#191f35';
    const gold = '#ffbe55';
    sky('#405684', '#c0ece9', 57);
    rect(0, 57, 320, 39, '#c0ece9');
    for (const [x, y, w] of [
        [5, 23, 93], [80, 12, 85], [153, 8, 47], [121, 19, 35],
        [246, 13, 74], [279, 20, 58], [184, 35, 52], [47, 32, 53],
    ])
        cloud(x, y, w, y < 17 ? '#50678d' : '#7c9db7', '#b4d8df');
    // Bands of snow follow the broken faces of the distant peaks.
    ridge(45, 10, 3, '#7797b2', '#abd2dc');
    for (const [cx, top, h] of [[47, 24, 31], [112, 33, 22], [138, 25, 33], [274, 22, 33]]) {
        for (let i = 0; i < h; i++) {
            const w = Math.round(i * 1.24 + random() * 2);
            const edge = cx - Math.round(i * 0.42 + 1.5 * Math.sin(i / 3));
            rect(cx - w, top + i, w * 2 + 1, 1, '#59769a');
            rect(cx - w, top + i, edge - cx + w + 1, 1, i < 10 ? '#c6e6eb' : '#87aec5');
            if (i < 14)
                rect(cx + i, top + i, 1 + random() * 3, 1, '#99bbd0');
            if (i > 5)
                rect(edge - 3, top + i, 2, 1, '#7091b0');
        }
    }
    ridge(54, 9, 5.7, '#46728b', '#789eb0');
    for (let x = 0; x < 320; x += 3) {
        const h = 5 + 8 * random() + Math.min(20, Math.abs(x - 182) * 0.22);
        pine(x, 70, h, '#305972', '#366780', '#487c90');
    }
    for (let i = 0; i < 28; i++) {
        const x = random() * 320 + 7 * Math.sin(turn + i);
        const y = 49 + random() * 18;
        rect(x, y, 11 + 44 * random(), 1 + random(), '#c3e6e859');
    }
    rect(0, 66, 320, 30, '#8bb6c5');
    ridge(76, 10, 3.5, '#21485b', '#326477');
    // Ravens bank around the same updraft, briefly folding their wings.
    for (const [offset, radius, mid] of [[0, 22, 28], [0.9, 17, 22], [2.2, 28, 32]]) {
        const angle = turn + offset;
        const x = 173 + radius * Math.sin(angle);
        const y = mid + 5 * Math.cos(angle);
        const wing = Math.round(Math.sin(8 * turn + offset) - 0.4);
        rect(x - 1, y, 3, 1, ink);
        for (const side of [-1, 1]) {
            dot(x + 2 * side, y + wing, ink);
            dot(x + 3 * side, y + wing + side * Math.sin(angle), ink);
        }
    }
    for (const [x, h] of [
        [9, 74], [49, 50], [84, 63], [107, 35], [129, 49], [146, 35],
        [158, 25], [172, 18], [184, 29], [254, 39], [266, 55], [286, 64], [314, 78],
    ])
        pine(x, 87, h, '#172f40', '#205155', '#44827a');
    // Battered stone courses widen towards the foot. The eastern face stays cool.
    for (let i = 0; i < 8; i++) {
        const y = 47 + 4 * i;
        const left = 207 - Math.floor(i / 3);
        const right = 442 - left;
        rect(left, y, right - left + 1, 4, ink);
        for (let x = left + 1; x < right;) {
            const width = Math.min(x < 226 ? 226 - x : right - x, 5 + Math.floor(random() * 5));
            rect(x, y, width, 4, x < 226 ? '#444760' : '#272d46');
            rect(x, y, width - 1, 3, x >= 226 ? '#354059' : random() < 0.5 ? '#707992' : '#636980');
            rect(x, y, width - 1, 1, x >= 226 ? '#49546d' : '#94a1b2');
            if (x === left + 1)
                rect(x, y, 2, 3, '#b0c0c7');
            x += width;
        }
    }
    for (const [x, y] of [[213, 55], [221, 55], [231, 63]]) {
        rect(x - 2, y + 1, 5, 9, ink);
        rect(x - 1, y, 3, 9, ink);
        rect(x - 1, y + 2, 3, 7, '#e75e2c');
        rect(x, y + 1, 1, 7, '#fff09a');
        rect(x - 3, y + 10, 7, 1, '#b78e78');
    }
    for (const x of [204, 213, 222, 231]) {
        rect(x, 46, 7, 4, ink);
        rect(x + 2, 50, 5, 2, ink);
        rect(x + 1, 47, 4, 2, '#754945');
        rect(x + 1, 47, 2, 2, '#c9753d');
    }
    rect(201, 41, 41, 6, ink);
    rect(202, 42, 39, 3, '#644653');
    rect(202, 42, 28, 3, '#a76148');
    rect(201, 41, 41, 1, gold);
    for (let x = 201; x <= 235; x += 17) {
        rect(x, 36, 7, 7, ink);
        rect(x + 1, 37, 5, 5, '#7d5760');
        rect(x + 1, 37, 5, 1, '#ffac54');
        rect(x < 221 ? x + 5 : x + 1, 38, 1, 4, '#e88446');
    }
    // The iron basket catches the light from three tongues of flame.
    for (const r of [26, 20, 15, 11])
        disc(221, 30, r, '#ff9a3024');
    for (const [cx, height, half] of [[214, 12, 5], [227, 14, 5], [220, 21, 7]]) {
        const h = height + Math.round(1.5 * Math.sin(8 * turn + cx));
        for (let i = 0; i < h; i++) {
            const t = i / h;
            const x = cx + t * (4 + 2 * Math.sin(i / 3 - 6 * turn + cx));
            const w = Math.round(half * (1 - t * t) + Math.sin(i / 2 - 9 * turn));
            rect(x - w, 35 - i, 2 * w + 1, 1, '#ea4b28');
            if (w > 1)
                rect(x - w + 1, 35 - i, 2 * w - 1, 1, '#ff9428');
            if (w > 2)
                rect(x - w + 2, 35 - i, 2 * w - 3, 1, '#ffe46b');
            if (t < 0.55)
                rect(x - 2, 35 - i, 5, 1, '#fff9da');
        }
    }
    for (let i = 0; i < 8; i++) {
        const age = ((frame + 3 * i) % 24) / 24;
        const x = 211 + (i * 13) % 21 + age * 12 + Math.sin(9 * age);
        rect(x, 29 - age * 23, 1, age < 0.5 ? 2 : 1, age < 0.7 ? '#fff49a' : gold);
    }
    for (let i = 0; i < 6; i++) {
        rect(208 + i, 35 + i, 27 - 2 * i, 1, ink);
        rect(209 + i, 35 + i, 25 - 2 * i, 1, i < 2 ? gold : '#8a3f34');
    }
    for (let x = 214; x <= 230; x += 4)
        rect(x, 36, 2, 5, ink);
    // Turf and fractured rock on the lip of the pass.
    for (let x = 0; x < 320; x += 5) {
        const y = Math.round(76 + Math.min(27, Math.max(0, 202 - x)) * 0.65 - random() * 3);
        rect(x, y, 5, 96 - y, '#142638');
        rect(x, y, 4, 5 + random() * 13, '#35445a');
        rect(x, y, 2, 3 + random() * 9, '#526476');
        rect(x, y, 5, 4, '#28544a');
        rect(x, y, 5, 2, '#46866b');
        rect(x, y, 3, 1, '#94c785');
    }
    for (const [x, h] of [
        [23, 91], [78, 68], [103, 56], [119, 36], [142, 29], [163, 17],
        [195, 32], [244, 38], [257, 28], [281, 64], [307, 94], [319, 71],
    ])
        pine(x, 98, h, '#101e2b', '#153739', '#28605a');
    for (let x = 0; x < 320; x++) {
        const y = 96 - Math.min(19, ((x - 194) / 24) ** 2) - 4 * random();
        rect(x, y, 1, 96 - y, '#101e2b');
    }
}
