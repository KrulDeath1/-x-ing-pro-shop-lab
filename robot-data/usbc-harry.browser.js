/* USBC Ball Motion Study (Phase I and II, 2008) robot "Harry" vs the sim. Runs in a throwaway, sandboxed app tab:
     const H = await import('/robot-data/usbc-harry.browser.js'); await H.setup(); H.report()
   Targets come from the USBC report (robot-data/README.md, "USBC Ball Motion Study"): Harry's release, the flat 2-2 test
   pattern, the range of the Y-variables over every test ball, and the two sample C.A.T.S. paths (balls A and B).
   shortcut: the report doesn't give each test ball's specs, only the range over all of them, so the sim's type balls
   (strong solid .. plastic, all at 1000 grit like the test) have to span that range; a ball-by-ball check needs the data. */
import * as T from './sim-tune.browser.js';

// Harry (report p. 4): 17 mph, 275 rpm, 55 deg rotation, 13 deg tilt, PAP 5" over x 3/8" up
export const HARRY = { speed: 17, revs: 275, rotation: 55, tilt: 13, papOver: 5, papUp: 0.375 };
// Layout (p. 2): pin to PAP 3 3/8", pin 1 1/4" from the VAL -> VAL angle asin(1.25 / 3.375) ~ 22 deg; pin up (pin-to-CG 2-3")
export const LAYOUT = { sys: 'dual', da: 45, p2p: 3.375, val: 22, pin: 'up' };
// Pattern (p. 4): oil 2L-2R, 30 units at 8 ft, 8 at 32 ft, 5 at 47 ft, buffed out to 49 ft. The app reads
// 1 uL per board-foot as ~4.8 units (see OIL_UL in the app).
const UNITS = [[0, 30], [8, 30], [32, 8], [47, 5], [49, 4], [50, 0]];
// Ranges over every Phase II test ball (Figure 7). Breakpoint = apex of the hook zone.
export const RANGES = { path49: [5.83, 14.03], vLoss49: [1.31, 2.53], dAng49: [2.06, 4.89], bpFt: [28.8, 39.83], path60: [13.98, 24.58] };
// Sample paths (Figure 1), inches from the right gutter vs feet: skid line, hook parabola, backend line
export const SAMPLES = {
  A: { skid: [-0.095, 14.237], hook: [0.0104, -0.4703, 17.886], back: [0.7474, -16.015], t1: 17, t2: 43 },
  B: { skid: [-0.158, 14.824], hook: [0.0116, -0.6811, 20.381], back: [0.7798, -23.701], t1: 21, t2: 53 },
};
const IN_PER_BOARD = 41.5 / 39, MPH = 3600 / 5280;
let S, laneUSBC;

function unitsAt(ft) {
  for (let i = 1; i < UNITS.length; i++) { const [a, ua] = UNITS[i - 1], [b, ub] = UNITS[i]; if (ft <= b) return ua + (ub - ua) * (ft - a) / (b - a); }
  return 0;
}
export async function setup() {
  await T.setup(); S = T.sim();
  const NF = 64, g = new Float32Array(41 * NF);
  for (let b = 2; b <= 38; b++) for (let f = 0; f < NF; f++) g[b * NF + f] = unitsAt(f + 0.5) / 4.8;
  laneUSBC = { ...T.laneNow(), pat: { n: 'USBC ball motion flat', d: 49, f: [], r: [] }, grid: g, len: 49, vol: 'medium', shape: 'sport', eff: 49 };
  return { balls: types().map(b => b.name) };
}
// the app's type balls, at the test's 1000 grit
const types = () => S.allBalls().filter(b => b.id?.startsWith('a-')).map(b => ({ ...S.dbBall(b, 15), grit: '1000' }));

const pathIn = (pts, y) => { const p = S.interpAtY(pts, y); return p ? p.b * IN_PER_BOARD : NaN; };
const angAt = (pts, y) => { const p = S.interpAtY(pts, y); return p ? Math.atan2(-p.vx, p.vy) * 180 / Math.PI : NaN; };
const vAt = (pts, y) => { const p = S.interpAtY(pts, y); return p ? Math.hypot(p.vx, p.vy) * MPH : NaN; };

