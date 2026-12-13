export type Scene = (ctx: CanvasRenderingContext2D, frame: number) => void;
export declare function Landscape({ draw, name, animated }: {
    draw: Scene;
    name?: string;
    animated?: boolean;
}): import("react").JSX.Element;
