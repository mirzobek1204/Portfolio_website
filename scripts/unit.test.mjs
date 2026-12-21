import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { projects, profile } from '../src/data.mjs';
import { notes } from '../src/notes.mjs';
import { prices, demos, listings, bars } from '../src/previews.mjs';
import { forward } from '../src/network.mjs';
test('Project pages and previews have a unique key', () => {
  const preview = demos(() => ''),
    ids = projects.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const p of projects) {
    assert.ok(preview[p.id] && notes[p.id]?.length === 2);
    if (p.live) assert.equal(new URL(p.live).protocol, 'https:');
  }
});
test('Network output is a complementary probability pair', () => {
  for (let n = 0; n <= 100; n++) {
    const {
      hidden,
      outputs: [a, b],
    } = forward(n / 100);
    assert.equal(hidden.length, 4);
    assert(a >= 0 && b >= 0 && a + b === 1);
  }
  assert(forward(1).outputs[0] > forward(0).outputs[0]);
});
test('Sample filters and price list', () => {
  assert.deepEqual(prices, { 25: 45000, 35: 80000, 40: 100000, 48: 120000 });
  assert.notEqual(listings('Chilonzor'), listings('Yunusobod'));
  assert.notEqual(bars('Junior'), bars('Senior'));
});
test('No score attached to examination names', () => {
  for (const file of [
    'index.html',
    'resume/index.html',
    'scripts/resume.py',
    'src/data.mjs',
  ]) {
    const raw = readFileSync(file, 'utf8').replace(/<[^>]*>/g, ' ');
    assert.doesNotMatch(raw, /\b(?:IELTS|SAT)(?: Mathematics)?[\s:/-]*\d/i);
  }
  assert.equal(profile.availability.length, 8);
});
