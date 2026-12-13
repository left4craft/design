import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Landscape } from './Landscape.js';
import { PageTitle } from './patterns.js';
export function PageHero({ title, scene, animated, children, }) {
    return (_jsxs("header", { className: "l4c-page-hero", children: [_jsx(Landscape, { draw: scene, animated: animated }), _jsxs("div", { children: [_jsx(PageTitle, { children: title }), children] })] }));
}
