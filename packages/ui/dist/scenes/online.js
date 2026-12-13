import { pixels } from './pixel.js';
// Golden hour at the trailhead. Water, hearth and chimney share a gentle breeze.
export function online(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, lake, cloud, random } = pixels(ctx, 42);
    const turn = (frame * Math.PI * 2) / 96;
    const sun = 182;
    const ink = '#35202a';
    sky('#66cbd0', '#ffdf81', 56);
    for (const radius of [30, 24, 18, 14])
        disc(sun, 27, radius, '#ffe89944');
    disc(sun, 27, 10, '#fffbd2');
    for (const [x, y, w] of [
        [38, 12, 42],
        [88, 22, 56],
        [130, 9, 28],
        [195, 17, 49],
        [263, 8, 34],
    ]) {
        cloud(x, y, w, '#ffbc82', '#fff5d8');
    }
    for (const [x, y] of [
        [131, 29],
        [142, 26],
        [151, 29],
    ]) {
        rect(x, y, 2, 1, '#624654');
        dot(x + 2, y + 1, '#624654');
        rect(x + 3, y, 2, 1, '#624654');
    }
    ridge(39, 10, 4, '#d07865', '#ffa771');
    ridge(47, 7, 6, '#765265', '#ae6862');
    ridge(53, 4, 2, '#38535a', '#577964');
    lake(57, '#89d6b6', '#235364', '#c0f3d7', frame);
    // A broken ladder of light, with short flashes in the troughs.
    for (let row = 0; row < 39; row++) {
        const width = Math.round(4 + random() * 17);
        const wave = Math.sin(turn * 3 + row);
        const x = sun - width / 2 + 10 * (random() - 0.5) + wave * 2;
        rect(x - 8, 57 + row, width + 16, 1, '#ffd07780');
        rect(x, 57 + row, width, 1, wave > 0.3 ? '#fff9b8' : '#ffd686');
    }
    for (const [x, y] of [
        [150, 78],
        [168, 66],
        [187, 83],
        [197, 61],
        [177, 73],
    ]) {
        const flash = Math.sin(turn * 2 + x);
        if (flash > 0.55)
            rect(x - 2, y, 5, 1, '#fffbe1');
        if (flash > 0.85)
            rect(x, y - 1, 1, 3, '#fffbe1');
    }
    // The two headlands make a narrow inlet beneath the sun.
    rect(213, 57, 107, 3, '#173e3b');
    rect(216, 60, 104, 2, '#28544a');
    rect(210, 62, 45, 1, '#2657579c');
    for (const [x, y, size] of [
        [15, 67, 60],
        [55, 64, 45],
        [83, 61, 30],
        [100, 60, 36],
        [113, 61, 23],
        [125, 60, 28],
        [134, 60, 17],
        [143, 59, 10],
        [215, 60, 13],
        [223, 62, 24],
        [233, 62, 39],
        [245, 62, 22],
        [281, 63, 50],
        [297, 65, 68],
        [315, 66, 54],
    ]) {
        pine(x, y, size, '#173e3b', '#287052', '#90bc54');
    }
    for (let x = 0; x < 156; x++) {
        const coast = 58 + Math.round((156 - x) ** 2 / 1100);
        rect(x, 57, 1, coast - 56, '#173e3b');
        rect(x, coast + 1, 1, random() * 6, '#1c55568c');
    }
    // Gold grass on a rocky outcrop. Keep a clear patch for the fire.
    for (let y = 59; y < 96; y++) {
        const x = Math.round(225 - 20 * Math.sin(((y - 59) / 37) * Math.PI) + random() * 4);
        rect(x, y, 320 - x, 1, y < 82 ? '#387753' : '#203936');
        rect(x, y, 5, 1, '#1a3937');
        rect(x + 5, y, 5 + random() * 12, 1, '#8fd357');
    }
    for (let i = 0; i < 105; i++) {
        const x = 219 + random() * 100;
        const y = 65 + random() * 31;
        rect(x, y, 2 + random() * 4, 1, y > 81 ? '#28544a' : '#71af48');
    }
    for (let i = 0; i < 31; i++) {
        const x = 249 - Math.sin(i / 6) * 7;
        rect(x, 65 + i, 7 + i / 2 + random() * 4, 1, i % 4 ? '#b97548' : '#e8a358');
    }
    for (const [x, y] of [
        [215, 81],
        [222, 84],
        [207, 77],
        [228, 88],
        [277, 70],
    ]) {
        rect(x - 1, y, 6, 1, '#102625');
        rect(x, y - 2, 4, 2, '#38535a');
        rect(x, y - 2, 3, 1, '#95a479');
    }
    // Half-timbered cabin, copper shingles and a little lit loft.
    rect(238, 49, 35, 18, ink);
    for (let i = 0; i < 5; i++) {
        rect(239, 51 + i * 3, 20, 2, '#a24e2f');
        rect(260, 51 + i * 3, 12, 2, '#673332');
        rect(238, 51 + i * 3, 2, 2, '#ffb057');
    }
    rect(259, 30, 5, 13, ink);
    rect(259, 31, 2, 8, '#ad5940');
    rect(258, 29, 7, 2, '#573239');
    rect(258, 29, 6, 1, '#ec9154');
    for (let i = 0; i < 16; i++) {
        rect(248 - i, 34 + i, 16 + 2 * i, 1, ink);
        rect(247 + i, 34 + i, 16, 1, i % 4 === 3 ? '#783535' : '#b53336');
        rect(248 - i, 34 + i, 3, 1, '#ffbf60');
        rect(249 + i, 34 + i, 2, 1, '#ec652b');
        if (i > 3)
            rect(251 - i, 34 + i, 2 * i - 5, 1, i % 3 ? '#92422e' : '#70302d');
    }
    rect(233, 50, 45, 2, ink);
    rect(247, 43, 5, 5, ink);
    rect(248, 44, 3, 3, '#ffcb54');
    for (const x of [241, 253, 263]) {
        rect(x - 1, 54, 7, 8, ink);
        rect(x, 55, 5, 5, '#ffb336');
        rect(x, 55, 5, 2, '#fff58a');
        rect(x + 2, 55, 1, 5, '#7d3224');
        rect(x, 57, 5, 1, '#7d3224');
        rect(x - 1, 61, 7, 1, '#cc6637');
    }
    rect(246, 54, 7, 13, ink);
    rect(248, 55, 4, 11, '#ed8e3c');
    rect(249, 56, 3, 10, '#71372c');
    dot(251, 61, '#ffdd74');
    for (let i = 0; i < 5; i++)
        rect(245 - i, 66 + i, 10 + i, 1, i % 2 ? '#784338' : '#ffb762');
    for (let i = 0; i < 4; i++) {
        const age = ((frame + i * 12) % 48) / 48;
        const x = 260 + age * 10 + Math.sin(age * 7);
        rect(x, 28 - 18 * age, 2 + 5 * age, 2, '#fff5d8' + (age < 0.65 ? '90' : '47'));
    }
    // Logs stay fixed while the tips flicker independently.
    for (const r of [17, 12, 8])
        disc(226, 73, r, '#ff9b301c');
    rect(216, 78, 21, 3, '#203936');
    rect(218, 76, 17, 4, ink);
    rect(220, 77, 13, 1, '#cb6334');
    for (const x of [218, 231]) {
        rect(x, 76, 4, 3, '#ed9041');
        dot(x + 1, 77, '#903627');
    }
    const tips = [3, 7, 5, 6, 8, 11, 13, 10, 6, 5, 8, 6, 3];
    for (let i = 0; i < tips.length; i++) {
        const heat = Math.sin(turn * 9 + i) + Math.cos(turn * 7 - i * 0.7);
        const h = Math.round(tips[i] + heat);
        rect(220 + i, 76 - h, 1, h, '#ec4b2f');
        const inner = Math.round(h * 0.7);
        if (i > 0 && i < 12)
            rect(220 + i, 76 - inner, 1, inner, '#ffab26');
        const core = Math.max(0, 6 - Math.abs(6 - i) * 1.5);
        rect(220 + i, 76 - Math.round(core), 1, core, '#fff5ac');
    }
    for (let i = 0; i < 5; i++) {
        const age = ((frame + i * 5) % 24) / 24;
        dot(222 + i * 2 + age * 5, 69 - 17 * age, age < 0.65 ? '#ffec7b' : '#ffac44');
    }
    for (const [x, y, h] of [
        [284, 78, 47],
        [310, 85, 91],
        [297, 85, 57],
        [318, 89, 68],
    ]) {
        pine(x, y, h, '#102625', '#28544a', '#67ac50');
    }
    // Spruce tips and wildflowers frame the banks.
    for (let x = 0; x < 150; x++) {
        const y = 93 - (150 - x) * 0.22 - random() * 1.5;
        rect(x, y, 1, 96 - y, '#203936');
        rect(x, y, 1, random() * 2, '#669748');
    }
    pine(62, 76, 62, '#102625', '#203936', '#387753');
    pine(89, 81, 40, '#102625', '#203936', '#387753');
    pine(105, 85, 26, '#102625', '#203936', '#387753');
    for (const [x, y] of [
        [115, 89],
        [127, 89],
        [142, 93],
        [238, 85],
        [268, 73],
        [276, 76],
        [286, 85],
    ]) {
        for (let j = 0; j < 4; j++) {
            const h = Math.round(2 + random() * 4);
            rect(x + 2 * j, y - h, 1, h, '#92ca54');
            if (j !== 1) {
                rect(x + 2 * j - 1, y - h, 2, 2, j === 2 ? '#ffda5a' : '#ff7846');
                dot(x + 2 * j - 1, y - h, '#fff5ac');
            }
        }
    }
    for (let x = 0; x < 320; x++) {
        const y = 98 - Math.abs((x - 208) / 23) ** 1.45 - random() * 3;
        rect(x, y, 1, 96 - y, '#102625');
        if (random() < 0.13)
            rect(x, y - 3, 1, 4, '#102625');
    }
}
