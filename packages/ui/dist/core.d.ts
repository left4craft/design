import { type ComponentProps, type ReactNode } from 'react';
export { Campfire } from './Campfire.js';
type Action = {
    variant?: 'primary' | 'secondary';
    size?: 'regular' | 'small';
};
export declare function Button({ variant, size, className, type, ...props }: ComponentProps<'button'> & Action): import("react").JSX.Element;
export declare function ButtonLink({ variant, size, className, ...props }: ComponentProps<'a'> & Action & {
    href: string;
}): import("react").JSX.Element;
export declare function Panel({ className, ...props }: ComponentProps<'section'>): import("react").JSX.Element;
export declare function Badge({ className, ...props }: ComponentProps<'span'>): import("react").JSX.Element;
export declare function SearchField({ label, className, ...props }: Omit<ComponentProps<'input'>, 'type'> & {
    label: string;
}): import("react").JSX.Element;
export declare function ServerAddress({ address, className, }: {
    address?: string;
    className?: string;
}): import("react").JSX.Element;
export type GameMode = 'survival' | 'creative' | 'partygames';
export declare function ModeSprite({ mode }: {
    mode: GameMode;
}): import("react").JSX.Element;
export declare function GameModeCard({ mode, name, className, children, ...props }: Omit<ComponentProps<'a'>, 'name'> & {
    mode: GameMode;
    name: string;
    href: string;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function StoreBanner({ title, subtitle, className, }: {
    title?: string;
    subtitle?: string;
    className?: string;
}): import("react").JSX.Element;
