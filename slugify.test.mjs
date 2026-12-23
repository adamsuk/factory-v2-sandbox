import assert from 'node:assert/strict';
import { test } from 'node:test';

import { slugify } from './slugify.mjs';

const cases = [
  ['lowercases and removes accents', 'Café Olé!', 'cafe-ole'],
  ['removes accents already stored as combining marks', 'Cafe\u0301', 'cafe'],
  ['collapses and trims whitespace', '  Hello   World  ', 'hello-world'],
  ['collapses and trims hyphens', '---a--b---', 'a-b'],
  ['replaces punctuation and keeps digits', 'Hello, World: 2026', 'hello-world-2026'],
  ['leaves an existing slug unchanged', 'hello-world', 'hello-world'],
  ['returns an empty slug for an empty title', '', ''],
  ['returns an empty slug for punctuation only', '!?!', ''],
  ['returns an empty slug for non-Latin scripts', '你好 мир', ''],
];

for (const [name, title, expected] of cases) {
  test(name, () => {
    assert.equal(slugify(title), expected);
  });
}

const maxLengthCases = [
  ['cuts at the last whole word that fits', 'Hello big world', 11, 'hello-big'],
  ['keeps a word that ends exactly at the limit', 'Hello big world', 9, 'hello-big'],
  ['drops a word that is one character too long', 'Hello big world', 8, 'hello'],
  ['keeps a slug exactly as long as the limit', 'Hello big world', 15, 'hello-big-world'],
  ['keeps a slug shorter than the limit', 'Hello big world', 100, 'hello-big-world'],
  ['cuts a single word that is too long', 'Internationalisation', 5, 'inter'],
  ['cuts a first word that is too long', 'Hello big world', 3, 'hel'],
  ['keeps an empty slug empty', '!?!', 5, ''],
];

for (const [name, title, maxLength, expected] of maxLengthCases) {
  test(`maxLength ${name}`, () => {
    assert.equal(slugify(title, { maxLength }), expected);
  });
}

test('maxLength is never exceeded and never leaves a trailing hyphen', () => {
  for (const title of ['Hello big world', 'Internationalisation matters', 'a b c d e']) {
    for (let maxLength = 1; maxLength <= 40; maxLength++) {
      const slug = slugify(title, { maxLength });
      assert.ok(slug.length >= 1 && slug.length <= maxLength, `${slug} at ${maxLength}`);
      assert.ok(!slug.endsWith('-'), `${slug} at ${maxLength}`);
    }
  }
});

test('does not shorten a long slug without maxLength', () => {
  const title = 'word '.repeat(50) + 'end';
  const expected = 'word-'.repeat(50) + 'end';
  assert.equal(slugify(title), expected);
  assert.equal(slugify(title, {}), expected);
  assert.equal(slugify(title, { maxLength: undefined }), expected);
});

for (const maxLength of [0, -1, 2.5, NaN, Infinity, '5', null]) {
  test(`throws a RangeError for maxLength ${typeof maxLength} ${maxLength}`, () => {
    assert.throws(() => slugify('Hello', { maxLength }), RangeError);
  });
}
