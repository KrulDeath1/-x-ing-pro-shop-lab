/* Fits sim knobs to the Radical robot shots (robot-data/*.csv). Runs in a throwaway app tab:
     const T = await import('/robot-data/sim-tune.browser.js'); await T.setup(); T.score({ MU_DRY: 0.2 })
   The app module is loaded once with its friction constants made settable (window.__setK), so each try is quick.
   Fast score: every shot is thrown on the robot's own line (laydown -> target); the robot hit the pocket from there,
   so the sim should reach ~17.5 at the pins with the robot's entry angle and boards crossed. */
import { EASY_STREET } from './sim-compare.browser.js';

const KNOBS = ['MU_OIL', 'MU_DRY', 'OIL_UL', 'TRACK_PEN', 'FILM_W0', 'FILM_W1', 'GRIT_K', 'CR_OIL', 'CR_DRY', 'BRUSH_LAY', 'BRUSH_PICK', 'FILM_FULL', 'AIR_CD', 'ROLL_RES', 'SPIN_REV'];
const EXPOSE = ['readState', 'throwFor', 'resolveLayout', 'placeAll', 'drilledSpecs', 'inertia', 'makeFriction', 'releaseOrientation',
  'simulate', 'motionStats', 'aim', 'alphaThrough', 'interpAtY', 'allBalls', 'dbBall', 'machineLay', 'playSpread', 'effectiveLength',
  'laneSide', 'laneOilUL', 'laneOil', 'CONTACT_Y', 'D2R', 'ALL_PATTERNS', 'COVER', 'GRIT', 'COVER_OIL'];
let S, shots, lane, st0, base;

