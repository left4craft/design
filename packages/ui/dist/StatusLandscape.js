import { jsx as _jsx } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from 'react';
import { width, height, frames } from './scenes/pixel.js';
import { online } from './scenes/online.js';
import { offline } from './scenes/offline.js';
import { degraded } from './scenes/degraded.js';
import { severe } from './scenes/severe.js';
import { maintenance } from './scenes/maintenance.js';
import { unknown } from './scenes/unknown.js';
const scenes = { online, degraded, severe, offline, maintenance, unknown };
export function StatusLandscape({ state, animated = true }) {
    const canvas = useRef(null);
    useLayoutEffect(() => {
        const element = canvas.current;
        const ctx = element.getContext('2d', { alpha: false });
        if (!ctx)
            return;
        const draw = scenes[state];
        let frame = 0;
        draw(ctx, frame);
        if (!animated)
            return;
        const advance = () => {
            frame = (frame + 1) % frames;
            draw(ctx, frame);
        };
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let visible = false;
        let timer;
        function update() {
            window.clearInterval(timer);
            if (motion.matches || document.hidden || !visible)
                return;
            timer = window.setInterval(advance, 125);
        }
        const viewport = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        });
        viewport.observe(element);
        motion.addEventListener('change', update);
        document.addEventListener('visibilitychange', update);
        return () => {
            window.clearInterval(timer);
            viewport.disconnect();
            motion.removeEventListener('change', update);
            document.removeEventListener('visibilitychange', update);
        };
    }, [state, animated]);
    return _jsx("canvas", { ref: canvas, "data-scene": state, width: width, height: height, "aria-hidden": "true" });
}
