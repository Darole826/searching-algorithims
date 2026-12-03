export function linearSearch(values: number[], target: number): number | undefined {
    for (let i = 0; i < values.length; i++) {
        if (values[i] === target) {
            return i;
        }
    }
    return undefined;
}