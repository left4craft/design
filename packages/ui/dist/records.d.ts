import { type ReactNode } from 'react';
export type ModerationRecord = {
    id: string;
    name: string;
    actor: string;
    type: string;
    reason: string;
    date: string;
    expires: string;
    src?: string;
};
export declare function ModerationTable<T extends ModerationRecord>({ rows, onDetails, }: {
    rows: T[];
    onDetails: (record: T) => void;
}): import("react").JSX.Element;
export type Purchase = {
    id: string;
    date: string;
    name: string;
    total: string;
    refund: string;
    receipt: ReactNode;
};
export declare function PurchaseHistory({ orders }: {
    orders: Purchase[];
}): import("react").JSX.Element;
export declare function ElapsedTime({ since }: {
    since: number;
}): import("react").JSX.Element;
export declare function Gallery({ label, slides, }: {
    label: string;
    slides: {
        src: string;
        alt: string;
        caption?: ReactNode;
    }[];
}): import("react").JSX.Element | null;
