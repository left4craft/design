import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Search } from 'lucide-react';
export { Campfire } from './Campfire.js';
function classes(...values) {
    return values.filter(Boolean).join(' ');
}
export function Button({ variant = 'primary', size = 'regular', className, type = 'button', ...props }) {
    return (_jsx("button", { className: classes('l4c-button', className), type: type, "data-variant": variant, "data-size": size, ...props }));
}
export function ButtonLink({ variant = 'secondary', size = 'regular', className, ...props }) {
    return _jsx("a", { className: classes('l4c-button', className), "data-variant": variant, "data-size": size, ...props });
}
export function Panel({ className, ...props }) {
    return _jsx("section", { className: classes('l4c-panel', className), ...props });
}
export function Badge({ className, ...props }) {
    return _jsx("span", { className: classes('l4c-badge', className), ...props });
}
export function SearchField({ label, className, ...props }) {
    return (_jsxs("label", { className: classes('l4c-search', className), children: [_jsx(Search, { size: 19, "aria-hidden": true }), _jsx("input", { type: "search", "aria-label": label, ...props })] }));
}
export function ServerAddress({ address = 'mc.left4craft.com', className, }) {
    const [status, setStatus] = useState('Copy IP');
    const field = useRef(null);
    useEffect(() => {
        if (status === 'Copy IP')
            return;
        const timer = setTimeout(() => setStatus('Copy IP'), 3000);
        return () => clearTimeout(timer);
    }, [status]);
    async function copy() {
        try {
            await navigator.clipboard.writeText(address);
            setStatus('Copied!');
        }
        catch {
            if (field.current)
                window.getSelection()?.selectAllChildren(field.current);
            setStatus('Copy manually');
        }
    }
    return (_jsxs("div", { className: classes('l4c-address', className), children: [_jsx("code", { ref: field, children: address }), _jsxs("button", { type: "button", onClick: copy, "aria-live": "polite", children: [status === 'Copied!' ? _jsx(Check, { size: 16, "aria-hidden": true }) : _jsx(Copy, { size: 16, "aria-hidden": true }), status] })] }));
}
export function ModeSprite({ mode }) {
    return _jsx("span", { className: "l4c-sprite", "aria-hidden": true, "data-mode": mode });
}
export function GameModeCard({ mode, name, className, children, ...props }) {
    return (_jsxs("a", { className: classes('l4c-panel', 'l4c-mode', className), ...props, children: [_jsx(ModeSprite, { mode: mode }), _jsx("h3", { children: name }), _jsx("p", { children: children }), _jsx(ArrowUpRight, { "aria-hidden": true, size: 31 })] }));
}
export function StoreBanner({ title = 'Server store', subtitle = 'Help keep Left4Craft free to play.', className, }) {
    return (_jsx("section", { className: classes('l4c-market', className), children: _jsxs("div", { children: [_jsx("h1", { children: title }), _jsx("p", { children: subtitle })] }) }));
}
