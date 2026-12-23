/**
 * Turn a title into a URL slug: lowercase ASCII letters and digits, with words
 * joined by single hyphens. Characters with no plain Latin base are treated as
 * separators, so a title without any Latin letters or digits gives ''.
 *
 * With `maxLength`, a longer slug is cut at the last whole word that fits, or
 * inside the first word if that word alone is too long. Throws a RangeError
 * unless `maxLength` is a whole number of 1 or more.
 */
export function slugify(title, { maxLength } = {}) {
  if (maxLength !== undefined && !(Number.isInteger(maxLength) && maxLength >= 1)) {
    throw new RangeError('maxLength must be a whole number of 1 or more');
  }

  const slug = title
    .normalize('NFD') // split accented letters into base letter + mark
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  if (maxLength === undefined || slug.length <= maxLength) return slug;

  // Look one past the limit so a word that ends exactly at it is kept.
  const cut = slug.lastIndexOf('-', maxLength);
  return slug.slice(0, cut === -1 ? maxLength : cut);
}
