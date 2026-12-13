import { frames, pixels } from './pixel.js';
// After the vote, paper lanterns lift off from the far shore.
export function festival(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, lake, random } = pixels(ctx, 753);
    const turn = (frame / frames) * Math.PI * 2;
    const ink = '#191932';
    const cream = '#fff5d8';
    const gold = '#ffcb73';
    sky('#111936', '#a15576', 65);
    for (let i = 0; i < 85; i++) {
        const x = random() * 320;
        const y = random() * 44;
        const light = Math.sin(turn * 2 + i * 5);
        if (i % 11 === 0 && light > 0.55) {
            rect(x - 1, y, 3, 1, '#9596d4');
            rect(x, y - 1, 1, 3, '#9596d4');
        }
        dot(x, y, light > 0 ? cream : '#a59acf');
    }
    ridge(46, 11, 5, '#563e66', '#a95a78');
    ridge(53, 8, 2, '#33305a', '#634571');
    ridge(59, 5, 4, '#212743', '#37375e');
    for (let x = 0; x < 320; x += 3) {
        pine(x, 65, 4 + random() * 6, '#142039', '#1a2e44', '#293c53');
    }
    lake(65, '#50406e', '#111e37', '#595386', frame);
    function reflection(x, size) {
        for (let row = 0; row < 30; row++) {
            const wave = Math.sin(turn * 3 + row * 1.7 + x * 0.2);
            const w = Math.round(size * (0.8 + wave * 0.45) * (1 - row / 35));
            if (w < 1 || row % 4 === 2)
                continue;
            const cx = x + 2 * wave + Math.sin(row * 4) * 2;
            rect(cx - w, 65 + row, 2 * w, 1, '#ff765460');
            rect(cx - w / 2, 65 + row, w, 1, wave > 0.6 ? gold : '#ed7554');
        }
    }
    // Lit canvas folds and little swallowtail flags on the headlands.
    function tent(x, h, red, shade) {
        const peak = 64 - h;
        const eave = peak + Math.round(h * 0.58);
        const span = Math.round(h * 0.7);
        reflection(x, span / 2);
        rect(x, peak - 7, 1, 8, ink);
        for (let i = 1; i <= 8; i++) {
            const y = peak - 7 + Math.sin(turn * 3 - i / 2) * i / 7;
            rect(x + i, y, 1, i > 5 ? 1 : 4, red);
            dot(x + i, y + 3, red);
        }
        dot(x, peak - 7, gold);
        for (let y = eave; y < 64; y++) {
            const flap = Math.round((y - eave) / 2);
            rect(x - span + 2, y, 2 * span - 3, 1, shade);
            rect(x - span + 3, y, span - 3, 1, red);
            rect(x - flap - 3, y, 7 + 2 * flap, 1, '#d56843');
            rect(x - flap - 1, y, 3 + 2 * flap, 1, gold);
            rect(x - flap, y, 1 + 2 * flap, 1, cream);
        }
        for (let y = peak; y <= eave; y++) {
            const w = Math.round(span * ((y - peak) / (eave - peak)) ** 1.45);
            rect(x - w - 1, y, 2 * w + 3, 1, ink);
            rect(x - w, y, 2 * w + 1, 1, shade);
            rect(x - w, y, w, 1, red);
            rect(x - w * 0.7, y, w * 0.4, 1, gold);
            rect(x + w * 0.2, y, w * 0.4, 1, '#df875d');
        }
        rect(x - span, eave + 1, 2 * span + 1, 2, ink);
        for (let i = -span + 1; i < span; i += 4)
            rect(x + i, eave + 1, 2, 1, gold);
        rect(x - span, 64, 2 * span, 1, ink);
        rect(x - 5, 64, 11, 1, '#f3913c');
    }
    for (const [x, h] of [[33, 52], [84, 63], [112, 40], [145, 25], [271, 31], [304, 56]]) {
        pine(x, 65, h, '#101e31', '#153142', '#28504e');
    }
    tent(129, 19, '#dc5262', '#853454');
    tent(290, 17, '#29979e', '#275378');
    tent(263, 25, '#ee4852', '#8c2c4a');
    // Each lantern starts as a spark. The halo clears the top before the next launch.
    for (const [start, offset, size] of [
        [98, 40, 3], [148, 25, 2], [167, 52, 3], [188, 19, 2], [213, 61, 2],
        [235, 41, 3], [267, 53, 2], [157, 9, 4], [175, 64, 6], [223, 4, 6], [199, 33, 8],
    ]) {
        const age = ((frame + offset) % frames) / frames;
        const x = Math.round(start + 11 * age + 2 * Math.sin(turn + start));
        const y = Math.round(62 - age * 88);
        const r = Math.round(size * Math.min(1, age * 5));
        reflection(x, r * Math.min(1, (1 - age) * 6));
        if (!r)
            continue;
        for (const scale of [3, 2, 1.5])
            disc(x, y, r * scale, '#ff65361f');
        if (r < 3) {
            rect(x - r, y - r, 2 * r + 1, 2 * r + 2, '#fb6241');
            rect(x - r + 1, y, 2 * r - 1, r + 1, '#ffe483');
            dot(x, y, cream);
            continue;
        }
        for (let row = -r; row <= r; row++) {
            const w = r - Math.max(0, Math.abs(row) - Math.floor(r * 0.65));
            rect(x - w, y + row, 2 * w + 1, 1, '#a32c43');
            rect(x - w + 1, y + row, 2 * w - 1, 1, row < -r / 2 ? '#ec4b2f' : '#ff8135');
            const core = Math.round(w * (0.57 + row / (3 * r)));
            rect(x - core, y + row, 2 * core + 1, 1, row < -r / 3 ? '#ffab3d' : '#ffe483');
            if (row > 0)
                rect(x - core / 2, y + row, core, 1, cream);
        }
        const foot = Math.round(r * 0.6);
        rect(x - foot, y + r, 2 * foot + 1, 2, '#863344');
        rect(x - foot + 1, y + r, 2 * foot - 1, 1, gold);
        dot(x, y + r + 1, cream);
        if (r > 4) {
            rect(x - r + 2, y - 3, 1, 5, gold);
            dot(x + 2, y + r + 4 + Math.sin(turn * 4), gold);
            dot(x - 2, y + r + 6, '#ff7141');
        }
    }
    // Two drooping cords frame the open sky.
    const flags = ['#ef5263', gold, '#44c5c5', '#ff7141'];
    for (const start of [75, 243]) {
        for (let dx = 0; dx < 100; dx++) {
            const y = Math.round(15 - ((dx - 50) / 11) ** 2);
            const x = start + dx;
            const k = dx % 10;
            dot(x, y, ink);
            if (k < 7) {
                rect(x, y + 1, 1, 7 - Math.abs(k - 3) * 2, flags[Math.floor(dx / 10) % 4]);
                if (k < 4)
                    dot(x, y + 1, cream);
            }
            else if (k === 8) {
                rect(x, y + 1, 2, 2, gold);
                dot(x, y + 1, cream);
            }
        }
    }
    for (const [x, h] of [[54, 93], [88, 63], [104, 37], [299, 36], [317, 82]]) {
        pine(x, 88, h, '#0c1828', '#102936', '#235055');
    }
    for (let x = 0; x < 320; x++) {
        const y = Math.max(71, 104 - ((x - 207) / 22) ** 2 - random() * 3);
        if (y < 96)
            rect(x, y, 1, 96 - y, '#0c1828');
    }
}
