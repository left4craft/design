import { type ComponentProps, type ReactNode } from 'react';
export type NavItem = {
    label: string;
    href: string;
};
type Navigation = {
    links: NavItem[];
    active?: string;
};
export type ColorTheme = 'dark' | 'light';
export declare function ThemeToggle({ theme, onChange, }: {
    theme: ColorTheme;
    onChange: (theme: ColorTheme) => void;
}): import("react").JSX.Element;
export declare function SiteHeader({ brand, href, links, active, actions, }: {
    brand: ReactNode;
    href?: string;
    actions?: ReactNode;
} & Navigation): import("react").JSX.Element;
export declare function SiteFooter({ links, children }: Navigation & {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function PageTitle({ eyebrow, children, description, }: {
    eyebrow?: ReactNode;
    children: ReactNode;
    description?: ReactNode;
}): import("react").JSX.Element;
export declare function PlayerIdentity({ name, src, detail }: {
    name: string;
    src?: string;
    detail?: ReactNode;
}): import("react").JSX.Element;
type FieldProps = {
    label: string;
    help?: string;
    error?: string;
};
export declare function TextField({ label, help, error, ...props }: FieldProps & ComponentProps<'input'>): import("react").JSX.Element;
export declare function SelectField({ label, help, error, ...props }: FieldProps & ComponentProps<'select'>): import("react").JSX.Element;
export declare function Checkbox({ children, ...props }: Omit<ComponentProps<'input'>, 'type'>): import("react").JSX.Element;
export declare function SegmentedControl<T extends string | number>({ options, value, onChange, label, }: {
    options: readonly {
        value: T;
        label: string;
    }[];
    value: T;
    onChange: (value: T) => void;
    label: string;
}): import("react").JSX.Element;
export declare function Modal({ open, onClose, title, children, }: {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
}): import("react").JSX.Element;
declare const notices: {
    info: import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
    hint: import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
    warning: import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
    error: import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
    success: import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
    question: import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
    quote: import("react").ForwardRefExoticComponent<Omit<import("lucide-react").LucideProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
};
export declare function Callout({ tone, title, children, }: {
    tone?: keyof typeof notices;
    title?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Feedback({ state, title, children, retry, }: {
    state: 'loading' | 'error' | 'empty' | 'success';
    title: string;
    children?: ReactNode;
    retry?: () => void;
}): import("react").JSX.Element;
export declare function Disclosure({ summary, children, ...props }: {
    summary: ReactNode;
} & ComponentProps<'details'>): import("react").JSX.Element;
export declare function Steps({ items }: {
    items: ReactNode[];
}): import("react").JSX.Element;
export declare function DataTable({ caption, children, ...props }: {
    caption: string;
} & ComponentProps<'table'>): import("react").JSX.Element;
export declare function Pagination({ page, pageSize, total, onChange, }: {
    page: number;
    pageSize: number;
    total: number;
    onChange: (page: number) => void;
}): import("react").JSX.Element;
export declare function Breadcrumbs({ links }: Navigation): import("react").JSX.Element;
export declare function GuideNav({ groups, active, }: {
    groups: {
        label: string;
        links: (NavItem & {
            keywords?: string;
        })[];
    }[];
    active?: string;
}): import("react").JSX.Element;
export declare function Contents({ links, active }: Navigation): import("react").JSX.Element;
export declare function Article({ children, updated, editHref, previous, next, }: {
    children: ReactNode;
    updated?: ReactNode;
    editHref?: string;
    previous?: NavItem;
    next?: NavItem;
}): import("react").JSX.Element;
export declare function Command({ value, children }: {
    value: string;
    children?: ReactNode;
}): import("react").JSX.Element;
export {};
