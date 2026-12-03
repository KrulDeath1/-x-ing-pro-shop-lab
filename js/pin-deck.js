/* Pin deck: the ball and all 10 pins as 2D bodies seen from above (no DOM).
   Frame: inches; x toward the low boards (right for a righty; lefties mirror before calling), y down lane, headpin
   centre at (0, 0); boards counted like the lane (headpin on board 20, 41.5/39 in per board).
   - Ball: a disc that keeps its spin. Between hits the deck's friction acts on the contact slip exactly like the lane
     sim (slip = v - R w x z), so a ball with side rotation left pulls back after a pin knocks it off line.
   - Standing pin: a disc at its spot (belly radius). A hit that leaves it faster than PIN_FALL topples it; a softer
     touch only rocks it and it stays up.
   - Falling pin: a body lying along the way it was knocked (a capsule PIN_LEN long), so a pin that tips toward a
     neighbour 12 in away reaches it; it slides and bounces off the kickbacks until deck friction stops it or it
     drops into the pit.
   - Collisions: impulse along the line of contact, momentum conserved, restitution per pair. Ball-pin contacts also
     have Coulomb friction (TUNE.bMu): the ball's surface at the contact (its slide past the pin plus its spin about the
     vertical) rubs the pin, which pushes the ball back toward its hook and spins and sends the pin. Pin-pin: none.
   Pin action is 3D and chaotic (spot tolerance, pin weight, deck), so one run is one possible outcome; carry() runs
   many shots with the pins jittered on their spots and reports how often each leave happens. Trust trends, not the
   exact percent. */

export const BOARD_IN = 41.5 / 39, ROW_IN = 10.39, PIN_SP = 12;
export const PIN_SPOTS = [ // pin number -> [x, y] in inches (righty view: 2, 4, 7 on the left = negative x)
  null, [0, 0], [-6, ROW_IN], [6, ROW_IN], [-12, 2 * ROW_IN], [0, 2 * ROW_IN], [12, 2 * ROW_IN],
  [-18, 3 * ROW_IN], [-6, 3 * ROW_IN], [6, 3 * ROW_IN], [18, 3 * ROW_IN]];
export const PIN_LB = 3.5, BALL_R = 8.595 / 2, PIN_R = 4.72 / 2;
/* eBall is measured, not tuned: USBC's Jan 2024 COR report has reactive balls at 0.70 (urethane 0.67, polyester 0.80).
   The rest was tuned to the USBC 2014 strike rates by entry board, 15.5: 49, 16: 51, 16.5: 58, 17: 76, 17.5: 85, 18: 74
   -> 53 / 54 / 67 / 76 / 77 / 65 (200 runs a board at 4 and 5 deg, 14 mph, 15 lb; a new search on 2026-12-02 found nothing
   better). Exit board, 16 mph and 4.5 deg: a 17.5 hit leaves the deck near board 19, light hits right of it (17 -> 17),
   high hits left (18.5 -> 22), at ~7.5 mph. Known gap: the pocket 9 (headpin wedging behind the ball, a 3D effect)
   hardly shows. */
export const TUNE = {
  fall: 13,        // in/s a standing pin must be sent off at to topple
  len: 14.75,      // in: how far a knocked pin's body reaches along its fall direction (pin plus its bounce)
  body: 3.125,     // in: radius of a lying pin's body
  eBall: 0.7, ePin: 0.701, eWall: 0.85, // restitution: ball-pin, pin-pin, pin-kickback
  bMu: 0.15,       // ball-pin friction at the contact (ball cover on a coated pin)
  pinEff: 0.86,    // standing pin's effective mass where the ball hits it (pin units): d = 1.5 in, k^2 = 14 in^2
  pinMu: 0.225,    // pins sliding / tumbling on the deck
  wall: 30,        // in: kickbacks this far either side of the headpin
  pit: 3 * ROW_IN + 14, // in: past this the pit swallows pins and ball
  jitter: 0.45,    // in: spread of pins around their spots (spot tolerance, wobble, off-spot pins)
};

const G = 386.09; // in/s^2
// small seeded generator so a shot's outcome is repeatable
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const gauss = r => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());

/** closest point on segment a-b to p */
function nearestOnSeg(ax, ay, bx, by, px, py) {
  const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
  const t = L2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L2)) : 0;
  return [ax + t * dx, ay + t * dy];
}

/**
 * One shot through the deck.
 * shot: { board: ball's board when it first touches the headpin (17.5 = pocket), entry: deg toward the high boards,
 *         mph: ball speed at the pins, weight: lb, spin?: { w: [wx, wy, wz] lane-frame rad/s, k2: k^2/R^2, mu: deck grip } }
 * opts: { seed, record } -> { standing: [pin numbers], frames?: [{ t, ball: [x, y], w: ball spin, pins: [[x, y, state, ang], ...] }],
 *   hit1: ball [vx, vy] just after the headpin, fall: per pin the time it was knocked over (null = stayed up) }
 */
