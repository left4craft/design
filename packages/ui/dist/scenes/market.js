import { frames, pixels } from './pixel.js';
// The last shop open on the lane. Brass catches the light from the two lanterns.
export function market(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, cloud, random } = pixels(ctx, 311);
    const turn = (frame / frames) * Math.PI * 2;
    const ink = '#281c2b';
    const wood = '#904630';
    const copper = '#c9753d';
    const brass = '#f3913c';
    const gold = '#ffdb65';
    const cream = '#fff5d8';
    sky('#594977', '#ffa27b', 52);
    for (let i = 0; i < 40; i++)
        dot(random() * 320, random() * 28, '#ffcbad');
    cloud(58, 23, 53, '#cb7479', '#ffab85');
    cloud(139, 13, 23, '#cb7479', '#ffab85');
    ridge(39, 13, 2, '#824754', '#cf6f66');
    ridge(48, 10, 4, '#51374b', '#965467');
    for (let x = 0; x < 320; x += 5)
        pine(x, 61, 9 + random() * 13, '#283443', '#343b4a', '#564455');
    for (const [x, h] of [[19, 58], [62, 40], [89, 27], [125, 36], [147, 51], [159, 39], [290, 41], [307, 67], [319, 54]]) {
        pine(x, 67, h, '#102625', '#203936', '#387753');
    }
    rect(0, 61, 320, 35, '#1e2631');
    for (let x = 0; x < 165; x++) {
        const y = 30 - ((x - 100) / 15) ** 2;
        dot(x, y, ink);
        if (x % 13 === 0) {
            rect(x - 1, y + 1, 3, 2, brass);
            dot(x, y + 2, cream);
        }
    }
    // Staggered paving stones widen towards the viewer.
    for (let y = 63, h = 3; y < 96; y += h, h++) {
        for (let x = -h; x < 320;) {
            const w = Math.round(h * (1.6 + random()));
            const warm = Math.abs(x + w / 2 - 220) < 45 + random() * 30;
            rect(x, y + 1, w - 1, h - 2, warm ? '#694249' : '#393445');
            rect(x + 1, y, w - 3, 1, warm ? '#a15c48' : '#513d51');
            if (warm) {
                rect(x + 2, y, random() * (w - 4), 1, '#e39657');
                rect(x + 2, y + 1, w - 5, 1, '#84494a');
            }
            x += w;
        }
    }
    rect(155, 79, 130, 3, ink);
    rect(165, 22, 110, 57, ink);
    for (let x = 171; x < 269; x += 7)
        rect(x, 34, 6, 25, '#382334');
    for (const x of [164, 269]) {
        rect(x, 9, 7, 71, ink);
        rect(x + 1, 10, 5, 66, wood);
        rect(x + 1, 10, 2, 63, copper);
        disc(x + 3, 8, 3, ink);
        disc(x + 3, 8, 2, brass);
        dot(x + 2, 7, cream);
    }
    // Fanned canvas stripes, with a scalloped hem below the sunlit fold.
    for (let row = 0; row < 14; row++) {
        const w = 106 + row * 2;
        const edge = (i) => 220 - w / 2 + Math.round(i * w / 11);
        rect(edge(0) - 1, 10 + row, w + 2, 1, ink);
        for (let i = 0; i < 11; i++) {
            const lit = row === 1 || row === 13;
            const color = i % 2 ? (lit ? cream : '#ffe5ab') : (lit ? '#ff8654' : '#ec4b2f');
            rect(edge(i), 10 + row, edge(i + 1) - edge(i), 1, row === 0 ? ink : color);
            if (row > 1)
                rect(edge(i + 1) - 2, 10 + row, 2, 1, i % 2 ? '#ffcb73' : '#b53336');
        }
    }
    for (let i = 0; i < 11; i++) {
        const x = 154 + 12 * i;
        const ripple = Math.round(Math.sin(turn * 3 - i * 0.72));
        rect(x - 1, 24, 14, 5 + ripple, ink);
        rect(x + 1, 29 + ripple, 10, 2, ink);
        rect(x + 2, 31 + ripple, 8, 1, ink);
        rect(x, 24, 12, 4 + ripple, i % 2 ? copper : '#8a2637');
        rect(x + 1, 25, 10, 4 + ripple, i % 2 ? '#ffcb73' : '#c23138');
        rect(x + 2, 29 + ripple, 8, 1, i % 2 ? '#ffe5ab' : '#ff7141');
    }
    for (const x of [176, 263]) {
        const flame = Math.round(Math.sin(turn * 9 + x) + 0.6 * Math.sin(turn * 15 - x));
        for (const r of [17, 12, 8])
            disc(x, 42, r, '#ff8a241e');
        rect(x, 31, 1, 6, ink);
        rect(x - 1, 34, 3, 2, ink);
        rect(x - 3, 35, 7, 2, ink);
        rect(x - 5, 37, 11, 11, ink);
        rect(x - 3, 48, 7, 1, ink);
        rect(x - 2, 35, 5, 1, copper);
        rect(x - 4, 37, 9, 1, brass);
        rect(x - 4, 37, 4, 1, gold);
        rect(x - 4, 39, 9, 7, '#ec4b2f');
        rect(x - 3, 39, 7, 6, '#ffab30');
        rect(x - 2, 39, 5, 5, gold);
        rect(x - 1, 40 + flame, 3, 4 - flame, cream);
        for (const dx of [-4, 3])
            rect(x + dx, 43, 2, 3, '#a2452c');
        rect(x - 3, 46, 7, 1, copper);
        rect(x - 1, 48, 3, 1, brass);
    }
    // Two keys hang by their bows above the coin stacks.
    for (const [x, y] of [[191, 35], [248, 37]]) {
        rect(x, 31, 1, y - 30, copper);
        disc(x, y + 3, 5, ink);
        disc(x, y + 3, 4, gold);
        rect(x - 2, y + 6, 5, 1, brass);
        disc(x, y + 3, 2, ink);
        rect(x - 1, y + 6, 2, 9, brass);
        rect(x - 1, y + 6, 1, 9, gold);
        rect(x - 2, y + 8, 4, 1, gold);
        for (const dy of [10, 13])
            rect(x, y + dy, 4, 2, gold);
        rect(x - 2, y, 3, 1, cream);
    }
    // A polished counter and a deep teal runner with a gold fringe.
    rect(161, 59, 118, 7, ink);
    rect(162, 60, 116, 2, copper);
    rect(162, 62, 116, 1, '#ffcb73');
    rect(162, 63, 116, 2, wood);
    for (let x = 171; x < 269; x += 7) {
        rect(x, 66, 6, 12, '#5b3030');
        rect(x, 67, 2, 10, wood);
    }
    rect(196, 60, 48, 16, '#16515a');
    rect(196, 61, 48, 2, '#4bb4a4');
    rect(199, 65, 42, 8, '#197875');
    for (const x of [205, 219, 233]) {
        for (let j = -3; j <= 3; j++) {
            const dy = 3 - Math.abs(j);
            dot(x + j, 69 - dy, '#51bdac');
            dot(x + j, 69 + dy, '#51bdac');
        }
        dot(x, 69, gold);
    }
    rect(196, 73, 48, 1, brass);
    for (let x = 197; x < 244; x += 3)
        rect(x, 75, 1, 2, gold);
    // Domed lid, riveted straps and the keyhole in the central hasp.
    rect(201, 42, 38, 19, ink);
    rect(203, 39, 34, 5, ink);
    rect(206, 37, 28, 5, ink);
    rect(206, 38, 28, 2, '#ffae50');
    rect(204, 40, 32, 3, copper);
    rect(212, 40, 13, 1, '#e68d3f');
    rect(202, 43, 36, 4, wood);
    rect(203, 50, 34, 9, '#5b3030');
    for (const y of [50, 54]) {
        rect(203, y, 34, 3, wood);
        rect(203, y, 34, 1, copper);
    }
    for (const x of [206, 230]) {
        rect(x, 39, 6, 21, ink);
        rect(x + 1, 38, 4, 21, brass);
        rect(x + 1, 38, 3, 8, gold);
        rect(x + 1, 40, 4, 2, cream);
        rect(x + 1, 50, 1, 9, gold);
        for (const y of [44, 56])
            dot(x + 2, y, wood);
    }
    rect(202, 46, 36, 4, ink);
    rect(202, 47, 36, 2, brass);
    rect(202, 47, 36, 1, gold);
    rect(214, 44, 12, 12, ink);
    rect(215, 45, 10, 10, brass);
    rect(215, 45, 9, 8, gold);
    rect(215, 45, 9, 1, cream);
    rect(218, 47, 4, 3, ink);
    rect(219, 50, 2, 3, ink);
    for (const [x, n] of [[174, 2], [181, 4], [188, 1], [244, 2], [251, 4], [258, 1]]) {
        for (let i = 0; i < n; i++) {
            const y = 59 - i * 2;
            rect(x, y, 6, 2, copper);
            rect(x, y, 6, 1, gold);
            rect(x + 1, y, 2, 1, cream);
        }
    }
    for (const [x, y, start] of [[209, 40, 92], [252, 53, 12], [191, 35, 31], [216, 45, 52], [249, 37, 74]]) {
        const age = (frame + frames - start) % frames;
        if (age >= 9)
            continue;
        const r = Math.ceil((5 - Math.abs(age - 4)) / 2);
        rect(x - r, y, 2 * r + 1, 1, cream);
        rect(x, y - r, 1, 2 * r + 1, cream);
    }
    // Flower boxes at the doorposts.
    for (const x of [144, 273]) {
        rect(x, 68, 23, 13, ink);
        for (let i = 0; i < 3; i++) {
            rect(x + 1, 69 + i * 4, 21, 3, wood);
            rect(x + 1, 69 + i * 4, 21, 1, copper);
        }
        for (let i = 0; i < 14; i++) {
            const px = x + i * 1.5;
            const y = Math.round(60 + random() * 7);
            rect(px, y, 2, 70 - y, '#28544a');
            rect(px - 1, y, 4, 3, '#387753');
            rect(px - 1, y, 3, 1, '#8fd357');
            if (i % 3) {
                rect(px, y - 2, 3, 3, i % 2 ? '#ff7141' : '#ffcb73');
                dot(px + 1, y - 2, cream);
            }
        }
    }
    // Fireflies drift over the flower boxes, brightening at different times.
    for (const [cx, cy] of [[118, 44], [136, 53], [154, 42], [284, 50], [298, 37], [305, 59]]) {
        const x = cx + 7 * Math.sin(turn + cy) + 2 * Math.cos(turn * 3 + cx);
        const y = cy + 5 * Math.cos(turn * 2 + cx) + 2 * Math.sin(turn * 3 + cy);
        const glow = Math.sin(turn * 3 + cx);
        if (glow < -0.6)
            continue;
        if (glow > 0.45)
            disc(x, y, 3, '#ffde6b23');
        disc(x, y, 1, '#ffcb475c');
        dot(x, y, glow > 0.45 ? cream : gold);
    }
}
