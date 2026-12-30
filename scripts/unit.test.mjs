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

import { sorts, search } from '../src/algorithms.mjs';
test('All sort traces finish in order, including duplicates and empty arrays', () => {
  for (const sort of Object.values(sorts)) {
    for (const input of [
      [],
      [1],
      [4, 3, 2, 1],
      [0, -1, 0, 2, 1],
      [1, 2, 3],
      Array.from({ length: 48 }, (_, i) => (i * 37) % 17),
    ]) {
      const a = input.slice();
      for (const [op, ...indexes] of sort(a)) {
        assert(['compare', 'write', 'swap'].includes(op));
        assert(indexes.every((i) => i >= 0 && i < a.length));
      }
      assert.deepEqual(
        a,
        input.slice().sort((a, b) => a - b),
      );
    }
  }
});
test('All searches detour around walls, reject wrapping and handle unreachable targets', () => {
  for (const method of ['BFS', 'Dijkstra', 'A*']) {
    assert.deepEqual(
      search(method, 3, 3, new Set([1, 4]), 0, 2).path,
      [0, 3, 6, 7, 8, 5, 2],
    );
    assert.deepEqual(search(method, 3, 3, new Set([1, 4, 7]), 0, 2).path, []);
    assert.equal(search(method, 15, 9, new Set(), 0, 134).path.length, 23);
  }
});
test('Adjustable neurons use actual hidden and output weights', () => {
  const result = forward(1, 0.5, 1, 0, 'ReLU');
  assert.deepEqual(result.hidden, [0, 0, 2.8, 1.2]);
  assert(Math.abs(result.outputs[0] - 1 / (1 + Math.exp(-1))) < 1e-8);
});
test('Featured links distinguish the two Android APKs, storefront and V3.1 source', () => {
  const html = readFileSync('index.html', 'utf8');
  const [cinema, pizza] = projects;
  assert.equal(cinema.id, 'cinema');
  assert.equal(pizza.id, 'pizza');
  assert(pizza.groups.includes('Full-stack'));
  assert(html.includes('https://github.com/mirzobek1204/CINEMA-Releases/releases/download/v1.1.6/CINEMA.apk'));
  assert(html.includes('CINEMA 1.1.6 · Build 8'));
  assert(html.includes('31.39 MiB'));
  assert(!html.includes('.cdp'));
  assert(pizza.groups.includes('Android'));
  assert.equal(pizza.android.version, '2.0.3');
  assert.equal(pizza.android.bytes, 2313597);
  const pizzaCard = html.match(/<article[^>]*id="project-pizza"[\s\S]*?<\/article>/)[0];
  assert(pizzaCard.includes('qaroqchi_pizza_menu/tree/v2.0.3'));
  assert(pizzaCard.includes('https://qaroqchi-pizza-x9de.onrender.com/'));
  assert.equal(pizzaCard.split('https://github.com/mirzobek1204/qaroqchi_pizza_menu/releases/download/v2.0.3/Qaroqchi-Pizza-v2.0.3.apk').length - 1, 2);
  assert(!pizzaCard.includes('Qaroqchi Pizza 2.0.3 · Build 7'));
  assert(!pizzaCard.includes('Android v2.0.3'));
  assert(!pizzaCard.includes('V3.1 code'));
  const actions = pizzaCard.match(/<div class="actions">([\s\S]*?)<\/div>/)[1];
  assert(actions.startsWith('<a href="https://qaroqchi-pizza-x9de.onrender.com/"'));
  assert(actions.indexOf('Web app') < actions.indexOf('Download APK'));
  assert(actions.indexOf('Download APK') < actions.indexOf('Case study'));
  assert(pizzaCard.includes('2.21 MiB'));
  assert(pizzaCard.includes('Some newer features are in a tested release candidate'));
  assert(!pizzaCard.includes('CINEMA.apk'));
  assert(!pizzaCard.includes('V1 menu'));
});
