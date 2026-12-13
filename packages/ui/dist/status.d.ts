import { type ReactNode } from 'react';
export declare const statusLabels: {
    online: string;
    degraded: string;
    severe: string;
    offline: string;
    maintenance: string;
    unknown: string;
};
export type ServiceState = keyof typeof statusLabels;
export type ServiceDay = {
    date: string;
    counts: Partial<Record<ServiceState, number>>;
};
export type MetricPoint = [time: number, players: number | null, tps: number | null, mspt: number | null];
export type StatusNotice = {
    start: number;
    end?: number;
    ids: string[];
    title: string;
    kind: 'incident' | 'maintenance';
};
export declare const dayMs = 86400000;
export declare function availability(days: ServiceDay[], now: number): {
    timeline: {
        date: string;
        state: "online" | "degraded" | "severe" | "offline" | "maintenance" | "unknown" | undefined;
        summary: string;
    }[];
    uptime: string;
};
export declare function StatusBadge({ state, reason }: {
    state: ServiceState;
    reason?: string;
}): import("react").JSX.Element;
export declare function StatusLegend(): import("react").JSX.Element;
export declare function UptimeBar({ days, now, label }: {
    days: ServiceDay[];
    now: number;
    label: string;
}): import("react").JSX.Element;
export declare function ServiceGroup({ title, children }: {
    title: string;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function ServiceSprite({ service }: {
    service: string;
}): import("react").JSX.Element;
export declare function ServiceRow({ icon, name, state, href, external, reason, days, now, players, tps, mspt, }: {
    icon: ReactNode;
    name: string;
    href?: string;
    external?: boolean;
    reason?: string;
    state: ServiceState;
    days: ServiceDay[];
    now: number;
    players?: number | null;
    tps?: number | null;
    mspt?: number | null;
}): import("react").JSX.Element;
export declare function RefreshBar({ children, busy, onRefresh, }: {
    children: ReactNode;
    busy: boolean;
    onRefresh: () => void;
}): import("react").JSX.Element;
type NoticeFormat = {
    formatTime: (time: number) => string;
    serviceName?: (id: string) => string;
};
export declare function StatusWindow({ notice, formatTime, serviceName, }: {
    notice: StatusNotice;
} & NoticeFormat): import("react").JSX.Element;
export declare function ActivityList({ notices, empty, formatTime, serviceName, }: NoticeFormat & {
    notices: StatusNotice[];
    empty?: string;
}): import("react").JSX.Element;
export declare function PerformanceChart({ points, range, onRange, now, proxy, loading, error, }: {
    points: MetricPoint[];
    range: number;
    onRange: (days: number) => void;
    now: number;
    proxy?: boolean;
    loading?: boolean;
    error?: string;
}): import("react").JSX.Element;
export type MonitorReading = {
    id: string;
    state: ServiceState;
    reason: string;
    players?: number;
    tps?: number;
    mspt?: number;
};
export declare function summarizeStatus(readings: MonitorReading[], mode: 'loading' | 'stale' | 'ready'): {
    state: "online" | "degraded" | "severe" | "offline" | "maintenance" | "unknown";
    title: string;
};
export declare function StatusHero({ readings, mode, serviceName, art, animated, }: {
    readings: MonitorReading[];
    mode?: 'loading' | 'ready' | 'stale';
    serviceName?: string;
    art?: ReactNode;
    animated?: boolean;
}): import("react").JSX.Element;
export {};
