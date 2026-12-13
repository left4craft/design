import { pixels } from './pixel.js';
// The last crossing. Only the torn pennant, rooks and lake still move.
export function offline(ctx, frame) {
    const { rect, dot, disc, pine, sky, ridge, lake, random } = pixels(ctx, 87);
    const turn = (frame * Math.PI * 2) / 96;
    const ink = '#171321';
    const slate = '#322038';
    const rust = '#853643';
    const ember = '#ff7450';
    sky('#451630', '#ff7141', 61);
    for (let i = 0; i < 67; i++)
        dot(320 * random(), 28 * random(), '#ffc59a82');
    // A sliver of the sun's lower limb is still visible through the cloud break.
    for (const radius of [39, 31, 26, 20, 17])
        disc(201, 25, radius, '#ff542e32');
    disc(201, 25, 15, '#ff8b4c');
    disc(201, 25, 14, '#fff1ab');
    disc(201, 24, 13, '#522033');
    disc(201, 23, 12, '#251529');
    for (const [x, y, width] of [
        [9, 19, 71],
        [72, 25, 58],
        [116, 10, 65],
        [154, 31, 38],
        [211, 18, 19],
        [253, 23, 48],
        [273, 8, 67],
    ]) {
        rect(x, y, width, 2, '#702039');
        rect(x + width * 0.3, y - 2, width * 0.55, 2, '#702039');
        rect(x - 5, y + 2, width * 0.8, 1, '#ff794c');
        rect(x + width * 0.8, y + 4, width * 0.35, 1, '#ff9e5f');
    }
    ridge(46, 11, 2, '#ba3b43', '#ff7141');
    ridge(51, 9, 3, '#8c2844', '#c74144');
    ridge(56, 5, 5, '#57213e', '#903145');
    for (let x = 0; x < 320; x += 3) {
        const h = 5 + random() * 9 + 0.12 * Math.abs(x - 199);
        pine(x, 62, h, '#431c37', '#57213e', '#712540');
    }
    lake(61, '#e54543', '#49162e', '#ff774750', frame);
    for (let y = 61; y < 96; y++) {
        const w = 4 + random() * 17;
        const wave = Math.sin(y + turn * 2);
        const x = 201 - w / 2 + (random() - 0.5) * 8 + wave * 2;
        rect(x - 5, y, w + 10, 1, '#ff662f9a');
        rect(x, y, w, 1, wave > 0.4 ? '#ffbb74' : '#ff7a45');
    }
    // A narrow crossing, snapped at the deepest point of the cove.
    for (const x of [160, 175, 222, 237]) {
        rect(x, 48, 3, 26, ink);
        rect(x, 48, 2, 1, ember);
        rect(x + (x < 201 ? 2 : 0), 49, 1, 11, rust);
        rect(x - 1, 51, 5, 1, slate);
        rect(x - 3, 74, 10, 1, '#f56b4e');
    }
    for (const side of [1, -1]) {
        const start = side === 1 ? 158 : 242;
        for (let i = 0; i < 32; i++) {
            const x = start + side * i;
            const drop = Math.round(Math.max(0, i - 18) ** 2 / 19);
            const y = 54 + drop;
            if (i % 5 !== 4)
                rect(x, y, 1, 3, ink);
            dot(x, y, '#b84d44');
            dot(x, 49 + Math.round(Math.abs(Math.sin(i * 0.19)) * 2) + drop, ink);
            if (i % 8 === 0)
                rect(x, y - 4, 1, 5, ink);
            if (i < 12)
                rect(x, 56 + i, 2, 2, ink);
        }
    }
    rect(189, 61, 1, 9, ink);
    rect(211, 62, 2, 5, ink);
    // Sheer rock, cut into stacked facets with coral edges above the waterline.
    for (const [x, y, width, base] of [
        [0, 42, 130, 79],
        [127, 48, 20, 78],
        [144, 51, 21, 75],
        [230, 51, 33, 76],
        [253, 46, 67, 79],
    ]) {
        rect(x, y, width, base - y, ink);
        for (let i = 0; i < width; i += 4) {
            const top = y - Math.floor(random() * 3);
            const face = x < 200 ? x + i + 3 : x + i;
            rect(x + i, top, 4, base - top, random() > 0.45 ? slate : ink);
            rect(face, top, 1, 4 + random() * 14, rust);
            rect(x + i, top, 4, 1, '#c34c42');
            rect(x + i, base, 4, 2 + random() * 7, '#24152cb5');
        }
    }
    for (const [x, y, h] of [
        [46, 50, 49],
        [99, 49, 41],
        [121, 49, 33],
        [140, 53, 23],
        [150, 52, 13],
        [273, 49, 23],
        [286, 48, 35],
        [308, 47, 49],
    ]) {
        pine(x, y, h, ink, slate, rust);
    }
    // Window slits, missing crenellations and a crumbling doorway.
    rect(235, 24, 24, 28, ink);
    for (let row = 0; row < 9; row++) {
        const y = 25 + row * 3;
        for (let column = 0; column < 3; column++) {
            const x = 235 + column * 5 + (row % 2) * 2;
            rect(x, y, 4, 2, random() < 0.28 ? '#653045' : slate);
        }
        rect(235, y, 1 + random() * 2, 2, rust);
    }
    rect(232, 22, 29, 4, ink);
    rect(232, 22, 20, 2, rust);
    for (const [x, h] of [
        [232, 5],
        [239, 4],
        [246, 2],
        [257, 4],
    ]) {
        rect(x, 22 - h, 4, h, ink);
        rect(x, 22 - h, 1, h, ember);
        rect(x + 1, 22 - h, 3, 1, rust);
    }
    for (const x of [240, 246, 254]) {
        rect(x - 1, 29, 4, 8, ink);
        rect(x, 30, 2, 5, '#b53336');
        rect(x, 30, 1, 4, '#ffac5e');
    }
    rect(240, 41, 9, 11, ink);
    rect(242, 39, 5, 3, ink);
    rect(240, 41, 1, 10, rust);
    rect(255, 8, 1, 15, ink);
    for (let x = 0; x < 14; x++) {
        const y = 9 + Math.sin(x * 0.49 - turn * 3);
        rect(256 + x, y, 1, x > 9 ? 2 : 5, '#b12234');
        dot(256 + x, y, ember);
        if (x > 9 && x < 12)
            dot(256 + x, y + 4, '#b12234');
    }
    for (const [x, y] of [
        [158, 20],
        [168, 16],
        [177, 22],
        [220, 32],
    ]) {
        const wing = Math.round(Math.sin(turn * 3 + x)) - 1;
        const left = x + 3 * Math.cos(turn + y);
        const top = y + 2 * Math.sin(turn + x);
        dot(left, top + wing, ink);
        dot(left + 1, top + Math.max(-1, wing), ink);
        dot(left + 2, top, ink);
        dot(left + 2, top + 1, ink);
        dot(left + 3, top + Math.max(-1, wing), ink);
        dot(left + 4, top + wing, ink);
    }
    // The near shore frames the sunset reflection.
    for (let x = 0; x < 320; x++) {
        const y = 101 - Math.abs(x - 203) * 0.26 - random() * 4;
        rect(x, y, 1, Math.max(0, 96 - y), ink);
    }
    for (const [x, h] of [
        [73, 77],
        [103, 52],
        [128, 33],
        [263, 21],
        [279, 44],
        [303, 74],
        [318, 86],
    ]) {
        pine(x, 92, h, ink, '#24172c', '#673047');
    }
}
