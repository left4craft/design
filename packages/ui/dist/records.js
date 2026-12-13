import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Button } from './core.js';
import { DataTable, Feedback, PlayerIdentity } from './patterns.js';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export function ModerationTable({ rows, onDetails, }) {
    return (_jsxs(DataTable, { caption: "Moderation records", children: [_jsx("thead", { children: _jsx("tr", { children: ['Player', 'Type', 'Reason', 'Issued by', 'Date', 'Expires', 'Record'].map((c) => (_jsx("th", { scope: "col", children: c }, c))) }) }), _jsx("tbody", { children: rows.map((r) => (_jsxs("tr", { children: [_jsx("td", { children: _jsx(PlayerIdentity, { name: r.name, src: r.src }) }), _jsx("td", { children: r.type }), _jsx("td", { children: r.reason }), _jsx("td", { children: r.actor }), _jsx("td", { children: r.date }), _jsx("td", { children: r.expires }), _jsx("td", { children: _jsx(Button, { size: "small", variant: "secondary", onClick: () => onDetails(r), children: "Details" }) })] }, r.id))) })] }));
}
export function PurchaseHistory({ orders }) {
    if (!orders.length)
        return _jsx(Feedback, { state: "empty", title: "No one-time purchases yet" });
    return (_jsxs(DataTable, { caption: "One-time purchases", children: [_jsx("thead", { children: _jsx("tr", { children: ['Time', 'Purchase', 'Total', 'Refund', 'Receipt'].map((s) => (_jsx("th", { scope: "col", children: s }, s))) }) }), _jsx("tbody", { children: orders.map((p) => (_jsxs("tr", { children: [_jsx("td", { children: p.date }), _jsx("td", { children: p.name }), _jsx("td", { children: p.total }), _jsx("td", { children: p.refund }), _jsx("td", { children: p.receipt })] }, p.id))) })] }));
}
export function ElapsedTime({ since }) {
    const [at, set] = useState();
    useEffect(() => {
        const tick = () => set(Date.now());
        tick();
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, []);
    const s = Math.max(0, Math.floor(((at ?? since) - since) / 1000));
    return (_jsx("span", { role: "timer", style: { fontVariantNumeric: 'tabular-nums' }, children: at &&
            Math.floor(s / 86400) +
                ' days · ' +
                (Math.floor(s / 3600) % 24) +
                'h ' +
                (Math.floor(s / 60) % 60) +
                'm ' +
                (s % 60) +
                's' }));
}
export function Gallery({ label, slides, }) {
    const [index, change] = useState(0);
    const slide = slides[index] ?? slides[0];
    if (!slide)
        return null;
    return (_jsxs("figure", { className: "l4c-gallery", "aria-label": label, children: [_jsx("img", { src: slide.src, alt: slide.alt }), _jsxs("figcaption", { children: [slides.length > 1 && (_jsx(Button, { size: "small", variant: "secondary", "aria-label": "Previous image", onClick: () => change((index + slides.length - 1) % slides.length), children: _jsx(ChevronLeft, { size: 17 }) })), _jsx("span", { "aria-live": "polite", children: slide.caption ?? slide.alt }), slides.length > 1 && (_jsx(Button, { size: "small", variant: "secondary", "aria-label": "Next image", onClick: () => change((index + 1) % slides.length), children: _jsx(ChevronRight, { size: 17 }) }))] })] }));
}
