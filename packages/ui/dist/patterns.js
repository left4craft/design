import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight, Copy, Info, Menu, Moon, Search, Sun, TriangleAlert, X, CircleCheck, Lightbulb, Quote, MessageCircleQuestion, LoaderCircle, } from 'lucide-react';
import { Button, SearchField } from './core.js';
export function ThemeToggle({ theme, onChange, }) {
    const next = theme === 'dark' ? 'light' : 'dark';
    const Icon = next === 'light' ? Sun : Moon;
    return (_jsx("button", { type: "button", className: "l4c-theme-toggle", "aria-label": "Toggle color theme", title: 'Switch to ' + next + ' theme', onClick: () => onChange(next), children: _jsx(Icon, { size: 19, "aria-hidden": true }) }));
}
export function SiteHeader({ brand, href = '/', links, active, actions, }) {
    const [open, set] = useState(false);
    const id = useId();
    const trigger = useRef(null);
    return (_jsx("header", { className: "l4c-header", onKeyDown: (e) => {
            if (e.key === 'Escape' && open) {
                set(false);
                trigger.current?.focus();
            }
        }, onBlur: (e) => {
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
                set(false);
        }, children: _jsxs("nav", { "aria-label": "Main", children: [_jsx("a", { href: href, className: "l4c-brand", onClick: () => set(false), children: brand }), _jsx("button", { type: "button", ref: trigger, "aria-label": "Menu", "aria-expanded": open, "aria-controls": id, onClick: () => set(!open), children: open ? _jsx(X, {}) : _jsx(Menu, {}) }), _jsx("div", { id: id, "data-open": open, children: links.map((link) => (_jsx("a", { "aria-current": link.href === active ? 'page' : undefined, href: link.href, onClick: () => set(false), children: link.label }, link.href))) }), actions && _jsx("aside", { children: actions })] }) }));
}
export function SiteFooter({ links, children }) {
    return (_jsxs("footer", { className: "l4c-footer", children: [_jsx("nav", { "aria-label": "Footer", children: links.map((l) => (_jsx("a", { href: l.href, children: l.label }, l.href))) }), children] }));
}
export function PageTitle({ eyebrow, children, description, }) {
    return (_jsxs("div", { className: "l4c-title", children: [eyebrow && _jsx("span", { children: eyebrow }), _jsx("h1", { children: children }), description && _jsx("p", { children: description })] }));
}
export function PlayerIdentity({ name, src, detail }) {
    return (_jsxs("span", { className: "l4c-player", children: [src && _jsx("img", { width: "36", height: "36", alt: "", src: src }), _jsxs("span", { children: [name, detail && _jsx("small", { children: detail })] })] }));
}
function describe({ label, help, error }, id) {
    const message = error || help;
    return {
        text: (_jsxs(_Fragment, { children: [_jsx("span", { children: label }), message && (_jsx("small", { id: id, role: error ? 'alert' : undefined, children: message }))] })),
        attributes: {
            'aria-label': label,
            'aria-describedby': message ? id : undefined,
            'aria-invalid': error ? true : undefined,
        },
    };
}
export function TextField({ label, help, error, ...props }) {
    const { text, attributes } = describe({ label, help, error }, useId());
    return (_jsxs("label", { className: "l4c-field", children: [text, _jsx("input", { ...attributes, ...props })] }));
}
export function SelectField({ label, help, error, ...props }) {
    const { text, attributes } = describe({ label, help, error }, useId());
    return (_jsxs("label", { className: "l4c-field", children: [text, _jsx("select", { ...attributes, ...props })] }));
}
export function Checkbox({ children, ...props }) {
    return (_jsxs("label", { className: "l4c-check", children: [_jsx("input", { type: "checkbox", ...props }), _jsx("span", { children: children })] }));
}
export function SegmentedControl({ options, value, onChange, label, }) {
    return (_jsx("div", { className: "l4c-segments", role: "group", "aria-label": label, children: options.map((o) => (_jsx("button", { type: "button", onClick: () => onChange(o.value), "aria-pressed": o.value === value, children: o.label }, o.value))) }));
}
export function Modal({ open, onClose, title, children, }) {
    const ref = useRef(null);
    const id = useId();
    useEffect(() => {
        const dialog = ref.current;
        if (open)
            dialog.showModal();
        return () => dialog.close();
    }, [open]);
    return (_jsx("dialog", { className: "l4c-modal", ref: ref, "aria-labelledby": id, onCancel: (e) => {
            e.preventDefault();
            onClose();
        }, onClick: (e) => {
            if (e.target === e.currentTarget)
                onClose();
        }, children: _jsxs("div", { children: [_jsxs("header", { children: [_jsx("h2", { id: id, children: title }), _jsx("button", { type: "button", "aria-label": "Close", onClick: onClose, children: _jsx(X, {}) })] }), children] }) }));
}
const notices = {
    info: Info,
    hint: Lightbulb,
    warning: TriangleAlert,
    error: TriangleAlert,
    success: CircleCheck,
    question: MessageCircleQuestion,
    quote: Quote,
};
export function Callout({ tone = 'info', title, children, }) {
    const Icon = notices[tone];
    return (_jsxs("aside", { className: "l4c-callout", "data-tone": tone, role: tone === 'error' ? 'alert' : undefined, children: [_jsx(Icon, { size: 20, "aria-hidden": true }), _jsxs("div", { children: [title && _jsx("strong", { children: title }), children] })] }));
}
export function Feedback({ state, title, children, retry, }) {
    const Icon = { loading: LoaderCircle, error: TriangleAlert, empty: Search, success: Check }[state];
    return (_jsxs("div", { className: "l4c-feedback", "data-state": state, role: state === 'error' ? 'alert' : 'status', children: [_jsx(Icon, { "aria-hidden": true }), _jsx("strong", { children: title }), children, retry && (_jsx(Button, { onClick: retry, size: "small", children: "Try again" }))] }));
}
export function Disclosure({ summary, children, ...props }) {
    return (_jsxs("details", { className: "l4c-disclosure", ...props, children: [_jsxs("summary", { children: [summary, _jsx(ChevronDown, { "aria-hidden": true, size: 18 })] }), _jsx("div", { children: children })] }));
}
export function Steps({ items }) {
    return (_jsx("ol", { className: "l4c-steps", children: items.map((item, i) => (_jsxs("li", { children: [_jsx("span", { "aria-hidden": true, children: i + 1 }), _jsx("div", { children: item })] }, i))) }));
}
export function DataTable({ caption, children, ...props }) {
    return (_jsx("div", { className: "l4c-table", role: "region", "aria-label": caption, tabIndex: 0, children: _jsxs("table", { ...props, children: [_jsx("caption", { children: caption }), children] }) }));
}
export function Pagination({ page, pageSize, total, onChange, }) {
    const last = Math.min(page * pageSize, total);
    return (_jsxs("nav", { className: "l4c-pager", "aria-label": "Pagination", children: [_jsxs("span", { "aria-live": "polite", children: [total ? (page - 1) * pageSize + 1 : 0, "\u2013", last, " of ", total] }), _jsx(Button, { size: "small", variant: "secondary", disabled: page <= 1, onClick: () => onChange(page - 1), "aria-label": "Previous page", children: _jsx(ArrowLeft, { size: 16 }) }), _jsx(Button, { size: "small", variant: "secondary", disabled: last >= total, onClick: () => onChange(page + 1), "aria-label": "Next page", children: _jsx(ArrowRight, { size: 16 }) })] }));
}
export function Breadcrumbs({ links }) {
    return (_jsx("nav", { className: "l4c-crumbs", "aria-label": "Breadcrumbs", children: links.map((link, i) => (_jsxs("span", { children: [i > 0 && _jsx(ChevronRight, { size: 14, "aria-hidden": true }), _jsx("a", { href: link.href, "aria-current": i === links.length - 1 ? 'page' : undefined, children: link.label })] }, link.href))) }));
}
export function GuideNav({ groups, active, }) {
    const [query, setQuery] = useState('');
    const filtered = groups
        .map((g) => ({
        ...g,
        links: g.links.filter((l) => [l.label, g.label, l.keywords].join(' ').toLowerCase().includes(query.trim().toLowerCase())),
    }))
        .filter((g) => g.links.length);
    return (_jsxs("nav", { className: "l4c-guides", "aria-label": "Guides", children: [_jsx(SearchField, { label: "Search guides", placeholder: "Search guides", value: query, onChange: (e) => setQuery(e.target.value) }), filtered.map((g) => (_jsxs("section", { children: [_jsx("strong", { children: g.label }), g.links.map((l) => (_jsx("a", { href: l.href, onClick: () => setQuery(''), "aria-current": l.href === active ? 'page' : undefined, children: l.label }, l.href)))] }, g.label))), !filtered.length && _jsx("p", { role: "status", children: "No matching guides." })] }));
}
export function Contents({ links, active }) {
    return (_jsxs("nav", { className: "l4c-contents", "aria-label": "On this page", children: [_jsx("strong", { children: "On this page" }), links.map((l) => (_jsx("a", { href: l.href, "aria-current": active === l.href ? 'location' : undefined, children: l.label }, l.href)))] }));
}
export function Article({ children, updated, editHref, previous, next, }) {
    return (_jsxs("article", { className: "l4c-article", children: [children, (updated || editHref) && (_jsxs("footer", { children: [updated, editHref && _jsx("a", { href: editHref, children: "Edit this page" })] })), (previous || next) && (_jsxs("nav", { "aria-label": "Related guides", children: [previous && (_jsxs("a", { href: previous.href, children: [_jsx(ArrowLeft, { size: 16 }), previous.label] })), next && (_jsxs("a", { href: next.href, children: [next.label, _jsx(ArrowRight, { size: 16 })] }))] }))] }));
}
export function Command({ value, children }) {
    const ref = useRef(null);
    const [label, set] = useState('Copy');
    useEffect(() => {
        if (label === 'Copy')
            return;
        const timer = setTimeout(() => set('Copy'), 2500);
        return () => clearTimeout(timer);
    }, [label]);
    async function copy() {
        try {
            await navigator.clipboard.writeText(value);
            set('Copied');
        }
        catch {
            if (ref.current)
                window.getSelection()?.selectAllChildren(ref.current);
            set('Selected');
        }
    }
    return (_jsxs("div", { className: "l4c-command", children: [_jsx("code", { ref: ref, children: value }), _jsxs("button", { type: "button", onClick: copy, "aria-live": "polite", children: [label === 'Copied' ? _jsx(Check, { size: 15 }) : _jsx(Copy, { size: 15 }), label] }), children && _jsx("div", { children: children })] }));
}
