'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../js/engine.js');
const RAW = [...require('../js/data-1.js'), ...require('../js/data-2.js')];
const CATS = RAW.map(E.compileCategory);
const cat = (id) => CATS.find((c) => c.id === id);

test('every category has five zones, unique ids and enough answers', () => {
  const ids = new Set();
  for (const raw of RAW) {
    assert.ok(!ids.has(raw.id), `duplicate id ${raw.id}`);
    ids.add(raw.id);
    assert.equal(raw.zones.length, 5, `${raw.id} zones`);
    assert.ok(raw.emoji && raw.prompt, `${raw.id} emoji/prompt`);
  }
  for (const c of CATS) {
    assert.ok(c.entries.length >= 35, `${c.id} has only ${c.entries.length} answers`);
    for (let z = 0; z < 5; z++) assert.ok(c.entries.some((e) => e.zone === z), `${c.id} zone ${z} empty`);
  }
  assert.ok(CATS.length >= E.ROUNDS_PER_DAY * 4, 'enough categories for variety');
});

test('no spelling maps to two different answers within a category', () => {
  const problems = [];
  for (const c of CATS) for (const [alias, a, b] of c.collisions) problems.push(`${c.id}: "${alias}" → ${a} / ${b}`);
  assert.deepEqual(problems, []);
});

test('depths increase monotonically and stay inside the ocean', () => {
  for (const c of CATS) {
    let last = -1;
    for (const e of c.entries) {
      assert.ok(e.depth > last, `${c.id}: ${e.name} out of order`);
      assert.ok(e.depth >= 0 && e.depth <= E.MAX_DEPTH);
      const z = E.ZONES[e.zone];
      assert.ok(e.depth >= z.top && e.depth <= z.bottom, `${c.id}: ${e.name} outside its zone`);
      last = e.depth;
    }
  }
});

test('normalize handles case, accents, punctuation and symbols', () => {
  assert.equal(E.normalize('  Côte d’Ivoire '), 'cotedivoire');
  assert.equal(E.normalize('The Tempest'), 'tempest');
  assert.equal(E.normalize('C++'), 'cplusplus');
  assert.equal(E.normalize('C#'), 'csharp');
  assert.equal(E.normalize('Nøkken'), 'nokken');
  assert.equal(E.normalize('G&T'), 'gandt');
});

test('matching: exact, alias, plural and typo tolerance', () => {
  const m = (id, s) => { const r = E.matchAnswer(cat(id), s); return r && r.entry.name; };
  assert.equal(m('country', 'usa'), 'United States');
  assert.equal(m('country', 'Holland'), 'Netherlands');
  assert.equal(m('country', 'Austrailia'), 'Australia');
  assert.equal(m('country', 'Niger'), 'Niger');
  assert.equal(m('country', 'Nigeria'), 'Nigeria');
  assert.equal(m('country', 'Iran'), 'Iran');
  assert.equal(m('country', 'Iraq'), 'Iraq');
  assert.equal(m('fruit', 'cherries'), 'Cherry');
  assert.equal(m('fruit', 'Strawberries'), 'Strawberry');
  assert.equal(m('element', 'Molybdenim'), 'Molybdenum');
  assert.equal(m('code', 'c++'), 'C++');
  assert.equal(m('code', 'C'), 'C');
  assert.equal(m('code', 'c#'), 'C#');
  assert.equal(m('constellation', 'leo minor'), 'Leo Minor');
  assert.equal(m('shakespeare', 'henry vi'), 'Henry VI');
  assert.equal(m('shakespeare', 'henry v'), 'Henry V');
  assert.equal(m('president', 'Fillmore'), 'Millard Fillmore');
  assert.equal(m('cheese', 'Epoisses'), 'Époisses');
  assert.equal(m('country', 'asdfgh'), null);
  assert.equal(m('country', ''), null);
  assert.equal(m('state', 'Ohi'), null); // short words need exact matches
});

