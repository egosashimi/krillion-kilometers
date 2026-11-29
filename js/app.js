/* Trench — UI. Depends on engine.js and data-*.js. */
(function () {
  'use strict';

  const E = window.TrenchEngine;
  const CATS = (window.TRENCH_CATEGORIES || []).map(E.compileCategory);
  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ZONE_COLORS = ['#55cde3', '#1f86b8', '#0e5188', '#0a3567', '#0a1d45'];

  const $ = (sel, el) => (el || document).querySelector(sel);
  const screen = $('#screen');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* -------------------------------------------------------------- storage */

  const STORE_KEY = 'trench:v1';
  function loadDb() {
    try {
      const d = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      return d && typeof d === 'object' ? d : {};
    } catch (e) { return {}; }
  }
  function saveDb() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch (e) { /* private mode etc. */ }
  }
  const db = loadDb();
  db.days = db.days || {};

  /* ---------------------------------------------------------------- state */

  let todayIndex = E.dayIndexFor(new Date());
  let game = null;        // { mode, day, cats: [catIndex], rounds: [{a, b}], current }
  let timer = null;
  let countdownTimer = null;

  function newDailyGame(day) {
    const saved = db.days[day];
    return {
      mode: 'daily', day,
      cats: E.categoriesForDay(day, CATS.length),
      rounds: saved && Array.isArray(saved.rounds) ? saved.rounds.slice() : [],
    };
  }

  // Infinite run: categories are drawn one at a time, forever, until you surface.
  function newInfiniteGame(fresh) {
    const saved = db.infinite;
    if (!fresh && saved && Array.isArray(saved.cats) && Array.isArray(saved.rounds) &&
        saved.cats.every((c) => c < CATS.length)) {
      return { mode: 'infinite', day: null, cats: saved.cats.slice(), rounds: saved.rounds.slice() };
    }
    db.infinite = null;
    return { mode: 'infinite', day: null, cats: [], rounds: [] };
  }

  function ensureCategory(g) {
    if (g.mode === 'infinite' && g.cats.length <= g.rounds.length) {
      g.cats.push(E.drawCategory(CATS.length, g.cats));
      persist(g);
    }
  }

  const isDaily = (g) => g && g.mode === 'daily';
  const isFinished = (g) => isDaily(g) && g.rounds.length >= g.cats.length;
  // Where the round clock is saved, so reloading doesn't reset it.
  function clockRecord(g) {
    if (isDaily(g)) return db.days[g.day] || (db.days[g.day] = { rounds: [], total: 0, done: false });
    return db.infinite || (db.infinite = { cats: g.cats, rounds: g.rounds, total: 0 });
  }

  function evaluate(g) {
    return g.rounds.map((r, i) => {
      const cat = CATS[g.cats[i]];
      return Object.assign({ cat }, E.scoreRound(cat, r.a, r.b));
    });
  }
  const totalOf = (results) => results.reduce((s, r) => s + r.distance, 0);
  const bestPossible = (g) => g.cats.reduce((s, ci) => {
    const e = CATS[ci].entries; return s + (e[e.length - 1].depth - e[0].depth);
  }, 0);

  function persist(g) {
    const results = evaluate(g);
    if (g.mode === 'infinite') {
      db.infinite = { started: db.infinite && db.infinite.started, cats: g.cats, rounds: g.rounds, total: totalOf(results) };
      saveDb();
      return;
    }
    db.days[g.day] = {
      started: db.days[g.day] && db.days[g.day].started,
      rounds: g.rounds,
      total: totalOf(results),
      done: g.rounds.length >= g.cats.length,
    };
    saveDb();
  }

  /* ------------------------------------------------------------ the ocean */

  function setDepth(frac) {
    document.documentElement.style.setProperty('--d', Math.max(0, Math.min(1, frac)).toFixed(3));
    ocean.target = frac;
  }

  const ocean = (function () {
    const canvas = $('#ocean');
    const ctx = canvas.getContext('2d');
    const state = { target: 0, depth: 0 };
    let w = 0, h = 0, dpr = 1, parts = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(140, (w * h) / 9000));
      parts = Array.from({ length: n }, () => spawn(true));
    }

    function spawn(anywhere) {
      const kind = Math.random();
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 10,
        r: 0.6 + Math.random() * 2.2,
        vy: 0.08 + Math.random() * 0.35,
        sway: Math.random() * Math.PI * 2,
        kind: kind < 0.55 ? 'snow' : kind < 0.8 ? 'bubble' : 'bio',
        hue: Math.random() < 0.5 ? 175 : 275,
        phase: Math.random() * Math.PI * 2,
      };
    }

    function frame(t) {
      state.depth += (state.target - state.depth) * 0.02;
      const d = state.depth;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.sway += 0.01;
        const dx = Math.sin(p.sway) * 0.25;
        if (p.kind === 'bubble') {
          const a = Math.max(0, 0.5 - d * 1.2);
          if (a > 0.01) {
            p.y -= p.vy * 2.2; p.x += dx;
            ctx.strokeStyle = `rgba(220,250,255,${a})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 1.8, 0, Math.PI * 2); ctx.stroke();
          } else { p.y -= p.vy; }
        } else if (p.kind === 'bio') {
          p.y -= p.vy * 0.4; p.x += dx * 0.6;
          const a = Math.max(0, (d - 0.35) * 1.6) * (0.35 + 0.65 * Math.max(0, Math.sin(t / 900 + p.phase)));
          if (a > 0.01) {
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 7);
            g.addColorStop(0, `hsla(${p.hue},100%,75%,${Math.min(1, a)})`);
            g.addColorStop(1, `hsla(${p.hue},100%,60%,0)`);
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 7, 0, Math.PI * 2); ctx.fill();
          }
        } else {
          // marine snow drifts down
          p.y += p.vy * 0.5; p.x += dx;
          ctx.fillStyle = `rgba(230,245,255,${0.18 + d * 0.3})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.7, 0, Math.PI * 2); ctx.fill();
        }
        if (p.y < -20) Object.assign(p, spawn(false));
        if (p.y > h + 20) { Object.assign(p, spawn(true)); p.y = -10; }
      }
      if (!REDUCED) requestAnimationFrame(frame);
    }

    window.addEventListener('resize', resize);
    resize();
    if (REDUCED) { state.depth = 0.5; frame(0); } else requestAnimationFrame(frame);
    return state;
  })();

  /* --------------------------------------------------------------- charts */

  const yOf = (depth, top, height) => top + height * Math.sqrt(Math.max(0, depth) / E.MAX_DEPTH);

  function zoneBands(x, top, height, width) {
    return E.ZONES.map((z, i) => {
      const y1 = yOf(z.top, top, height), y2 = yOf(z.bottom, top, height);
      return `<rect x="${x}" y="${y1.toFixed(1)}" width="${width}" height="${(y2 - y1).toFixed(1)}" fill="${ZONE_COLORS[i]}" />`;
    }).join('');
  }

  // Vertical trench with the two answers dropped to their depths.
  function revealChart(res) {
    const W = 340, top = 14, H = 300, bandX = 46, bandW = W - bandX;
    const y = (d) => yOf(d, top, H);
    const ticks = E.ZONES.map((z) => z.top).concat([E.MAX_DEPTH]).map((d) =>
      `<text class="tick" x="${bandX - 8}" y="${(y(d) + 3).toFixed(1)}" text-anchor="end">${d === 0 ? '0 m' : E.formatMeters(d).replace('.00', '')}</text>`
    ).join('');
    const zlabels = E.ZONES.map((z) => {
      const y1 = y(z.top), y2 = y(z.bottom);
      return y2 - y1 > 22 ? `<text class="zlabel" x="${W - 10}" y="${(y1 + 15).toFixed(1)}" text-anchor="end">${z.key.toUpperCase()}</text>` : '';
    }).join('');

    const pts = [];
    if (res.shallow.match) pts.push({ d: res.shallow.match.entry.depth, name: res.shallow.match.entry.name, color: 'var(--sun)', glyph: '☀️' });
    if (res.deep.match && res.reason !== 'same') pts.push({ d: res.deep.match.entry.depth, name: res.deep.match.entry.name, color: 'var(--deep)', glyph: '🦑' });

    // keep labels from overlapping
    const sorted = pts.slice().sort((a, b) => a.d - b.d);
    sorted.forEach((p, i) => {
      p.ly = y(p.d);
      if (i > 0 && p.ly - sorted[i - 1].ly < 34) p.ly = sorted[i - 1].ly + 34;
    });

    const mx = 92;
    const markers = pts.map((p, i) => {
      const ty = y(p.d);
      return `<g class="marker" data-y="${ty.toFixed(1)}" style="transform: translateY(${REDUCED ? ty.toFixed(1) : '0'}px)">
        <circle cx="${mx}" cy="0" r="12" fill="${p.color}" opacity=".22"><animate attributeName="r" values="9;15;9" dur="2.4s" repeatCount="indefinite" /></circle>
        <circle cx="${mx}" cy="0" r="6.5" fill="${p.color}" stroke="#021020" stroke-width="2" />
        <line x1="${mx + 9}" y1="0" x2="${mx + 22}" y2="${(p.ly - ty).toFixed(1)}" stroke="${p.color}" stroke-width="1.2" opacity=".7" />
        <text class="mlabel" x="${mx + 26}" y="${(p.ly - ty - 1).toFixed(1)}">${esc(truncate(p.name, 22))}</text>
        <text class="msub" x="${mx + 26}" y="${(p.ly - ty + 13).toFixed(1)}">${E.formatMeters(p.d)} · ${E.zoneOf(p.d).name}</text>
      </g>`;
    }).join('');

    let measure = '';
    if (pts.length === 2) {
      const y1 = y(Math.min(pts[0].d, pts[1].d)), y2 = y(Math.max(pts[0].d, pts[1].d));
      measure = `<line class="measure" x1="${mx}" y1="${y1}" x2="${mx}" y2="${y2}" stroke="var(--glow)" stroke-width="2" opacity="0" >
        <animate attributeName="opacity" from="0" to=".9" begin="${REDUCED ? 0 : 1.3}s" dur=".4s" fill="freeze" /></line>`;
    }

    return `<svg viewBox="0 0 ${W} ${top + H + 8}" role="img" aria-label="Depth chart of your two answers">
      <defs><linearGradient id="sheen" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <g>${zoneBands(bandX, top, H, bandW)}<rect x="${bandX}" y="${top}" width="${bandW}" height="${H}" fill="url(#sheen)"/></g>
      ${zlabels}${ticks}${measure}${markers}
    </svg>`;
  }

  // Seven capsules: each round's shallow → deep span.
  function profileChart(results) {
    const W = Math.max(340, results.length * 22), top = 12, H = 190, left = 8, colW = (W - left * 2) / results.length;
    const stroke = Math.min(12, colW * 0.45), showLabels = colW >= 30;
    const y = (d) => yOf(d, top, H);
    const cols = results.map((r, i) => {
      const cx = left + colW * (i + 0.5);
      const label = showLabels ? `<text class="tick" x="${cx}" y="${top + H + 16}" text-anchor="middle">${r.distance ? (r.distance / 1000).toFixed(1) : '0'}</text>` : '';
      if (r.reason !== 'ok') {
        return `<text x="${cx}" y="${top + 18}" text-anchor="middle" font-size="16">⚓</text>${label}`;
      }
      const a = r.shallow.match.entry.depth, b = r.deep.match.entry.depth;
      const y1 = y(Math.min(a, b)), y2 = y(Math.max(a, b));
      return `<line x1="${cx}" x2="${cx}" y1="${y1}" y2="${y2}" stroke="url(#cap)" stroke-width="${stroke}" stroke-linecap="round" />
        <circle cx="${cx}" cy="${y(a)}" r="${stroke * 0.38}" fill="var(--sun)" /><circle cx="${cx}" cy="${y(b)}" r="${stroke * 0.38}" fill="var(--deep)" />${label}`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${top + H + 24}" ${W > 340 ? `style="width:${W}px"` : ''} role="img" aria-label="Dive profile for each round">
      <defs><linearGradient id="cap" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${top}" y2="${top + H}"><stop offset="0" stop-color="#ffe7a3"/><stop offset=".5" stop-color="#5ef2e6"/><stop offset="1" stop-color="#c38bff"/></linearGradient></defs>
      ${zoneBands(0, top, H, W)}
      ${cols}
    </svg>`;
  }

  const truncate = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

  /* -------------------------------------------------------------- screens */

  function headerLabel() {
    const label = $('#dayLabel');
    if (game && game.mode === 'infinite') label.textContent = 'Infinite dive ∞';
    else label.textContent = `Dive #${E.dayNumber(todayIndex)} · ${new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;
  }

  function stopTimers() {
    if (timer) { clearInterval(timer.id); timer = null; }
    if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
  }

  function renderHome() {
    stopTimers();
    game = null;
    headerLabel();
    setDepth(0.01);
    const saved = db.days[todayIndex];
    const daily = newDailyGame(todayIndex);
    const progress = saved ? (saved.rounds || []).length : 0;
    const done = saved && saved.done;

    let cta;
    if (done) {
      cta = `<div class="done-banner">
          <div class="kicker">Today's dive is logged</div>
          <div class="big">${E.formatKm(saved.total, 1)}</div>
          <p>${E.rankFor(saved.total)}</p>
          <div class="btn-row">
            <button class="btn ghost" data-act="results">See today's results</button>
          </div>
        </div>`;
    } else {
      cta = `<div class="today-meta"><span>Dive #${E.dayNumber(todayIndex)}</span><span class="pill">${daily.cats.length} categories</span></div>
        <div class="btn-row">
          <button class="btn" data-act="daily">${progress ? `Resume dive · ${progress}/${daily.cats.length}` : "Start today's dive"} ↓</button>
        </div>`;
    }

    const run = db.infinite && db.infinite.rounds && db.infinite.rounds.length ? db.infinite : null;
    const ib = db.infiniteBest;
    const infiniteCard = `
      <div class="mode-head"><span class="mode-title">∞ Infinite dive</span>${ib ? `<span class="pill">Best ${E.formatKm(ib.total, 1)}</span>` : ''}</div>
      <p class="mode-desc">Endless categories, one after another. Keep diving as long as you like, then surface to bank your run.</p>
      <div class="btn-row">
        ${run
          ? `<button class="btn ${done ? '' : 'ghost'}" data-act="infinite">Resume run · ${run.rounds.length} deep · ${E.formatKm(run.total, 1)}</button>
             <button class="btn ghost small" data-act="new-infinite">Start a fresh run</button>`
          : `<button class="btn ${done ? '' : 'ghost'}" data-act="infinite">Start an infinite dive ∞</button>`}
      </div>`;

    screen.innerHTML = `
      <section class="hero enter">
        <div class="hero-mark">🔱</div>
        <h1>Say the <em>obvious</em>.<br>Then go <b>deep</b>.</h1>
        <p>Name one common answer and one obscure one. You score the distance between them.</p>
      </section>
      <section class="card enter" style="animation-delay:.08s">
        <ul class="steps">
          <li><span class="ico">☀️</span><span><strong>The shallows</strong>The answer everyone gives. Shallower is better.</span></li>
          <li><span class="ico">🦑</span><span><strong>The deep</strong>The answer nobody gives. Deeper is better.</span></li>
          <li><span class="ico">📏</span><span><strong>The gap is your score</strong>Up to ~11 km per category.</span></li>
        </ul>
      </section>
      <section class="card enter" style="animation-delay:.16s">
        <div class="mode-head"><span class="mode-title">📅 Daily dive</span></div>
        <p class="mode-desc">${daily.cats.length} categories, the same for everyone. One go per day.</p>
        ${cta}
      </section>
      <section class="card enter" style="animation-delay:.24s">${infiniteCard}</section>`;
  }

  function startDaily() {
    game = newDailyGame(todayIndex);
    if (game.rounds.length >= game.cats.length) return renderResults();
    renderRound();
  }

  function startInfinite(fresh) {
    if (fresh && db.infinite && db.infinite.rounds && db.infinite.rounds.length &&
        !confirm('Abandon your current run? It won’t count toward your best.')) return;
    game = newInfiniteGame(fresh);
    renderRound();
  }

  function surface() {
    if (!game || game.mode !== 'infinite' || !game.rounds.length) return renderHome();
    const results = evaluate(game);
    const total = totalOf(results), n = results.length;
    const best = db.infiniteBest || { total: 0, rounds: 0, avg: 0, runs: 0 };
    best.runs = (best.runs || 0) + 1;
    best.total = Math.max(best.total || 0, total);
    best.rounds = Math.max(best.rounds || 0, n);
    if (n >= 5) best.avg = Math.max(best.avg || 0, total / n);
    db.infiniteBest = best;
    db.infinite = null;
    saveDb();
    game.surfaced = true;
    renderResults();
  }

  function pips() {
    const results = evaluate(game);
    const done = (r) => `<span class="pip done" title="${E.formatKm(r.distance)}">${E.roundEmoji(r.distance)}</span>`;
    if (game.mode === 'infinite') {
      const total = totalOf(results), n = results.length;
      const recent = results.slice(-4).map(done).join('');
      const current = game.rounds.length < game.cats.length ? `<span class="pip now">${n + 1}</span>` : '';
      return `<div class="run-hud" aria-label="Run so far">
          <div><small>Total</small><b>${E.formatKm(total, 1)}</b></div>
          <div class="pips">${n > 4 ? '<span class="pip more">…</span>' : ''}${recent}${current}</div>
          <div><small>Average</small><b>${n ? E.formatKm(total / n, 1) : '—'}</b></div>
        </div>`;
    }
    return `<div class="pips" aria-label="Progress">${game.cats.map((_, i) => {
      if (i < results.length) return done(results[i]);
      return `<span class="pip ${i === game.rounds.length ? 'now' : ''}">${i + 1}</span>`;
    }).join('')}</div>`;
  }

  function depthFor(roundsDone) {
    if (game.mode === 'infinite') return Math.min(0.88, 0.06 + roundsDone * 0.045);
    return 0.06 + (roundsDone / game.cats.length) * 0.72;
  }

  function renderRound() {
    stopTimers();
    headerLabel();
    ensureCategory(game);
    const i = game.rounds.length;
    const cat = CATS[game.cats[i]];
    setDepth(depthFor(i));
    const secs = E.SECONDS_PER_ROUND;
    const C = 2 * Math.PI * 22;

    screen.innerHTML = `
      ${pips()}
      <section class="card enter" id="roundCard">
        <div class="round-head">
          <span class="kicker">${isDaily(game) ? `Category ${i + 1} of ${game.cats.length}` : `Category ${i + 1} · no end in sight`}</span>
          <div class="timer" id="timer" role="timer" aria-label="Seconds left">
            <svg viewBox="0 0 52 52" width="52" height="52"><circle class="track" cx="26" cy="26" r="22" fill="none" stroke-width="4"/>
            <circle class="bar" cx="26" cy="26" r="22" fill="none" stroke-width="4" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg>
            <span>${secs}</span>
          </div>
        </div>
        <div class="prompt"><span class="emo">${cat.emoji}</span><h2>${esc(cat.prompt)}</h2></div>
        <form id="roundForm" autocomplete="off">
          <label class="field sun">
            <span class="lab"><b>The shallows</b><small>what everyone says</small></span>
            <span class="glyph">☀️</span>
            <input id="inA" name="a" type="text" maxlength="60" enterkeyhint="next" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Something obvious…">
          </label>
          <label class="field deep">
            <span class="lab"><b>The deep</b><small>what nobody says</small></span>
            <span class="glyph">🦑</span>
            <input id="inB" name="b" type="text" maxlength="60" enterkeyhint="go" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Something obscure…">
          </label>
          <button class="btn" type="submit">Dive ↓</button>
        </form>
        <p class="hint">Enter moves to the next box · score = distance between your answers</p>
      </section>`;

    const form = $('#roundForm'), inA = $('#inA'), inB = $('#inB');
    inA.focus({ preventScroll: true });
    inA.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); inB.focus(); }
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!inA.value.trim() && !inB.value.trim()) { $('#roundCard').classList.remove('shake'); void form.offsetWidth; $('#roundCard').classList.add('shake'); inA.focus(); return; }
      if (!inA.value.trim()) { inA.focus(); return; }
      if (!inB.value.trim()) { inB.focus(); return; }
      submitRound(inA.value, inB.value);
    });

    // countdown — the clock keeps running across reloads and trips home
    let end = Date.now() + secs * 1000;
    const rec = clockRecord(game);
    if (rec.started && rec.started.i === i && rec.started.at <= Date.now()) end = rec.started.at + secs * 1000;
    else { rec.started = { i, at: Date.now() }; saveDb(); }
    const ring = $('#timer .bar'), num = $('#timer span'), box = $('#timer');
    const tick = () => {
      const left = Math.max(0, end - Date.now());
      const s = Math.ceil(left / 1000);
      num.textContent = s;
      ring.style.strokeDashoffset = String(C * (1 - left / (secs * 1000)));
      box.classList.toggle('low', s <= 10);
      if (left <= 0) submitRound(inA.value, inB.value, true);
    };
    timer = { id: setInterval(tick, 100) };
    tick();
  }

  function submitRound(a, b, timedOut) {
    stopTimers();
    game.rounds.push({ a: String(a || '').slice(0, 60), b: String(b || '').slice(0, 60) });
    persist(game);
    renderReveal(timedOut);
  }

  const REASONS = {
    'invalid-both': 'Neither answer is on our charts.',
    'invalid-shallow': 'Your shallow answer isn’t on our charts.',
    'invalid-deep': 'Your deep answer isn’t on our charts.',
    same: 'Same thing twice — no distance to measure.',
  };

  function verdictFor(res) {
    if (!res.shallow.input && !res.deep.input) return 'Nothing locked in.';
    if (res.reason !== 'ok') return REASONS[res.reason];
    const d = res.distance;
    let v;
    if (d < 500) v = 'Barely got your feet wet.';
    else if (d < 2000) v = 'A respectable plunge.';
    else if (d < 4000) v = 'Into the midnight dark.';
    else if (d < 6000) v = 'Now that’s a dive.';
    else if (d < 8000) v = 'Abyssal. The fish down here have never seen light.';
    else v = 'Trench-floor territory. Legendary.';
    if (res.flipped) v += ' (Your “deep” answer was the shallow one, but distance is distance.)';
    return v;
  }

  function answerRow(side, res) {
    const isA = side === 'shallow';
    const slot = res[side];
    const glyph = isA ? '☀️' : '🦑';
    if (!slot.input) return `<div class="ans bad"><span class="g">${glyph}</span><span class="t"><b>—</b><small>No answer</small></span><span class="dep"></span></div>`;
    if (!slot.match) return `<div class="ans bad"><span class="g">${glyph}</span><span class="t"><b>${esc(slot.input)}</b><small>Not on our charts</small></span><span class="dep">✕</span></div>`;
    const e = slot.match.entry;
    const typed = slot.match.how === 'fuzzy' || slot.match.how === 'plural' ? ` · you typed “${esc(truncate(slot.input, 24))}”` : '';
    return `<div class="ans"><span class="g">${glyph}</span><span class="t"><b>${esc(e.name)}</b><small>${E.zoneOf(e.depth).name}${typed}</small></span><span class="dep">${E.formatMeters(e.depth)}</span></div>`;
  }

  function lurkers(cat, res) {
    const used = new Set([res.shallow.match && res.shallow.match.entry, res.deep.match && res.deep.match.entry]);
    const deep = cat.entries.filter((e) => e.zone >= 3 && !used.has(e));
    const picks = [];
    const rand = E.mulberry32((game.day || 0) * 131 + game.rounds.length * 7 + cat.entries.length);
    while (picks.length < 3 && deep.length) picks.push(deep.splice(Math.floor(rand() * deep.length), 1)[0].name);
    const top = cat.entries[0].name;
    return `<p class="lurk">Shallowest on the chart: <b>${esc(top)}</b><br>Also down in the dark: <b>${picks.map(esc).join('</b>, <b>')}</b></p>`;
  }

  function renderReveal(timedOut) {
    const results = evaluate(game);
    const res = results[results.length - 1];
    const cat = res.cat;
    const isLast = isFinished(game);
    setDepth(depthFor(game.rounds.length));
    const buttons = game.mode === 'infinite'
      ? `<div class="btn-row"><button class="btn" data-act="next" id="nextBtn">Keep diving ↓</button>
           <button class="btn ghost" data-act="surface">Surface &amp; bank this run</button></div>`
      : `<button class="btn" data-act="${isLast ? 'results' : 'next'}" id="nextBtn">${isLast ? 'Surface & see results' : 'Next category ↓'}</button>`;

    screen.innerHTML = `
      ${pips()}
      <section class="card enter">
        <div class="round-head"><span class="kicker">${cat.emoji} ${esc(cat.prompt)}</span></div>
        <div class="chart-wrap">${revealChart(res)}</div>
        <div class="reveal-score ${res.distance ? '' : 'zero'}">
          <div class="num" id="gapNum">0.00<small>km</small></div>
          <div class="verdict">${timedOut ? '⏱ Time’s up! ' : ''}${esc(verdictFor(res))}</div>
        </div>
        <div class="answers">${answerRow('shallow', res)}${answerRow('deep', res)}</div>
        ${lurkers(cat, res)}
        ${buttons}
      </section>`;

    // drop the markers
    requestAnimationFrame(() => requestAnimationFrame(() => {
      screen.querySelectorAll('.marker').forEach((m) => { m.style.transform = `translateY(${m.dataset.y}px)`; });
    }));
    countUp($('#gapNum'), res.distance, (v) => `${(v / 1000).toFixed(2)}<small>km</small>`, REDUCED ? 0 : 1500, REDUCED ? 0 : 200);
    $('#nextBtn').focus({ preventScroll: true });
  }

  function countUp(el, target, fmt, dur, delay) {
    if (!el) return;
    if (!dur) { el.innerHTML = fmt(target); return; }
    const t0 = performance.now() + (delay || 0);
    const step = (t) => {
      const k = Math.max(0, Math.min(1, (t - t0) / dur));
      const eased = 1 - Math.pow(1 - k, 3);
      el.innerHTML = fmt(target * eased);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function shareLabel() {
    return game.mode === 'daily' ? `Trench #${E.dayNumber(game.day)}` : 'Trench ∞';
  }

  function renderResults() {
    stopTimers();
    if (!game) game = newDailyGame(todayIndex);
    headerLabel();
    setDepth(0.95);
    const results = evaluate(game);
    const total = totalOf(results);
    const daily = isDaily(game);
    const n = results.length;
    const ib = db.infiniteBest || {};
    const subline = daily
      ? `The widest gap possible today was ${E.formatKm(bestPossible(game), 1)}`
      : `${n} ${n === 1 ? 'category' : 'categories'} · average gap ${E.formatKm(n ? total / n : 0, 2)}` +
        (total >= ib.total && ib.runs > 1 ? '<br><b class="pb">New deepest run!</b>' : '') +
        (ib.total ? `<br>Deepest run: ${E.formatKm(ib.total, 1)} · Longest: ${ib.rounds} categories` : '');

    const recap = results.map((r) => {
      const a = r.shallow.match ? esc(r.shallow.match.entry.name) : `<span class="x">${esc(r.shallow.input || '—')}</span>`;
      const b = r.deep.match ? esc(r.deep.match.entry.name) : `<span class="x">${esc(r.deep.input || '—')}</span>`;
      return `<li><span class="e">${E.roundEmoji(r.distance)}</span>
        <span class="p"><small>${r.cat.emoji} ${esc(r.cat.prompt)}</small><span>${a} → ${b}</span></span>
        <span class="k">${(r.distance / 1000).toFixed(2)}</span></li>`;
    }).join('');

    screen.innerHTML = `
      <section class="card enter">
        <div class="result-hero">
          <span class="kicker">${daily ? `Dive #${E.dayNumber(game.day)} complete` : 'Infinite dive · surfaced'}</span>
          <div class="total" id="totalNum">0.0<small>km</small></div>
          <div class="rank">${daily ? E.rankFor(total) : E.rankForRun(total, n)}</div>
          <div class="best">${subline}</div>
        </div>
        <div class="emoji-row" aria-hidden="true">${results.map((r) => E.roundEmoji(r.distance)).join('')}</div>
        <div class="chart-wrap chart-scroll">${profileChart(results)}</div>
        <div class="btn-row">
          <button class="btn" data-act="share">Share results</button>
          ${daily ? '<button class="btn ghost" data-act="infinite">Infinite dive ∞</button>' : '<button class="btn ghost" data-act="new-infinite">Dive again ∞</button><button class="btn ghost" data-act="home">Back to the surface</button>'}
        </div>
      </section>
      <section class="card enter" style="animation-delay:.1s">
        <h3 class="section-title">Your dive log</h3>
        <ul class="recap">${recap}</ul>
      </section>
      ${game.mode === 'daily' ? `<section class="card enter countdown" style="animation-delay:.2s">Next dive in<b id="countdown">--:--:--</b></section>` : ''}`;

    countUp($('#totalNum'), total, (v) => `${(v / 1000).toFixed(1)}<small>km</small>`, REDUCED ? 0 : 1800, 150);
    if (game.mode === 'daily') startCountdown();
  }

  function startCountdown() {
    const el = $('#countdown');
    const tick = () => {
      const now = new Date();
      const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      const s = Math.max(0, Math.floor((next - now) / 1000));
      const pad = (n) => String(n).padStart(2, '0');
      if (el) el.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
      if (E.dayIndexFor(now) !== todayIndex) { todayIndex = E.dayIndexFor(now); renderHome(); }
    };
    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  /* ---------------------------------------------------------------- share */

  async function share() {
    const results = evaluate(game);
    const url = /^https?:/.test(location.protocol) ? location.origin + location.pathname : '';
    const text = E.shareText({ label: shareLabel(), total: totalOf(results), rounds: results, url, infinite: game.mode === 'infinite' });
    if (navigator.share && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
      try { await navigator.share({ text }); return; } catch (e) { /* fall through to copy */ }
    }
    try {
      await navigator.clipboard.writeText(text);
      toast('Copied to clipboard 🌊');
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Copied to clipboard 🌊'); } catch (err) { toast('Couldn’t copy — sorry!'); }
      ta.remove();
    }
  }

  let toastT = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------------------------------------------------------------- stats */

  function computeStats() {
    const days = Object.keys(db.days).map(Number).filter((d) => db.days[d] && db.days[d].done).sort((a, b) => a - b);
    const totals = days.map((d) => db.days[d].total || 0);
    let streak = 0, maxStreak = 0, run = 0, prev = null;
    for (const d of days) { run = prev !== null && d === prev + 1 ? run + 1 : 1; maxStreak = Math.max(maxStreak, run); prev = d; }
    if (days.length && (days[days.length - 1] === todayIndex || days[days.length - 1] === todayIndex - 1)) streak = run;
    return {
      played: days.length,
      best: totals.length ? Math.max(...totals) : 0,
      avg: totals.length ? totals.reduce((a, b) => a + b, 0) / totals.length : 0,
      streak, maxStreak,
    };
  }

  function renderStats() {
    const s = computeStats();
    const ib = db.infiniteBest || {};
    const bars = [];
    const maxVal = 77000;
    for (let d = todayIndex - 6; d <= todayIndex; d++) {
      const rec = db.days[d];
      const v = rec && rec.done ? rec.total : 0;
      const label = d === todayIndex ? 'today' : `#${E.dayNumber(d)}`;
      bars.push(`<div class="${v ? '' : 'empty'}"><span>${v ? (v / 1000).toFixed(0) : ''}</span><i style="height:${Math.max(3, (v / maxVal) * 80)}px"></i>${d >= 0 ? label : ''}</div>`);
    }
    $('#statsBody').innerHTML = `
      <div class="stat-grid">
        <div class="stat"><b>${s.played}</b><span>Dives logged</span></div>
        <div class="stat"><b>${s.streak}</b><span>Day streak (best ${s.maxStreak})</span></div>
        <div class="stat"><b>${(s.best / 1000).toFixed(1)}</b><span>Deepest total (km)</span></div>
        <div class="stat"><b>${(s.avg / 1000).toFixed(1)}</b><span>Average total (km)</span></div>
      </div>
      <div class="history"><h3>Last 7 daily dives</h3><div class="history-bars">${bars.join('')}</div></div>
      <h3>Infinite dives</h3>
      <div class="stat-grid">
        <div class="stat"><b>${ib.runs || 0}</b><span>Runs banked</span></div>
        <div class="stat"><b>${ib.rounds || 0}</b><span>Longest run (categories)</span></div>
        <div class="stat"><b>${((ib.total || 0) / 1000).toFixed(1)}</b><span>Deepest run (km)</span></div>
        <div class="stat"><b>${((ib.avg || 0) / 1000).toFixed(2)}</b><span>Best average (km, 5+ categories)</span></div>
      </div>
      <p class="fine">Your logbook lives in this browser only.</p>`;
  }

  function renderLegend() {
    $('#zoneLegend').innerHTML = E.ZONES.map((z, i) =>
      `<li><i style="background:${ZONE_COLORS[i]}"></i><span>${z.name}</span><span>${E.formatMeters(z.top)} – ${E.formatMeters(z.bottom)}</span></li>`
    ).join('');
    $('#secsLabel').textContent = E.SECONDS_PER_ROUND;
  }

  /* --------------------------------------------------------------- wiring */

  function openDialog(id) {
    const dlg = $(id);
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    if (act === 'daily') startDaily();
    else if (act === 'infinite') startInfinite(false);
    else if (act === 'new-infinite') startInfinite(true);
    else if (act === 'surface') surface();
    else if (act === 'next') renderRound();
    else if (act === 'results') { if (!game) game = newDailyGame(todayIndex); renderResults(); }
    else if (act === 'share') share();
    else if (act === 'home') renderHome();
    window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
  });
  $('#helpBtn').addEventListener('click', () => openDialog('#helpDialog'));
  $('#statsBtn').addEventListener('click', () => { renderStats(); openDialog('#statsDialog'); });
  $('#homeBtn').addEventListener('click', () => {
    if (timer && !confirm('Head back to the surface? The clock on this category keeps running while you’re away.')) return;
    renderHome();
  });
  document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));

  renderLegend();
  renderHome();
  try {
    if (!db.seenHelp) { db.seenHelp = true; saveDb(); setTimeout(() => openDialog('#helpDialog'), 600); }
  } catch (e) { /* ignore */ }
})();
