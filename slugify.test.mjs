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
