import path from 'node:path';
import { fileToString } from '../utils/index.ts';

const input = fileToString(
  path.resolve(import.meta.dirname, '../../inputs/day-4.txt')
).split('\n');

// const input = `rro??
// ?g
// ?g???
// ??r?????
// ??g?
// ??
// yy?v?o
// ???v
// b?g??
// ?y??v?or
// ????r?o
// ??
// ?????
// ?r??v?r`
//   .split('\n')

const findShortestSeq = (input: string[]) => {
  let count = 0;

  input.forEach((seq) => {
    for (let i = 1; i <= seq.length; i++) {
      const groups: Record<string, Set<string>> = {};

      for (let j = 0; j < seq.length; j++) {
        const ch = seq[j];
        const pos = j % i;

        if (groups[pos]) {
          groups[pos].add(ch);
        } else {
          groups[pos] = new Set([ch]);
        }
      }

      const allGroups = Object.values(groups);

      if (
        allGroups.every((group) => {
          return (group.size === 2 && group.has('?')) || group.size === 1;
        })
      ) {
        count += i;
        break;
      }
    }
  });

  return count;
};

console.log('part 1', findShortestSeq(input));
console.log('part 2', findShortestSeq([input.join('')]));
