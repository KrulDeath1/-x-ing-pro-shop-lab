// Tests for layoutFromMarks / pinFromTape / photoGripLL (layout from a drilled ball photo) in x-ing-pro-shop-lab.html.
// Run:  node --test js/layout-photo.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const h = fs.readFileSync(new URL('../x-ing-pro-shop-lab.html', import.meta.url), 'utf8');
const grab = n => { const i = h.indexOf(`function ${n}(`); let d = 0; for (let k = h.indexOf('{', i); ; k++) { if (h[k] === '{') d++; else if (h[k] === '}' && !--d) return h.slice(i, k + 1); } };
const line = re => h.match(re)[0];
const src = [line(/const R = .*;/), line(/const D2R = .*;/), line(/const clamp = .*;/), line(/const V = \{[\s\S]*?\n\};/),
  line(/const ll = .*;/), line(/const llToV = .*;/), line(/const vToLL = .*;/), grab('dest'), grab('gcDist'), grab('bearing'), grab('placeAll'),
  grab('tapToBall'), grab('gripFrame'), grab('photoGripLL'), grab('layoutFromMarks'), grab('pinFromTape')].join('\n');
const M = new Function('const gripHoles = () => [];' + src + '; return { R, ll, llToV, gcDist, placeAll, photoGripLL, layoutFromMarks, pinFromTape };')();

const near = (a, b, tol, what) => assert.ok(Math.abs(a - b) <= tol, `${what}: ${a} vs ${b}`);

it('reads back the layout placeAll drew (pin up and down, asym and sym)', () => {
  const b = { papOver: 5.25, papUp: 0.75 };
  for (const [da, p2p, val, pin] of [[50, 4.5, 40, 'up'], [70, 5, 60, 'up'], [30, 3, 25, 'down'], [80, 2, 75, 'down']]) {
    for (const core of ['asym', 'sym']) {
      const g = M.placeAll(b, { core, pin2psa: 6.75 }, {}, { da, p2p, val, pin });
      const L = M.layoutFromMarks(g.pap, g.pin, g.psa);
      near(L.p2p, p2p, 1e-9, 'p2p'); near(L.val, val, 1e-6, 'val'); assert.equal(L.pin, pin);
      if (core === 'asym') { near(L.da, da, 1e-6, 'da'); near(L.psa2pap, g.psa2pap, 1e-9, 'psa2pap'); } else assert.ok(isNaN(L.da));
    }
  }
});

it('finds the pin from two tape lengths on either side', () => {
  const thumb = M.ll(0, -1.6);
  for (const pin of [M.ll(2.5, 3), M.ll(-1, 4), M.ll(4, -1)]) {
    const p = M.pinFromTape(thumb, M.gcDist({ lat: 0, lon: 0 }, pin), M.gcDist(thumb, pin), pin.lon >= 0 ? 1 : -1);
    near(M.gcDist(p, pin), 0, 1e-9, 'pin');
  }
  assert.equal(M.pinFromTape(thumb, 1, 5, 1), null); // can't reach
});

it('a straight-down photo maps taps into the grip frame, mirrored for lefties', () => {
  // camera far away, looking down the grip center; holes at their ll spots
  const cx = 400, cy = 350, r = 300, px = (p, s) => { const v = M.llToV(p); return { x: cx + s * r * v[0], y: cy - r * v[1] }; };
  const c = { x: cx, y: cy }, e = { x: cx + r, y: cy };
  for (const [hand, s] of [['R', 1], ['L', -1]]) {
    const holes = [M.ll(0, -1.6), M.ll(-0.45, 1.6), M.ll(0.45, 1.6)].map(p => px(p, s));
    const G = M.photoGripLL(c, e, holes, hand), want = M.ll(2, 2.5), got = G(px(want, s));
    near(M.gcDist(got, want), 0, 0.01, hand + ' tap'); // the app's grip center sits a hair off ll(0, 0) for these holes
  }
});

it('no thumb hole: the finger holes are the center, and a tap on the centerline sets straight up', () => {
  const c = { x: 400, y: 350 }, e = { x: 700, y: 350 }, a = 0.4; // the photo is turned a little, as by hand
  for (const [hand, s] of [['R', 1], ['L', -1]]) {
    const px = p => { const v = M.llToV(p), x = s * v[0], y = v[1]; return { x: 400 + 300 * (x * Math.cos(a) - y * Math.sin(a)), y: 350 - 300 * (x * Math.sin(a) + y * Math.cos(a)) }; };
    const want = M.ll(3, 1.5), line = { ...px(M.ll(0, -3.5)), line: true }, off = (mid, rid, l) => M.gcDist(M.photoGripLL(c, e, [l, px(mid), px(rid)], hand)(px(want)), want);
    const level = [M.ll(-0.55, 0), M.ll(0.55, 0)], tilted = [M.ll(-0.55, 0.06), M.ll(0.55, -0.06)];
    near(off(...level, undefined), 0, 1e-6, hand + ' finger holes only'); near(off(...level, line), 0, 1e-6, hand + ' with the line');
    near(off(...tilted, line), 0, 0.01, hand + ' holes off level, with the line');
    assert.ok(off(...tilted, undefined) > 0.3, 'without the line, holes 1/8" off level turn the grip');
  }
});
