import path from 'node:path';
import { fileToString } from '../utils/index.ts';

const input = fileToString(
  path.resolve(import.meta.dirname, '../../inputs/day-3.txt')
);

const grid = input.split('\n');

const isTree = (ch: string) => ch === '#';

let squareCount = 0;

const treeCoords: Record<string, Set<number>> = {};

for (let i = 0; i < grid.length; i++) {
  let visited = [];
  const row = grid[i];

  for (let j = 0; j < row.length; j++) {
    const ch = row[j];

    if (isTree(ch)) {
      if (!visited.length) {
        visited.push(j);
      } else {
        visited.forEach((idx) => {
          const gap = j - idx;

          const equidistantRow = grid[i + gap];

          if (
            equidistantRow &&
            isTree(equidistantRow[idx]) &&
            isTree(equidistantRow[j])
          ) {
            squareCount += 1;
          }
        });

        visited.push(j);
      }
    }
  }

  treeCoords[i] = new Set(visited);
}

console.log('part 1', squareCount);

const allTrees: [number, Set<number>][] = Object.entries(treeCoords).map(
  ([k, v]) => [parseInt(k, 10), v]
);

// This will double count a square; hence the divide by 2.
for (let i = 0; i < allTrees.length; i++) {
  const [row, trees] = allTrees[i];

  for (let j = i + 1; j < allTrees.length; j++) {
    const [nextRow, nextTrees] = allTrees[j];

    trees.forEach((columnA) => {
      nextTrees.forEach((columnB) => {
        const rowGap = nextRow - row;
        const columnGap = columnB - columnA;

        const cornerARow = nextRow + columnGap;
        const cornerAIdx = columnB - rowGap;

        const cornerBRow = cornerARow - rowGap;
        const cornerBIdx = cornerAIdx - columnGap;

        const rowA = treeCoords[cornerARow];
        const rowB = treeCoords[cornerBRow];

        if (rowA && rowB && rowA.has(cornerAIdx) && rowB.has(cornerBIdx)) {
          squareCount += 1;
        }
      });
    });
  }
}

console.log('part 2', squareCount / 2);
