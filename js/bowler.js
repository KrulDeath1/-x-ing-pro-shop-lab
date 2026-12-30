/* Bowler-side logic with no DOM: ball care (maintenance due), games and spares, next-ball suggestion, event bag.
   The page (x-ing-pro-shop-lab.html) draws it; tests in js/bowler.test.mjs. */

/* ---------- A: ball care ----------
   An arsenal record keeps games since its last service in r.ball.games (the sim's cover wear reads the same number)
   and the bowler's own interval in r.dueEvery (games; no built-in default). Before an interval is set: count only. */
const int = v => { const n = Math.round(+v); return isFinite(n) && n > 0 ? n : 0; };
export function careState(r) {
  const games = int(r?.ball?.games), every = int(r?.dueEvery);
  return { games, every, due: every > 0 && games >= every, left: every ? every - games : null, last: r?.serviced || '' };
}
/** every arsenal ball of every bowler that is due, most overdue first */
export function dueList(bowlers) {
  return Object.entries(bowlers || {}).flatMap(([name, p]) => (p?.arsenal || []).map(r => ({ name, r, ...careState(r) })))
    .filter(x => x.due).sort((a, b) => (b.games - b.every) - (a.games - a.every) || a.name.localeCompare(b.name));
}
/** marks the ball serviced today: the count starts over */
export function markServiced(r, today) { r.ball.games = 0; r.serviced = today; return r; }
const firstName = n => String(n || '').trim().split(/\s+/)[0] || '';
/** "your ball is due" text, like the work board's ready message */
export function dueText({ name, ball, games, shop }) {
  const who = firstName(name);
  return `Hi${who ? ' ' + who : ''}, your ${ball || 'ball'} has about ${games} games on it since its last service, so it’s due for a resurface and oil extraction${shop ? ` at ${shop}` : ''}. It brings back the reaction you bought it for. Reply to book it in. Thanks!`;
}

/* ---------- B: fit history ----------
   An entry is made only by "Save as new fit" with a reason: p.fitHistory = [{ date, reason, fit }], oldest first. */
/** what changed between two saved fits: [{ id, from, to }] for the given field ids */
export function fitChanges(prev, next, ids) {
  return ids.filter(id => String(prev?.[id] ?? '') !== String(next?.[id] ?? '')).map(id => ({ id, from: prev?.[id] ?? '', to: next?.[id] ?? '' }));
}
export function addFit(p, { date, reason, fit }) { p.fitHistory = [...(p.fitHistory || []), { date, reason: String(reason).trim(), fit: { ...fit } }]; return p.fitHistory; }

/* ---------- E: next-ball suggestion ----------
   A ball's strength on one scale, by what decides the ball path: cover chemistry >> RG >> surface, and
   nothing for differential: flare changes the drilling, not which ball to pick. gritMult = the page's GRIT multiplier for the ball's surface (2000 = 1).
   ball.cs = cover step: how many oil levels the maker rates the ball above (+) or below (-) what its core and surface
   explain (see js/oil-level.js; 0 = none or unrated), up to +-2: half a cover type per 2 levels. */
const COVER_TIER = { solid: 3, hybrid: 2.4, pearl: 1.8, urethane: 0.8, plastic: 0 };
export function strength(ball, gritMult = 1) {
  return (COVER_TIER[ball.cover] ?? 2) + Math.max(-2, Math.min(2, +ball.cs || 0)) * 0.15 + (2.56 - (+ball.rg || 2.52)) * 10 + (gritMult - 1) * 2.5;
}
// weakest reactive (entry polished pearl, high RG) to strongest (flagship sanded solid, low RG)
export const STRENGTH_RANGE = [0.7, 4.7];
/** the middle of the biggest gap the bag leaves on the strength scale (ends of the range count as edges) */
export function gapTarget(bag) {
  const xs = [...bag].filter(isFinite).sort((a, b) => a - b), [lo, hi] = STRENGTH_RANGE;
  if (!xs.length) return { at: (lo + hi) / 2, below: null, above: null };
  const edges = [{ v: lo, b: null }, ...xs.map(v => ({ v, b: v })), { v: hi, b: null }];
  let best = null;
  for (let i = 1; i < edges.length; i++) {
    const a = edges[i - 1], b = edges[i];
    // an end gap counts double: the ball goes at the edge, not halfway to it
    const size = (b.v - a.v) * (a.b == null || b.b == null ? 2 : 1);
    if (!best || size > best.size) best = { size, at: a.b == null ? Math.min(b.v - 0.6, (a.v + b.v) / 2) : b.b == null ? Math.max(a.v + 0.6, (a.v + b.v) / 2) : (a.v + b.v) / 2, below: a.b, above: b.b };
  }
  return { at: Math.max(lo, Math.min(hi, best.at)), below: best.below, above: best.above };
}
/** candidates [{ id, s (strength), stocked }] nearest the target first; a stocked ball wins a near tie (0.15) */
export function rankNext(cands, at, n = 8) {
  const d = c => Math.abs(c.s - at) - (c.stocked ? 0.15 : 0);
  return [...cands].sort((a, b) => d(a) - d(b)).slice(0, n);
}