/* One ball on Harry's line. Launch line = sample ball A's skid line (laydown ~13.4, arrows ~12.0 boards). */
export function throwBall(ball, k = {}, line = SAMPLES.A) {
  window.__setK({ ...T.knobs(), ...k });
  const st0 = S.readState(), b = { ...st0.b, hand: 'R', ...HARRY, speedSrc: 'release', revSrc: 'true', revsTrue: HARRY.revs, refWt: null, refRg: null };
  const L = S.resolveLayout(LAYOUT, ball), geo = S.placeAll(b, ball, st0.grip, L), spec = S.drilledSpecs(ball, L, geo);
  const th = b.tilt * S.D2R, ph = b.rotation * S.D2R, axis = [-Math.cos(th) * Math.cos(ph), -Math.cos(th) * Math.sin(ph), Math.sin(th)];
  const skid = y => line.skid[0] * y + line.skid[1];
  const cfg = { ...S.throwFor(b, ball), tilt: b.tilt, rot: b.rotation, laydown: skid(0) / IN_PER_BOARD, inert: S.inertia(spec, geo),
    fr: S.makeFriction(laneUSBC, ball, L, spec), q0: S.releaseOrientation(b, geo, axis) };
  const r = S.simulate(cfg, S.alphaThrough(cfg, skid(15) / IN_PER_BOARD)), pts = r.pts, st = S.motionStats(r, 0);
  // USBC: path = position minus the skid line extended; velocity / angle change against the first sensors (11-15 ft)
  const v0 = (vAt(pts, 11) + vAt(pts, 15)) / 2, a0 = (angAt(pts, 11) + angAt(pts, 15)) / 2;
  let apex = { y: NaN, x: Infinity }; for (let y = 11; y <= 60; y += 0.25) { const x = pathIn(pts, y); if (x < apex.x) apex = { y, x }; }
  // USBC axis migration paper: the RG about the spin axis stays ~equal to the RG about the PAP all the way down the lane
  const I = cfg.inert.I, rgOf = w => w && Math.sqrt(Math.max(0, w.reduce((s, _, i) => s + w[i] * I[i].reduce((t, v, j) => t + v * w[j], 0), 0))) * 12;
  const wAt = y => pts.find(p => p.py >= y && p.wl)?.wl;
  return { name: ball.name, rg0: rgOf(wAt(0.5)), rg30: rgOf(wAt(30)), rg59: rgOf(wAt(59)), path49: pathIn(pts, 49) - skid(49), path60: pathIn(pts, 60) - skid(60), vLoss49: v0 - (vAt(pts, 47) + vAt(pts, 49)) / 2,
    dAng49: angAt(pts, 48) - a0, bpFt: apex.y, bpIn: apex.x, at60: pathIn(pts, 60), back: angAt(pts, 58), hookStart: st.hookStart };
}
const fix = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? +v.toFixed(k.startsWith('rg') ? 3 : 2) : v]));
function samplePath(s) { // the sample ball's apex, position at 60 ft and backend angle, from its fitted equations
  const [a, b2, c] = s.hook, y = -b2 / (2 * a);
  return { bpFt: y, bpIn: a * y * y + b2 * y + c, at60: s.back[0] * 60 + s.back[1], back: Math.atan(s.back[0] / 12) * 180 / Math.PI, t1: s.t1, t2: s.t2 };
}
/* Sim rows for every type ball, the USBC ranges, and how many sim balls fall inside each range. */
export function report(k = {}) {
  const rows = types().map(b => fix(throwBall(b, k)));
  const inRange = Object.fromEntries(Object.entries(RANGES).map(([key, [lo, hi]]) => {
    const v = rows.filter(r => r.name !== 'Type: plastic spare ball').map(r => r[key]);
    return [key, { usbc: `${lo}-${hi}`, sim: `${Math.min(...v).toFixed(2)}-${Math.max(...v).toFixed(2)}`, inside: v.filter(x => x >= lo && x <= hi).length + '/' + v.length }];
  }));
  return { rows, inRange, samples: { A: fix(samplePath(SAMPLES.A)), B: fix(samplePath(SAMPLES.B)) } };
}
export const lane = () => laneUSBC;
