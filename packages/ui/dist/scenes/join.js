import { pixels } from './pixel.js';
// The road into town crosses a covered bridge at the bend of the river.
export function join(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, lake, cloud, random } = pixels(ctx, 671);
    const turn = (frame / 96) * Math.PI * 2;
    const ink = '#2c1d2e';
    const oak = '#844031';
    const copper = '#d77339';
    const gold = '#ffcb73';
    const cream = '#fff5d8';
    sky('#625496', '#ffcf73', 51);
    for (const r of [34, 26, 18])
        disc(151, 29, r, '#ffb45645');
    disc(151, 29, 10, '#fff2ad');
    for (const [x, y, w] of [[14, 16, 58], [87, 26, 57], [153, 16, 33], [205, 22, 46], [277, 11, 28]]) {
        cloud(x, y, w, '#eb8876', '#ffcb88');
    }
    ridge(37, 12, 0.4, '#b55867', '#fb916b');
    ridge(43, 8, 5, '#75435e', '#98475c');
    for (let x = 0; x < 320; x += 4) {
        pine(x, 55, 9 + random() * 12, '#35304b', '#513750', '#77445e');
    }
    for (const [x, h] of [[210, 24], [228, 31], [240, 35], [248, 19], [279, 29], [292, 43], [310, 64]]) {
        pine(x, 54, h, '#15293a', '#214347', '#557054');
    }
    // Copper roofs and lit windows on the far shore.
    rect(0, 51, 320, 7, '#193139');
    rect(0, 51, 320, 2, '#55754a');
    for (const [x, h] of [[282, 9], [266, 12]]) {
        const y = 52 - h;
        rect(x - h + 2, y, h * 2 - 3, h, ink);
        rect(x - h + 3, y, h * 2 - 5, h - 2, oak);
        for (let i = 0; i <= h; i++) {
            rect(x - i, y - h + i, 2 * i + 1, 2, ink);
            rect(x - i, y - h + i, 2, 1, '#ff9760');
            if (i > 2)
                rect(x - i + 3, y - h + i, 2 * i - 5, 1, '#a14436');
        }
        rect(x - 1, y - 3, 3, 3, gold);
        rect(x - 2, y + 4, 5, h - 4, ink);
        rect(x - 1, y + 5, 3, h - 5, copper);
        dot(x + 1, y + 7, gold);
        for (const dx of [-h + 4, h - 6]) {
            rect(x + dx - 1, y + 3, 5, 6, ink);
            rect(x + dx, y + 4, 3, 4, '#ff932d');
            rect(x + dx, y + 4, 3, 2, '#fff39a');
        }
    }
    rect(271, 28, 3, 7, ink);
    rect(270, 27, 5, 2, '#703138');
    for (let i = 0; i < 4; i++) {
        const age = ((frame + 12 * i) % 48) / 48;
        const alpha = Math.round(145 * (1 - age)).toString(16).padStart(2, '0');
        rect(271 + 11 * age + Math.sin(age * 8), 25 - 16 * age, 2 + 4 * age, 2, '#ffdcb8' + alpha);
    }
    lake(57, '#4ba7a0', '#18395a', '#95e7d886', frame);
    for (let y = 57; y < 86; y++) {
        const wave = Math.sin(turn * 3 + y * 2);
        rect(150, y, 95 - (y - 57) * 1.36 + wave * 2, 1, '#10233b86');
        for (const x of y > 71 ? [220] : [264, 282]) {
            const w = 2 + random() * 9;
            const dx = Math.sin(turn * 2 + x + y) * 2;
            rect(x - w / 2 + wave + dx, y, w, 1, y % 3 ? '#ffa55495' : '#ffec99');
        }
    }
    // The floor, open trusses and piers taper toward the village.
    function beam(x, y, end, top, thick, light) {
        for (let i = x; i <= end; i++) {
            const row = y + ((top - y) * (i - x)) / (end - x);
            rect(i, row, 1, thick, ink);
            rect(i, row + 1, 1, 1, light);
        }
    }
    rect(166, 38, 86, 15, '#36203570');
    beam(166, 69, 234, 51, 4, ink);
    beam(166, 58, 234, 47, 4, copper);
    for (let x = 176; x < 234; x += 12)
        rect(x, 58 - (x - 166) / 6, 2, 12, ink);
    for (let y = 53; y <= 72; y++) {
        const x = Math.max(167, 228 - (y - 53) * 4.65);
        const w = 253 - (y - 53) * 2.85 - x;
        rect(x, y, w, 1, y % 3 === 1 ? '#5b3030' : '#a85832');
        rect(x + 2, y, 7 + random() * 12, 1, y % 3 === 1 ? oak : copper);
    }
    for (let x = 200; x < 253; x++) {
        rect(x, 40, 1, 32 - (x - 200) / 3, '#21172b8c');
    }
    const posts = [[199, 72], [221, 64], [238, 58], [252, 53]];
    for (let i = 0; i < posts.length; i++) {
        const [x, y] = posts[i];
        if (i) {
            const [prev, base] = posts[i - 1];
            beam(prev, 41, x, y - 3, 4, oak);
            beam(prev, base - 3, x, 41, 4, copper);
        }
        rect(x - 2, 38, 5, y - 30, ink);
        rect(x - 1, 38, 2, y - 31, oak);
        rect(x - 4, y + 6, 9, 4, '#142338');
        rect(x - 3, y + 6, 6, 1, '#615364');
    }
    beam(199, 70, 253, 52, 5, copper);
    beam(199, 58, 253, 46, 4, gold);
    // Slate shingles, a timber gable and a small diamond vent.
    for (let x = 183; x <= 254; x++) {
        const y = Math.round(21 + (x - 183) * 0.12 + Math.max(0, x - 243) * 0.85);
        rect(x, y, 1, 41 - y, ink);
        rect(x, y + 1, 1, 38 - y, '#3f4058');
        rect(x, y + 1, 1, 1, '#ed9053');
        for (let j = 1; j < 5; j++) {
            const row = y + ((39 - y) * j) / 5;
            dot(x, row, '#252840');
            if ((x + j * 4) % 8 < 5)
                dot(x, row + 1, '#64627c');
        }
    }
    for (let i = 0; i < 20; i++) {
        rect(182 - i, 21 + i, 3 + 2 * i, 3, ink);
        rect(182 - i, 22 + i, 2, 1, gold);
        rect(183 + i, 22 + i, 2, 1, copper);
        if (i > 3)
            rect(186 - i, 21 + i, 2 * i - 5, 1, i % 3 ? oak : '#592c34');
    }
    for (let i = -4; i <= 4; i++) {
        const r = 4 - Math.abs(i);
        rect(183 - r, 33 + i, 1 + 2 * r, 1, r ? gold : ink);
        if (r > 0)
            rect(184 - r, 33 + i, 2 * r - 1, 1, ink);
    }
    for (const x of [167, 199]) {
        rect(x - 3, 41, 7, 34, ink);
        rect(x - 2, 42, 4, 29, oak);
        rect(x - 2, 43, 1, 27, copper);
    }
    rect(161, 40, 45, 5, ink);
    rect(162, 41, 43, 2, copper);
    for (const x of [173, 193, 221]) {
        const y = x === 221 ? 46 : 51;
        rect(x, 41, 1, y - 41, ink);
        for (const r of [13, 9, 6])
            disc(x, y, r, '#ff7c2029');
        rect(x - 3, y - 3, 7, 7, ink);
        rect(x - 2, y - 4, 5, 9, ink);
        rect(x - 2, y - 2, 5, 5, '#ff8522');
        rect(x - 1, y - 2, 3, 4, Math.sin(turn * 5 + x) > 0 ? cream : '#fff396');
        rect(x - 1, y + 4, 3, 1, copper);
    }
    // The near bank curves into the trail. A weathered arrow points up the span.
    rect(0, 56, 165, 13, '#142d30');
    for (const [x, h] of [[25, 84], [67, 51], [90, 72], [104, 50], [131, 59], [119, 44], [146, 31], [157, 19]]) {
        pine(x, 68, h, '#102625', '#21473f', '#508348');
    }
    for (let x = 0; x < 247; x++) {
        const y = 66 + Math.max(0, x - 130) ** 2 / 428 + random() * 2;
        rect(x, y, 1, 96 - y, '#193935');
        rect(x, y, 1, 4 + random() * 6, '#387753');
        rect(x, y, 1, 1 + random() * 3, '#a2bd51');
    }
    for (let i = 0; i < 24; i++) {
        const x = 167 - 1.75 * i + random() * 3;
        rect(x, 72 + i, 32 + 1.2 * i, 1, '#a85b39');
        rect(x + random() * 12, 72 + i, 16 + random() * 12, 1, copper);
        rect(x + random() * 25, 72 + i, 3 + random() * 7, 1, '#eb984b');
    }
    rect(149, 54, 5, 25, ink);
    rect(150, 55, 2, 23, oak);
    for (let i = -7; i <= 7; i++) {
        const x = Math.abs(i) < 4 ? 140 : 152;
        const w = 162 - Math.abs(i) - x;
        rect(x, 61 + i, w, 1, ink);
        if (Math.abs(i) < 7)
            rect(x + 1, 61 + i, w - 2, 1, i === -2 ? cream : i < 2 ? gold : copper);
    }
    dot(145, 61, oak);
    dot(150, 61, oak);
    for (const [x, y] of [[228, 83], [250, 70], [271, 80], [278, 82]]) {
        rect(x - 4 + 2 * Math.sin(turn * 3 + x), y + 1, 13, 1, '#8cdcd1');
        rect(x - 1, y - 1, 8, 2, '#15293a');
        rect(x, y - 3, 5, 3, '#344355');
        rect(x, y - 3, 4, 1, '#89a797');
    }
    for (const [x, y] of [[86, 82], [94, 83], [117, 77], [139, 81], [149, 79], [190, 87], [207, 89], [215, 92]]) {
        for (let j = 0; j < 4; j++) {
            const h = 2 + Math.round(random() * 4);
            rect(x + j * 2, y - h, 1, h, '#73af46');
            if (j % 2)
                rect(x + j * 2 - 1, y - h, 2, 2, j === 3 ? gold : '#ff7548');
        }
    }
    for (let y = 56; y < 86; y++) {
        const x = 287 - (y - 56) / 4 + random() * 4;
        rect(x, y, 320 - x, 1, '#193935');
        rect(x, y, 2 + random() * 4, 1, '#387753');
    }
    for (const [x, h] of [[312, 89], [295, 54], [318, 63]]) {
        pine(x, 80, h, '#102625', '#21473f', '#508348');
    }
    for (let x = 0; x < 320; x++) {
        const y = 99 - Math.max(0, 135 - x, (x - 264) * 2.2) * 0.26 - random() * 4;
        rect(x, y, 1, 96 - y, '#102625');
    }
    for (const [x, y] of [[105, 67], [122, 51], [133, 70], [157, 46], [160, 73], [207, 78], [288, 64]]) {
        const glow = Math.sin(2 * turn + x);
        if (glow > 0) {
            const dx = x + 3 * Math.cos(turn + y);
            const dy = y + 2 * Math.sin(3 * turn + x);
            if (glow > 0.7)
                disc(dx, dy, 2, '#ffad362a');
            dot(dx, dy, glow > 0.5 ? '#ffed89' : '#f69242');
        }
    }
}
