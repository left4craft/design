import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Check, Minus, Plus, Trash2, ArrowUpRight } from 'lucide-react';
import { Button, Panel } from './core.js';
import { Checkbox, Feedback, PlayerIdentity, TextField } from './patterns.js';
export function AccountBar({ user, links = [], onLogin, onLogout, loading, }) {
    return (_jsx("div", { className: "l4c-account", children: loading ? (_jsx("span", { role: "status", children: "Checking account\u2026" })) : user ? (_jsxs(_Fragment, { children: [_jsx(PlayerIdentity, { ...user }), links.map((l) => (_jsx("a", { href: l.href, children: l.label }, l.href))), _jsx("button", { type: "button", onClick: onLogout, children: "Log out" })] })) : (_jsx(Button, { size: "small", onClick: onLogin, children: "Log in" })) }));
}
export function LoginForm({ onEmail, provider, pending, error, }) {
    return (_jsxs("form", { className: "l4c-form", onSubmit: (e) => {
            e.preventDefault();
            onEmail(String(new FormData(e.currentTarget).get('email')));
        }, children: [_jsx(TextField, { label: "Email address", autoComplete: "email", name: "email", type: "email", required: true, placeholder: "you@example.com", error: error }), _jsx(Button, { type: "submit", disabled: pending, children: pending ? 'Sending…' : 'Email me a sign-in link' }), provider && (_jsxs(_Fragment, { children: [_jsx("span", { children: "or" }), provider] }))] }));
}
export function ProductCard({ name, art, price, description, perks, children, }) {
    return (_jsxs(Panel, { className: "l4c-product", children: [art, _jsx("h3", { children: name }), _jsx("strong", { children: price }), description && _jsx("p", { children: description }), perks && (_jsx("ul", { children: perks.map((p) => (_jsxs("li", { children: [_jsx(Check, { size: 16 }), p] }, p))) })), _jsx("div", { children: children })] }));
}
export function QuantityInput({ name, quantity, onChange, max = 99, }) {
    return (_jsxs("div", { className: "l4c-quantity", role: "group", "aria-label": name + ' quantity', children: [_jsx("button", { type: "button", disabled: quantity <= 1, "aria-label": 'Decrease ' + name, onClick: () => onChange(quantity - 1), children: _jsx(Minus, { size: 16 }) }), _jsx("output", { children: quantity }), _jsx("button", { type: "button", disabled: quantity >= max, "aria-label": 'Increase ' + name, onClick: () => onChange(quantity + 1), children: _jsx(Plus, { size: 16 }) })] }));
}
export function Cart({ items, onQuantity, format, children, }) {
    if (!items.length)
        return (_jsx(Feedback, { state: "empty", title: "Your cart is empty", children: "Add an item to get started." }));
    return (_jsxs("div", { className: "l4c-cart", children: [items.map((item) => (_jsxs("div", { children: [_jsxs("span", { children: [item.name, _jsxs("small", { children: [format(item.unitAmount), " each"] })] }), _jsx(QuantityInput, { ...item, onChange: (n) => onQuantity(item.id, n) }), _jsx("strong", { children: format(item.quantity * item.unitAmount) }), _jsx("button", { type: "button", "aria-label": 'Remove ' + item.name, onClick: () => onQuantity(item.id, 0), children: _jsx(Trash2, { size: 17 }) })] }, item.id))), _jsxs("footer", { children: [_jsx("span", { children: "Subtotal" }), _jsx("strong", { children: format(items.reduce((sum, item) => sum + item.unitAmount * item.quantity, 0)) })] }), children] }));
}
export function RecipientForm({ lookup, onConfirm, terms, pending, submitLabel = 'Continue to checkout', }) {
    const [recipient, set] = useState();
    const [checking, busy] = useState(false);
    const [error, fail] = useState('');
    return (_jsxs("form", { className: "l4c-form", onSubmit: async (e) => {
            e.preventDefault();
            if (checking || pending)
                return;
            if (recipient) {
                onConfirm(recipient);
                return;
            }
            const name = String(new FormData(e.currentTarget).get('username')).trim();
            fail('');
            busy(true);
            try {
                set(await lookup(name));
            }
            catch {
                fail('Could not verify this player. Check the username and try again.');
            }
            finally {
                busy(false);
            }
        }, children: [_jsx(TextField, { label: "Minecraft username", name: "username", required: true, minLength: 1, pattern: "[A-Za-z0-9_]{1,16}", maxLength: 16, readOnly: checking || pending, onChange: () => {
                    set(undefined);
                    fail('');
                }, error: error }), recipient && (_jsxs(_Fragment, { children: [_jsx(PlayerIdentity, { name: recipient.name, detail: recipient.uuid, src: recipient.src }), recipient.skin, _jsx(Checkbox, { required: true, disabled: pending, children: "This is the correct Minecraft account" }), _jsx(Checkbox, { required: true, disabled: pending, children: terms })] })), _jsx(Button, { type: "submit", disabled: checking || pending, children: checking ? 'Checking…' : pending ? 'Please wait…' : recipient ? submitLabel : 'Check username' })] }));
}
export function VoteList({ sites, visited, onVisit, }) {
    return (_jsxs("div", { className: "l4c-votes", children: [_jsx("progress", { value: sites.filter((s) => visited.includes(s.href)).length, max: sites.length || 1, "aria-label": "Sites opened" }), sites.map((s) => (_jsxs("a", { href: s.href, target: "_blank", rel: "noreferrer", onClick: () => onVisit(s), children: [s.label, visited.includes(s.href) ? (_jsxs("span", { children: ["Opened ", _jsx(Check, { size: 16 })] })) : (_jsx(ArrowUpRight, { size: 18 }))] }, s.href)))] }));
}