async function loadSettable() {
  const html = await (await fetch('/x-ing-pro-shop-lab.html')).text();
  const start = html.indexOf('<script type="module">') + 22;
  let src = html.slice(start, html.indexOf('</script>', start)).replaceAll("from './js/", `from '${location.origin}/js/`);
  // make the knobs settable: "const A = 1, B = 2;" -> "let A = 1, B = 2;" for each line that declares one
  for (const k of KNOBS) src = src.replace(new RegExp(`const (${k} = [^;]+;)`), 'let $1').replace(new RegExp(`(const [A-Z_]+ = [^;]*?), (${k} = [^;,]+)`), '$1; let $2');
  const get = KNOBS.map(k => `${k}`).join(', ');
  src += `\nwindow.__tuneSim = { ${EXPOSE.join(', ')} };\nwindow.__getK = () => ({ ${get} });\nwindow.__setK = o => { ${KNOBS.map(k => `if ('${k}' in o) ${k} = o.${k};`).join(' ')} };\n`;
  await import(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
  return window.__tuneSim;
}

const csv = async p => { const [h, ...rows] = (await (await fetch(p)).text()).trim().split(/\r?\n/).map(l => l.split(','));
  return rows.map(r => Object.fromEntries(h.map((k, i) => [k, r[i] === '' || r[i] == null ? NaN : isNaN(+r[i]) ? r[i].trim() : +r[i]]))); };

export async function setup() {
  S = window.__tuneSim || await loadSettable(); base = window.__tuneBase ??= window.__getK(); // the app's values, captured once
  const styles = await csv('/robot-data/easy-street-styles.csv');
  const pat = { ...EASY_STREET }; const m = S.machineLay(pat); pat.grid = S.playSpread(m.grid); pat.eff = S.effectiveLength(pat);
  st0 = S.readState();
  lane = { ...st0.lane, pat, grid: S.laneSide(pat.grid, 'R'), len: 39, vol: 'light', shape: 'house', eff: pat.eff, cond: 'fresh', hand: 'R', calib: 1, calibOil: 1 };
  const balls = S.allBalls();
  shots = (await csv('/robot-data/easy-street-shots.csv')).map(s => {
    const sty = styles.find(x => x.style.toLowerCase() === String(s.style).toLowerCase());
    const rec = balls.find(b => b.brand === 'Radical' && b.name.toLowerCase() === s.ball.replace(/^radical /i, '').toLowerCase());
    const [da, p2p, val] = String(s.layout).split(/\s*x\s*/i).map(Number);
    const ball = S.dbBall(rec, 15);
    const b = { ...st0.b, hand: 'R', papOver: sty.papOver, papUp: sty.papUp, speed: sty.speed, speedSrc: 'release', revs: sty.revs, revsTrue: sty.revs,
      revSrc: 'true', refWt: null, refRg: null, tilt: sty.tilt, rotation: sty.rot };
    const L = S.resolveLayout({ sys: 'dual', da, p2p, val, pin: s.pin === 'down' ? 'down' : 'up' }, ball), geo = S.placeAll(b, ball, st0.grip, L);
    return { s, ball, b, L, geo, spec: S.drilledSpecs(ball, L, geo) };
  });
  return { base, n: shots.length };
}

function cfgOf(x, lay, ln = lane) {
  const th = x.b.tilt * S.D2R, ph = x.b.rotation * S.D2R, axis = [-Math.cos(th) * Math.cos(ph), -Math.cos(th) * Math.sin(ph), Math.sin(th)];
  return { ...S.throwFor(x.b, x.ball), tilt: x.b.tilt, rot: x.b.rotation, laydown: lay, inert: S.inertia(x.spec, x.geo),
    fr: S.makeFriction(ln, x.ball, x.L, x.spec), q0: S.releaseOrientation(x.b, x.geo, x.axis || axis) };
}

/* One row per shot on the robot's line. aimed = also aim at the pocket from the robot's laydown (slower, 24 sims a shot). */
const layKeys = k => 'BRUSH_LAY' in k || 'BRUSH_PICK' in k;
const relay = p => { const m = S.machineLay(p); return S.playSpread(m.grid); };
let lastLay = '';
export function rows(k = {}, aimed = false) {
  window.__setK({ ...base, ...k });
  const lk = JSON.stringify([k.BRUSH_LAY, k.BRUSH_PICK]); if (lk !== lastLay) { lastLay = lk; lane.pat.grid = relay(lane.pat); lane.grid = S.laneSide(lane.pat.grid, 'R'); }
  return shots.map(x => {
    const cfg = cfgOf(x, x.s.laydown), r = S.simulate(cfg, S.alphaThrough(cfg, x.s.target)), st = S.motionStats(r, 0);
    // Radical / Specto zones: entry angle = average over 51-55 ft, impact angle = 57-59.5 ft (the sim's own "entry" is at 60 ft)
    const ang = y => { const p = S.interpAtY(r.pts, y); return p ? Math.atan2(-p.vx, p.vy) * 180 / Math.PI : NaN; };
    const zone = (a, b) => [0, 1, 2, 3, 4].reduce((s, i) => s + ang(a + (b - a) * i / 4), 0) / 5;
    const o = { ball: x.s.ball.replace(/^radical /, ''), style: x.s.style, pins: st.pins, entry: zone(51, 55), impact: zone(57, 59.5), at60: st.entry,
      crossed: (x.s.laydown - st.bpBoard) + (st.pins - st.bpBoard), bpFt: st.bpFt, bp: st.bpBoard,
      b39: S.interpAtY(r.pts, 39)?.b, b15: S.interpAtY(r.pts, 15)?.b, hp: st.pins - (S.interpAtY(r.pts, 39)?.b ?? NaN),
      rBp: (x.s.laydown + 17.5 - x.s.boardsCrossed) / 2, rB39: 17.5 - x.s.hookPower, rHp: x.s.hookPower, pts: r.pts, hookStart: st.hookStart, rEntry: x.s.entry, rImpact: x.s.impact, rCrossed: x.s.boardsCrossed };
    if (aimed) { const a = S.aim(cfg), ra = S.simulate(cfg, a.alpha), sa = S.motionStats(ra, a.alpha); o.aEntry = sa.entry; o.aCrossed = (x.s.laydown - sa.bpBoard) + (sa.pins - sa.bpBoard); o.aBpFt = sa.bpFt; }
    return o;
  });
}
const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let s = 0, sa = 0, sb = 0; a.forEach((x, i) => { s += (x - ma) * (b[i] - mb); sa += (x - ma) ** 2; sb += (b[i] - mb) ** 2; }); return s / Math.sqrt(sa * sb); };
/* Score: how far from the pocket the robot's line ends (boards) + entry gap (deg, x2) on that line. Lower is better. */
export function score(k = {}, aimed = false) {
  const R = rows(k, aimed), ok = R.filter(r => isFinite(r.pins));
  const miss = mean(ok.map(r => Math.abs(r.pins - 17.5))), bias = mean(ok.map(r => r.pins - 17.5));
  const ok2 = ok.filter(r => isFinite(r.rEntry) && r.rEntry < 8), eGap = mean(ok2.map(r => r.entry - r.rEntry)), iGap = mean(ok2.map(r => r.impact - r.rImpact));
  const out = { k, miss: +miss.toFixed(2), bias: +bias.toFixed(2), entry: +mean(ok2.map(r => r.entry)).toFixed(2), robotEntry: +mean(ok2.map(r => r.rEntry)).toFixed(2),
    impact: +mean(ok2.map(r => r.impact)).toFixed(2), robotImpact: +mean(ok2.map(r => r.rImpact)).toFixed(2),
    eAbs: +mean(ok2.map(r => Math.abs(r.entry - r.rEntry))).toFixed(2), eR: +corr(ok2.map(r => r.entry), ok2.map(r => r.rEntry)).toFixed(2),
    iR: +corr(ok2.map(r => r.impact), ok2.map(r => r.rImpact)).toFixed(2), gainR: +corr(ok2.map(r => r.impact - r.entry), ok2.map(r => r.rImpact - r.rEntry)).toFixed(2),
    bpFt: +mean(ok.map(r => r.bpFt)).toFixed(1), score: +(miss + Math.abs(eGap) + Math.abs(iGap)).toFixed(2) };
  if (aimed) Object.assign(out, { aEntry: +mean(R.map(r => r.aEntry)).toFixed(2), aCrossed: +mean(R.map(r => r.aCrossed)).toFixed(1), rCrossed: +mean(R.filter(r => isFinite(r.rCrossed)).map(r => r.rCrossed)).toFixed(1), aBpFt: +mean(R.map(r => r.aBpFt)).toFixed(1) });
  return out;
}
// try a different release on every shot, e.g. throwAs({ rotation: 45 }) or throwAs({ speed: s => s - 1 }); throwAs() resets
export function throwAs(t = {}) {
  for (const x of shots) { x.b0 ??= { ...x.b }; x.b = { ...x.b0 };
    for (const [k, v] of Object.entries(t)) x.b[k] = typeof v === 'function' ? v(x.b0[k]) : v;
    x.b.revsTrue = x.b.revs; x.geo = S.placeAll(x.b, x.ball, st0.grip, x.L); x.spec = S.drilledSpecs(x.ball, x.L, x.geo); }
}
/* Any ball from the list on any app pattern, aimed at the pocket from a laydown: { hookStart, bpFt, entry, arrows }.
   e.g. onPattern('BEP House 26 v3', 'Radical', 'Revenge Pearl', { speed: 16.5, revs: 330, rotation: 45, tilt: 15 }, 20, { CR_DRY: 0.05 }) */
