import { expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { binarySearch } from './binary-search';

const rawData = readFileSync('sorted-decimal-array.json', 'utf8');
const sortedArray: number[] = JSON.parse(rawData);

test('finds the target 999.85 in the sorted array', () => {
    const result = binarySearch(sortedArray, 999.85);
    expect(result).toBe(999);
});

test('returns undefined when the target is not in the sorted array', () => {
    const result = binarySearch(sortedArray, 12345.67);
    expect(result).toBeUndefined();
});