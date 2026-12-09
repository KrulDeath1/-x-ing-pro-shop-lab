// Tests for ringFit (PAP from an oil ring photo) in x-ing-pro-shop-lab.html.  Run:  node --test js/ring-fit.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const h = fs.readFileSync(new URL('../x-ing-pro-shop-lab.html', import.meta.url), 'utf8');
const grab = n => { const i = h.indexOf(`function ${n}(`); let d = 0; for (let k = h.indexOf('{', i); ; k++) { if (h[k] === '{') d++; else if (h[k] === '}' && !--d) return h.slice(i, k + 1); } };
const line = re => h.match(re)[0];
const src = [line(/const R = .*;/), line(/const D2R = .*;/), line(/const clamp = .*;/), line(/const V = \{[\s\S]*?\n\};/),
  line(/const ll = .*;/), line(/const llToV = .*;/), line(/const vToLL = .*;/), grab('gcDist'), grab('circleAround'), grab('tapToBall'), grab('gapFromSpans'), grab('findCircle'), grab('ringFit')].join('\n');
const { ringFit, gapFromSpans, findCircle, ll, llToV, circleAround, R } = new Function(src + '; return { ringFit, gapFromSpans, findCircle, ll, llToV, circleAround, R };')();

// Build the taps a camera would see. Grip frame: x toward the PAP, y toward the fingers, z out of the grip.
// view(v) turns a grip-frame vector into camera (right, up, toward camera); the photo is rotated by `roll`.
// gap = camera lens to ball (in); told = the gap the app is told (defaults to the true one)
function shoot({ over, up, tilt, hand = 'R', roll = 0, lean = 0, noise = 0, from = 0, to = 360, gap = Infinity, told = gap }) {
  const cx = 400, cy = 350, r = 300, sx = hand === 'L' ? -1 : 1;
  const D = 1 + gap / R, F = r * Math.sqrt(D * D - 1); // F keeps the ball's outline at r px
  const view = v => { // mirror for lefties, lean the ball toward the camera (about x), then roll the photo
    let [a, b, c] = [v[0] * sx, v[1], v[2]];
    [b, c] = [b * Math.cos(lean) - c * Math.sin(lean), b * Math.sin(lean) + c * Math.cos(lean)];
    [a, b] = [a * Math.cos(roll) - b * Math.sin(roll), a * Math.sin(roll) + b * Math.cos(roll)];
    return [a, b, c];
  };
  let k = 0; const jit = () => noise * Math.sin(++k * 12.9898) ; // repeatable "noise"
  const px = v => { const [a, b, c] = view(v), s = isFinite(D) ? F / (D - c) : r; return { x: cx + s * a + jit(), y: cy - s * b + jit() }; };
  const seen = v => view(v)[2] > (isFinite(D) ? 1 / D : 0) + 0.15;
  const holes = [ll(0, -1.6), ll(-0.45, 1.6), ll(0.45, 1.6)].map(p => px(llToV(p)));
  // the grip center the app uses is halfway thumb → between fingers; these holes are symmetric about lat 0 only on the
  // sphere, so the expected PAP is measured from that same point
  const P = llToV(ll(over, up));
  const ring = circleAround(P, (90 + tilt) * Math.PI / 180, 360).filter((_, i) => i < 360)
    .filter((v, i) => seen(v) && i >= from && i <= to).filter((_, i, a) => i % Math.ceil(a.length / 8) === 0).map(px);
  return ringFit({ x: cx, y: cy }, { x: cx + r, y: cy }, holes, ring, hand, told);
}
const near = (a, b, tol, what) => assert.ok(Math.abs(a - b) <= tol, `${what}: got ${a}, want ${b} ± ${tol}`);

it('finds a right-hander’s PAP, tilt and ring diameter from clean taps', () => {
  const f = shoot({ over: 5.25, up: 0.5, tilt: 15 });
  near(f.over, 5.25, 0.06, 'over'); near(f.up, 0.5, 0.06, 'up'); near(f.tilt, 15, 0.5, 'tilt');
  near(f.diam, 2 * R * (75 * Math.PI / 180), 0.06, 'ring diameter');
  assert.ok(f.pm < 0.02 && f.cover > 90);
});
it('left-handers read over toward their PAP side, and a rolled, leaning photo changes nothing', () => {
  const f = shoot({ over: 4.5, up: -0.75, tilt: 25, hand: 'L', roll: 0.6, lean: 0.25 });
  near(f.over, 4.5, 0.06, 'over'); near(f.up, -0.75, 0.06, 'up'); near(f.tilt, 25, 0.5, 'tilt');
});
it('a low-tilt (big) ring still picks the PAP side, not its opposite', () => {
  const f = shoot({ over: 6, up: 1, tilt: 2 });
  near(f.over, 6, 0.1, 'over'); near(f.up, 1, 0.1, 'up');
});
it('2 px of tap slop on a 600 px ball stays within 1/4 inch, and ± says so', () => {
  const f = shoot({ over: 5.25, up: 0.5, tilt: 15, noise: 2 });
  near(f.over, 5.25, 0.25, 'over'); near(f.up, 0.5, 0.25, 'up');
  assert.ok(f.pm > 0 && f.pm < 0.5, `pm ${f.pm}`);
});
it('taps bunched on a short arc report low coverage', () => {
  const f = shoot({ over: 5.25, up: 0.5, tilt: 15, from: 0, to: 60 });
  assert.ok(f.cover < 90, `cover ${f.cover}`);
});
it('a phone 1 ft away reads short on over unless the app is told the distance', () => {
  const close = shoot({ over: 5.75, up: 1, tilt: 15, gap: 12, told: Infinity });
  assert.ok(5.75 - close.over > 0.25, `uncorrected over ${close.over}`); // what the first real-ball test showed
  for (const gap of [6, 12, 36]) {
    const f = shoot({ over: 5.75, up: 1, tilt: 15, gap, roll: 0.8, lean: 0.2 });
    near(f.over, 5.75, 0.06, `over at ${gap} in`); near(f.up, 1, 0.06, `up at ${gap} in`);
  }
});
it('a tap outside the outline is an error', () => {
  assert.match(ringFit({ x: 0, y: 0 }, { x: 10, y: 0 }, [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 2 }], [{ x: 50, y: 0 }], 'R').err, /outside/);
});

