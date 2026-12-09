/* Pin deck in 3D: the ball and all 10 pins as rigid bodies (no DOM). Same frame and shot as pin-deck.js (inches, x toward
   the low boards, y down lane, z up, headpin spot at the origin), same result shape, so it can stand in for simulateDeck.
   - Pin: a solid of revolution 15 in tall, its shape a chain of spheres along its axis following the USBC profile (belly
     4.77 in across 4.5 in up, neck 1.8 in at 10 in, head 2.55 in at 13.4 in), centre of mass 5.8 in up. It stands on a
     flat base (a ring of contact points 2 in across), tips, tumbles, slides and bounces on the deck, the kickbacks and
     other pins. So a light hit's neck and head can pass between two pins its belly could not, and a pin hit high goes
     over more easily than one hit low.
   - Ball: a sphere rolling on the deck with its spin (same deck friction as the lane sim); it stays on the deck.
   - Contacts: impulse at the contact point with restitution and Coulomb friction, both bodies' rotation included.
   Untouched pins sleep (cost nothing) until something touches them; a pin that comes to rest sleeps again. */
import { PIN_SPOTS, BOARD_IN, BALL_R } from './pin-deck.js';

const G = 386.09, PIT_EDGE = 3 * 10.39 + 3; // USBC: back-row spot centres are 3 in from the pit edge
// pin shape: [height of sphere centre above the base, radius] (USBC pin profile), centre of mass 5.8 in up
const SPH = [[1.45, 1.4], [3.0, 2.15], [4.5, 2.38], [6.0, 2.25], [7.4, 1.8], [8.7, 1.2], [10, 0.92], [11.4, 1.1], [13.4, 1.27], [14.3, 0.7]];
const CG = 5.8, BASE_R = 1.0, RIM = 8, BOUND_S = 7.5 - CG, BOUND_R = 7.9;
export const TUNE3D = {
  eBall: 0.7,   // ball-pin restitution, measured (USBC 2024 COR report, reactive)
  bMu: 0.15,    // ball-pin friction
  ePin: 0.7,    // pin-pin restitution
  pMu: 0.2,     // pin-pin friction
  eDeck: 0.3, dMu: 0.25, // pin-deck restitution and friction
  eWall: 0.6, wall: 30,  // kickbacks this far either side of the headpin
  roll: 2,      // 1/s: deck damping on a pin touching it (rolling resistance, tumbling losses)
  k2: 14, kAx2: 1.6, // in^2: pin radius of gyration squared, across and along its axis
  jitter: 0.45, // in: pins off their spots
};

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const gauss = r => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export function simulateDeck3d(shot, opts = {}) {
  const T = { ...TUNE3D, ...(opts.tune || {}) }, r = rng(opts.seed ?? 1), dt = 0.00025;
  const mb = (shot.weight || 15) / 3.5, R = BALL_R;
  // pin body: CG position p, velocity v, unit axis a (base -> top), angular momentum L (pin mass = 1)
  const pins = PIN_SPOTS.slice(1).map(([x, y], i) => ({ n: i + 1, p: [x + gauss(r) * T.jitter, y + gauss(r) * T.jitter, CG], v: [0, 0, 0], a: [0, 0, 1], L: [0, 0, 0], awake: false, gone: false, rest: 0, tf: null, sph: new Float64Array(30) }));
  const iinv = (b, x) => { const ad = dot(b.a, x), f = 1 / T.kAx2 - 1 / T.k2; return [x[0] / T.k2 + f * ad * b.a[0], x[1] / T.k2 + f * ad * b.a[1], x[2] / T.k2 + f * ad * b.a[2]]; };
  const v = (shot.mph || 16) * 17.6, ea = (shot.entry || 0) * Math.PI / 180, ux = -Math.sin(ea), uy = Math.cos(ea);
  const D = R + 2.36, cxC = (20 - shot.board) * BOARD_IN, cyC = Math.abs(cxC) < D ? -Math.sqrt(D * D - cxC * cxC) : 0, back = 12 + D;
  const sp = shot.spin, k2b = (sp?.k2 ?? 0.4) * R * R, mu = sp?.mu ?? 0.2;
  const ball = { ball: true, m: mb, k2: k2b, p: [cxC - ux * back, cyC - uy * back, R], v: [ux * v, uy * v, 0], w: sp ? [...sp.w] : [-v * uy / R, v * ux / R, 0], gone: false };
  const omega = b => b.ball ? b.w : iinv(b, b.L);
  const velAt = (b, rr) => { const w = omega(b); return [b.v[0] + w[1] * rr[2] - w[2] * rr[1], b.v[1] + w[2] * rr[0] - w[0] * rr[2], b.v[2] + w[0] * rr[1] - w[1] * rr[0]]; };
  const kTerm = (b, rr, n) => { // n . (I^-1 (r x n)) x r + linear part (the ball is held on the deck: no vertical give)
    const c = cross(rr, n), ic = b.ball ? [c[0] / b.k2 / b.m, c[1] / b.k2 / b.m, c[2] / b.k2 / b.m] : iinv(b, c);
    return (b.ball ? (n[0] * n[0] + n[1] * n[1]) / b.m : 1) + dot(n, cross(ic, rr));
  };
  const apply = (b, rr, J) => {
    const c = cross(rr, J);
    if (b.ball) { b.v[0] += J[0] / b.m; b.v[1] += J[1] / b.m; for (let k = 0; k < 3; k++) b.w[k] += c[k] / (b.k2 * b.m); return; }
    for (let k = 0; k < 3; k++) { b.v[k] += J[k]; b.L[k] += c[k]; }
  };
  // impulse between A (null = deck/kickback) and pin-or-ball B at a contact; n points from A into B
  const contact = (A, rA, B, rB, n, e, fmu) => {
    const vb = velAt(B, rB), va = A ? velAt(A, rA) : [0, 0, 0], rel = [vb[0] - va[0], vb[1] - va[1], vb[2] - va[2]], vn = dot(rel, n);
    if (vn >= 0) return 0;
    const j = -(1 + (vn < -8 ? e : 0)) * vn / (kTerm(B, rB, n) + (A ? kTerm(A, rA, n) : 0));
    apply(B, rB, [j * n[0], j * n[1], j * n[2]]); if (A) apply(A, rA, [-j * n[0], -j * n[1], -j * n[2]]);
    const vt = [rel[0] - vn * n[0], rel[1] - vn * n[1], rel[2] - vn * n[2]], s = Math.hypot(...vt);
    if (s > 1e-6) {
      const t = [vt[0] / s, vt[1] / s, vt[2] / s], jt = Math.min(fmu * j, s / (kTerm(B, rB, t) + (A ? kTerm(A, rA, t) : 0)));
      apply(B, rB, [-jt * t[0], -jt * t[1], -jt * t[2]]); if (A) apply(A, rA, [jt * t[0], jt * t[1], jt * t[2]]);
    }
    return j;
  };
  const place = q => { for (let i = 0; i < SPH.length; i++) { const s = SPH[i][0] - CG; q.sph[3 * i] = q.p[0] + s * q.a[0]; q.sph[3 * i + 1] = q.p[1] + s * q.a[1]; q.sph[3 * i + 2] = q.p[2] + s * q.a[2]; } };
  pins.forEach(place);
  const wake = q => { if (!q.awake) { q.awake = true; q.rest = 0; } };
  const down = q => q.gone || q.a[2] < 0.7;
  let hit1 = null, t = 0;
  const frames = [], snap = () => frames.push({ t, ball: [ball.p[0], ball.p[1]], w: [...ball.w], pins: pins.map(q => {
    const bx = q.p[0] - CG * q.a[0], by = q.p[1] - CG * q.a[1];
    return [bx, by, q.gone ? 3 : !down(q) ? 0 : q.awake ? 1 : 2, Math.atan2(q.a[0], q.a[1])];
  }) });
  for (let i = 0; i < 10000; i++) {
    if (opts.record && i % 20 === 0) snap();
    // ball: deck friction on the contact slip, then pins
    if (!ball.gone) {
      const sx = ball.v[0] / 12 - (R / 12) * ball.w[1], sy = ball.v[1] / 12 + (R / 12) * ball.w[0], s = Math.hypot(sx, sy);
      if (s > 0.05) { const ax = -mu * G * sx / s, ay = -mu * G * sy / s; ball.v[0] += ax * dt; ball.v[1] += ay * dt; ball.w[0] += R * ay / k2b * dt; ball.w[1] -= R * ax / k2b * dt; }
      for (const q of pins) {
        if (q.gone) continue;
        const bx = q.p[0] + BOUND_S * q.a[0] - ball.p[0], by = q.p[1] + BOUND_S * q.a[1] - ball.p[1], bz = q.p[2] + BOUND_S * q.a[2] - ball.p[2];
        if (bx * bx + by * by + bz * bz > (R + BOUND_R) ** 2) continue;
        for (let k = 0; k < SPH.length; k++) {
          const rs = SPH[k][1], dx = q.sph[3 * k] - ball.p[0], dy = q.sph[3 * k + 1] - ball.p[1], dz = q.sph[3 * k + 2] - ball.p[2], d = Math.hypot(dx, dy, dz);
          if (d >= R + rs || d < 1e-6) continue;
          const n = [dx / d, dy / d, dz / d], cp = [ball.p[0] + n[0] * R, ball.p[1] + n[1] * R, ball.p[2] + n[2] * R];
          wake(q); q.by ??= 0;
          if (contact(ball, [n[0] * R, n[1] * R, n[2] * R], q, [cp[0] - q.p[0], cp[1] - q.p[1], cp[2] - q.p[2]], n, T.eBall, T.bMu) > 0 && !hit1 && q.n === 1) hit1 = [ball.v[0], ball.v[1]];
          const ov = R + rs - d, fb = 1 / mb / (1 / mb + 1);
          ball.p[0] -= n[0] * ov * fb; ball.p[1] -= n[1] * ov * fb;
          for (let c = 0; c < 3; c++) q.p[c] += n[c] * ov * (1 - fb);
          place(q);
        }
      }
    }
    // pins against each other
    for (let a = 0; a < 10; a++) for (let b = a + 1; b < 10; b++) {
      const p = pins[a], q = pins[b];
      if (p.gone || q.gone || (!p.awake && !q.awake)) continue;
      const bx = q.p[0] + BOUND_S * q.a[0] - p.p[0] - BOUND_S * p.a[0], by = q.p[1] + BOUND_S * q.a[1] - p.p[1] - BOUND_S * p.a[1], bz = q.p[2] + BOUND_S * q.a[2] - p.p[2] - BOUND_S * p.a[2];
      if (bx * bx + by * by + bz * bz > 4 * BOUND_R * BOUND_R) continue;
      for (let i1 = 0; i1 < SPH.length; i1++) for (let i2 = 0; i2 < SPH.length; i2++) {
        const r1 = SPH[i1][1], r2 = SPH[i2][1], dx = q.sph[3 * i2] - p.sph[3 * i1], dy = q.sph[3 * i2 + 1] - p.sph[3 * i1 + 1], dz = q.sph[3 * i2 + 2] - p.sph[3 * i1 + 2], d = Math.hypot(dx, dy, dz);
        if (d >= r1 + r2 || d < 1e-6) continue;
        const n = [dx / d, dy / d, dz / d], cp = [p.sph[3 * i1] + n[0] * r1, p.sph[3 * i1 + 1] + n[1] * r1, p.sph[3 * i1 + 2] + n[2] * r1];
        wake(p); wake(q); if (p.by != null && q.by == null) q.by = p.n; else if (q.by != null && p.by == null) p.by = q.n;
        contact(p, [cp[0] - p.p[0], cp[1] - p.p[1], cp[2] - p.p[2]], q, [cp[0] - q.p[0], cp[1] - q.p[1], cp[2] - q.p[2]], n, T.ePin, T.pMu);
        const ov = (r1 + r2 - d) / 2;
        for (let c = 0; c < 3; c++) { p.p[c] -= n[c] * ov; q.p[c] += n[c] * ov; }
        place(p); place(q);
      }
    }
    // each awake pin: gravity, deck (base rim and body) and kickbacks, then move
    let moving = !ball.gone;
    for (const q of pins) {
      if (!q.awake || q.gone) continue;
      moving = true;
      q.v[2] -= G * dt;
      let pen = 0, onDeck = false;
      const deckAt = (x, y, z) => { // a point of the pin at (x, y, z) touching the deck (none over the pit)
        if (z >= 0 || y > PIT_EDGE) return;
        onDeck = true; pen = Math.max(pen, -z);
        contact(null, null, q, [x - q.p[0], y - q.p[1], z - q.p[2]], [0, 0, 1], T.eDeck, T.dMu);
      };
      if (q.a[2] > 0.3) { // base rim
        const ex = Math.abs(q.a[2]) < 0.999 ? [-q.a[1], q.a[0], 0] : [1, 0, 0], el = Math.hypot(...ex), e1 = ex.map(c => c / el), e2 = cross(q.a, e1);
        for (let k = 0; k < RIM; k++) {
          const c = Math.cos(2 * Math.PI * k / RIM) * BASE_R, s = Math.sin(2 * Math.PI * k / RIM) * BASE_R;
          deckAt(q.p[0] - CG * q.a[0] + c * e1[0] + s * e2[0], q.p[1] - CG * q.a[1] + c * e1[1] + s * e2[1], q.p[2] - CG * q.a[2] + c * e1[2] + s * e2[2]);
        }
      }
      for (let k = 0; k < SPH.length; k++) {
        const rs = SPH[k][1], x = q.sph[3 * k], y = q.sph[3 * k + 1], z = q.sph[3 * k + 2];
        deckAt(x, y, z - rs);
        if (Math.abs(x) + rs > T.wall) {
          const sg = Math.sign(x);
          contact(null, null, q, [x + sg * rs - q.p[0], y - q.p[1], z - q.p[2]], [-sg, 0, 0], T.eWall, T.dMu);
          q.p[0] -= sg * (Math.abs(x) + rs - T.wall); place(q);
        }
      }
      if (onDeck) { const f = Math.max(0, 1 - T.roll * dt); q.v[0] *= f; q.v[1] *= f; for (let c = 0; c < 3; c++) q.L[c] *= f; }
      q.p[2] += pen;
      // move and turn
      for (let c = 0; c < 3; c++) q.p[c] += q.v[c] * dt;
      const w = iinv(q, q.L), wa = cross(w, q.a);
      for (let c = 0; c < 3; c++) q.a[c] += wa[c] * dt;
      const al = Math.hypot(...q.a); for (let c = 0; c < 3; c++) q.a[c] /= al;
      place(q);
      if (q.tf == null && q.a[2] < 0.94) q.tf = t;
      if (q.p[2] < -4 || q.p[1] > PIT_EDGE + 30 || q.p[1] < -30) { q.gone = true; continue; }
      // at rest on the deck: sleep
      q.rest = onDeck && Math.hypot(...q.v) < 1 && Math.hypot(...w) < 0.3 ? q.rest + 1 : 0;
      if (q.rest > 120) { q.awake = false; q.v = [0, 0, 0]; q.L = [0, 0, 0]; }
    }
    if (!ball.gone) {
      ball.p[0] += ball.v[0] * dt; ball.p[1] += ball.v[1] * dt;
      if (ball.p[1] > PIT_EDGE + R) ball.gone = true;
    }
    t += dt;
    if (!moving) break;
  }
  if (opts.record) snap();
  return { standing: pins.filter(q => !down(q)).map(q => q.n), frames, hit1, fall: pins.map(q => (down(q) ? q.tf ?? t : null)), by: pins.map(q => q.by ?? null) };
}