/* ---------- D: games, frame by frame ----------
   A game: { id, date, pattern, calibKey, ball, ballId, color, frames: [{ balls: [standing after each ball], ball? }] }.
   Each ball stores the pins still standing after it, so first-ball leaves and missed spares stay readable.
   A ball starts on a fresh rack when it's the frame's first or the pins before it were all down (10th frame). */
export const ALL_PINS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const before = (fr, k) => k === 0 || !fr.balls[k - 1].length ? ALL_PINS : fr.balls[k - 1];
export const pinsDown = (fr, k) => before(fr, k).length - fr.balls[k].length;
export function frameDone(fr, i) {
  const b = fr.balls, n = b.length;
  if (i < 9) return n === 2 || (n === 1 && !b[0].length);
  return n === 3 || (n === 2 && b[0].length > 0 && b[1].length > 0);
}
/** where the next ball goes: { frame, ball, standing } or null when the game is over */
export function nextBall(frames) {
  for (let i = 0; i < 10; i++) {
    const fr = frames[i] || { balls: [] };
    if (!frameDone(fr, i)) return { frame: i, ball: fr.balls.length, standing: fr.balls.length ? before(fr, fr.balls.length) : ALL_PINS };
  }
  return null;
}
/** adds one ball (pins still standing after it); returns false if those pins weren't standing */
export function addBall(frames, standing) {
  const nb = nextBall(frames); if (!nb) return false;
  const st = [...new Set(standing.map(Number))].sort((a, b) => a - b);
  if (!st.every(p => nb.standing.includes(p))) return false;
  if (!frames[nb.frame]) frames[nb.frame] = { balls: [] };
  frames[nb.frame].balls.push(st);
  return true;
}
export function undoBall(frames) {
  while (frames.length) {
    const fr = frames.at(-1);
    if (fr.balls.length) { fr.balls.pop(); if (!fr.balls.length) frames.pop(); return true; }
    frames.pop();
  }
  return false;
}
/** running total per frame (null until its bonus balls are thrown) */
export function scoreFrames(frames) {
  const rolls = [], start = [];
  frames.forEach(fr => { start.push(rolls.length); fr.balls.forEach((_, k) => rolls.push(pinsDown(fr, k))); });
  const out = []; let tot = 0;
  for (let i = 0; i < 10; i++) {
    const fr = frames[i]; let s = null;
    if (fr && frameDone(fr, i) && (i === 0 || out[i - 1] != null)) {
      const r = start[i];
      if (i === 9) s = fr.balls.reduce((a, _, k) => a + pinsDown(fr, k), 0);
      else if (!fr.balls[0].length) s = rolls[r + 1] != null && rolls[r + 2] != null ? 10 + rolls[r + 1] + rolls[r + 2] : null;
      else if (!fr.balls[1].length) s = rolls[r + 2] != null ? 10 + rolls[r + 2] : null;
      else s = rolls[r] + rolls[r + 1];
    }
    if (s != null) tot += s;
    out.push(s == null ? null : tot);
  }
  return out;
}
export const gameScore = frames => scoreFrames(frames).filter(v => v != null).at(-1) ?? 0;
/** score-sheet marks for each ball: X, /, - or the count */
export function marks(fr) {
  return fr.balls.map((st, k) => {
    const fresh = before(fr, k) === ALL_PINS, n = pinsDown(fr, k);
    return !st.length ? (fresh ? 'X' : '/') : n ? String(n) : '-';
  });
}
const leaveKey = pins => pins.join('-');
const ballsOf = game => game.frames.flatMap(fr => fr.balls.map((st, k) => ({ st, bf: before(fr, k), ball: fr.ball })));
/** every spare try (a ball thrown at a leave): { leave, made, standing } */
export const spareTries = game => ballsOf(game).filter(x => x.bf !== ALL_PINS).map(x => ({ leave: leaveKey(x.bf), made: !x.st.length, standing: x.st }));
/** first-ball results on every fresh rack: { leave } ('' = strike) */
export const firstBalls = game => ballsOf(game).filter(x => x.bf === ALL_PINS).map(x => ({ leave: leaveKey(x.st), ball: x.ball }));
/** totals over finished games: strike %, spare % overall and by leave, average, best ball per pattern */
export function gameStats(games) {
  const done = games.filter(g => !nextBall(g.frames));
  const fb = done.flatMap(firstBalls), tries = done.flatMap(spareTries);
  const byLeave = new Map();
  for (const t of tries) { const e = byLeave.get(t.leave) || { leave: t.leave, tries: 0, made: 0 }; e.tries++; e.made += t.made ? 1 : 0; byLeave.set(t.leave, e); }
  const byBall = new Map();
  for (const g of done) { const k = `${g.pattern}|${g.ball}`, e = byBall.get(k) || { pattern: g.pattern, ball: g.ball, games: 0, pins: 0 }; e.games++; e.pins += gameScore(g.frames); byBall.set(k, e); }
  const best = new Map();
  for (const e of byBall.values()) { e.avg = e.pins / e.games; const b = best.get(e.pattern); if (!b || e.avg > b.avg) best.set(e.pattern, e); }
  return {
    games: done.length, avg: done.length ? done.reduce((a, g) => a + gameScore(g.frames), 0) / done.length : 0,
    strikes: fb.filter(x => !x.leave).length, firstBalls: fb.length, spares: tries.filter(t => t.made).length, spareTries: tries.length,
    byLeave: [...byLeave.values()].sort((a, b) => b.tries - a.tries), byBall: [...byBall.values()], best: [...best.values()]
  };
}
/* ---------- F: event prep ----------
   rows: the bowler's balls [{ id, s (strength), spare, fresh: { pat: expected strike % }, trans: { pat: % } }].
   Per pattern: start ball = best on the fresh pattern, then the best once the lanes break down, then the next weaker
   ball for later in the block. The bag keeps those first, then the spare ball, then fills the strength range. */
