import { fileToString } from '../utils/index.ts';
import path from 'node:path';

const input = fileToString(
  path.resolve(import.meta.dirname, '../../inputs/day-1.txt')
).split('\n');

const countInstances = (values: string[]) => {
  const seen: Record<string, number> = {};

  values.forEach((v) => {
    seen[v] = (seen[v] || 0) + 1;
  });

  const sorted = Object.entries(seen).sort((a, b) => a[1] - b[1]);

  return {
    partOne: sorted
      .slice(-3)
      .reduce((acc, val) => (acc *= parseInt(val[0], 10)), 1),
    partTwo: sorted
      .slice(0, 3)
      .reduce((acc, val) => (acc *= parseInt(val[0], 10)), 1),
  };
};

console.log(countInstances(input));