export function onPattern(patName, brand, name, bow, lay = 20, k = {}) {
  window.__setK({ ...base, ...k });
  const p = S.ALL_PATTERNS.find(q => q.n === patName), rec = S.allBalls().find(b => b.brand === brand && b.name === name);
  const ln = { ...lane, pat: p, grid: S.laneSide(layKeys(k) ? relay(p) : p.grid, 'R'), len: p.d, vol: p.v >= 26 ? 'heavy' : p.v <= 23 ? 'light' : 'medium', shape: p.ra >= 5 ? 'house' : 'sport', eff: p.eff };
  const ball = S.dbBall(rec, 15), b = { ...st0.b, hand: 'R', papOver: 5.25, papUp: 0.5, speedSrc: 'release', revSrc: 'true', refWt: null, refRg: null, ...bow };
  b.revsTrue = b.revs;
  const L = S.resolveLayout({ sys: 'dual', da: 50, p2p: 4.5, val: 40, pin: 'up' }, ball), geo = S.placeAll(b, ball, st0.grip, L);
  const x = { b, ball, L, geo, spec: S.drilledSpecs(ball, L, geo) }, cfg = cfgOf(x, lay, ln), a = S.aim(cfg), st = S.motionStats(S.simulate(cfg, a.alpha), a.alpha);
  return { hookStart: +st.hookStart?.toFixed(1), bpFt: +st.bpFt.toFixed(1), bp: +st.bpBoard.toFixed(1), entry: +st.entry.toFixed(2), arrows: +st.arrows.toFixed(1), status: a.status };
}
/* Hold: aim each robot shot at the pocket from its laydown, then miss one board in / out at the arrows. Returns boards
   moved at the pins per board at the arrows (a straight line moves ~3.9; a house shot's hold area brings that down). */
export function hold(k = {}) {
  rows(k); const dA = Math.atan2(41.5 / 39 / 12, 15.5) * 180 / Math.PI;
  const per = shots.map(x => { const cfg = cfgOf(x, x.s.laydown), a = S.aim(cfg), p = d => S.motionStats(S.simulate(cfg, a.alpha + d), 0).pins;
    return { inside: p(-dA) - 17.5, outside: 17.5 - p(dA) }; }) // +dA turns the launch toward the gutter: an outside miss.filter(r => isFinite(r.inside) && isFinite(r.outside));
  return { inside: +mean(per.map(r => r.inside)).toFixed(2), outside: +mean(per.map(r => r.outside)).toFixed(2), straight: 3.87 };
}
export const knobs = () => window.__getK();
export const sim = () => S;
export const laneNow = () => lane;