export function simulateDeck(shot, opts = {}) {
  const T = { ...TUNE, ...(opts.tune || {}) }, r = rng(opts.seed ?? 1);
  const mb = (shot.weight || 15) / PIN_LB; // masses in pin units
  // pins, jittered on their spots
  const pins = PIN_SPOTS.slice(1).map(([x, y], i) => ({ n: i + 1, x: x + gauss(r) * T.jitter, y: y + gauss(r) * T.jitter, vx: 0, vy: 0, st: 0, dx: 0, dy: 1 }));
  // st: 0 standing, 1 falling/moving, 2 at rest down, 3 in the pit
  // ball: place it touching the headpin at the given board, coming in at the entry angle
  const v = (shot.mph || 16) * 17.6, ea = (shot.entry || 0) * Math.PI / 180, ux = -Math.sin(ea), uy = Math.cos(ea);
  // ball centre beside the headpin at first touch; a ball wide of the headpin passes its row at that offset instead
  const D = BALL_R + PIN_R, cxC = (20 - shot.board) * BOARD_IN;
  const cyC = Math.abs(cxC) < D ? -Math.sqrt(D * D - cxC * cxC) : 0, back = 12 + D;
  const ball = { x: cxC - ux * back, y: cyC - uy * back, vx: ux * v, vy: uy * v, m: mb };
  const sp = shot.spin, R = BALL_R, k2 = (sp?.k2 ?? 0.4) * R * R, mu = sp?.mu ?? 0.2;
  let wx = sp ? sp.w[0] : -v * uy / R, wy = sp ? sp.w[1] : v * ux / R, wz = sp?.w[2] ?? 0; // default: rolling, no side spin
  let hit1 = null; // ball velocity just after its first touch of the headpin
  const frames = [], dt = 0.0002;
  const snap = t => frames.push({ t, ball: [ball.x, ball.y], w: [wx, wy, wz], pins: pins.map(p => [p.x, p.y, p.st, Math.atan2(p.dx, p.dy)]) });
  const knock = (p, nx, ny, jn, from) => { // impulse jn (pin units * in/s) along n into pin p
    p.vx += jn * nx; p.vy += jn * ny;
    const s = Math.hypot(p.vx, p.vy);
    if (p.st === 0) { if (s >= T.fall) { p.st = 1; p.dx = p.vx / s; p.dy = p.vy / s; p.tf = t; } else { p.vx = 0; p.vy = 0; } }
    else if (p.st === 2 && s > 1) p.st = 1;
  };
  // contact between a body (circle at x,y radius ra, mass ma, velocity) and pin p; returns true when they collided
  const hit = (a, ra, ma, p, e) => {
    let qx = p.x, qy = p.y, rp = PIN_R;
    if (p.st !== 0) { [qx, qy] = nearestOnSeg(p.x, p.y, p.x + p.dx * T.len, p.y + p.dy * T.len, a.x, a.y); rp = T.body; }
    const dx = qx - a.x, dy = qy - a.y, d = Math.hypot(dx, dy);
    if (d >= ra + rp || d < 1e-6) return false;
    const nx = dx / d, ny = dy / d, rel = (a.vx - p.vx) * nx + (a.vy - p.vy) * ny;
    if (rel <= 0) return false; // separating
    // the ball meets a standing pin low on its belly, ~1.5 in under its centre of mass, so the pin tips as it is hit and
    // takes the blow with less than its full mass (1 / (1 + d^2 / k^2) with k the pin's radius of gyration)
    // a loose pin met off its centre of mass spins away, so the ball feels only part of its weight (same formula, with
    // the sideways distance from the contact line to the pin's centre, 5.8 in up from its base)
    const arm = (qx - p.x - p.dx * 5.8) * ny - (qy - p.y - p.dy * 5.8) * nx;
    const mp = a !== ball ? 1 : p.st === 0 ? T.pinEff : 1 / (1 + arm * arm / 14), j = (1 + e) * rel / (1 / ma + 1 / mp);
    a.vx -= j / ma * nx; a.vy -= j / ma * ny;
    if (a === ball) { // contact friction on the slip of the ball's surface past the pin, along t = z x n = (-ny, nx)
      const u = (a.vx - p.vx) * -ny + (a.vy - p.vy) * nx + wz * R;
      // impulse that would stop the slip: the ball turns about its vertical, a standing pin spins on its own (k^2 = 0.4 r^2)
      const jt = Math.sign(u) * Math.min(T.bMu * j, Math.abs(u) / (1 / ma + R * R / (k2 * ma) + 1 + 2.5));
      a.vx += jt / ma * ny; a.vy -= jt / ma * nx; wz -= jt * R / (k2 * ma);
      p.vx -= jt * ny; p.vy += jt * nx;
      if (!hit1 && p.n === 1) hit1 = [a.vx, a.vy];
    }
    knock(p, nx, ny, j, a);
    // push apart so they don't stick
    const ov = ra + rp - d; a.x -= nx * ov * (1 / ma) / (1 / ma + 1); a.y -= ny * ov * (1 / ma) / (1 / ma + 1);
    if (p.st !== 0) { p.x += nx * ov / (1 / ma + 1); p.y += ny * ov / (1 / ma + 1); }
    return true;
  };
  let t = 0;
  for (let i = 0; i < 6000; i++) {
    if (opts.record && i % 25 === 0) snap(t);
    // ball: deck friction on the contact slip (same as the lane), then move
    if (ball.y < T.pit) {
      const sx = ball.vx / 12 - (R / 12) * wy, sy = ball.vy / 12 + (R / 12) * wx, s = Math.hypot(sx, sy); // ft/s
      if (s > 0.05) { const ax = -mu * G * sx / s, ay = -mu * G * sy / s; ball.vx += ax * dt; ball.vy += ay * dt; wx += R * ay / k2 * dt; wy -= R * ax / k2 * dt; }
      ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      // a pin the ball has sent leaves faster than the ball and somersaults up off the deck, so the ball runs on under
      // it rather than catching it again (until it lies still); pins sent by other pins it still meets
      for (const p of pins) if (p.st !== 3 && !(p.byBall && p.st === 1) && hit(ball, R, mb, p, T.eBall)) p.byBall = true;
    }
    // moving pins
    let moving = ball.y < T.pit;
    for (const p of pins) {
      if (p.st !== 1) continue;
      const s = Math.hypot(p.vx, p.vy);
      if (s < 2) { p.vx = p.vy = 0; p.st = 2; continue; }
      moving = true;
      const dv = Math.min(s, T.pinMu * G * dt); p.vx -= p.vx / s * dv; p.vy -= p.vy / s * dv;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (Math.abs(p.x) > T.wall) { p.x = Math.sign(p.x) * T.wall; p.vx = -p.vx * T.eWall; p.dx = -p.dx; }
      if (p.y > T.pit || p.y < -24) { p.st = 3; continue; }
      for (const q of pins) if (q !== p && q.st !== 3) {
        if (q.st === 0) hit(p, T.body, 1, q, T.ePin);
        else if (q.st === 1 && q.n > p.n) { // two moving pins: plain disc-disc at their centres
          const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy), rr = 2 * T.body;
          if (d < rr && d > 1e-6) { const nx = dx / d, ny = dy / d, rel = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny; if (rel > 0) { const j = (1 + T.ePin) * rel / 2; p.vx -= j * nx; p.vy -= j * ny; q.vx += j * nx; q.vy += j * ny; } }
        }
      }
    }
    t += dt;
    if (!moving) break;
  }
  if (opts.record) snap(t);
  return { standing: pins.filter(p => p.st === 0).map(p => p.n), frames, hit1, fall: pins.map(p => p.tf ?? null) };
}
/**
 * Strike % and likeliest leaves from a table built by pin-carry-build.mjs: linear in board, entry and weight for the
 * strike %, the nearest cell's leaves. Off the table's boards (a big miss) it carries 0.
 */
