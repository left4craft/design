import { pixels } from './pixel.js';
// The mill catches the last of the autumn breeze above a copper lake.
export function degraded(ctx, frame) {
    const { rect, dot, disc, sky, ridge, cloud, pine, lake, random } = pixels(ctx, 313);
    const ink = '#35202a';
    const turn = (frame * Math.PI * 2) / 96;
    sky('#b3575b', '#ffbc67', 54);
    for (const r of [43, 34, 26, 21, 16])
        disc(169, 32, r, '#ffdc783a');
    disc(169, 32, 12, '#fff5bb');
    for (const [x, y, w] of [[5, 23, 61], [78, 14, 80], [119, 30, 41], [181, 9, 41], [246, 12, 57]]) {
        cloud(x, y, w, '#dc7651', '#ffca71');
    }
    rect(162, 39, 37, 1, '#ffcb62');
    rect(177, 36, 25, 1, '#ffdf83');
    for (const [x, y] of [[188, 26], [193, 22], [201, 24]]) {
        rect(x, y, 2, 1, '#824754');
        dot(x + 2, y + 1, '#824754');
        dot(x + 3, y, '#824754');
    }
    ridge(46, 10, 3.1, '#d76b45', '#ffb259');
    ridge(54, 7, 8, '#984553', '#c15a48');
    ridge(60, 4, 3, '#59354a', '#76374a');
    for (let x = 0; x < 320; x += 3) {
        const h = 6 + Math.sin(x / 11) * 3 + random() * 6;
        pine(x, 65, h, '#573048', '#713749', '#974455');
    }
    lake(65, '#fc9450', '#693751', '#ffb565', frame);
    for (let y = 65; y < 96; y++) {
        const x = 159 + Math.sin(turn * 2 + y) + random() * 9;
        const width = 7 + random() * 13;
        rect(x - 9, y, width + 18, 1, '#ffbc5366');
        rect(x, y, width, 1, y % 3 ? '#ffe485' : '#ffac43');
    }
    // A stepped bluff and the lower track below the mill.
    for (let x = 190; x < 320; x++) {
        const y = 69 + Math.floor(Math.max(0, 224 - x) / 5) * 2 + Math.floor(Math.max(0, x - 263) / 12);
        rect(x, y, 1, 96 - y, ink);
        rect(x, y + 5, 1, 3 + (x % 12) + random() * 3, '#753437');
        rect(x, y, 1, 6 + random() * 2, '#a64026');
        rect(x, y - random() * 3, 1, 5, '#ee852f');
        if (random() < 0.3)
            rect(x, y - 3, 1, 4, '#ffd459');
    }
    for (let i = 0; i < 13; i++) {
        rect(237 + Math.round(i / 2), 69 + i, 8 + i, 1, i % 2 ? '#a54a2d' : '#ee953c');
    }
    // Tapered plaster tower with half-timbered beams, gallery and copper cap.
    for (let row = 0; row < 32; row++) {
        const half = 8 + Math.floor(row / 6);
        const y = 38 + row;
        rect(240 - half, y, 2 * half + 1, 1, ink);
        rect(242 - half, y, half + 1, 1, row % 7 === 0 ? '#e49851' : '#ffd077');
        rect(243, y, half - 4, 1, '#b45933');
        rect(239 - Math.floor(row / 10), y, 2, 1, '#863d2d');
    }
    for (let row = 0; row < 11; row++) {
        rect(239 - row, 28 + row, 3 + row * 2, 1, ink);
        rect(240 - row, 28 + row, row + 1, 1, '#bd412a');
        rect(240 - row, 28 + row, 2, 1, '#ff983a');
    }
    rect(227, 39, 27, 2, ink);
    for (const x of [234, 245, 229]) {
        const y = x === 234 ? 44 : 59;
        rect(x, y, 5, 6, ink);
        rect(x + 1, y + 1, 3, 3, '#ffb137');
        rect(x + 1, y + 1, 2, 2, '#fff5b2');
    }
    rect(224, 55, 33, 3, ink);
    rect(224, 51, 33, 1, '#693131');
    for (let x = 224; x < 257; x += 4)
        rect(x, 51, 1, 4, ink);
    rect(224, 55, 32, 1, '#d37435');
    rect(236, 60, 7, 10, ink);
    rect(237, 61, 4, 9, '#8b4025');
    dot(240, 65, '#ffcb73');
    // Sample the four sails in rotor coordinates so diagonal edges never develop holes.
    // One quarter turn per loop brings each sail to its neighbour's starting position.
    const angle = turn / 4 + 0.64;
    const c = Math.cos(angle), s = Math.sin(angle);
    for (let y = -24; y <= 24; y++) {
        for (let x = -24; x <= 24; x++) {
            const u = x * c + y * s, v = y * c - x * s;
            const along = Math.round(Math.max(Math.abs(u), Math.abs(v)));
            if (along > 23)
                continue;
            const across = Math.round(Math.abs(u) > Math.abs(v) ? v * Math.sign(u) : -u * Math.sign(v));
            if (across < -1 || across > 5 || (along < 8 && across > 0))
                continue;
            let color = ink;
            if (across === 0)
                color = '#9b4929';
            if (along > 8 && along < 23 && across > 0 && across < 5) {
                color = along % 5 === 3 ? '#d68438' : across === 1 ? '#ffbc4e' : '#fff2b0';
            }
            dot(240 + x, 36 + y, color);
        }
    }
    disc(240, 36, 3, ink);
    disc(240, 36, 2, '#ca6130');
    rect(239, 35, 2, 2, '#ffdf75');
    // Rounded clusters of maple leaves with a glowing windward edge.
    function maple(x, y, h) {
        const r = Math.round(h / 5);
        rect(x - 2, y - h + r, 5, h - r, ink);
        rect(x - 2, y - h + r, 1, h - r, '#b7552e');
        for (const [dx, dy] of [[0, 1], [-0.8, 0.5], [0.8, 0.3], [0, -0.6]]) {
            const cx = x + dx * r, cy = y - h + (dy + 1.5) * r;
            disc(cx, cy, r, '#742334');
            disc(cx - 1, cy - 2, r - 1, '#c94020');
            disc(cx - r / 3, cy - r / 2, r * 0.6, '#ef7321');
            disc(cx - r / 2, cy - r * 0.7, r * 0.33, '#ffc13d');
            for (let i = 0; i < r; i++) {
                rect(cx - random() * r, cy - random() * r, 2, 1, '#ffad2b');
            }
        }
    }
    // Low promontory to anchor the maples on the far side of the inlet.
    for (let x = 0; x < 149; x++) {
        const y = 72 + Math.floor(x / 30);
        rect(x, y - 3, 1, 3, '#c66326');
        rect(x, y, 1, 4, '#522636');
        rect(x, y + 4, 1, random() * 4, '#5c233459');
        if (random() < 0.35)
            dot(x, y - 4, '#ffac43');
    }
    maple(129, 76, 38);
    maple(94, 78, 64);
    maple(273, 72, 32);
    maple(298, 79, 62);
    maple(320, 84, 82);
    for (let x = 0; x < 320; x++) {
        const y = Math.min(95, 81 + 14 * Math.cos((x - 180) / 49)) - random() * 4;
        rect(x, y, 1, 96 - y, '#312032');
        if (random() < 0.24)
            rect(x, y - 2, 1, 3, '#83312c');
    }
    for (let i = 0; i < 10; i++) {
        const t = ((frame + i * 19) % 96) / 96;
        const x = (i % 2 ? 130 : 279) - t * 43 + 5 * Math.sin(t * 16 + i);
        const y = -2 + t * 101;
        rect(x, y, 1 + Math.abs(Math.cos(t * 18)), 1, i % 2 ? '#ffbe28' : '#ff8526');
        dot(x - 1, y + 1, '#c74b1f');
    }
}