export function eventBag(rows, pats, size = 6) {
  const balls = rows.filter(r => !r.spare), byId = id => rows.find(r => r.id === id);
  const best = (c, k) => balls.reduce((a, r) => (r[c]?.[k] ?? -1) > (a ? a[c]?.[k] ?? -1 : -1) ? r : a, null);
  const plan = pats.map(k => {
    const start = best('fresh', k), later = best('trans', k);
    const last = later ? balls.filter(r => r.s < later.s - 0.1).sort((a, b) => b.s - a.s)[0] || null : null;
    return { pat: k, start: start?.id ?? null, later: later?.id ?? null, last: last?.id ?? null };
  });
  const order = [...plan.map(p => p.start), ...plan.map(p => p.later), rows.find(r => r.spare)?.id, ...plan.map(p => p.last)].filter(Boolean);
  const bag = [...new Set(order)].slice(0, Math.max(1, size));
  while (bag.length < size) {   // fill the gaps: the ball farthest (in strength) from everything already in the bag
    const left = balls.filter(r => !bag.includes(r.id)); if (!left.length) break;
    const far = r => Math.min(...bag.map(id => byId(id)).filter(b => !b.spare).map(b => Math.abs(b.s - r.s)), 99);
    bag.push(left.sort((a, b) => far(b) - far(a))[0].id);
  }
  return { bag, plan };
}

/** first-ball leaves that came up in at least `min` of the last `n` finished games (newest last in `games`) */
export function leaveTrends(games, n = 5, min = 3) {
  const recent = games.filter(g => !nextBall(g.frames)).slice(-n), seen = new Map();
  for (const g of recent) for (const lv of new Set(firstBalls(g).map(x => x.leave).filter(Boolean))) seen.set(lv, (seen.get(lv) || 0) + 1);
  return [...seen.entries()].filter(([, c]) => c >= min).sort((a, b) => b[1] - a[1]).map(([leave, count]) => ({ leave, count, of: recent.length }));
}

/* Ghost lines: tick or untick one ball id. Order is kept (it picks each line's color); a tick past max is refused. */
export function toggleTick(ticks, id, on, max = 4) {
  if (on) return ticks.includes(id) || ticks.length >= max ? ticks : [...ticks, id];
  return ticks.filter(x => x !== id);
}

/* ---------- arsenal: edit a ball in place ----------
   fresh = a new record from the current setup; the old record keeps who it is and its life on the ball: id, drilled date,
   driller, serial, notes, care (games since service, interval, last service) and measured flare. */
export function updateRecord(old, fresh, today) {
  return { ...fresh, id: old.id, date: old.date, driller: old.driller, serial: old.serial, notes: old.notes,
    dueEvery: old.dueEvery, serviced: old.serviced, flare: old.flare, updated: today,
    ball: { ...fresh.ball, games: old.ball?.games ?? fresh.ball?.games } };
}
/** saves a measured track flare (inches, from an oil ring photo) on an arsenal record; newest first, at most 10 kept */
export function addFlare(r, inches, today) {
  r.flare = [{ in: Math.round(inches * 100) / 100, date: today }, ...(r.flare || [])].slice(0, 10);
  return r;
}

/* Boards hooked per foot after the hook starts (total swing over the feet left to the pins). null when it can't be
   measured: with under 5 ft left, a small change in hook start swings the number. */
export const backEnd = (swing, hookStart) => Number.isFinite(swing) && Number.isFinite(hookStart) && hookStart <= 55 ? swing / (60 - hookStart) : null;