export function carryFromTable(T, board, entry, weight = 15) {
  if (!T || !isFinite(board) || !isFinite(entry)) return { strike: NaN, leaves: [] };
  const B = T.boards, E = T.entries, W = T.weights;
  if (board <= B[0] || board >= B.at(-1)) return { strike: 0, leaves: [] };
  const at = (arr, v) => { const x = Math.max(arr[0], Math.min(arr.at(-1), v)); let i = 0; while (i < arr.length - 2 && arr[i + 1] < x) i++; return [i, (x - arr[i]) / (arr[i + 1] - arr[i])]; };
  const [bi, bt] = at(B, board), [ei, et] = at(E, entry), [wi, wt] = at(W, weight);
  let s = 0;
  for (const [dw, fw] of [[0, 1 - wt], [1, wt]]) for (const [de, fe] of [[0, 1 - et], [1, et]]) for (const [db, fb] of [[0, 1 - bt], [1, bt]])
    s += fw * fe * fb * T.strike[(wi + dw) * E.length + ei + de][bi + db];
  const near = T.leaves[(wi + (wt > 0.5 ? 1 : 0)) * E.length + ei + (et > 0.5 ? 1 : 0)][bi + (bt > 0.5 ? 1 : 0)];
  return { strike: s, leaves: near };
}

const leaveKey = s => s.length ? s.join('-') : 'X';
/**
 * Strike chance and likely leaves for a shot: n runs with the pins jittered on their spots (and a hair of board
 * variation). Returns { strike: %, leaves: [[ '10', % ], ...] most likely first }.
 */
export function carry(shot, n = 24, tune) {
  const count = new Map();
  for (let i = 0; i < n; i++) {
    const s = simulateDeck({ ...shot, board: shot.board + (((i * 7919) % 11) / 10 - 0.5) * 0.15 }, { seed: 1000 + i, tune }).standing;
    const k = leaveKey(s); count.set(k, (count.get(k) || 0) + 1);
  }
  const strike = 100 * (count.get('X') || 0) / n;
  const leaves = [...count].filter(([k]) => k !== 'X').map(([k, c]) => [k, 100 * c / n]).sort((a, b) => b[1] - a[1]);
  return { strike, leaves };
}
