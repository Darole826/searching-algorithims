import { expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { linearSearch } from './linear-search';

const rawData = readFileSync('unsorted-decimal-array.json', 'utf8');
const unsortedArray: number[] = JSON.parse(rawData);

test('finds the target 694.76 in the unsorted array', () => {
    expect(linearSearch(unsortedArray, 694.76)).toBe(999);
});

test('returns undefined when the target is not in the array', () => {
    expect(linearSearch(unsortedArray, 12345.67)).toBeUndefined();
});