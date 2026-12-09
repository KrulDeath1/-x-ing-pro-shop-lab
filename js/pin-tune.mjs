// Tunes the pin-deck sim (js/pin-deck.js TUNE) to the USBC 2014 ramp study as reported in the book (ch. 10-12): strike %
// AND the leave mix for each entry board 15.5-18. Score per board = |strike gap| + half the total gap over all leaves,
// at 4 and 5 deg, 14 mph, 15 lb. eBall stays at the measured 0.70.
//   node js/pin-tune.mjs [configs=600] [runs per board and angle=100]   -> prints the best tunes
//   node js/pin-tune.mjs score '{"wedge":1}' [runs]                      -> scores one tune against TUNE
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { cpus } from 'node:os';
// PIN3D=1 tunes the 3D deck (js/pin-deck3d.js) instead
const M = process.env.PIN3D ? await import('./pin-deck3d.js') : await import('./pin-deck.js');
const simulateDeck = M.simulateDeck3d || M.simulateDeck, TUNE = M.TUNE3D || M.TUNE;

import { BOOK } from './pin-book.js';

export function score(tune, n = 100) {
  let total = 0; const rows = {};
  for (const [b, book] of Object.entries(BOOK)) {
    const lv = new Map(); let runs = 0;
    for (const entry of [4, 5]) for (let i = 0; i < n; i++, runs++) {
      const k = simulateDeck({ board: +b + (((i * 7919) % 11) / 10 - 0.5) * 0.15, entry, mph: 14, weight: 15 }, { seed: 1000 + i + 7 * entry, tune }).standing.join('-') || 'X';
      lv.set(k, (lv.get(k) || 0) + 1);
    }
    const pc = k => 100 * (lv.get(k) || 0) / runs;
    let tv = 0; for (const k of new Set([...lv.keys(), ...Object.keys(book)])) if (k !== 'X') tv += Math.abs(pc(k) - (book[k] || 0));
    const s = Math.abs(pc('X') - book.X) + tv / 2; total += s;
    rows[b] = { strike: pc('X'), score: s, top: [...lv].filter(([k]) => k !== 'X').sort((a, c) => c[1] - a[1]).slice(0, 5).map(([k]) => [k, Math.round(pc(k))]) };
  }
  return { total: total / 6, rows };
}

const RANGES = process.env.PIN3D
  ? { bMu: [0, 0.3], ePin: [0.5, 0.85], pMu: [0, 0.4], eDeck: [0, 0.6], dMu: [0.1, 0.4], eWall: [0.3, 0.9], roll: [0, 6], jitter: [0.2, 0.8] }
  : { fall: [8, 20], len: [11, 17], body: [2.4, 3.6], bodyHit: [2.4, 3.6], ePin: [0.5, 0.85], eWall: [0.5, 0.95],
    bMu: [0, 0.3], pinEff: [0.7, 1], pinMu: [0.1, 0.4], jitter: [0.2, 0.8], wedge: [0, 1] };
const pick = (base, spread) => {
  const t = { ...base };
  for (const [k, [lo, hi]] of Object.entries(RANGES)) {
    if (k === 'wedge') { if (Math.random() < spread) t.wedge = Math.random() < 0.5 ? 0 : 1; continue; }
    const v = (t[k] ?? t.body) + (Math.random() * 2 - 1) * spread * (hi - lo);
    t[k] = +Math.min(hi, Math.max(lo, v)).toFixed(3);
  }
  return t;
};

if (!isMainThread) {
  parentPort.on('message', ({ tune, n }) => parentPort.postMessage({ tune, ...score(tune, n) }));
} else if (process.argv[2] === 'score') {
  const t = { ...TUNE, ...JSON.parse(process.argv[3] || '{}') }, r = score(t, +(process.argv[4] || 300));
  console.log('score', r.total.toFixed(1), JSON.stringify(t));
  for (const [b, x] of Object.entries(r.rows)) console.log(b.padEnd(4), 'strike', x.strike.toFixed(0).padStart(3), '(book', BOOK[b].X + ')', x.top.map(l => l.join(' ')).join(', '));
} else {
  const CONFIGS = +(process.argv[2] || 600), N = +(process.argv[3] || 100), W = Math.max(1, cpus().length - 1);
  let best = { tune: { ...TUNE }, total: Infinity }, sent = 0, done = 0; const top = [];
  const workers = Array.from({ length: W }, () => new Worker(new URL(import.meta.url), { workerData: {} }));
  const next = w => {
    if (sent >= CONFIGS) { w.terminate(); return; }
    // first third explores wide around TUNE, the rest narrows around the best so far
    const spread = sent < CONFIGS / 3 ? 0.5 : sent < (2 * CONFIGS) / 3 ? 0.2 : 0.08;
    w.postMessage({ tune: sent === 0 ? best.tune : pick(sent < CONFIGS / 3 ? TUNE : best.tune, spread), n: N }); sent++;
  };
  for (const w of workers) {
    w.on('message', r => {
      done++; top.push(r); top.sort((a, c) => a.total - c.total); top.length = Math.min(top.length, 8);
      if (r.total < best.total) { best = r; console.log(`#${done} best ${r.total.toFixed(1)}`, JSON.stringify(r.tune)); }
      next(w);
    });
    next(w);
  }
  process.on('exit', () => { console.log('\nTOP'); for (const r of top) console.log(r.total.toFixed(1), JSON.stringify(r.tune)); });
}
