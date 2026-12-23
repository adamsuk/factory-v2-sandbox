/**
 * Turn a title into a URL slug: lowercase ASCII letters and digits, with words
 * joined by single hyphens. Characters with no plain Latin base are treated as
 * separators, so a title without any Latin letters or digits gives ''.
 */
export function slugify(title) {
  return title
    .normalize('NFD') // split accented letters into base letter + mark
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
