import path from 'node:path';
import { fileToString } from '../utils/index.ts';

const input = fileToString(
  path.resolve(import.meta.dirname, '../../inputs/day-3.txt')
);

const grid = input.split('\n');

const isTree = (ch: string) => ch === '#';

let squareCount = 0;

const treeCoords: Set<number>[] = [];

for (let i = 0; i < grid.length; i++) {
  let treesInRow = [];
  const row = grid[i];

  for (let j = 0; j < row.length; j++) {
    const ch = row[j];

    if (isTree(ch)) {
      treesInRow.forEach((idx) => {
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

      treesInRow.push(j);
    }
  }

  treeCoords.push(new Set(treesInRow));
}

console.log('part 1', squareCount);

// This will double count a square; hence the divide by 2.
for (let i = 0; i < treeCoords.length; i++) {
  const row = i;
  const trees = treeCoords[i];

  for (let j = i + 1; j < treeCoords.length; j++) {
    const nextRow = j;
    const nextTrees = treeCoords[j];
    const rowGap = nextRow - row;

    trees.forEach((columnA) => {
      nextTrees.forEach((columnB) => {
        const columnGap = columnB - columnA;

        const cornerARow = nextRow + columnGap;
        const cornerAIdx = columnB - rowGap;

        const cornerBRow = row + columnGap;
        const cornerBIdx = columnA - rowGap;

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
