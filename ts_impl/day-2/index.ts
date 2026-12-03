import path from 'node:path';
import { fileToString } from '../utils/index.ts';

const WAYPOINTS = ['r', 'o', 'y', 'g', 'b', 'v'];

const input = fileToString(
  path.resolve(import.meta.dirname, '../../inputs/day-2.txt')
);

const travelProgram = (input: string | string[]) => {
  let totalDistance = 0;
  let waypointPointer = 0;

  for (let i = 0; i < input.length; i++) {
    const waypoint = input[i];

    if (waypoint === WAYPOINTS[waypointPointer]) {
      totalDistance += 6;
      continue;
    }

    do {
      totalDistance += 1;
      waypointPointer =
        waypointPointer === WAYPOINTS.length - 1 ? 0 : waypointPointer + 1;
    } while (WAYPOINTS[waypointPointer] !== waypoint);
  }

  return totalDistance;
};

console.log('part 1', travelProgram(input));

// my first solution was to sort the input string using the DISTANCE_FROM_R and just reuse the travelProgram fn
const waypointCount = input
  .split('')
  .reduce<Record<string, number>>((acc, ch) => {
    acc[ch] = (acc[ch] || 0) + 1;
    return acc;
  }, {});

const DISTANCE_FROM_R: Record<string, number> = {
  r: 6,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

let prev = 0;

const maxDistance = Object.entries(waypointCount)
  .sort(([a], [b]) => DISTANCE_FROM_R[b] - DISTANCE_FROM_R[a])
  .reduce((acc, [ch, count]) => {
    const idx = WAYPOINTS.indexOf(ch);
    const prevToCurrent = idx - prev;

    // gnarly :(
    // I could probably replace the do/while above with this lovely bit of code.
    const distanceBetween =
      prevToCurrent == 0
        ? 6
        : prevToCurrent < 0
          ? 6 - Math.abs(prevToCurrent)
          : prevToCurrent;

    // subtract 1 from count to account for the initial arrival from prev to current
    acc += (count - 1) * 6 + distanceBetween;
    prev = idx;
    return acc;
  }, 0);

console.log('part 2', maxDistance);