test('scoring is the distance between the two answers', () => {
  const c = cat('fruit');
  const r = E.scoreRound(c, 'apple', 'jabuticaba');
  assert.equal(r.reason, 'ok');
  const apple = E.matchAnswer(c, 'apple').entry, jab = E.matchAnswer(c, 'jabuticaba').entry;
  assert.equal(r.distance, jab.depth - apple.depth);
  assert.ok(r.distance > 6000);
  assert.equal(r.flipped, false);

  const flipped = E.scoreRound(c, 'jabuticaba', 'apple');
  assert.equal(flipped.distance, r.distance);
  assert.equal(flipped.flipped, true);

  assert.equal(E.scoreRound(c, 'apple', 'apples').reason, 'same');
  assert.equal(E.scoreRound(c, 'apple', 'apples').distance, 0);
  assert.equal(E.scoreRound(c, 'zzzz', 'apple').reason, 'invalid-shallow');
  assert.equal(E.scoreRound(c, 'apple', '').reason, 'invalid-deep');
  assert.equal(E.scoreRound(c, '', '').reason, 'invalid-both');
});

test('daily puzzles are deterministic, distinct within a day, and cycle all categories', () => {
  const n = CATS.length;
  const a = E.categoriesForDay(10, n), b = E.categoriesForDay(10, n);
  assert.deepEqual(a, b);
  assert.notDeepEqual(E.categoriesForDay(11, n), a);
  const seen = new Set();
  const days = Math.ceil(n / E.ROUNDS_PER_DAY);
  for (let d = 0; d < 400; d++) {
    const picks = E.categoriesForDay(d, n);
    assert.equal(picks.length, E.ROUNDS_PER_DAY);
    assert.equal(new Set(picks).size, picks.length, `day ${d} repeats a category`);
    picks.forEach((p) => assert.ok(p >= 0 && p < n));
    if (d < days - 1) picks.forEach((p) => seen.add(p));
  }
  assert.ok(seen.size >= (days - 1) * E.ROUNDS_PER_DAY, 'first cycle has no repeats');
});

test('day index follows the local calendar from the epoch', () => {
  assert.equal(E.dayIndexFor(new Date(2026, 10, 29, 0, 5)), 0);
  assert.equal(E.dayIndexFor(new Date(2026, 10, 29, 23, 55)), 0);
  assert.equal(E.dayIndexFor(new Date(2026, 10, 30, 0, 1)), 1);
  assert.equal(E.dayIndexFor(new Date(2027, 2, 15, 12)), 106); // across a DST change
});

test('share text', () => {
  const txt = E.shareText({ label: 'Trench #3', total: 41234, rounds: [{ distance: 0 }, { distance: 300 }, { distance: 9000 }] });
  assert.match(txt, /^Trench #3 🌊 41\.2 km/);
  assert.match(txt, /⚓🫧🔱/);
  assert.match(txt, /9\.00 km/);
});

test('infinite mode never repeats a recent category', () => {
  const n = CATS.length;
  const seq = [];
  const rand = E.mulberry32(42);
  for (let i = 0; i < 500; i++) seq.push(E.drawCategory(n, seq, rand));
  for (let i = 0; i < seq.length; i++) {
    assert.ok(seq[i] >= 0 && seq[i] < n);
    for (let j = Math.max(0, i - 12); j < i; j++) assert.notEqual(seq[i], seq[j], `repeat at ${i}`);
  }
  assert.equal(new Set(seq).size, n, 'every category eventually appears');
  assert.equal(E.drawCategory(2, [0, 1, 0, 1], rand) >= 0, true); // tiny pools still work
});

test('infinite share text wraps emojis and reports the average', () => {
  const rounds = Array.from({ length: 23 }, () => ({ distance: 3000 }));
  const txt = E.shareText({ label: 'Trench ∞', total: 69000, rounds, infinite: true });
  const lines = txt.split('\n');
  assert.equal(lines[0], 'Trench ∞ 🌊 69.0 km');
  assert.equal(lines.length, 5); // header, 10 + 10 + 3 emojis, summary
  assert.match(lines[4], /^23 categories · avg 3\.00 km · /);
  assert.equal(E.rankForRun(69000, 23), E.rankFor(21000));
});
