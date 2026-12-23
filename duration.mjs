/**
 * Turn a whole number of seconds into a short string such as "1m 15s".
 * Days, hours, minutes, and seconds are included only when they are non-zero.
 * Zero seconds is "0s". Negative, fractional, and non-finite values throw.
 *
 * @param {number} seconds
 * @returns {string}
 */
export function formatDuration(seconds) {
  if (!Number.isInteger(seconds) || seconds < 0) {
    throw new RangeError('seconds must be a finite non-negative integer');
  }

  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;

  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (remainder > 0) parts.push(`${remainder}s`);

  return parts.length === 0 ? '0s' : parts.join(' ');
}
