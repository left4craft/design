import { type ReactNode } from 'react';
import { type NavItem } from './patterns.js';
export declare function AccountBar({ user, links, onLogin, onLogout, loading, }: {
    user?: {
        name: string;
        src?: string;
    };
    links?: NavItem[];
    onLogin: () => void;
    onLogout: () => void;
    loading?: boolean;
}): import("react").JSX.Element;
export declare function LoginForm({ onEmail, provider, pending, error, }: {
    onEmail: (email: string) => void;
    provider?: ReactNode;
    pending?: boolean;
    error?: string;
}): import("react").JSX.Element;
export declare function ProductCard({ name, art, price, description, perks, children, }: {
    name: string;
    art?: ReactNode;
    price: ReactNode;
    description?: ReactNode;
    perks?: string[];
    children: ReactNode;
}): import("react").JSX.Element;
export declare function QuantityInput({ name, quantity, onChange, max, }: {
    name: string;
    quantity: number;
    onChange: (n: number) => void;
    max?: number;
}): import("react").JSX.Element;
export type CartItem = {
    id: string;
    name: string;
    unitAmount: number;
    quantity: number;
    max?: number;
};
export declare function Cart({ items, onQuantity, format, children, }: {
    items: CartItem[];
    onQuantity: (id: string, quantity: number) => void;
    format: (amount: number) => string;
    children?: ReactNode;
}): import("react").JSX.Element;
export type Recipient = {
    name: string;
    uuid: string;
    src?: string;
    skin?: ReactNode;
};
export declare function RecipientForm({ lookup, onConfirm, terms, pending, submitLabel, }: {
    lookup: (name: string) => Promise<Recipient>;
    onConfirm: (recipient: Recipient) => void;
    terms: ReactNode;
    pending?: boolean;
    submitLabel?: string;
}): import("react").JSX.Element;
export declare function VoteList({ sites, visited, onVisit, }: {
    sites: NavItem[];
    visited: readonly string[];
    onVisit: (site: NavItem) => void;
}): import("react").JSX.Element;
