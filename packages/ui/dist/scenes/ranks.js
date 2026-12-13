import { frames, pixels } from './pixel.js';
// The four standards catch the same wind at different heights.
export function ranks(ctx, frame) {
    const { rect, dot, disc, pine, ridge, cloud, random } = pixels(ctx, 732);
    const turn = ((frame % frames) * Math.PI * 2) / frames;
    const ink = '#30243c';
    const gold = '#ffbe59';
    const light = '#fff3a4';
    const dusk = ctx.createLinearGradient(0, 0, 0, 60);
    dusk.addColorStop(0, '#ad6b94');
    dusk.addColorStop(0.5, '#ffad72');
    dusk.addColorStop(1, '#ffdf8c');
    ctx.fillStyle = dusk;
    ctx.fillRect(0, 0, 320, 96);
    for (const radius of [34, 26, 19, 14])
        disc(162, 42, radius, '#ffdf8040');
    disc(162, 42, 11, '#fff7ba');
    for (const [x, y, w] of [
        [21, 16, 61], [73, 34, 49], [119, 22, 43], [137, 46, 34],
        [170, 12, 27], [274, 16, 51], [271, 43, 39],
    ])
        cloud(x, y, w, y < 25 ? '#ef8880' : '#ffbc73', '#ffe59b');
    for (const [x, y] of [[146, 32], [153, 28], [160, 30]]) {
        rect(x, y, 2, 1, '#824754');
        dot(x + 2, y + 1, '#824754');
        rect(x + 3, y, 2, 1, '#824754');
    }
    ridge(55, 11, 1, '#da7965', '#ffa966');
    ridge(63, 10, 4, '#a45660', '#d47862');
    ridge(71, 12, 6, '#67415a', '#a9575a');
    ridge(82, 10, 3, '#37344a', '#614258');
    for (let x = 0; x < 320; x += 4) {
        pine(x, 88, 8 + 6 * random() + 6 * Math.cos(x / 15), '#37344a', '#37344a', '#524057');
    }
    function standard(x, tip, length) {
        const top = tip - 10;
        rect(x, top - 1, 1, 13, ink);
        rect(x - 1, top - 2, 3, 3, '#a04c32');
        rect(x - 1, top - 2, 2, 2, gold);
        dot(x, top - 3, light);
        const phase = 5 * turn + x * 0.33 + 0.4 * Math.sin(2 * turn);
        for (let i = 1; i <= length; i++) {
            const t = i / length;
            const ripple = Math.sin(i * 0.39 - phase);
            const y = top + Math.round(t * (1 + 1.7 * ripple + 0.7 * Math.sin(8 * turn - i / 4)));
            const h = 7 - Math.round(2 * t);
            if (i > length - 5) {
                const tail = i > length - 2 ? 1 : 2;
                rect(x + i, y, 1, tail, '#ef4831');
                rect(x + i, y + h - tail, 1, tail, '#a3233d');
                continue;
            }
            rect(x + i, y, 1, h, '#85253d');
            rect(x + i, y, 1, h - 1, ripple < -0.25 ? '#c72a40' : '#ed3931');
            dot(x + i, y, i < 3 ? light : '#ff9251');
            const diamond = 2 - Math.abs(i - 5);
            if (diamond > 0)
                rect(x + i, y + 4 - diamond, 1, 2 * diamond - 1, light);
        }
    }
    function lancet(x, y) {
        rect(x - 2, y + 1, 5, 7, ink);
        rect(x - 1, y, 3, 7, ink);
        rect(x - 1, y + 2, 3, 5, '#fa7836');
        rect(x, y + 1, 1, 5, light);
        rect(x - 1, y + 3, 3, 1, gold);
        rect(x - 2, y + 8, 5, 1, '#eda16c');
    }
    function tower(x, tip, half, length) {
        const eave = tip + half + 7;
        const left = x - half;
        standard(x, tip, length);
        rect(left, eave, half * 2 + 1, 72 - eave, ink);
        rect(left + 1, eave, half * 2 - 1, 71 - eave, '#67435a');
        rect(left + 1, eave, half + 2, 71 - eave, '#c57b65');
        rect(left + 1, eave, 2, 71 - eave, '#ffbc75');
        for (let y = eave + 4; y < 67; y += 4) {
            rect(left + 2 + (y % 8), y, 3, 1, '#e89969');
            rect(x + half - 3, y + 1, 2, 1, '#925767');
        }
        if (half > 9) {
            for (const offset of [-7, 0, 7])
                lancet(x + offset, eave + 4);
        }
        else {
            lancet(x - 1, eave + 4);
        }
        // Flared slate eaves with a sunlit ridge and gold finial.
        for (let y = tip; y < eave; y++) {
            const t = (y - tip) / (eave - tip - 1);
            const w = 1 + Math.round((half + 1) * t ** 1.55);
            rect(x - w, y, 2 * w + 1, 1, ink);
            rect(x - w + 1, y, w + Math.floor(w / 3), 1, t < 0.3 ? gold : '#287076');
            rect(x - w, y, 1, 1, t < 0.3 ? light : gold);
            if (w > 3)
                rect(x - w + 1, y, 2, 1, '#68b69b');
            if (w > 5 && y % 4 === 0)
                rect(x - w + 2, y, w, 1, '#315467');
        }
        rect(x - 2, tip + 4, 5, 1, gold);
        rect(left - 2, eave, half * 2 + 5, 3, ink);
        rect(left - 2, eave, half * 2 + 4, 1, '#c9753d');
        rect(left - 2, eave, half + 4, 1, light);
    }
    rect(195, 48, 66, 24, '#51374b');
    for (let x = 195; x < 257; x += 6)
        rect(x, 45, 4, 3, '#51374b');
    tower(242, 24, 7, 23);
    tower(218, 17, 12, 29);
    tower(191, 30, 8, 21);
    tower(262, 36, 7, 22);
    // Outer curtain and the raised gatehouse.
    function wall(x, y, w) {
        rect(x, y, w, 72 - y, ink);
        rect(x + 1, y + 3, w - 2, 69 - y, '#8c5260');
        rect(x + 1, y + 3, w - 6, 69 - y, '#bb7060');
        rect(x, y, w, 1, '#ffb46b');
        for (let i = 0; i < w; i += 6) {
            rect(x + i, y - 3, 4, 3, '#764459');
            rect(x + i, y - 3, 3, 3, '#cf8166');
            rect(x + i, y - 3, 3, 1, '#ffca7b');
            rect(x + i + 1, y + 2, 2, 3, '#67435a');
            rect(x + i + 1, y + 2, 2, 2, '#f6a269');
        }
    }
    wall(189, 61, 70);
    for (const x of [194, 201, 236, 244, 252])
        rect(x, 66, 2, 4, ink);
    wall(205, 54, 28);
    for (const x of [208, 229]) {
        rect(x - 2, 59, 5, 9, '#922441');
        rect(x - 2, 59, 4, 8, '#e53a30');
        rect(x - 2, 59, 5, 1, gold);
        rect(x - 1, 63, 3, 1, gold);
        rect(x, 62, 1, 3, light);
        rect(x - 1, 68, 3, 1, '#922441');
    }
    for (let i = 0; i <= 6; i++) {
        const y = 58 + Math.floor(i * i / 8);
        for (const x of [218 - i, 218 + i]) {
            rect(x, y, 1, 72 - y, '#ffb76d');
            rect(x, y + 1, 1, 71 - y, ink);
            if (i < 5)
                rect(x, y + 4, 1, 68 - y, i < 3 ? '#ffdf77' : '#ed783a');
        }
    }
    // Broken basalt faces below the ramparts.
    for (let x = 160; x < 288; x += 7) {
        const y = 71 + Math.max(0, 182 - x, x - 268) * 0.65 + Math.floor(random() * 2);
        rect(x, y, 7, 96 - y, '#2e293a');
        rect(x, y, 5, 5 + random() * 18, '#51374b');
        rect(x, y, 2, 4 + random() * 13, '#95505a');
        rect(x, y, 7, 3, '#387753');
        rect(x, y, 5, 1, '#d3ed7b');
    }
    for (let i = 0; i < 13; i++) {
        const x = 212 - 2 * i;
        rect(x, 71 + i * 2, 13 + i, 2, '#844653');
        rect(x, 71 + i * 2, 11 + i, 1, i < 4 ? '#ffcb73' : '#db8260');
    }
    for (const [x, y, h] of [
        [180, 79, 21], [174, 84, 25], [163, 97, 22], [136, 99, 42], [150, 99, 30],
        [272, 83, 24], [281, 90, 34], [299, 98, 53], [313, 98, 75], [287, 99, 29],
    ])
        pine(x, y, h, '#101e22', '#203936', '#387753');
}
