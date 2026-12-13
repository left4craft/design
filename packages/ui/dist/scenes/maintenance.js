import { pixels } from './pixel.js';
// The last span of the trestle is still open. The crew have left their lanterns lit.
export function maintenance(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, lake, cloud, random } = pixels(ctx, 982);
    const turn = (frame / 96) * Math.PI * 2;
    const ink = '#211e36';
    const wood = '#994938';
    const copper = '#e78a48';
    const gold = '#ffcb73';
    sky('#243577', '#85d7f5', 50);
    for (let i = 0; i < 79; i++) {
        const x = random() * 320;
        const y = random() * 32;
        dot(x, y, i % 4 ? '#c8efff8a' : '#fff5d8');
    }
    for (const r of [23, 18, 13])
        disc(168, 22, r, '#adebff24');
    disc(168, 22, 9, '#fff5d8');
    for (const [x, y, w] of [[50, 20, 57], [135, 30, 39], [180, 17, 23], [262, 29, 48]]) {
        cloud(x, y, w, '#a0c9ff', '#ffd5bc');
    }
    ridge(41, 18, 0.4, '#6276ae', '#c7d5fe');
    ridge(48, 10, 2.6, '#394e8b', '#7795c5');
    ridge(53, 5, 6.5, '#263b6a', '#355b8f');
    for (let x = 0; x < 320; x += 3) {
        const h = 3 + random() * 7 + 9 * Math.abs(Math.sin((x - 165) / 30));
        pine(x, 61, h, '#193255', '#224363', '#355482');
    }
    lake(60, '#59bce3', '#143667', '#9adeff8c', frame);
    for (let y = 60; y < 96; y++) {
        const x = 168 + Math.sin(turn * 2 + y) * 2 + random() * 6 - 3;
        const w = 4 + random() * 18;
        rect(x - w / 2, y, w, 1, y % 3 ? '#b4f8edaa' : '#fff5d8');
    }
    // The two banks overlap the bridge ends.
    for (const [x, h] of [[78, 56], [95, 71], [111, 38], [123, 23], [286, 39], [299, 65], [317, 77]]) {
        pine(x, 69, h, '#112539', '#174258', '#317076');
    }
    for (let x = 0; x < 320; x++) {
        if (x > 132 && x < 282)
            continue;
        const depth = Math.min(19, Math.abs(x < 133 ? x - 133 : x - 282) * 0.5);
        rect(x, 60, 1, 9 + depth + random() * 3, '#111e37');
        rect(x, 59, 1, 3 + random() * 2, '#28544a');
        dot(x, 58 + random() * 2, '#559881');
    }
    function lantern(x, y) {
        for (const r of [13, 9, 6])
            disc(x, y, r, '#ff812027');
        rect(x - 2, y - 4, 5, 9, ink);
        rect(x - 3, y - 3, 7, 7, ink);
        rect(x - 2, y - 2, 5, 5, '#f3913c');
        rect(x - 1, y - 2, 3, 4, '#fff5a7');
        rect(x - 1, y - 1, 2, 3, '#fffce1');
        rect(x - 1, y + 4, 3, 1, copper);
        for (let j = 0; j < 13; j++) {
            const dx = Math.round(3 * Math.sin(turn * 3 + j * 2));
            rect(x - 3 + dx, 77 + j, 4 + random() * 5, 1, j % 3 ? '#ffae5277' : '#ffe483ce');
        }
    }
    function post(x, top, h) {
        rect(x - 3, top, 7, h, ink);
        rect(x - 2, top + 1, 4, h - 2, wood);
        rect(x - 2, top + 1, 1, h - 2, copper);
        rect(x - 2, top + 1, 5, 1, gold);
    }
    function girder(x, y, w) {
        rect(x, y, w, 6, ink);
        rect(x + 1, y + 1, w - 2, 3, wood);
        rect(x + 1, y + 1, w - 3, 1, copper);
        for (let i = 3; i < w - 2; i += 8)
            dot(x + i, y + 3, '#552838');
    }
    for (const [x, end] of [[103, 196], [236, 306]]) {
        for (let i = x + 8; i < end; i += 24) {
            for (let j = 0; j < 10; j++) {
                rect(i - j, 73 - j, 3 + j * 2, 1, ink);
                rect(i - j + 3, 73 - j, Math.max(0, j * 2 - 3), 1, '#215285');
            }
            post(i, 52, 26);
            rect(i - 4, 75, 9, 3, '#102038');
            for (let j = 0; j < 8; j++)
                rect(i - 3 + Math.sin(turn + j), 78 + j, 6, 1, '#14274acc');
        }
        girder(x, 59, end - x);
        for (let k = x; k < end - 3; k += 5)
            rect(k, 59, 4, 1, gold);
    }
    for (const x of [135, 183, 292]) {
        rect(x - 1, 46, 3, 13, ink);
        lantern(x, 47);
    }
    // Cross-braced timber lifting frame with a copper wheel and pegged joints.
    for (let i = 0; i < 22; i++) {
        for (const x of [251 + i, 272 - i]) {
            rect(x - 2, 33 + i, 5, 4, ink);
            rect(x - 1, 33 + i, 3, 1, copper);
        }
        rect(226 + i, 24 + i, 6, 5, ink);
        rect(228 + i, 24 + i, 3, 1, wood);
    }
    post(250, 10, 49);
    post(273, 21, 38);
    girder(243, 31, 36);
    girder(209, 19, 72);
    for (let i = 0; i < 36; i++) {
        dot(215 + i, 19 - i / 5, ink);
        dot(215 + i, 18 - i / 5, ink);
    }
    for (const x of [250, 273]) {
        rect(x - 2, 19, 5, 6, '#4d2931');
        for (const dx of [-1, 1])
            rect(x + dx, 19, 1, 6, gold);
        rect(x - 2, 31, 5, 6, '#493146');
        dot(x, 33, gold);
    }
    disc(215, 22, 5, ink);
    disc(215, 22, 3, copper);
    disc(215, 22, 1, ink);
    lantern(261, 28);
    // The chain pivots at the pulley. The sling and its crate swing together.
    const swing = 3 * Math.sin(2 * turn);
    const cx = 215 + Math.round(swing);
    for (let j = 0; j <= 14; j++) {
        const x = 215 + Math.round((swing * j) / 14);
        rect(x - 1, 26 + j, 3, 1, ink);
        if (j % 3 === 0)
            dot(x, 26 + j, gold);
    }
    for (let j = 0; j < 7; j++) {
        rect(cx - j - 1, 40 + j, 2, 1, ink);
        rect(cx + j, 40 + j, 2, 1, ink);
    }
    rect(cx - 9, 46, 19, 16, ink);
    rect(cx - 8, 47, 17, 13, copper);
    rect(cx - 6, 49, 13, 9, wood);
    rect(cx - 8, 47, 17, 1, gold);
    for (let j = 0; j < 12; j++) {
        rect(cx - 6 + j, 49 + j * 0.7, 2, 1, gold);
        rect(cx - 6 + j, 57 - j * 0.7, 2, 1, copper);
    }
    for (const dx of [-7, 7]) {
        dot(cx + dx, 48, ink);
        dot(cx + dx, 59, ink);
    }
    // A low foreground silhouette leaves the open span and moonlit water visible.
    for (let x = 0; x < 320; x++) {
        const y = 104 - ((x - 202) / 22) ** 2 - 3 * random();
        if (y < 96)
            rect(x, y, 1, 96 - y, '#0f2035');
    }
    pine(310, 96, 69, '#101e22', '#112f38', '#28544a');
    pine(294, 96, 38, '#101e22', '#112f38', '#28544a');
}
