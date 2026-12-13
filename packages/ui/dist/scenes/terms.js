import { frames, pixels } from './pixel.js';
// A gust shakes the maples beside the town hall and scatters leaves over the square.
export function terms(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, cloud, random } = pixels(ctx, 943);
    const ink = '#35202a';
    const oak = '#743632';
    const copper = '#c9753d';
    const gold = '#ffcb73';
    const cream = '#fff5d8';
    const slate = '#233541';
    sky('#7bbdc2', '#ffe69d', 44);
    rect(0, 44, 320, 8, '#ffe69d');
    for (const r of [29, 22, 15])
        disc(168, 25, r, '#ffde803d');
    disc(168, 25, 10, '#fff8c4');
    for (const [x, y, w] of [[27, 18, 51], [95, 12, 54], [172, 23, 37], [243, 11, 43]]) {
        cloud(x, y, w, '#ffad78', '#ffe6a4');
    }
    ridge(39, 10, 2, '#be6054', '#ff9960');
    ridge(47, 9, 1, '#654459', '#824754');
    for (let x = 0; x < 320; x += 4) {
        pine(x, 63, 12 + random() * 11, '#203936', '#305054', '#657d56');
    }
    rect(0, 62, 320, 34, '#203936');
    rect(0, 62, 320, 6, '#749049');
    for (const [x, h] of [[28, 75], [58, 47], [84, 56], [103, 36], [149, 30], [290, 49], [316, 68]]) {
        pine(x, 69, h, '#102625', '#28544a', '#528450');
    }
    // Long shadows and the last sunlight on uneven paving stones.
    for (let y = 68; y < 96; y += 3) {
        const left = 154 - (y - 68) * 2;
        rect(left, y, 136 + (y - 68) * 3, 3, '#77444a');
        for (let x = left; x < 320;) {
            const w = 5 + Math.floor(random() * 11);
            const lit = x < 191 + (y - 68) * 3 && y < 91;
            rect(x, y, w, 2, lit ? '#c27557' : '#965553');
            rect(x, y, w * random(), 1, lit ? '#ffb865' : '#b66856');
            x += w + 1;
        }
    }
    function maple(x, y, h) {
        rect(x - 7, y, 26, 2, '#182730');
        rect(x - 3, y - h, 7, h, ink);
        rect(x - 2, y - h, 2, h - 2, oak);
        for (const side of [-1, 1]) {
            for (let i = 0; i < 16; i++) {
                rect(x + side * i - 1, y - h + 22 - i, 3, 5, ink);
                dot(x + side * i - 1, y - h + 22 - i, copper);
            }
        }
        for (const [dx, dy, radius] of [[-13, 6, 10], [11, 7, 12], [0, 2, 14], [7, -7, 10], [-7, -6, 11]]) {
            const cx = x + dx;
            const cy = y - h + dy;
            disc(cx, cy, radius, '#812e3b');
            disc(cx - 1, cy - 2, radius - 1, '#c9432e');
            for (let j = 0; j < 25; j++) {
                const a = random() * Math.PI * 2;
                const r = Math.sqrt(random()) * radius;
                const u = Math.cos(a) * r;
                const v = Math.sin(a) * r;
                const color = u + v < -8 ? gold : u + v < 1 ? '#ff922d' : '#eb5426';
                rect(cx + u - 2, cy + v - 2, 3 + random() * 3, 3, color);
                rect(cx + u - 1, cy + v - 3, 2, 1, color);
            }
        }
    }
    maple(132, 70, 40);
    maple(302, 75, 48);
    // The slate roof extends past the projecting gable on both sides.
    rect(183, 73, 104, 3, '#482c3b');
    rect(187, 43, 87, 31, ink);
    rect(190, 46, 81, 23, '#df8753');
    rect(209, 46, 43, 24, '#ffbb6b');
    for (let i = 0; i < 20; i++) {
        const edge = 192 - Math.floor(i * 0.6);
        rect(edge, 24 + i, 461 - 2 * edge, 1, slate);
        if (i % 4 === 3)
            continue;
        rect(edge + 1, 24 + i, 459 - 2 * edge, 1, i ? '#346064' : gold);
        if (i % 4 !== 1)
            continue;
        for (let x = edge + 3; x < 457 - edge; x += 7)
            rect(x, 24 + i, 3 + random() * 3, 1, '#588582');
    }
    for (let i = 0; i < 32; i++) {
        const w = Math.round(i * 1.12);
        rect(228 - w, 12 + i, 5 + 2 * w, 2, ink);
        rect(228 - w, 12 + i, 3, 1, gold);
        rect(230 + w, 12 + i, 2, 1, copper);
        if (w > 4)
            rect(234 - w, 12 + i, 2 * w - 7, 1, '#ffd787');
    }
    for (const side of [-1, 1]) {
        rect(229 + side * 14, 29, 3, 15, oak);
        for (let i = 0; i < 10; i++)
            rect(229 + side * (15 + i), 33 + i, 3, 2, oak);
    }
    rect(229, 18, 3, 26, oak);
    rect(179, 43, 103, 4, ink);
    rect(180, 43, 101, 1, copper);
    rect(204, 43, 53, 1, gold);
    disc(230, 32, 9, ink);
    disc(230, 32, 7, copper);
    disc(230, 32, 6, '#fff0ad');
    for (let i = 0; i < 4; i++)
        rect(230 + i, 32 - i, 2, 1, ink);
    rect(227, 30, 2, 2, ink);
    rect(229, 31, 2, 2, ink);
    dot(230, 32, oak);
    // Tall mullioned windows, carved braces and a pair of lit sconces.
    for (const side of [-1, 1]) {
        const post = 230 + side * 22;
        rect(post - 2, 46, 5, 27, ink);
        rect(post - 1, 47, 2, 24, oak);
        for (let i = 0; i < 7; i++)
            rect(post - side * i - 1, 53 - i, 3, 2, oak);
        const x = 230 + side * 32;
        rect(x - 6, 50, 13, 17, ink);
        rect(x - 5, 51, 11, 14, '#ff932e');
        rect(x - 5, 51, 11, 9, '#ffe475');
        rect(x - 5, 51, 11, 4, cream);
        for (const dx of [-2, 2])
            rect(x + dx, 51, 1, 14, oak);
        rect(x - 5, 56, 11, 1, oak);
        rect(x - 7, 66, 15, 2, oak);
        rect(x - 7, 66, 15, 1, gold);
        const lamp = 230 + side * 15;
        rect(lamp, 46, 1, 12, ink);
        disc(lamp, 58, 7, '#ff922d55');
        rect(lamp - 2, 54, 5, 8, ink);
        rect(lamp - 1, 55, 3, 6, '#ff9427');
        rect(lamp - 1, 55, 3, 4, cream);
        dot(lamp, 62, copper);
    }
    disc(230, 59, 11, ink);
    disc(230, 59, 8, '#ffb334');
    rect(225, 53, 11, 4, '#fff394');
    rect(229, 50, 3, 9, oak);
    rect(218, 57, 25, 17, ink);
    for (const x of [221, 231]) {
        rect(x, 59, 9, 14, oak);
        for (let i = 0; i < 3; i++)
            rect(x + i * 3, 59, 1, 13, '#ac5233');
        rect(x, 59, 9, 1, copper);
        rect(x === 221 ? 227 : 232, 65, 2, 2, gold);
    }
    for (let i = 0; i < 3; i++) {
        rect(216 - 2 * i, 73 + 2 * i, 29 + 4 * i, 2, '#623445');
        rect(216 - 2 * i, 73 + 2 * i, 28 + 4 * i, 1, '#f1955b');
    }
    // The latest proclamation has a red wax seal.
    rect(154, 80, 41, 2, '#653343');
    for (const x of [157, 180]) {
        rect(x, 53, 5, 28, ink);
        rect(x + 1, 54, 2, 25, copper);
    }
    rect(155, 53, 32, 21, ink);
    for (let i = 0; i < 4; i++)
        rect(157, 56 + i * 4, 28, 3, oak);
    for (let i = 0; i < 6; i++) {
        rect(168 - 3 * i, 48 + i, 6 + 6 * i, 2, ink);
        rect(168 - 3 * i, 48 + i, 6 + 6 * i, 1, i ? '#38615e' : gold);
        rect(168 - 3 * i, 48 + i, 3, 1, gold);
    }
    for (const [x, y, w, h] of [[159, 58, 7, 9], [176, 59, 7, 10], [167, 56, 8, 14]]) {
        rect(x + 1, y + 1, w, h, ink);
        rect(x, y, w, h, w === 8 ? cream : gold);
        rect(x, y + h - 1, w - 1, 1, '#e5934d');
        dot(x + 3, y + 1, oak);
    }
    rect(171, 66, 3, 3, '#b53336');
    dot(171, 66, '#ff7141');
    for (let x = 0; x < 320; x++) {
        const y = 97 - Math.min(22, Math.max(0, 167 - x, x - 263) * 0.31) - random() * 4;
        rect(x, y, 1, 96 - y, '#102625');
        rect(x, y, 1, random() * 3, '#387753');
    }
    for (let i = 0; i < 52; i++) {
        const x = i % 2 ? 127 + random() * 78 : 253 + random() * 65;
        rect(x, 77 + random() * 18, 2 + random() * 2, 1, i % 3 ? '#ed602b' : gold);
    }
    for (let i = 0; i < 10; i++) {
        const age = ((frame + 53 + i * 29) % frames) / frames;
        const swirl = age * Math.PI * 6 + i;
        const x = (i % 3 ? 139 + age * (43 + i * 7) : 281 + age * 35) + 6 * Math.sin(swirl);
        const y = 29 + (i % 4) * 5 + age * 53 + 3 * Math.cos(swirl);
        const w = age < 0.05 || age > 0.94 ? 1 : 3;
        rect(x, y, w, 1, i % 2 ? '#ec4b2f' : '#ff992e');
        if (w > 1)
            dot(x + 1, y + Math.sin(swirl * 2), gold);
    }
}
