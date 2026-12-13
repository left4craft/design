import { pixels } from './pixel.js';
// A bluebird inspects the morning's deliveries.
export function checkout(ctx, frame) {
    const { rect, dot, disc, pine, ridge, sky, cloud, random } = pixels(ctx, 317);
    const turn = (frame * Math.PI * 2) / 96;
    const ink = '#35202a';
    const bark = '#633032';
    const gold = '#ffcb73';
    const cream = '#fff5d8';
    sky('#64c9ca', '#ffe79e', 58);
    cloud(131, 24, 43, '#ffd696', cream);
    cloud(219, 11, 41, '#ffd696', cream);
    ridge(38, 11, 3, '#b27c76', '#ffb376');
    ridge(44, 7, 1, '#527b72', '#87a468');
    for (let x = 0; x < 270; x += 6) {
        const h = 10 + random() * 12 + Math.max(0, (156 - x) / 3);
        pine(x, 56, h, '#28544a', '#387753', '#79b054');
    }
    rect(0, 54, 320, 42, '#609445');
    rect(0, 56, 320, 8, '#b6d856');
    rect(0, 63, 320, 33, '#d68350');
    rect(0, 65, 320, 20, '#ffbd6a');
    for (let i = 0; i < 100; i++) {
        const x = random() * 320;
        const y = 58 + random() * 38;
        rect(x, y, 2 + random() * 9, 1, y < 64 ? '#e7ed78' : y < 84 ? '#ffe192' : '#ed9e55');
    }
    // Timber storefront and a scalloped canvas awning.
    rect(263, 0, 57, 66, ink);
    for (let x = 264; x < 320; x += 9) {
        rect(x, 0, 8, 64, '#924832');
        rect(x, 21, 2, 39, '#ce7238');
    }
    rect(273, 17, 44, 36, ink);
    for (let x = 276; x < 315; x += 10) {
        rect(x, 20, 8, 30, '#203936');
        rect(x, 27, 8, 21, '#32615c');
        for (let j = 0; j < 8; j++)
            rect(x + j, 38 - j, 1, 3, '#4f8a76');
        rect(x, 34, 8, 2, ink);
        rect(x, 46, 8, 3, '#ffa74e');
    }
    rect(270, 51, 50, 5, ink);
    rect(270, 51, 50, 2, gold);
    rect(259, 63, 61, 4, bark);
    rect(259, 63, 61, 1, '#ffb957');
    for (let i = 0; i < 7; i++) {
        const x = 253 + i * 11;
        rect(x, 0, 11, 18, ink);
        rect(x + 2, 17, 7, 3, ink);
        rect(x, 0, 11, 11, i % 2 ? '#ffdc88' : '#dc4932');
        rect(x, 9, 11, 2, i % 2 ? cream : '#ff8956');
        rect(x + 1, 11, 10, 6, i % 2 ? '#e9a965' : '#ac3332');
        rect(x + 2, 16, 7, 3, i % 2 ? '#ffcb73' : '#dc4932');
    }
    // Leaf clusters and pools of sunlight under the roadside trees.
    function leaves(x, y, r) {
        disc(x, y, r, '#173936');
        disc(x - 1, y - 2, r - 1, '#28604a');
        rect(x - r + 1, y - 4, r, 3, '#559449');
        rect(x - r + 3, y - 5, 3, 2, '#9ccd55');
    }
    for (let x = 0; x < 112; x += 14) {
        pine(x, 85, 87 + random() * 36, '#102625', '#203936', '#28544a');
    }
    rect(0, 80, 117, 16, '#102625');
    rect(118, 7, 15, 65, ink);
    rect(128, 7, 4, 63, bark);
    for (let i = 0; i < 41; i++) {
        leaves(118 + random() * 64, random() * 17 - 9, 6 + random() * 9);
        leaves(95 + random() * 48, 15 + random() * 54, 6 + random() * 10);
    }
    for (let i = 0; i < 34; i++) {
        const x = 135 + random() * 175;
        const y = 65 + random() * 29;
        const wave = Math.sin(turn * 2 + i);
        rect(x + wave, y, 5 + 3 * wave, 2, '#ffe695');
    }
    for (let i = 0; i < 5; i++) {
        const age = ((frame + 19 * i) % 96) / 96;
        const x = 132 + 23 * i + 26 * age + 4 * Math.sin(turn * 3 + i);
        const y = -6 + age * 108;
        rect(x, y, 3, 1, '#ffae35');
        rect(x + Math.cos(turn * 6), y - 1, 2, 1, '#ffe67d');
    }
    // The cart rests on its prop. A long pair of handles reaches back into the shade.
    rect(175, 79, 89, 3, '#b86042');
    rect(201, 81, 46, 3, '#914030');
    rect(244, 64, 6, 17, ink);
    rect(245, 66, 2, 13, '#c9753d');
    rect(243, 78, 8, 3, ink);
    for (const y of [48, 55]) {
        for (let i = 0; i < 12; i++) {
            rect(148 + i * 4, y + i, 5, 5, ink);
            rect(148 + i * 4, y + i + 1, 4, 2, i < 3 ? bark : '#c9753d');
            if (i >= 3)
                rect(148 + i * 4, y + i + 1, 4, 1, gold);
        }
    }
    rect(182, 46, 73, 18, ink);
    function parcel(x, y, w, paper, side, ribbon, fold) {
        const mid = x + Math.floor(w * 0.4);
        rect(x, y, w, 54 - y, ink);
        rect(x + 1, y + 1, w - 2, 52 - y, side);
        rect(x + 1, y + 5, w - 7, 48 - y, paper);
        rect(x - 1, y, w + 2, 5, ink);
        rect(x, y + 1, w, 3, side);
        rect(x, y + 1, w - 6, 3, paper);
        rect(x, y + 1, w - 6, 1, cream);
        rect(mid - 2, y + 1, 6, 52 - y, fold);
        rect(mid - 2, y + 1, 4, 52 - y, ribbon);
        rect(mid - 2, y + 1, 1, 52 - y, cream);
        rect(mid - 2, y + 4, 6, 1, fold);
        for (const d of [-1, 1]) {
            const loop = mid + 5 * d;
            rect(loop - 2, y - 5, 5, 5, ink);
            rect(loop - 3, y - 4, 7, 4, ink);
            rect(loop - 2, y - 4, 5, 3, ribbon);
            rect(loop - 1, y - 3, 2, 2, fold);
            rect(loop - 1, y - 4, 2, 1, cream);
        }
        rect(mid - 2, y - 3, 5, 4, ink);
        rect(mid - 1, y - 2, 3, 3, ribbon);
        dot(mid - 1, y - 2, cream);
    }
    parcel(208, 25, 29, '#f04c37', '#b6313b', '#ffd04f', '#eb832a');
    parcel(179, 38, 29, '#52d7c3', '#24859b', '#ffdb56', '#db7227');
    parcel(232, 34, 24, '#ffcb73', '#df8039', '#f54835', '#ae343a');
    // Slatted oak sides with iron stays and brass pegs.
    for (let i = 0; i < 3; i++) {
        const x = 177 + i * 3;
        const y = 50 + i * 6;
        const w = 84 - i * 6;
        rect(x, y, w, 7, ink);
        rect(x + 1, y + 1, w - 2, 5, bark);
        rect(x + 1, y + 1, w - 10, 4, '#c9753d');
        rect(x + 1, y + 1, w - 10, 1, gold);
        rect(x + 13 + 4 * i, y + 3, 12, 1, '#914633');
        for (const stay of [x + 5, x + w - 10]) {
            rect(stay, y, 5, 6, ink);
            rect(stay + 1, y + 1, 3, 5, '#544454');
            dot(stay + 2, y + 2, gold);
        }
    }
    for (let y = -13; y <= 13; y++) {
        for (let x = -13; x <= 13; x++) {
            const r = Math.hypot(x, y);
            if (r >= 13.5)
                continue;
            const spoke = Math.min(Math.abs(x), Math.abs(y), Math.abs(Math.abs(x) - Math.abs(y)));
            if (r < 9 && spoke > 1)
                continue;
            let color = ink;
            if (r < 9 && !spoke)
                color = '#c9753d';
            if (r >= 10 && r < 12.5)
                color = x + y < 0 ? '#ec9140' : '#904630';
            if (r >= 12 && r < 12.5 && x + y < 0)
                color = gold;
            dot(219 + x, 69 + y, color);
        }
    }
    disc(219, 69, 4, ink);
    disc(219, 69, 3, '#904630');
    rect(217, 67, 4, 4, gold);
    rect(217, 67, 2, 1, cream);
    // Hop once across the lid, look down, then hop back.
    const hop = frame % 96 >= 27 && frame % 96 < 67;
    const elapsed = (frame + 96 - (hop ? 27 : 67)) % 96;
    const progress = Math.min(1, elapsed / 6);
    const step = Math.round(8 * Math.sin(progress * Math.PI));
    const x = 184 + 15 * (hop ? 1 - progress : progress);
    const y = 37 - step - (Math.sin(turn * 4) > 0.6 ? 1 : 0);
    const dir = hop ? -1 : 1;
    function feather(dx, dy, w, h, c) {
        rect(x + (dir === 1 ? dx : 1 - dx - w), y + dy, w, h, c);
    }
    for (const foot of [-2, 1])
        feather(foot, -2, 1, step ? 2 : 4, ink);
    feather(-5, -9, 11, 7, ink);
    feather(-4, -4, 8, 3, ink);
    feather(-4, -8, 9, 5, '#f79038');
    feather(-3, -4, 6, 2, cream);
    const tail = Math.round(Math.sin(turn * 5));
    feather(-9, -8 + tail, 5, 3, ink);
    feather(-8, -7 + tail, 4, 1, '#419cb9');
    feather(-5, -8, 6, 4, '#315783');
    feather(-4, -8, 5, 2, '#58d7dc');
    const head = frame % 48 > 42 ? -11 : -13;
    feather(-2, head, 7, 7, ink);
    feather(-3, head + 1, 9, 5, ink);
    feather(-2, head + 1, 7, 5, '#419cb9');
    feather(-1, head + 1, 5, 1, '#b4f8ed');
    feather(1, head + 3, 4, 3, cream);
    feather(2, head + 2, 2, frame % 32 === 17 ? 1 : 2, ink);
    feather(5, head + 4, 3, 2, ink);
    feather(5, head + 4, 2, 1, gold);
    for (let i = 0; i < 35; i++) {
        const x = i % 2 ? 110 + random() * 55 : 280 + random() * 46;
        const y = 74 + random() * 28;
        leaves(x, y, 6 + random() * 8);
        rect(x - 2, y - 8, 5, 2, i % 3 ? '#ff7944' : cream);
        rect(x - 1, y - 9, 3, 4, '#ffcf54');
    }
}
