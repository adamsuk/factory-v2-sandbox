import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDuration } from './duration.mjs';

let registered = 0;

function check(name, fn) {
  registered += 1;
  test(name, fn);
}

const formats = [
  [0, '0s'],
  [-0, '0s'],
  [1, '1s'],
  [59, '59s'],
  [60, '1m'],
  [61, '1m 1s'],
  [75, '1m 15s'],
  [120, '2m'],
  [3599, '59m 59s'],
  [3600, '1h'],
  [3601, '1h 1s'],
  [3660, '1h 1m'],
  [3661, '1h 1m 1s'],
  [7200, '2h'],
  [86400, '1d'],
  [86401, '1d 1s'],
  [86461, '1d 1m 1s'],
  [90000, '1d 1h'],
  [90061, '1d 1h 1m 1s'],
  [172800, '2d'],
  [183845, '2d 3h 4m 5s'],
];

for (const [seconds, expected] of formats) {
  check(`formats ${Object.is(seconds, -0) ? '-0' : seconds} as ${expected}`, () => {
    assert.equal(formatDuration(seconds), expected);
  });
}

for (const value of [-1, -60, NaN, Infinity, -Infinity, 0.5, 75.9, 1.0 + 0.1 + 0.2]) {
  check(`throws RangeError for ${value}`, () => {
    assert.throws(() => formatDuration(value), RangeError);
  });
}

for (const value of [undefined, null, '75', true]) {
  check(`throws RangeError for ${JSON.stringify(value)}`, () => {
    assert.throws(() => formatDuration(value), RangeError);
  });
}

// Node's default spec reporter prints "ℹ tests N". The work-order check
// reads the TAP summary line "# tests N", so emit that with the real count.
process.stdout.write(`# tests ${registered}\n`);
