import { pixels } from './pixel.js';
// The cinder lake. Smoke blows east while slow ribbons of magma run toward the water.
export function severe(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, lake, cloud, random } = pixels(ctx, 2317);
    const turn = (frame * Math.PI * 2) / 96;
    const water = 62;
    const peak = 236;
    sky('#472e53', '#ff9056', water);
    for (const r of [37, 28, 21, 15])
        disc(151, 36, r, '#ff7a4628');
    disc(151, 36, 11, '#ffda83');
    for (const [x, y, w] of [[13, 20, 60], [85, 29, 52], [128, 39, 45], [164, 22, 47], [282, 35, 39]]) {
        cloud(x, y, w, '#913d52', '#ff8c56');
    }
    for (let i = 0; i < 35; i++)
        dot(random() * 320, random() * 18, '#ffd38f99');
    // Ash column. Offset the stepped edges independently, keeping its base anchored.
    const ash = Array.from({ length: 18 }, (_, i) => {
        const drift = Math.sin(turn + i * 0.5);
        const x = peak + i * i * 0.26 + drift;
        const y = 23 - i * 1.45 + Math.sin(i * 1.5) * 2;
        const size = 3 + i * 0.52 + random() * 3;
        return { x, y, size };
    });
    for (const p of ash)
        disc(p.x, p.y, p.size, '#994058');
    for (const p of ash)
        disc(p.x, p.y - 2, p.size, '#61354e');
    for (const p of ash)
        disc(p.x + 1, p.y - 4, p.size - 1, '#422d46');
    for (const r of [24, 18, 14, 10, 7])
        disc(peak, 26, r, '#ff64242f');
    ridge(44, 12, 3, '#a94750', '#e07555');
    ridge(50, 10, 1, '#68374b', '#95434c');
    ridge(58, 7, 4, '#3b2a43', '#6e3947');
    // A fluted cone with a firelit western face, crowned by a broken crater rim.
    for (let i = 0; i < 36; i++) {
        const y = 26 + i;
        const w = 9 + Math.floor(i * 0.77 + i * i * 0.021);
        const x = peak - w;
        rect(x, y, w * 2 + 2, 1, '#342238');
        rect(x, y, w * 0.85, 1, '#713343');
        rect(x, y, 2 + random() * 3, 1, '#d56140');
        rect(x + w * 0.18, y, 1 + i / 6, 1, '#a13f3d');
        rect(peak - 3 - i * 0.47, y, 2 + i / 4, 1, '#4e283b');
        rect(peak + 7 + Math.floor(i * 0.76), y, 1 + i / 5, 1, '#54283a');
        rect(peak + w - 1, y, 3, 1, '#8a3942');
        if (i > 14)
            rect(x + w * 0.46, y, 1 + (i - 14) * 0.5, 1, '#482338');
        if (i > 5)
            rect(peak + 1, y, (i - 5) * 0.32, 1, '#472539');
        if (i > 18)
            rect(peak - (i - 18) * 0.8, y, 2 + (i - 18) * 0.24, 1, '#291e34');
        if (i > 23)
            rect(peak + 5 + (i - 23) * 0.9, y, 2 + (i - 23) * 0.6, 1, '#622c39');
    }
    rect(226, 26, 22, 2, '#ff5933');
    rect(228, 25, 17, 2, '#ff9d31');
    rect(231, 25, 11, 2, '#fff3a0');
    rect(225, 25, 4, 3, '#773341');
    rect(244, 24, 4, 4, '#4f2636');
    rect(233, 27, 6, 2, '#c84432');
    // One x coordinate per row gives each stream distinctive ledges and forks.
    function flow(y, path, width) {
        path.forEach((x, i) => {
            const step = Math.abs(x - (path[i + 1] ?? x));
            const left = Math.min(x, path[i + 1] ?? x);
            const heat = Math.sin(turn * 3 - i * 0.67 + y);
            rect(left - 2, y + i, step + width + 4, 1, '#ef452d56');
            rect(left - 1, y + i, step + width + 2, 1, '#f54428');
            rect(left, y + i, step + width, 1, '#ff9d29');
            if (width > 1 || heat > 0.25)
                rect(x, y + i, 1, 1, heat > 0 ? '#ffe478' : '#ffbf3e');
        });
    }
    flow(27, [
        230, 230, 229, 228, 228, 228, 226, 225, 225, 223, 223, 223, 223, 222, 222, 220,
        218, 218, 218, 218, 218, 219, 219, 219, 218, 217, 217, 217, 214, 213, 212, 212,
        210, 210, 210,
    ], 2);
    flow(27, [
        241, 241, 241, 242, 243, 243, 244, 244, 246, 246, 246, 246, 247, 248, 249, 249,
        250, 250, 250, 252, 254, 255, 255, 255, 255, 258, 259, 260, 260, 260, 261, 262,
    ], 1);
    flow(36, [224, 225, 226, 226, 226, 227, 229, 230, 230, 230, 230, 231], 1);
    flow(44, [218, 216, 214, 213, 210, 209, 208, 208, 207, 206], 1);
    for (let i = 0; i < 25; i++) {
        const age = ((frame + 7 * i) % 48) / 48;
        const x = peak + (random() - 0.5) * (14 + 35 * age) + age * 10;
        const y = 25 - age * (13 + random() * 13);
        dot(x, y, age < 0.38 ? '#ffec90' : age < 0.8 ? '#ff953d' : '#ec583b');
    }
    lake(water, '#b84d49', '#31243f', '#ec795852', frame);
    for (let y = 0; y < 34; y++) {
        const offset = 2 * Math.sin(turn * 2 + y);
        const half = 61 - y * 1.45 + random() * 9;
        rect(peak - half + offset, water + y, 2 * half, 1, '#291f3b82');
        for (const [x, intensity] of [[151, 1], [210 + y * 0.5, 2], [262 - y * 0.53, 1]]) {
            const w = 2 + random() * 8;
            const left = x - w / 2 + offset + (random() - 0.5) * (5 + y / 3);
            rect(left - 6, water + y, w + 13, 1, '#ff683455');
            if (y % 3 !== 2)
                rect(left, water + y, w, 1, intensity === 2 ? '#ff973a' : '#ef6951');
            if (intensity === 2 && y % 4 === 0)
                rect(left + 2, water + y, w / 2, 1, '#ffdd70');
        }
    }
    // Basalt columns with narrow hot rims and dark, broken reflections.
    function island(x, y, columns, h) {
        for (let i = 0; i < columns; i++) {
            const left = x + i * 4;
            const top = y - 2 - Math.round((0.5 + random() * 0.5) * h * Math.sin((i * Math.PI) / columns));
            rect(left, top, 4, y - top, '#211c30');
            rect(left, top, 4, 1, '#a24b46');
            rect(left, top + 1, 1, y - top - 1, '#543044');
            if (i % 3 !== 0)
                rect(left, top + 1, 3, 2, '#713343');
            if (y > 90)
                rect(left, top + 3 + random() * 7, 4, 14, '#121923');
            rect(left, y, 4, random() * 4, '#251d38a8');
        }
        rect(x - 3, y + 1, columns * 4 + 6, 1, '#251d38ab');
    }
    island(0, 67, 32, 17);
    island(157, 73, 11, 6);
    island(244, 69, 13, 7);
    island(269, 84, 15, 16);
    for (const [x, y, h] of [
        [76, 59, 44], [93, 62, 38], [108, 66, 27], [119, 67, 17],
        [171, 68, 12], [178, 68, 21], [187, 68, 9],
        [258, 68, 13], [267, 68, 21], [278, 68, 16],
        [285, 76, 36], [301, 73, 65], [316, 78, 49],
    ]) {
        pine(x, y, h, '#151a28', '#342338', '#874047');
    }
    island(0, 97, 42, 29);
    island(249, 103, 22, 16);
    pine(119, 88, 52, '#121923', '#252033', '#5a3241');
    pine(134, 89, 31, '#121923', '#252033', '#5a3241');
}
