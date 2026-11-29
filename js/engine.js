/*
 * Trench — game engine.
 * Pure logic (no DOM): answer matching, depth charts, scoring, daily puzzle
 * selection and share text. Works in the browser (window.TrenchEngine) and in
 * Node (require) so it can be unit-tested.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TrenchEngine = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ------------------------------------------------------------------ zones */

  // Real ocean zones. Every answer in a category lives in one of them;
  // common answers float near the surface, obscure ones sink to the trench.
  const MAX_DEPTH = 10935; // Challenger Deep, metres
  const ZONES = [
    { key: 'sunlight', name: 'Sunlight Zone', top: 0, bottom: 200 },
    { key: 'twilight', name: 'Twilight Zone', top: 200, bottom: 1000 },
    { key: 'midnight', name: 'Midnight Zone', top: 1000, bottom: 4000 },
    { key: 'abyssal', name: 'Abyssal Zone', top: 4000, bottom: 6000 },
    { key: 'hadal', name: 'Hadal Zone', top: 6000, bottom: MAX_DEPTH },
  ];

  const ROUNDS_PER_DAY = 7;
  const SECONDS_PER_ROUND = 40;
  // Dive #1 is 29 Nov 2026 (local calendar date).
  const EPOCH = { y: 2026, m: 11, d: 29 };

  /* ------------------------------------------------------------- matching */

  const SPECIAL = { 'ø': 'o', 'æ': 'ae', 'œ': 'oe', 'ß': 'ss', 'ł': 'l', 'đ': 'd', 'þ': 'th', 'ð': 'd', 'ı': 'i' };

  function normalize(text) {
    let s = String(text == null ? '' : text).toLowerCase().trim();
    s = s.replace(/[øæœßłđþðı]/g, (c) => SPECIAL[c]);
    s = s.normalize('NFD').replace(/[̀-ͯ]/g, '');
    s = s.replace(/&/g, ' and ').replace(/\+/g, 'plus').replace(/#/g, 'sharp');
    s = s.replace(/^(the|a|an)\s+/, '');
    return s.replace(/[^a-z0-9]/g, '');
  }

  // Plural-insensitive key: "cherries" ~ "cherry", "boxes" ~ "box".
  function fold(key) {
    if (key.length > 4 && key.endsWith('ies')) return key.slice(0, -3) + 'y';
    if (key.length > 4 && /(ch|sh|x|ss|z)es$/.test(key)) return key.slice(0, -2);
    if (key.length > 3 && key.endsWith('s') && !key.endsWith('ss')) return key.slice(0, -1);
    return key;
  }

  // Optimal-string-alignment distance with an early-exit ceiling.
  function editDistance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const n = a.length, m = b.length;
    let prev2 = null, prev = new Array(m + 1), cur = new Array(m + 1);
    for (let j = 0; j <= m; j++) prev[j] = j;
    for (let i = 1; i <= n; i++) {
      cur[0] = i;
      let rowMin = cur[0];
      for (let j = 1; j <= m; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          v = Math.min(v, prev2[j - 2] + 1);
        }
        cur[j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
      prev2 = prev; prev = cur; cur = new Array(m + 1);
    }
    return prev[m];
  }

  function typoAllowance(len) {
    if (len >= 9) return 2;
    if (len >= 5) return 1;
    return 0;
  }

  function splitList(str) {
    return str.split(';').map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }

  // Turn the compact data format into a searchable chart.
  function compileCategory(raw) {
    const entries = [];
    raw.zones.forEach((zoneStr, zi) => {
      const items = splitList(zoneStr);
      const zone = ZONES[zi];
      items.forEach((item, i) => {
        const aliases = item.split('|').map((a) => a.trim()).filter(Boolean);
        const depth = Math.round(zone.top + (zone.bottom - zone.top) * ((i + 0.5) / items.length));
        entries.push({ name: aliases[0], aliases, zone: zi, depth });
      });
    });
    entries.forEach((e, i) => { e.rank = i; });

    const exact = new Map();
    const folded = new Map();
    const collisions = [];
    const keys = [];
    for (const e of entries) {
      for (const alias of e.aliases) {
        const key = normalize(alias);
        if (!key) continue;
        if (exact.has(key) && exact.get(key) !== e) collisions.push([alias, exact.get(key).name, e.name]);
        if (!exact.has(key)) { exact.set(key, e); keys.push([key, e]); }
        const f = fold(key);
        if (folded.has(f) && folded.get(f) !== e) folded.set(f, null); // ambiguous
        else if (!folded.has(f)) folded.set(f, e);
      }
    }
    return { id: raw.id, emoji: raw.emoji, prompt: raw.prompt, entries, exact, folded, keys, collisions };
  }

  function matchAnswer(cat, input) {
    const key = normalize(input);
    if (!key) return null;
    if (cat.exact.has(key)) return { entry: cat.exact.get(key), how: 'exact' };
    const f = fold(key);
    const viaFold = cat.folded.get(f);
    if (viaFold) return { entry: viaFold, how: 'plural' };
    const max = typoAllowance(key.length);
    if (max === 0) return null;
    // Keys are in commonness order, so ties resolve to the more common answer.
    let best = null, bestD = max + 1;
    for (const [k, e] of cat.keys) {
      if (k.length < 4) continue;
      const d = editDistance(key, k, bestD - 1);
      if (d < bestD) { best = e; bestD = d; if (d === 1) break; }
    }
    return best && bestD <= max ? { entry: best, how: 'fuzzy' } : null;
  }

  /* -------------------------------------------------------------- scoring */

  function scoreRound(cat, shallowInput, deepInput) {
    const a = { input: (shallowInput || '').trim(), match: matchAnswer(cat, shallowInput) };
    const b = { input: (deepInput || '').trim(), match: matchAnswer(cat, deepInput) };
    let reason = 'ok';
    if (!a.match && !b.match) reason = 'invalid-both';
    else if (!a.match) reason = 'invalid-shallow';
    else if (!b.match) reason = 'invalid-deep';
    else if (a.match.entry === b.match.entry) reason = 'same';
    const distance = reason === 'ok' ? Math.abs(b.match.entry.depth - a.match.entry.depth) : 0;
    const flipped = reason === 'ok' && a.match.entry.depth > b.match.entry.depth;
    return { shallow: a, deep: b, distance, reason, flipped };
  }

  function zoneOf(depth) {
    for (let i = ZONES.length - 1; i >= 0; i--) if (depth >= ZONES[i].top) return ZONES[i];
    return ZONES[0];
  }

  function formatMeters(m) {
    if (m < 1000) return `${Math.round(m)} m`;
    return `${(m / 1000).toFixed(2)} km`;
  }

  function formatKm(m, digits) {
    return `${(m / 1000).toFixed(digits == null ? 2 : digits)} km`;
  }

  function roundEmoji(distance) {
    if (distance <= 0) return '⚓';
    if (distance < 500) return '🫧';
    if (distance < 2000) return '🐟';
    if (distance < 4000) return '🐙';
    if (distance < 6000) return '🦈';
    if (distance < 8000) return '🦑';
    return '🔱';
  }

  const RANKS = [
    [0, 'Puddle Splasher'],
    [8000, 'Snorkeler'],
    [16000, 'Free Diver'],
    [24000, 'Scuba Regular'],
    [32000, 'Wreck Hunter'],
    [40000, 'Submariner'],
    [48000, 'Abyssal Explorer'],
    [56000, 'Trench Legend'],
  ];

  function rankFor(total) {
    let r = RANKS[0][1];
    for (const [min, name] of RANKS) if (total >= min) r = name;
    return r;
  }

  /* ---------------------------------------------------------------- daily */

  function dayNumber(epochDays) { return epochDays + 1; }

  // Days between the epoch and the given *local* calendar date.
  function dayIndexFor(date) {
    const d = date || new Date();
    const here = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    const epoch = Date.UTC(EPOCH.y, EPOCH.m - 1, EPOCH.d);
    return Math.round((here - epoch) / 86400000);
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffled(n, rand) {
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Walk through every category in a shuffled order before repeating any,
  // reshuffling each cycle. Same answer for everyone on the same date.
  function categoriesForDay(dayIndex, count, rounds) {
    rounds = rounds || ROUNDS_PER_DAY;
    const picks = [];
    const cache = new Map();
    const seqAt = (p) => {
      const cycle = Math.floor(p / count);
      if (!cache.has(cycle)) cache.set(cycle, shuffled(count, mulberry32(0x7e2c4 + cycle * 2654435761)));
      return cache.get(cycle)[((p % count) + count) % count];
    };
    let p = Math.max(0, dayIndex) * rounds;
    while (picks.length < Math.min(rounds, count)) {
      const c = seqAt(p++);
      if (!picks.includes(c)) picks.push(c);
    }
    return picks;
  }

  // Infinite mode: draw any category that hasn't come up recently.
  const INFINITE_MEMORY = 12;
  function drawCategory(count, recent, rand) {
    rand = rand || Math.random;
    const avoid = new Set((recent || []).slice(-Math.min(INFINITE_MEMORY, count - 1)));
    const pool = [];
    for (let i = 0; i < count; i++) if (!avoid.has(i)) pool.push(i);
    return pool[Math.floor(rand() * pool.length)];
  }

  /* ---------------------------------------------------------------- share */

  // Rank an infinite run as if it were a 7-category day at the same average.
  function rankForRun(total, count) {
    return rankFor(count ? (total / count) * ROUNDS_PER_DAY : 0);
  }

  function shareText(opts) {
    const { label, total, rounds, url, infinite } = opts;
    const icons = rounds.map((r) => roundEmoji(r.distance));
    const rows = [];
    for (let i = 0; i < icons.length; i += 10) rows.push(icons.slice(i, i + 10).join(''));
    const best = rounds.reduce((m, r) => Math.max(m, r.distance), 0);
    const lines = [`${label} 🌊 ${formatKm(total, 1)}`].concat(rows);
    if (infinite) {
      const avg = rounds.length ? total / rounds.length : 0;
      lines.push(`${rounds.length} categories · avg ${formatKm(avg, 2)} · ${rankForRun(total, rounds.length)}`);
    } else {
      lines.push(`Deepest gap: ${formatKm(best, 2)} · ${rankFor(total)}`);
    }
    if (url) lines.push(url);
    return lines.join('\n');
  }

  return {
    ZONES, MAX_DEPTH, ROUNDS_PER_DAY, SECONDS_PER_ROUND, EPOCH, RANKS,
    normalize, fold, editDistance, compileCategory, matchAnswer, scoreRound,
    zoneOf, formatMeters, formatKm, roundEmoji, rankFor,
    dayIndexFor, dayNumber, categoriesForDay, drawCategory, mulberry32, shareText, rankForRun,
  };
});
