export function average(values: number[]): number | null {
    if (values.length === 0) return null;
    const sum = values.reduce((acc, val) => acc + val, 0);
    return sum / values.length;
}

export function midlands(values: number[]): number | null {
    const n = values.length;
    if (n === 0) return null;

    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(n / 2);

    if (n % 2 === 1) {
        return sorted[mid]; // impair
    } else {
        return (sorted[mid - 1] + sorted[mid]) / 2; // pair
    }
}