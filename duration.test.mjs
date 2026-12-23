import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatDuration } from './duration.mjs';

const cases = [
  ['formats zero as 0s', 0, '0s'],
  ['formats seconds only', 1, '1s'],
  ['keeps 59 seconds below a minute', 59, '59s'],
  ['rolls 60 seconds over to a minute', 60, '1m'],
  ['formats minutes and seconds', 75, '1m 15s'],
  ['keeps 3599 seconds below an hour', 3599, '59m 59s'],
  ['formats a whole hour without zero units', 3600, '1h'],
  ['leaves out zero minutes between hours and seconds', 3601, '1h 1s'],
  ['keeps 86399 seconds below a day', 86399, '23h 59m 59s'],
  ['formats a whole day without zero units', 86400, '1d'],
  ['leaves out zero hours and minutes', 86401, '1d 1s'],
  ['formats all four units', 90061, '1d 1h 1m 1s'],
  ['keeps days as the largest unit', 864000, '10d'],
];

for (const [name, seconds, expected] of cases) {
  test(name, () => {
    assert.equal(formatDuration(seconds), expected);
  });
}

for (const seconds of [-1, NaN, Infinity, -Infinity]) {
  test(`throws a RangeError for ${seconds}`, () => {
    assert.throws(() => formatDuration(seconds), RangeError);
  });
}
