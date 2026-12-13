export declare const width = 320;
export declare const height = 96;
export declare const frames = 96;
export declare function pixels(ctx: CanvasRenderingContext2D, seed: number): {
    rect: (x: number, y: number, w: number, h: number, color: string) => void;
    dot: (x: number, y: number, color: string) => void;
    disc: (cx: number, cy: number, radius: number, color: string) => void;
    pine: (x: number, groundY: number, h: number, shadow: string, mid: string, light: string) => void;
    ridge: (baseY: number, amplitude: number, phase: number, shade: string, lit: string) => void;
    sky: (topColor: string, bottomColor: string, horizonY: number) => void;
    lake: (horizonY: number, topColor: string, bottomColor: string, glintColor: string, frame: number) => void;
    cloud: (x: number, y: number, w: number, shade: string, light: string) => void;
    random: () => number;
};
