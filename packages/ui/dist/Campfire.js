import { jsx as _jsx } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from 'react';
// Draw at a deliberately low resolution. Anchor the scenery to opposite banks so
// both the cabin and the fire stay in the shot on a narrow display.
function landscape(canvas) {
    const ratio = canvas.clientWidth / canvas.clientHeight;
    const w = (canvas.width = Math.max(160, Math.round(172 * ratio)));
    const h = (canvas.height = Math.max(172, Math.round(w / ratio)));
    const ctx = canvas.getContext('2d', { alpha: false });
    let seed = 438;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const int = (n) => Math.floor(n * random());
    const water = h - 37;
    let covered;
    function rect(x, y, a, b, color) {
        const left = Math.round(x), top = Math.round(y);
        const width = Math.round(a), height = Math.round(b);
        ctx.fillStyle = color;
        ctx.fillRect(left, top, width, height);
        if (!covered || top + height <= water || left >= w || left + width <= 0)
            return;
        for (let row = Math.max(water, top); row < Math.min(h, top + height); row++) {
            const offset = (row - water) * w;
            covered.fill(1, offset + Math.max(0, left), offset + Math.min(w, left + width));
        }
    }
    function disc(x, y, r, color) {
        for (let i = -r; i <= r; i++) {
            const radius = Math.round(Math.sqrt(r * r - i * i));
            rect(x - radius, y + i, radius * 2 + 1, 1, color);
        }
    }
    const edge = Math.min(1, w / 350);
    const sx = Math.round((w > 180 && w < 280 ? 0.8 : 0.77) * w);
    const sy = water - 26 - Math.round(20 * Math.max(0, Math.min(1, (w - 180) / 130)));
    const sky = ctx.createLinearGradient(0, 0, 0, water);
    sky.addColorStop(0, '#ffad8b');
    sky.addColorStop(0.35, '#ffdb9b');
    sky.addColorStop(0.7, '#ffe5a0');
    sky.addColorStop(1, '#ff9462');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < w / 6; i++) {
        const x = int(w), y = int(water * 0.84);
        if (Math.abs(x / w - 0.5) < 0.25 && y > 10)
            continue;
        for (let j = 0; j < 5; j++) {
            const d = int(13);
            rect(x + d, y - j, 5 + int(20) - j, 1, '#ff926349');
        }
        rect(x - 3, y + 1, 19 + int(23), 1, '#fff2aecc');
    }
    for (const r of [28, 22, 17])
        disc(sx, sy, r, '#fff3a738');
    disc(sx, sy, 12, '#fffcc0');
    // A loose V low on the left. Keep the central sky open for the headline.
    for (const [dx, dy] of [
        [-16, 8],
        [-8, 4],
        [0, 0],
        [8, 5],
        [17, 8],
        [24, 14],
    ]) {
        if (w < 280 && Math.abs(dx) > 10)
            continue;
        const x = Math.round(w * 0.218) + dx, y = water - (w < 280 ? 27 : 45) + dy;
        rect(x, y, 2, 1, '#985350');
        rect(x + 2, y + 1, 1, 1, '#985350');
        rect(x + 3, y, 2, 1, '#985350');
    }
    // Successive stepped ridges, with warm sunlit slopes facing the valley.
    const layers = [
        ['#e37b60', '#fb9a63'],
        ['#a85755', '#d16a56'],
        ['#594356', '#824454'],
        ['#30424b', '#414152'],
    ];
    layers.forEach(([shade, light], i) => {
        let last = water, drift = 0;
        for (let x = 0; x < w; x++) {
            const distance = Math.abs(x / w - 0.5) * 2;
            if (x % 3 === 0)
                drift = drift * 0.8 + int(4) - 1.5;
            const slope = (0.15 + distance * distance * 1.4) * edge;
            const ridge = water -
                Math.round((44 - i * 7 + Math.sin(x * 0.071 + i * 4) * 10 + Math.cos(x * 0.14 + i) * 6) * slope +
                    drift +
                    8 -
                    i * 3);
            rect(x, ridge, 1, water - ridge, shade);
            if (i < 3 && (ridge - last) * (x < sx ? 1 : -1) > 0)
                rect(x, ridge, 1, 2 + int(5), light);
            if (i > 1 && random() > 0.4)
                rect(x, ridge - int(3), 1, 4, shade);
            last = ridge;
        }
    });
    // Mirror the ridge directly. Privacy settings can replace canvas readbacks with noise.
    ctx.setTransform(1, 0, 0, -1, 0, 2 * water);
    ctx.drawImage(canvas, 0, water - 37, w, 37, 0, water - 37, w, 37);
    ctx.resetTransform();
    for (let y = 0; y < 37; y++) {
        rect(0, water + y, w, 1, y < 10 ? '#dc757166' : '#462f5699');
        const glow = 14 + int(y + 12);
        rect(sx - glow, water + y, glow * 2, 1, '#f9a050');
        rect(sx - int(18), water + y, 12 + int(11), 1, '#ffdd83');
        for (let j = 0; j < w / 27; j++)
            rect(int(w), water + y, 1 + int(9), 1, random() > 0.5 ? '#ffae7799' : '#39295599');
    }
    // Mark the water covered by the foreground so glints stay on the lake.
    covered = new Uint8Array(w * 37);
    function pine(x, base, size, shade, light) {
        const width = Math.max(1, Math.round(size / 25));
        rect(x - width / 2, base - size, width, size, shade);
        for (let j = 1; j <= 9; j++) {
            const extent = Math.ceil((j + 3) * size * 0.015);
            const bottom = base - size + Math.floor(j * size * 0.095);
            for (let k = -extent; k <= extent; k++) {
                const ht = Math.round((extent - Math.abs(k)) * 0.82) + int(3);
                const y = bottom - ht + int(3);
                rect(x + k, y, 1, ht + 1, shade);
                if (k * (x < w / 2 ? 1 : -1) > 0 && random() < 0.68)
                    rect(x + k, y, 1, 1 + int(2), light);
            }
        }
    }
    for (const side of [0, 1]) {
        for (let n = 0; n < w * 0.23; n += 2 + int(4)) {
            const x = side ? w - n : n;
            pine(x, water + 1, Math.max(4, Math.round((1 - n / (w * 0.23)) * (24 + int(45)) * edge)), '#21383d', '#58444a');
        }
        for (let x = 0; x < w * 0.45; x++) {
            const coast = water + Math.round((x / w) ** 1.4 * 112) + int(2);
            rect(side ? w - x - 1 : x, coast, 1, h - coast, '#132d2d');
            rect(side ? w - x - 1 : x, coast, 1, 1 + int(3), '#42403b');
        }
    }
    const dark = '#102625';
    for (const [x, size] of [
        [0.007, 154],
        [0.063, 112],
        [0.105, 72],
        [0.139, 53],
        [0.87, 55],
        [0.923, 91],
        [0.97, 131],
        [0.998, 166],
    ]) {
        pine(w * x, water + 9, Math.round(size * edge), dark, '#25423a');
    }
    function cabin(x, y) {
        rect(x - 16, y - 13, 31, 15, '#351e26');
        for (let j = 0; j < 5; j++)
            rect(x - 15, y - 12 + j * 3, 28, 1, '#6e382b');
        rect(x + 6, y - 26, 4, 12, '#392731');
        rect(x + 5, y - 27, 6, 2, '#492932');
        rect(x + 5, y - 27, 2, 2, '#ca7042');
        rect(x + 6, y - 25, 1, 4, '#93452e');
        for (let j = 0; j < 14; j++) {
            rect(x - 5 - j, y - 26 + j, 15 + j * 2, 1, '#2a202b');
            rect(x - 3 - j, y - 25 + j, j * 2, 1, '#74322a');
            rect(x - 5 - j, y - 26 + j, 2, 1, '#fb8d44');
            rect(x - 4 + j, y - 26 + j, 16, 1, j % 4 === 3 ? '#662d28' : '#42202c');
        }
        for (const off of [-12, 6]) {
            rect(x + off - 1, y - 11, 8, 8, '#311d25');
            rect(x + off, y - 10, 6, 6, '#ff992c');
            rect(x + off + 3, y - 10, 1, 6, '#763524');
            rect(x + off, y - 7, 6, 1, '#763524');
            rect(x + off, y - 10, 2, 2, '#ffeb6a');
            rect(x + off + 4, y - 10, 2, 2, '#ffc44c');
            rect(x + off - 1, y - 4, 8, 1, '#99522c');
        }
        rect(x - 5, y - 19, 3, 3, '#ffc248');
        rect(x - 5, y - 10, 6, 12, '#ffc14c');
        rect(x - 4, y - 9, 5, 11, '#7d3824');
        rect(x - 3, y - 8, 3, 3, '#f59536');
        rect(x - 1, y - 3, 1, 1, '#ffc248');
        for (let j = 0; j < 9; j++)
            rect(x - 5 - j, y + 2 + j, 8 + int(5), 1, j % 2 ? '#743837' : '#bc6033');
    }
    const cabinX = Math.round(w * 0.858);
    cabin(cabinX, water + 11);
    for (let i = 0; i < w * 2; i++) {
        const x = int(w), y = h - int(22);
        if (Math.abs(x - w / 2) / w > (h - y) * 0.017)
            rect(x, y, int(5) + 1, 1, random() > 0.45 ? '#294135' : '#091c20');
    }
    const fx = Math.round(w * 0.18), fy = h - 15;
    for (let r = 28; r > 0; r -= 4)
        disc(fx, fy - 3, r, '#ff892211');
    for (let i = 0; i < 23; i++)
        rect(fx - 15 + int(30), fy + int(8), 2 + int(6), 1, '#ec7e2e77');
    // Two charred logs with a bank of bright coals between them.
    rect(fx - 10, fy, 20, 4, '#351f1f');
    rect(fx - 7, fy, 14, 1, '#ff7231');
    rect(fx - 5, fy + 2, 10, 1, '#984327');
    for (const x of [fx - 9, fx + 5]) {
        rect(x, fy, 5, 3, '#a24c28');
        rect(x + 1, fy, 3, 2, '#ed8c36');
        rect(x + 2, fy + 1, 1, 2, '#843425');
    }
    for (let i = 0; i < w; i++) {
        const y = h - 3 - int(4) - Math.round(Math.abs(i / w - 0.5) ** 4 * 124);
        rect(i, y, 1, h - y, dark);
        if (int(9) === 1)
            rect(i, y - int(5), 1, 6, dark);
    }
    // Cache only the part of the scene that moves.
    const stripY = water - 43;
    const still = document.createElement('canvas');
    still.width = w;
    still.height = h - stripY;
    still.getContext('2d', { alpha: false }).drawImage(canvas, 0, -stripY);
    const glints = [];
    for (let y = 1; y < 30; y++) {
        for (let x = 0; x < w; x++) {
            const i = y * w + x;
            if (covered[i])
                continue;
            const warm = Math.abs(x - sx) < 24;
            if (int(warm ? 16 : 65))
                continue;
            const width = 5 + int(11);
            if (x + width >= w)
                continue;
            if (covered.subarray(i, i + width).includes(1))
                continue;
            glints.push({ x, y, width, warm, phase: random() * Math.PI * 2 });
        }
    }
    covered = undefined;
    // From the left ember to the right. Each tongue of flame breathes out
    // of phase with its neighbours and keeps a steady, warm core.
    const heights = [3, 8, 6, 5, 7, 10, 13, 15, 12, 8, 6, 5, 8, 6, 3];
    const sparks = Array.from({ length: 8 }, (_, i) => ({
        x: fx - 6 + int(13),
        delay: i / 8,
        duration: 2.2 + random() * 1.7,
    }));
    return (time) => {
        ctx.drawImage(still, 0, stripY);
        for (const { x, y, warm, width, phase } of glints) {
            const wave = Math.sin(time * 1.65 + phase);
            const length = Math.max(1, Math.round((width - 4) * (0.7 + 0.3 * wave)));
            ctx.globalAlpha = (warm ? 0.5 : 0.28) * (0.6 + 0.4 * wave);
            rect(x + (width - length) * 0.5 + 2 * Math.sin(time + y), water + y, length, 1, warm ? '#fffcc0' : '#ffca91');
        }
        // A few puffs rise slowly above the chimney and fade into the pines.
        for (let i = 0; i < 5; i++) {
            const age = (time / 6 + i / 5) % 1;
            ctx.globalAlpha = 0.48 * Math.sin(Math.PI * age);
            const x = cabinX + 6 + age * 8 + 1.5 * Math.sin(time * 0.9 + age * 6);
            rect(x, water - 18 - 21 * age, 3 + 3 * age, 2, '#ffe1af');
            rect(x + 1, water - 17 - 21 * age, 2 + 3 * age, 1, '#ffe1af');
        }
        ctx.globalAlpha = 1;
        for (let i = 0; i < heights.length; i++) {
            const x = fx + i - 7;
            const heat = Math.sin(time * 5.1 + i * 0.92) + Math.sin(time * 3.3 - i * 0.73);
            const height = Math.round(heights[i] + heat);
            rect(x, fy - height, 1, height, '#ff5114');
            const amber = Math.round(height * 0.72);
            if (i > 0 && i < 14)
                rect(x, fy - amber, 1, amber, '#ffb315');
            const core = Math.max(0, Math.round(7 - Math.abs(i - 7) * 1.65 + heat * 0.72));
            if (core)
                rect(x, fy - core, 1, core, '#fff995');
        }
        for (const { x, delay, duration } of sparks) {
            const age = (time / duration + delay) % 1;
            ctx.globalAlpha = Math.sin(Math.PI * age);
            rect(x + age * 5 + Math.sin(age * 8 + delay * 4), fy - 9 - age * 22, 1, 1, '#ffdd83');
        }
        ctx.globalAlpha = 1;
    };
}
export function Campfire({ className, animated = true }) {
    const scene = useRef(null);
    useLayoutEffect(() => {
        const el = scene.current;
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let visible = false;
        let frame;
        let timer;
        let time = 0;
        function update() {
            window.clearInterval(timer);
            if (!visible || document.hidden || !frame)
                return;
            if (!animated || motion.matches) {
                time = 0;
                frame(time);
                return;
            }
            timer = window.setInterval(() => {
                time += 0.125;
                frame?.(time);
            }, 125);
        }
        function resize() {
            frame = el.clientHeight && el.clientWidth ? landscape(el) : undefined;
            frame?.(time);
            update();
        }
        const bounds = new ResizeObserver(resize);
        const viewport = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        });
        bounds.observe(el);
        viewport.observe(el);
        motion.addEventListener('change', update);
        document.addEventListener('visibilitychange', update);
        return () => {
            window.clearInterval(timer);
            bounds.disconnect();
            viewport.disconnect();
            motion.removeEventListener('change', update);
            document.removeEventListener('visibilitychange', update);
        };
    }, [animated]);
    return (_jsx("canvas", { className: ['l4c-campfire', className].filter(Boolean).join(' '), ref: scene, "aria-label": "A sunset over a forest lake, a tiny log cabin and a campfire", role: "img" }));
}
