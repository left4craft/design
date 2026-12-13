import { jsx as _jsx } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from 'react';
import { width, height, frames } from './scenes/pixel.js';
export function Landscape({ draw, name, animated = true }) {
    const canvas = useRef(null);
    useLayoutEffect(() => {
        const element = canvas.current;
        const ctx = element.getContext('2d', { alpha: false });
        if (!ctx)
            return;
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
    }, [draw, animated]);
    return (_jsx("canvas", { className: "l4c-landscape", ref: canvas, "data-scene": name, width: width, height: height, "aria-hidden": "true" }));
}
