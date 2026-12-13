// Logical pixels. Every illustration shares a horizon-scale grid and a 12 second loop.
export const width = 320;
export const height = 96;
export const frames = 96;
export function pixels(ctx, seed) {
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    function rect(x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }
    const dot = (x, y, color) => rect(x, y, 1, 1, color);
    function disc(cx, cy, radius, color) {
        const r = Math.round(radius);
        for (let i = -r; i <= r; i++) {
            const half = Math.round(Math.sqrt(r * r - i * i));
            rect(cx - half, cy + i, 2 * half + 1, 1, color);
        }
    }
    function pine(x, groundY, h, shadow, mid, light) {
        const top = groundY - h;
        const trunk = Math.max(1, Math.round(h / 24));
        rect(x - trunk + 1, top, 2 * trunk - 1, h, shadow);
        for (let tier = 2; tier >= 0; tier--) {
            const start = top + Math.round(h * 0.2 * tier);
            const rows = Math.max(3, Math.round(h * (0.37 + 0.055 * tier)));
            for (let row = 0; row < rows; row++) {
                const half = Math.floor((row + 1) * (0.32 + 0.04 * tier));
                const y = start + row;
                rect(x - half, y, half * 2 + 1, 1, shadow);
                if (row >= rows - 1)
                    continue;
                rect(x - half, y, half + 1 + Math.floor(half * 0.25), 1, mid);
                if (row < rows * 0.78 && (row + tier) % 4 !== 3) {
                    rect(x - half, y, 1 + Math.floor(half * 0.35), 1, light);
                }
            }
        }
    }
    function ridge(baseY, amplitude, phase, shade, lit) {
        let prev = baseY;
        let drift = 0;
        for (let x = 0; x < width; x++) {
            if (x % 3 === 0)
                drift = drift * 0.72 + random() * 2 - 1;
            const slope = 0.59 * Math.cos(x * 0.052 + phase) + 0.26 * Math.sin(x * 0.119 - phase) + 0.15 * drift;
            const y = Math.round(baseY + amplitude * slope);
            rect(x, y, 1, height - y, shade);
            if (y <= prev)
                rect(x, y, 1, 1 + Math.max(0, prev - y) * 2, lit);
            prev = y;
        }
    }
    function wash(top, bottom, start, end) {
        const gradient = ctx.createLinearGradient(0, top, 0, bottom);
        gradient.addColorStop(0, start);
        gradient.addColorStop(1, end);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, top, width, bottom - top);
    }
    function sky(topColor, bottomColor, horizonY) {
        wash(0, horizonY, topColor, bottomColor);
    }
    function lake(horizonY, topColor, bottomColor, glintColor, frame) {
        wash(horizonY, height, topColor, bottomColor);
        for (let i = 0; i < 75; i++) {
            const x = random() * width;
            const y = horizonY + random() * (height - horizonY);
            const shimmer = Math.sin(i * 1.75 + (frame / frames) * Math.PI * 2 * (1 + (i % 3)));
            rect(x + shimmer * 2, y, 2 + random() * 7 + shimmer, 1, glintColor);
        }
    }
    function cloud(x, y, w, shade, light) {
        const h = Math.max(2, Math.round(w / 7));
        rect(x, y, w, 1, shade);
        rect(x + w * 0.13, y - 2, w * 0.7, 2, shade);
        rect(x + w * 0.3, y - h, w * 0.27, h, shade);
        rect(x + w * 0.36, y - h - 1, w * 0.17, 1, shade);
        rect(x + w * 0.22, y, w * 0.55, 1, light);
        rect(x + w * 0.82, y + 2, w * 0.24, 1, light);
    }
    return { rect, dot, disc, pine, ridge, sky, lake, cloud, random };
}
