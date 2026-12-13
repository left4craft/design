import { frames, pixels } from './pixel.js';
// One last letter before dark, watched over by a tree frog.
export function login(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, lake, cloud, random } = pixels(ctx, 731);
    const turn = (frame * Math.PI * 2) / frames;
    const ink = '#251a30';
    const cream = '#fff5d8';
    sky('#25366d', '#ffa37d', 52);
    for (let i = 0; i < 62; i++)
        dot(random() * 320, random() * 26, '#ffe4ca99');
    for (const [x, y, w] of [[52, 14, 43], [121, 27, 36], [170, 17, 19], [202, 10, 40]]) {
        cloud(x, y, w, '#b380a7', '#ffc2a1');
    }
    ridge(39, 12, 4, '#715787', '#ac7794');
    ridge(45, 9, 2, '#434275', '#695881');
    for (let x = 0; x < 320; x += 4) {
        pine(x, 54, 4 + 7 * random(), '#27355d', '#36436c', '#695881');
    }
    lake(54, '#c38296', '#1e3a59', '#ffd59780', frame);
    const bank = (x) => 84 - Math.min(32, Math.abs(x - 157) * 0.48);
    for (const [x, h] of [[31, 79], [78, 51], [112, 42], [130, 30], [142, 24], [184, 33],
        [193, 43], [217, 30], [249, 24], [259, 35], [278, 72]]) {
        pine(x, bank(x), h, '#14283c', '#203e50', '#396063');
    }
    for (let x = 0; x < 320; x++) {
        const y = bank(x) - random() * 3;
        rect(x, y, 1, 96 - y, '#112532');
        rect(x, y, 1, 3, '#28544a');
    }
    // Porch eaves, timber siding and a lantern hanging from the bracket.
    rect(286, 0, 34, 86, ink);
    for (let y = 6; y < 82; y += 6)
        rect(289, y, 31, 5, '#693336');
    rect(295, 22, 25, 42, ink);
    for (const x of [298, 310]) {
        for (const y of [25, 43]) {
            rect(x, y, 10, 15, '#e8773e');
            rect(x, y, 10, 11, '#ffbf55');
            rect(x, y, 10, 4, '#ffe88a');
        }
    }
    rect(293, 61, 27, 2, '#ba613c');
    for (let i = 0; i < 13; i++)
        rect(265 + i, 14 - i, 56, 5, ink);
    rect(259, 9, 61, 6, ink);
    rect(259, 9, 61, 2, '#9f503c');
    rect(278, 14, 12, 72, ink);
    rect(280, 16, 6, 67, '#773939');
    rect(280, 22, 2, 35, '#ca7140');
    for (let i = 0; i < 3; i++) {
        rect(264 - i * 9, 77 + i * 7, 74, 7, ink);
        rect(265 - i * 9, 77 + i * 7, 74, 2, '#ae6244');
    }
    const lamp = 32 + Math.sin(turn * 5);
    for (const r of [21, 15, 10])
        disc(267, lamp, r, '#ff873a1f');
    rect(266, 15, 2, 13, ink);
    rect(264, 23, 7, 3, ink);
    rect(262, 25, 11, 16, ink);
    rect(261, 25, 13, 2, '#703536');
    rect(262, 26, 9, 1, '#de753f');
    rect(263, 28, 9, 10, '#f3913c');
    rect(265, 29, 5, 8, '#ffe483');
    rect(266, lamp - 2, 3, 6, cream);
    // Rough-sawn post, brace and ledge beneath the curved tin shell.
    for (let i = 0; i < 13; i++) {
        rect(203 + i, 77 + i, 14, 5, ink);
        rect(205 + i, 77 + i, 6, 2, '#7f4034');
    }
    rect(216, 73, 16, 26, ink);
    rect(218, 78, 10, 21, '#934a35');
    rect(218, 80, 3, 19, '#e28d4b');
    rect(225, 83, 1, 11, '#643231');
    rect(192, 70, 66, 8, ink);
    rect(194, 72, 62, 3, '#a44c33');
    rect(215, 72, 41, 1, '#ffb557');
    function arch(r, depth, bottom, color) {
        for (let i = Math.max(0, 52 - bottom); i <= r; i++) {
            const w = Math.round(Math.sqrt(r * r - i * i));
            rect(205 - w, 52 - i, 2 * w + 1 + depth, i ? 1 : bottom - 51, color);
        }
    }
    arch(19, 32, 71, ink);
    arch(17, 32, 69, '#ab2941');
    arch(17, 31, 65, '#e13c35');
    arch(16, 31, 55, '#f65332');
    arch(15, 29, 45, '#ff793d');
    rect(207, 35, 32, 2, '#ffc069');
    rect(211, 38, 15, 1, '#ffda89');
    rect(223, 67, 26, 1, '#fa6137');
    arch(19, 0, 71, ink);
    arch(18, 0, 69, '#ffac57');
    arch(17, 0, 69, '#e73731');
    arch(15, 0, 68, '#69223a');
    arch(14, 0, 66, ink);
    for (const x of [226, 249]) {
        rect(x, 62, 2, 3, '#973142');
        rect(x, 62, 2, 1, '#ff965c');
    }
    // Raised red flag with a brass hinge.
    rect(232, 20, 5, 37, ink);
    rect(233, 22, 2, 33, '#ffbf50');
    rect(232, 20, 18, 12, ink);
    rect(233, 21, 16, 10, '#c42b38');
    rect(233, 21, 15, 8, '#ff5130');
    rect(233, 21, 15, 2, '#ffb95f');
    disc(234, 55, 5, '#722139');
    disc(234, 55, 4, '#ec8735');
    disc(233, 54, 3, '#ffdf71');
    rect(233, 54, 2, 2, '#914331');
    // Fold-down door. Shear the letter and its seams together.
    for (let row = 0; row < 9; row++) {
        const x = 185 - row * 3;
        rect(x, 69 + row, 39, 3, ink);
        rect(x + 2, 69 + row, 35, 1, row < 7 ? '#ac2939' : '#fa5435');
    }
    for (let i = 0; i < 36; i++) {
        const x = 178 + i;
        const y = 53 - Math.floor(i / 6);
        const fold = Math.floor(Math.min(i, 35 - i) * 0.7);
        rect(x, y, 1, 21, ink);
        if (i === 0 || i === 35)
            continue;
        rect(x, y + 1, 1, 19, '#ffda8e');
        rect(x, y + 19 - fold, 1, fold, '#ffedb5');
        dot(x, y + 19 - fold, '#d89151');
        rect(x, y + 1, 1, fold, cream);
        rect(x, y + 1 + fold, 1, 2, '#ca7547');
    }
    disc(195, 62, 4, '#903039');
    disc(195, 61, 3, '#ec4b2f');
    rect(193, 60, 2, 1, '#ffb958');
    // The little lookout blinks twice a loop.
    for (const x of [204, 217]) {
        disc(x, 31, 4, ink);
        disc(x, 31, 3, '#387753');
    }
    rect(202, 24, 17, 10, ink);
    rect(203, 25, 15, 8, '#4caf50');
    rect(205, 29, 11, 5, '#d3ed7b');
    rect(209, 29, 4, 1, '#28544a');
    for (const x of [205, 216]) {
        disc(x, 24, 4, ink);
        disc(x, 24, 3, '#8fd357');
        rect(x - 2, 25, 4, 3, '#8fd357');
        rect(x - 1, 23, 2, 3, ink);
        dot(x - 1, 23, cream);
        if (frame % 48 >= 46)
            rect(x - 1, 22, 2, 3, '#8fd357');
        rect(x - 1, 28, 3, 1, '#ff946a');
        rect(x - 2, 33, 5, 2, '#8fd357');
        rect(x - 1, 33, 3, 1, '#d3ed7b');
    }
    for (let i = 0; i < 150; i++) {
        const x = random() * 320;
        const y = 91 - Math.min(27, Math.abs(x - 207) * 0.17) + random() * 14;
        rect(x - 5, y - 2, 11, 44, '#102625');
        rect(x - 3, y - 4, 6, 3, '#28544a');
        rect(x - 3, y - 4, 3, 1, '#4d935b');
        rect(x, y - 1, 1, 4, '#203936');
        rect(x + 1, y, 3, 2, '#387753');
        if (i % 5 === 0)
            rect(x - 1, y + 1, 2, 2, '#e56342');
    }
    for (const [x, y] of [[137, 78], [145, 71], [153, 82], [204, 87], [245, 81], [251, 86], [299, 73]]) {
        rect(x, y, 1, 9, '#599a54');
        rect(x - 1, y - 2, 3, 5, cream);
        rect(x - 2, y - 1, 5, 3, cream);
        rect(x - 1, y - 1, 3, 3, '#ffb537');
    }
    // Pulses and flight paths have different periods but meet again after twelve seconds.
    for (const [x, y] of [[79, 35], [113, 66], [132, 44], [158, 60], [174, 31], [192, 85],
        [227, 9], [250, 81], [267, 52], [277, 61], [300, 82]]) {
        const a = turn + x;
        const u = x + 6 * Math.cos(a) + 2 * Math.sin(3 * a);
        const v = y + 4 * Math.sin(2 * a) + 2 * Math.cos(3 * a);
        const pulse = Math.cos(turn * (2 + x % 3) + y);
        disc(u, v, 4 + 2 * pulse, '#ccff5518');
        disc(u, v, 1 + pulse, '#eaff6440');
        dot(u, v, pulse > 0 ? '#fff8ae' : '#c6db61');
    }
}
