
export { cn } from "cn"
export function formatLKR(value: number): string {
    if (!Number.isFinite(value)) {
        return "--/-";
    }

    const rounded = Math.round(value * 100) / 100;

    return `LKR. ${rounded.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}