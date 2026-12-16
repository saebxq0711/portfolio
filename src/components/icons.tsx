const base = { width: 20, height: 20, viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "square" as const, "aria-hidden": true };

export const Plus = () => <svg {...base}><path d="M10 4v12M4 10h12" /></svg>;
export const Check = () => <svg {...base}><path d="m4 10.5 4 4 8-9" /></svg>;
export const Cross = () => <svg {...base}><path d="m5 5 10 10M15 5 5 15" /></svg>;
export const Out = () => <svg {...base}><path d="M6 14 14 6M7.5 6H14v6.5" /></svg>;
export const Down = () => <svg {...base}><path d="M10 3.5V13M5.5 9 10 13.5 14.5 9M4 17h12" /></svg>;
