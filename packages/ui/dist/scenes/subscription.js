import { frames, pixels } from './pixel.js';
// The town clock just after sundown.
export function subscription(ctx, frame) {
    const { rect, dot, disc, ridge, sky, cloud, random } = pixels(ctx, 1907);
    const time = (frame % frames) / frames;
    const turn = time * 2 * Math.PI;
    const ink = '#2b213b';
    const gold = '#ffbd65';
    const cream = '#fff5d8';
    sky('#594d99', '#ffb099', 60);
    rect(0, 60, 320, 36, '#ffb099');
    for (let i = 0; i < 46; i++) {
        const x = random() * 320;
        const y = random() * 25;
        dot(x, y, Math.sin(turn * 2 + i) > 0.65 ? cream : '#c6a9d1');
    }
    for (const r of [19, 14, 10])
        disc(165, 20, r, '#ffe6b61a');
    for (let y = -7; y <= 7; y++) {
        const edge = Math.round(Math.sqrt(56 - y * y));
        const cut = 4 - Math.round(Math.sqrt(Math.max(0, 56 - (y + 3) ** 2)));
        rect(165 - edge, 20 + y, edge + Math.min(edge, cut) + 1, 1, cream);
    }
    for (const [x, y, w] of [
        [12, 31, 57], [85, 19, 48], [126, 39, 56], [180, 32, 24], [250, 16, 43], [289, 38, 46],
    ])
        cloud(x, y, w, y > 25 ? '#f993a0' : '#ba80b1', '#ffd3af');
    // Swifts leave from behind the cupola and clear the right edge before the loop.
    for (const [offset, height] of [[0, 38], [9, 35], [15, 41]]) {
        const x = 212 + offset + time * 116;
        const y = height - 22 * time + 2 * Math.sin(turn + offset);
        const wing = Math.round(Math.sin(turn * 10 + offset));
        dot(x, y, '#4b365e');
        rect(x - 2, y + wing, 2, 1, '#4b365e');
        rect(x + 1, y + wing, 2, 1, '#4b365e');
    }
    ridge(52, 8, 3, '#a76a96', '#e68892');
    ridge(61, 7, 5, '#755687', '#995f87');
    for (let x = 0; x < 320; x += 7) {
        const y = 52 + Math.floor(random() * 17);
        const stack = Math.round(random() * 5);
        rect(x, y, 9, 28, '#51436b');
        rect(x + 2, y - 2, 6, 2, '#51436b');
        rect(x + 3, y - 2 - stack, 2, stack, '#51436b');
        for (let i = 1; i < 7; i += 3)
            if (random() > 0.4)
                rect(x + i, y + 2, 1, 2, gold);
    }
    // Brick piers, recessed windows and the narrow return wall in shadow.
    rect(201, 30, 45, 66, ink);
    rect(202, 32, 36, 64, '#ae5953');
    rect(239, 32, 6, 64, '#633850');
    for (let y = 35; y < 90; y += 4) {
        rect(202, y, 36, 1, '#934450');
        rect(202, y, 4 + (y % 8), 1, '#db7353');
        rect(241, y, 4, 1, '#884456');
    }
    for (const x of [202, 235]) {
        rect(x, 33, 3, 63, '#dc7451');
        rect(x, 33, 1, 63, gold);
    }
    for (const x of [210, 220, 230]) {
        rect(x - 3, 75, 7, 16, ink);
        rect(x - 2, 73, 5, 18, ink);
        rect(x - 2, 76, 5, 12, '#fa733c');
        rect(x - 1, 74, 3, 10, '#ffdb78');
        rect(x, 74, 1, 14, '#792f3e');
        rect(x - 2, 79, 5, 1, '#792f3e');
    }
    for (const y of [30, 66]) {
        rect(198, y, 51, 4, ink);
        rect(199, y, 49, 2, '#a54c3c');
        rect(199, y, 40, 1, gold);
        for (let x = 202; x < 239; x += 5)
            rect(x, y + 2, 2, 2, '#df8851');
    }
    // Copper dome with standing seams, a bright western rim and a brass finial.
    rect(223, 3, 2, 14, ink);
    rect(223, 3, 1, 11, gold);
    disc(223, 9, 3, ink);
    disc(223, 9, 2, '#dd713d');
    rect(222, 8, 2, 2, '#ffef95');
    const dome = [4, 6, 9, 11, 13, 15, 16, 17, 18, 18, 19, 19, 19, 20, 21, 23, 26];
    for (let i = 0; i < dome.length; i++) {
        const y = 13 + i;
        const w = dome[i];
        const rib = Math.round(w * 0.47);
        rect(223 - w, y, 2 * w + 1, 1, ink);
        rect(224 - w, y, 2 * w - 1, 1, '#294059');
        rect(224 - w, y, w + rib, 1, i % 5 === 2 ? '#25606a' : '#318181');
        rect(224 - w, y, w - rib, 1, '#69b5a0');
        rect(224 - w, y, 2, 1, gold);
        rect(223 - rib, y, 2, 1, '#a05141');
        dot(223 - rib, y, gold);
        dot(223 + rib, y, '#d57a49');
    }
    // A swept second hand moves behind the two black hands.
    for (const [r, color] of [
        [16, ink], [15, '#e78b44'], [14, gold], [13, '#763b39'], [12, '#ffe18a'], [10, cream],
    ])
        disc(220, 50, r, color);
    for (let n = 0; n < 12; n++) {
        const a = n * Math.PI / 6;
        for (let r = n % 3 === 0 ? 9 : 10; r <= 11; r++) {
            dot(220 + r * Math.sin(a), 50 + r * Math.cos(a), '#853f35');
        }
    }
    for (let i = -2; i <= 9; i++)
        dot(220 - i * Math.sin(turn), 50 + i * Math.cos(turn), '#d74932');
    for (let i = 0; i <= 7; i++) {
        rect(220 + i, 49 - i * 0.65, 1, 2, ink);
        if (i < 6)
            rect(220 - i, 49 - i * 0.7, 1, 2, ink);
    }
    disc(220, 50, 2, ink);
    dot(220, 50, gold);
    // Staggered courses of tiles on the long slopes beside each attic gable.
    function attic(x, y, span, tile, shade, sun) {
        rect(x - 10, y + 12, span + 20, 24, ink);
        rect(x - 9, y + 13, 19, 22, '#985052');
        rect(x + 11, y + 15, span - 2, 20, '#52314a');
        for (let i = 0; i < 14; i++) {
            rect(x - i, y + i, span + 2 * i + 1, 1, ink);
            if (i > 1)
                rect(x - i + 2, y + i, 2 * i - 3, 1, '#bd604c');
            rect(x - i, y + i, 2, 1, sun);
            rect(x + i, y + i, span, 1, i % 3 === 2 ? shade : tile);
            if (i % 3 === 0) {
                for (let j = 3 + (i % 2); j < span - 1; j += 6) {
                    rect(x + i + j, y + i, 3, 1, random() < 0.3 ? sun : shade);
                }
            }
            rect(x + i, y + i, 2, 1, shade);
        }
        rect(x, y, span, 1, sun);
        for (let dx = 0; dx < span; dx += 11) {
            const wy = y + (dx ? 16 : 8);
            const wx = x + (dx ? dx + 5 : 0);
            rect(wx - 3, wy, 7, 8, ink);
            rect(wx - 2, wy + 1, 5, 5, '#ff993e');
            rect(wx - 2, wy + 1, 5, 2, '#ffe883');
            rect(wx, wy + 1, 1, 5, ink);
            rect(wx - 3, wy + 7, 7, 1, sun);
        }
    }
    for (const [x, y] of [[155, 46], [281, 44]]) {
        for (let i = 0; i < 4; i++) {
            const age = ((frame + x + 12 * i) % 48) / 48;
            rect(x + 1 + age * 11, y - age * 17, 3 + age * 5, 2, age < 0.6 ? '#ffe5d781' : '#ffe5d735');
        }
        rect(x, y, 7, 25, ink);
        rect(x + 1, y + 1, 4, 22, '#ac5351');
        rect(x - 1, y, 9, 3, ink);
        rect(x - 1, y, 8, 1, gold);
    }
    const plum = ['#803a60', '#4b2b50', '#e97874'];
    const clay = ['#c64b42', '#802d43', '#ffad5d'];
    const slate = ['#33637a', '#253457', '#76b4ab'];
    attic(2, 54, 36, ...slate);
    attic(57, 63, 37, ...plum);
    attic(116, 67, 26, ...slate);
    attic(148, 58, 26, ...clay);
    attic(258, 55, 26, ...plum);
    attic(302, 65, 27, ...clay);
    attic(179, 71, 17, ...slate);
    attic(244, 72, 25, ...clay);
    attic(34, 76, 56, ...clay);
    attic(115, 80, 39, ...plum);
    attic(282, 80, 38, ...slate);
    attic(205, 88, 25, ...plum);
}