// PAP history: pull papHistoryAdd and its helpers out with stand-ins for the page ($ fields, today's date)
const hist = () => {
  const f = { papOver: '5 1/4', papUp: '1/2', papDir: 'up' };
  const api = new Function('f', [grab('parseIn'), line(/const PAP_DEFAULT = .*;/), line(/const papNow = .*;/), line(/const samePap = .*;/),
    'let papPhoto = null; const $ = id => ({ value: f[id] }); const SW = { isoDay: () => "2026-12-09" };', grab('papHistoryAdd'),
    'return { add: papHistoryAdd, photo: p => { papPhoto = p; } };'].join('\n'))(f);
  return { f, ...api };
};
it('PAP history skips the untouched default, records typed and photo PAPs once each', () => {
  const { f, add, photo } = hist(), rec = {};
  add(rec); assert.equal(rec.papHistory, undefined);
  f.papOver = '5'; add(rec); add(rec);
  assert.deepEqual(rec.papHistory, [{ date: '2026-12-09', over: 5, up: 0.5, pm: null, source: 'typed' }]);
  f.papOver = '4 3/4'; f.papDir = 'down'; photo({ over: 4.75, up: -0.5, pm: 0.125 }); add(rec);
  assert.deepEqual(rec.papHistory.at(-1), { date: '2026-12-09', over: 4.75, up: -0.5, pm: 0.125, source: 'photo' });
});
it('a photo PAP that equals the default is still recorded', () => {
  const { add, photo } = hist(), rec = {};
  photo({ over: 5.25, up: 0.5, pm: 0.1 }); add(rec);
  assert.equal(rec.papHistory[0].source, 'photo');
});

// a drawn photo: ball, three holes, the traced ring and some clutter, as ImageData-like pixels
function photo() {
  const W = 640, H = 560, data = new Uint8ClampedArray(W * H * 4), ball = { x: 330, y: 270, r: 230 };
  const holes = [{ x: 330, y: 360, r: 26 }, { x: 300, y: 185, r: 20 }, { x: 362, y: 185, r: 20 }];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let c = (x > 40 && x < 90) || y > 520 ? [150, 120, 80] : [60, 60, 66]; // a table edge and a strip of clutter
    if (Math.hypot(x - ball.x, y - ball.y) <= ball.r) {
      c = [40, 70, 160];
      if (Math.abs(Math.hypot(x - 700, y - 270) - 520) < 2) c = [235, 235, 235]; // the wax ring line
      if (holes.some(h => Math.hypot(x - h.x, y - h.y) <= h.r)) c = [8, 8, 8];
    }
    data.set([...c, 255], (y * W + x) * 4);
  }
  return { img: { data, width: W, height: H }, ball, holes };
}
it('finds the ball outline from one tap anywhere on the ball', () => {
  const { img, ball } = photo();
  for (const seed of [{ x: 250, y: 300 }, { x: 420, y: 150 }]) {
    const c = findCircle(img, seed, 900);
    near(c.x, ball.x, 2, 'x'); near(c.y, ball.y, 2, 'y'); near(c.r, ball.r, 2, 'r');
  }
});
it('snaps a tap inside a hole to the hole center', () => {
  const { img, holes } = photo();
  const c = findCircle(img, { x: holes[0].x + 12, y: holes[0].y - 9 }, 60, 'first');
  near(c.x, holes[0].x, 1.5, 'x'); near(c.y, holes[0].y, 1.5, 'y');
});
it('works out the phone distance from the fit spans', () => {
  for (const gap of [9, 12, 36]) {
    const D = 1 + gap / R, F = 300 * Math.sqrt(D * D - 1);
    const H3 = [ll(0, -1.6), ll(-0.45, 1.6), ll(0.45, 1.6)], P = H3.map(llToV);
    const holes = P.map(v => ({ x: 400 + F * v[0] / (D - v[2]), y: 350 - F * v[1] / (D - v[2]) }));
    const arc = (a, b) => Math.acos(P[a][0] * P[b][0] + P[a][1] * P[b][1] + P[a][2] * P[b][2]) * R;
    const g = gapFromSpans({ x: 400, y: 350 }, { x: 700, y: 350 }, holes, { ccM: arc(0, 1), ccR: arc(0, 2), space: arc(1, 2) });
    near(g.gap, gap, gap * 0.1, `gap at ${gap} in`);
  }
  assert.equal(gapFromSpans({ x: 0, y: 0 }, { x: 1, y: 0 }, [], { ccM: NaN, ccR: 4, space: NaN }), null);
});
