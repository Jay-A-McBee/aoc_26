import fs from 'node:fs';

export const fileToString = (path: string) =>
  fs.readFileSync(path, 'utf8').trim();
