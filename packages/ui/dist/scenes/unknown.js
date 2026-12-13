import { pixels } from './pixel.js';
// The keeper leaves the light on until the fog clears.
export function unknown(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, lake, random } = pixels(ctx, 3701);
    const turn = (frame * Math.PI * 2) / 96;
    const ink = '#151732';
    const moon = 167;
    const lamp = 239;
    sky('#272758', '#e0a5bd', 62);
    for (let i = 0; i < 85; i++) {
        const x = random() * 320;
        const y = random() * 34;
        if (Math.abs(x - moon) > 13)
            dot(x, y, i % 4 ? '#ada2d9' : '#fff5d8');
    }
    for (const [x, y] of [
        [117, 21],
        [194, 9],
        [278, 17],
        [84, 7],
    ]) {
        rect(x - 1, y, 3, 1, '#f4d3dc');
        rect(x, y - 2, 1, 5, '#cdb9de');
        dot(x, y, '#fff5d8');
    }
    // Leave the original sky visible inside the crescent.
    for (const r of [25, 19, 14, 11])
        disc(moon, 20, r, '#d8c6ff15');
    for (let y = -9; y <= 9; y++) {
        for (let x = -9; x <= 9; x++) {
            if (x * x + y * y <= 83 && (x - 4) ** 2 + (y + 4) ** 2 > 70) {
                dot(moon + x, 20 + y, '#fff5d8');
            }
        }
    }
    function mist(y, amount) {
        for (let i = 0; i < amount; i++) {
            const x = 320 * random() + 6 * Math.sin(turn + i);
            const top = y + random() * 8;
            const w = 18 + random() * 40;
            rect(x, top, w, 2, '#cfbee54b');
            rect(x + w / 4, top - 1, w / 2, 1, '#dcceef42');
            rect(x - 7, top + 3, w / 2, 1, '#e3d6fa52');
        }
    }
    mist(25, 7);
    ridge(43, 11, 2, '#806599', '#bd87aa');
    mist(42, 12);
    ridge(52, 8, 5, '#514779', '#77669b');
    for (let x = 0; x < 320; x += 3) {
        pine(x, 62, 5 + random() * 7 + 5 * Math.sin(x / 19), '#393961', '#43406f', '#65568c');
    }
    mist(53, 19);
    lake(62, '#9c8ec6', '#252954', '#b7b4ec88', frame);
    for (let y = 62; y < 96; y++) {
        const drift = Math.sin(turn * 2 + y) * 1.5;
        const w = 2 + random() * 14;
        rect(moon + drift - w / 2, y, w, 1, y % 3 ? '#ecd5ea' : '#d0bce9');
        rect(moon + drift * 3 - w, y, w * 2, 1, '#ffe1cd36');
        rect(lamp + drift - w / 2, y, w, 1, y % 3 ? '#ffb37c' : '#f48061');
    }
    // Narrow basalt island and a distant tree line framing the lantern room.
    for (let x = 201; x < 284; x += 3) {
        const h = Math.round(13 - Math.abs(x - 242) / 4 + random() * 3);
        rect(x, 79 - h, 3, h, ink);
        rect(x, 79 - h, 3, random() * 5, '#544775');
        rect(x, 79 - h, 3, 1, '#a6809d');
        rect(x, 79, 3, random() * 5, '#29274690');
    }
    for (const [x, y, h] of [
        [211, 72, 17],
        [217, 71, 24],
        [224, 69, 14],
        [258, 70, 22],
        [265, 71, 31],
        [273, 74, 18],
    ]) {
        pine(x, y, h, ink, '#28254d', '#645484');
    }
    // Two red bands wrap the tapering tower. Its west face catches the moon.
    for (let row = 0; row < 32; row++) {
        const w = 6 + Math.floor(row / 8);
        const y = 35 + row;
        const red = (row >= 5 && row < 11) || (row >= 19 && row < 25);
        rect(lamp - w, y, 2 * w + 1, 1, ink);
        rect(lamp - w + 1, y, w * 2 - 1, 1, red ? '#7e374f' : '#736b99');
        rect(lamp - w + 1, y, w + 1, 1, red ? '#dc5c55' : '#d8c5e1');
        rect(lamp - w + 1, y, 2, 1, red ? '#ff946a' : '#fff5d8');
    }
    for (const y of [39, 51, 61]) {
        rect(lamp - 3, y, 4, 6, ink);
        rect(lamp - 2, y + 1, 2, 4, '#ffb04b');
        rect(lamp - 2, y + 1, 2, 2, '#fff5ac');
    }
    rect(228, 67, 22, 2, ink);
    rect(228, 67, 13, 1, '#ce8e79');
    // A slow sweep through a few degrees. The light stays on throughout.
    for (let d = 6; d < 117; d++) {
        const y = 27 + Math.round(d * (0.1 + 0.1 * Math.sin(turn)));
        const half = 1 + Math.floor(d / 12);
        rect(lamp - d, y - half, 1, 2 * half + 1, d < 45 ? '#ffc97b46' : d < 84 ? '#ffc97b30' : '#ffc97b14');
        rect(lamp - d, y - half, 1, 1, '#ffdf972d');
    }
    for (const r of [18, 13, 10])
        disc(lamp, 27, r, '#ffaf4527');
    rect(233, 22, 13, 11, ink);
    rect(234, 23, 11, 8, '#f3913c');
    disc(lamp, 27, 4, '#ffe483');
    disc(lamp, 27, 2, '#fff9ca');
    for (const x of [235, 243])
        rect(x, 23, 1, 9, '#79423a');
    for (let x = 230; x < 250; x += 3)
        rect(x, 30, 1, 4, ink);
    rect(230, 30, 19, 1, ink);
    rect(229, 33, 21, 3, ink);
    rect(229, 33, 14, 1, '#c9753d');
    rect(lamp, 11, 1, 8, ink);
    dot(lamp, 11, '#ffcb73');
    for (let i = 0; i < 6; i++) {
        rect(238 - i, 16 + i, 3 + i * 2, 1, '#773550');
        rect(238 - i, 16 + i, i + 1, 1, '#dc5c55');
        dot(238 - i, 16 + i, '#ffb369');
    }
    rect(231, 22, 17, 2, ink);
    mist(72, 6);
    for (let x = 0; x < 320; x++) {
        const y = 105 - Math.max(0, 142 - x, x - 266) * 0.53 - random() * 2;
        if (y < 96)
            rect(x, y, 1, 96 - y, ink);
    }
    for (const [x, y, h] of [
        [73, 78, 73],
        [93, 85, 60],
        [112, 91, 42],
        [132, 96, 22],
        [290, 95, 34],
        [305, 88, 68],
        [319, 86, 52],
    ]) {
        pine(x, y, h, '#10152f', '#1a2140', '#433969');
    }
}
