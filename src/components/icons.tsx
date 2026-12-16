const base = { width: 20, height: 20, viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const Out = () => <svg {...base}><path d="M6 14 14 6M7.5 6H14v6.5" /></svg>;
export const Down = () => <svg {...base}><path d="M10 3.5V13M5.5 9 10 13.5 14.5 9M4 17h12" /></svg>;
export const Pause = () => <svg {...base}><path d="M7 5v10M13 5v10" /></svg>;
export const Play = () => <svg {...base}><path d="M7 4.5v11l8.5-5.5z" /></svg>;
