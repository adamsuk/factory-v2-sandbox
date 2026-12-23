const UNITS = [
  ['d', 86400],
  ['h', 3600],
  ['m', 60],
  ['s', 1],
];

/**
 * Turn a number of seconds into readable text such as '1m 15s', leaving out
 * zero units. Days are the largest unit, and any fraction of a second is
 * dropped. Throws a RangeError for negative or non-finite input.
 */
export function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    throw new RangeError(`seconds must be a non-negative finite number, got ${String(seconds)}`);
  }

  let rest = Math.floor(seconds);
  const parts = [];
  for (const [label, size] of UNITS) {
    const count = Math.floor(rest / size);
    if (count > 0) parts.push(`${count}${label}`);
    rest %= size;
  }
  return parts.join(' ') || '0s';
}
