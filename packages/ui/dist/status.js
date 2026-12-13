import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { ArrowUpRight, ChevronRight, Clock3, RefreshCw, Activity, CircleCheck, Radio, Users, } from 'lucide-react';
import { Panel } from './core.js';
import { StatusLandscape } from './StatusLandscape.js';
import { Callout, PageTitle, Feedback, SegmentedControl, SelectField } from './patterns.js';
export const statusLabels = {
    online: 'Operational',
    degraded: 'Degraded',
    severe: 'Severe lag',
    offline: 'Offline',
    maintenance: 'Maintenance',
    unknown: 'Unknown',
};
const priority = ['offline', 'severe', 'degraded', 'unknown', 'maintenance', 'online'];
export const dayMs = 86400000;
export function availability(days, now) {
    const records = new Map(days.map((d) => [d.date, d.counts]));
    let up = 0, down = 0;
    const timeline = Array.from({ length: 90 }, (_, i) => {
        const date = new Date(now - (89 - i) * dayMs).toISOString().slice(0, 10);
        const c = records.get(date);
        const state = priority.find((key) => c?.[key]);
        if (c) {
            up += (c.online ?? 0) + (c.degraded ?? 0) + (c.severe ?? 0);
            down += c.offline ?? 0;
        }
        const summary = state
            ? priority
                .filter((k) => c?.[k])
                .map((k) => c?.[k] + ' min ' + statusLabels[k].toLowerCase())
                .join(', ')
            : 'No data';
        return { date, state, summary };
    });
    return { timeline, uptime: up + down ? ((100 * up) / (up + down)).toFixed(2) + '%' : '—' };
}
export function StatusBadge({ state, reason }) {
    return (_jsxs("span", { className: "l4c-state", "data-state": state, title: reason, children: [_jsx("i", {}), statusLabels[state]] }));
}
export function StatusLegend() {
    return (_jsx("div", { className: "l4c-legend", children: Object.keys(statusLabels).map((s) => (_jsx(StatusBadge, { state: s }, s))) }));
}
function Scrubber({ count, valueAt, indexAt, label, children, }) {
    const [at, set] = useState();
    const [hover, show] = useState(false);
    const [focused, focus] = useState(false);
    const last = count - 1;
    const index = Math.min(last, at ?? last);
    const active = focused || hover;
    return (_jsxs("div", { className: "l4c-scrub", onPointerLeave: () => show(false), children: [children(active ? index : -1), _jsx("input", { type: "range", min: 0, max: last, value: index, "aria-label": label, "aria-valuetext": valueAt(index), onChange: (e) => set(+e.target.value), onFocus: () => focus(true), onBlur: () => focus(false), onPointerMove: (e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    set(indexAt ? indexAt(ratio) : Math.round(ratio * last));
                    show(true);
                } }), active && (_jsx("span", { "aria-hidden": true, className: "l4c-tip", style: { left: index < last / 3 ? 0 : 'auto', right: index > (last * 2) / 3 ? 0 : 'auto' }, children: valueAt(index) }))] }));
}
export function UptimeBar({ days, now, label }) {
    const { timeline, uptime } = availability(days, now);
    return (_jsxs("div", { className: "l4c-uptime", children: [_jsx(Scrubber, { label: label + ' daily availability, last 90 days', count: timeline.length, valueAt: (i) => timeline[i].date + ' UTC · ' + timeline[i].summary, children: (index) => (_jsx("div", { className: "l4c-bars", children: timeline.map((d, i) => (_jsx("i", { "data-state": d.state, "data-active": index === i }, d.date))) })) }), _jsx("strong", { children: uptime })] }));
}
export function ServiceGroup({ title, children }) {
    const id = useId();
    return (_jsxs("div", { className: "l4c-service-group", children: [_jsxs("div", { children: [_jsx("h2", { id: id, children: title }), _jsx("small", { children: "90-day uptime" })] }), _jsx(Panel, { "aria-labelledby": id, children: children })] }));
}
// Decorative companion to a service name. New services default to the campfire.
export function ServiceSprite({ service }) {
    return _jsx("span", { className: "l4c-sprite", "aria-hidden": true, "data-service": service });
}
export function ServiceRow({ icon, name, state, href, external, reason, days, now, players, tps, mspt, }) {
    const detail = [
        players !== undefined && (players ?? '—') + (players === 1 ? ' player' : ' players'),
        tps !== undefined && (tps?.toFixed(1) ?? '—') + ' TPS',
        mspt !== undefined && (mspt?.toFixed(1) ?? '—') + ' MSPT',
    ]
        .filter(Boolean)
        .join(' · ');
    const body = (_jsxs(_Fragment, { children: [_jsx("i", { "aria-hidden": true, children: icon }), _jsxs("span", { children: [name, detail && _jsx("small", { children: detail })] }), href && (external ? _jsx(ArrowUpRight, { size: 16, "aria-hidden": true }) : _jsx(ChevronRight, { size: 16, "aria-hidden": true }))] }));
    return (_jsxs("div", { className: "l4c-service", children: [href ? _jsx("a", { href: href, children: body }) : _jsx("div", { children: body }), _jsx(StatusBadge, { state: state, reason: reason }), _jsx(UptimeBar, { days: days, label: name, now: now })] }));
}
export function RefreshBar({ children, busy, onRefresh, }) {
    return (_jsxs("div", { className: "l4c-refresh", children: [_jsxs("span", { children: [_jsx(Clock3, { size: 16 }), children] }), _jsxs("button", { type: "button", disabled: busy, "aria-busy": busy, onClick: onRefresh, children: [_jsx(RefreshCw, { size: 15, "aria-hidden": true }), busy ? 'Refreshing…' : 'Refresh'] })] }));
}
function NoticeTime({ notice, formatTime }) {
    const time = (at) => _jsx("time", { dateTime: new Date(at).toISOString(), children: formatTime(at) });
    return (_jsxs("span", { className: "l4c-notice-time", children: [time(notice.start), notice.end != null && _jsxs(_Fragment, { children: [" \u2013 ", time(notice.end)] })] }));
}
export function StatusWindow({ notice, formatTime, serviceName = (id) => id, }) {
    const maintenance = notice.kind === 'maintenance';
    return (_jsxs(Callout, { tone: maintenance ? 'info' : 'warning', title: (maintenance ? 'Maintenance' : 'Incident') + ' · ' + notice.title, children: [_jsx(NoticeTime, { notice: notice, formatTime: formatTime }), ' · ' + notice.ids.map(serviceName).join(', ')] }));
}
export function ActivityList({ notices, empty = 'No incidents reported', formatTime, serviceName = (id) => id, }) {
    return (_jsx("div", { className: "l4c-activity", children: notices.length ? (notices.map((n) => (_jsxs("div", { children: [_jsx(Activity, { size: 18, "aria-hidden": true }), _jsxs("span", { children: [n.title, _jsxs("small", { children: [n.kind === 'maintenance' ? 'Maintenance' : 'Incident', " \u00B7 ", n.ids.map(serviceName).join(', ')] })] }), _jsx(NoticeTime, { notice: n, formatTime: formatTime })] }, n.start + n.title)))) : (_jsx("p", { children: empty })) }));
}
const metrics = ['Players', 'TPS', 'MSPT'];
const ranges = [1, 7, 30, 90].map((value) => ({ value, label: value === 1 ? '24h' : value + 'd' }));
export function PerformanceChart({ points, range, onRange, now, proxy, loading, error, }) {
    const [selected, select] = useState(1);
    const field = proxy ? 1 : selected;
    const id = useId();
    const duration = range * dayMs;
    const start = now - duration;
    const samples = points.filter((p) => p[0] >= start && p[0] <= now);
    const data = samples.map((p) => p[field]).filter((n) => n != null);
    const low = field === 2 ? Math.floor(Math.min(17, ...data)) : 0;
    const high = Math.ceil(Math.max(field === 2 ? 20.5 : 1, ...data));
    const x = (time) => (1000 * (time - start)) / duration;
    const y = (value) => 180 - (180 * (value - low)) / (high - low);
    const format = new Intl.DateTimeFormat('en', {
        timeZone: 'UTC',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
    });
    const label = metrics[field - 1];
    // Align pointer inspection with the time axis, including gaps in monitoring.
    function nearest(ratio) {
        const time = start + ratio * duration;
        let left = 0, right = samples.length - 1;
        while (left < right) {
            const mid = (left + right) >>> 1;
            if (samples[mid][0] < time)
                left = mid + 1;
            else
                right = mid;
        }
        return left && time - samples[left - 1][0] < samples[left][0] - time ? left - 1 : left;
    }
    const paths = [];
    let previous = 0;
    for (const p of samples) {
        const v = p[field];
        if (v == null) {
            previous = 0;
            continue;
        }
        const move = !previous || p[0] - previous > 600000;
        paths.push((move ? 'M' : 'L') + x(p[0]) + ',' + y(v) + (move ? 'h0.1' : ''));
        previous = p[0];
    }
    return (_jsxs(Panel, { className: "l4c-plot", children: [_jsxs("div", { children: [_jsx(SelectField, { label: "Metric", value: field, onChange: (e) => select(+e.target.value), children: metrics.slice(0, proxy ? 1 : 3).map((m, i) => (_jsx("option", { value: i + 1, children: m }, m))) }), _jsx(SegmentedControl, { label: "Time range", options: ranges, value: range, onChange: onRange })] }), loading ? (_jsx(Feedback, { state: "loading", title: "Loading samples\u2026" })) : error ? (_jsx(Feedback, { state: "error", title: error })) : !data.length ? (_jsx(Feedback, { state: "empty", title: "Waiting for five-minute samples" })) : (_jsxs("figure", { children: [_jsxs("figcaption", { id: id, children: [label, " \u00B7 UTC"] }), _jsxs("div", { className: "l4c-axis", children: [_jsx("span", { children: high }), _jsx("span", { children: (high + low) / 2 }), _jsx("span", { children: low })] }), _jsx(Scrubber, { label: label + ' history', count: samples.length, indexAt: nearest, valueAt: (i) => {
                            const value = samples[i][field];
                            const reading = value == null ? 'No data' : Number(value.toFixed(2)) + ' ' + label;
                            return format.format(samples[i][0]) + ' UTC · ' + reading;
                        }, children: (i) => (_jsxs("svg", { role: "img", "aria-labelledby": id, viewBox: "0 0 1000 180", preserveAspectRatio: "none", children: [_jsx("path", { d: "M0 0H1000M0 90H1000M0 180H1000", stroke: "var(--l4c-rule)" }), _jsx("path", { d: paths.join(''), stroke: "var(--l4c-success)", fill: "none", strokeWidth: "2", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" }), i >= 0 && (_jsx("path", { d: 'M' + x(samples[i][0]) + ' 0v180', stroke: "var(--l4c-accent)", strokeWidth: "2" }))] })) }, range + '-' + field), _jsx("div", { className: "l4c-dates", children: [0, 0.5, 1].map((t) => (_jsx("span", { children: range === 1
                                ? new Date(start + t * duration).toISOString().slice(11, 16)
                                : new Date(start + t * duration).toISOString().slice(5, 10) }, t))) })] }))] }));
}
export function summarizeStatus(readings, mode) {
    if (mode !== 'ready')
        return {
            state: 'unknown',
            title: mode === 'loading' ? 'Checking services…' : 'Status unavailable',
        };
    const state = priority.find((s) => readings.some((r) => r.state === s)) ?? 'unknown';
    const titles = {
        online: 'All systems operational',
        offline: readings.some((r) => r.id === 'proxy' && r.state === 'offline')
            ? 'Network outage'
            : 'Partial outage',
        severe: 'Severe lag',
        degraded: 'Degraded performance',
        unknown: 'Monitoring impaired',
        maintenance: 'Scheduled maintenance',
    };
    return { state, title: titles[state] };
}
export function StatusHero({ readings, mode = 'ready', serviceName, art, animated = true, }) {
    const { title, state } = summarizeStatus(readings, mode);
    const selected = serviceName ? readings[0] : readings.find((r) => r.id === 'proxy');
    const status = mode === 'loading'
        ? 'Waiting for monitor'
        : mode === 'stale'
            ? 'No fresh readings'
            : serviceName
                ? (selected?.reason ?? 'No data')
                : readings.filter((r) => r.state === 'online').length + ' of ' + readings.length + ' operational';
    return (_jsxs("section", { className: "l4c-status-hero", "data-state": state, "aria-live": "polite", children: [art === undefined ? _jsx(StatusLandscape, { state: state, animated: animated }) : art, _jsxs("div", { children: [_jsx(PageTitle, { eyebrow: _jsxs(_Fragment, { children: [_jsx(Radio, { size: 16 }), serviceName ? 'Service status' : 'Network status'] }), children: mode === 'ready' && serviceName ? serviceName : title }), _jsxs("div", { children: [_jsxs("span", { children: [state === 'online' ? _jsx(CircleCheck, { size: 17 }) : _jsx(Activity, { size: 17 }), status] }), mode === 'ready' && selected?.players != null && (_jsxs("span", { children: [_jsx(Users, { size: 17 }), selected.players, " online"] }))] })] })] }));
}
