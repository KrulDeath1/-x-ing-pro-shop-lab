/* Robot vs sim: throws every Radical robot shot (robot-data/*.csv) through the app's own sim and returns one row per shot.
   Runs inside the app page (it needs the app's module code): open the app, then in the console
     await import('/robot-data/sim-compare.browser.js').then(m => m.run())
   It re-imports the app's module script with its functions exposed, so the numbers are exactly what the app computes.
   shortcut: re-running the app module also re-runs its startup in the page; only use a throwaway tab for this. */

// Easy Street (Kegel Recreation, 7938), from the pattern sheet: [start, stop, loads, uL, from ft, to ft]
export const EASY_STREET = { n: 'Easy Street', d: 39, ra: 12, v: 22.4, b: 34, t: 'KEGEL',
  f: [[2, 2, 2, 50, 0, 2.5], [10, 10, 4, 50, 2.5, 12.7], [11, 11, 2, 50, 12.7, 17.8], [13, 13, 4, 50, 17.8, 28], [2, 2, 0, 50, 28, 33], [2, 2, 0, 50, 33, 39]],
  r: [[2, 2, 0, 50, 39, 33], [14, 14, 2, 50, 33, 27.9], [13, 13, 4, 50, 27.9, 17.7], [12, 12, 4, 50, 17.7, 9.8], [11, 11, 2, 50, 9.8, 5.9], [2, 2, 0, 50, 5.9, 0]] };

const EXPOSE = ['readState', 'throwFor', 'estTilt', 'estRot', 'resolveLayout', 'placeAll', 'drilledSpecs', 'inertia', 'makeFriction',
  'releaseOrientation', 'simulate', 'motionStats', 'aim', 'alphaThrough', 'bestStrikeLine', 'pocketImpact', 'strikeChance', 'deckRun',
  'impactFromDeck', 'interpAtY', 'allBalls', 'dbBall', 'machineLay', 'playSpread', 'effectiveLength', 'laneSide', 'CONTACT_Y', 'D2R'];

async function loadSim() {
  if (window.__sim) return window.__sim;
  const html = await (await fetch('/x-ing-pro-shop-lab.html')).text();
  const start = html.indexOf('<script type="module">') + '<script type="module">'.length;
  let src = html.slice(start, html.indexOf('</script>', start));
  src = src.replaceAll("from './js/", `from '${location.origin}/js/`) + `\nwindow.__sim = { ${EXPOSE.join(', ')} };\n`;
  await import(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
  return window.__sim;
}

const csv = async p => { const [h, ...rows] = (await (await fetch(p)).text()).trim().split(/\r?\n/).map(l => l.split(','));
  return rows.map(r => Object.fromEntries(h.map((k, i) => [k, r[i] === '' || r[i] == null ? NaN : isNaN(+r[i]) ? r[i].trim() : +r[i]]))); };

export async function run(only = () => true) {
  const S = await loadSim();
  const styles = await csv('/robot-data/easy-street-styles.csv'), shots = (await csv('/robot-data/easy-street-shots.csv')).filter(only);
  const pat = { ...EASY_STREET }; const m = S.machineLay(pat); pat.grid = S.playSpread(m.grid); pat.eff = S.effectiveLength(pat);
  const st0 = S.readState();
  const lane = { ...st0.lane, pat, grid: S.laneSide(pat.grid, 'R'), len: 39, vol: 'light', shape: 'house', eff: pat.eff, cond: 'fresh', hand: 'R',
    calibKey: 'robot', calib: 1, calibOil: 1, auto: true, mode: 'auto', mine: null };
  const balls = S.allBalls();
  const out = [];
  for (const s of shots) {
    const sty = styles.find(x => x.style.toLowerCase() === String(s.style).toLowerCase());
    const rec = balls.find(b => b.brand === 'Radical' && b.name.toLowerCase() === s.ball.replace(/^radical /i, '').toLowerCase());
    if (!sty || !rec) { out.push({ ball: s.ball, style: s.style, error: !sty ? 'style not found' : 'ball not found' }); continue; }
    const ball = { ...S.dbBall(rec, 15) };
    const [da, p2p, val] = String(s.layout).split(/\s*x\s*/i).map(Number);
    const b = { ...st0.b, hand: 'R', papOver: sty.papOver, papUp: sty.papUp, speed: sty.speed, speedSrc: 'release', revs: sty.revs, revsTrue: sty.revs,
      revSrc: 'true', refWt: null, refRg: null, tilt: sty.tilt, rotation: sty.rot };
    const L = S.resolveLayout({ sys: 'dual', da, p2p, val, pin: s.pin === 'down' ? 'down' : 'up' }, ball), geo = S.placeAll(b, ball, st0.grip, L);
    const spec = S.drilledSpecs(ball, L, geo), th = b.tilt * S.D2R, ph = b.rotation * S.D2R;
    const axis = [-Math.cos(th) * Math.cos(ph), -Math.cos(th) * Math.sin(ph), Math.sin(th)];
    const cfg = { ...S.throwFor(b, ball), tilt: b.tilt, rot: b.rotation, laydown: s.laydown, inert: S.inertia(spec, geo),
      fr: S.makeFriction(lane, ball, L, spec), q0: S.releaseOrientation(b, geo, axis) };
    const boardAt = (pts, y) => { const p = S.interpAtY(pts, y); return p ? p.b : NaN; };
    // 1. the robot's own line (laydown -> target at the arrows): where does the sim's ball reach the pins?
    const rl = S.simulate(cfg, S.alphaThrough(cfg, s.target)), robotLinePins = boardAt(rl.pts, S.CONTACT_Y);
    // 2. from the robot's laydown, aimed at the pocket: shape, entry, pin deck
    const a = S.aim(cfg), r = S.simulate(cfg, a.alpha), ms = S.motionStats(r, a.alpha);
    const crossed = (s.laydown - ms.bpBoard) + (ms.pins - ms.bpBoard), hookPower = ms.pins - boardAt(r.pts, 39);
    // Radical / Specto zones: entry angle = 51-55 ft, impact angle = 57-59.5 ft (the sim's own "entry" is at 60 ft)
    const ang = y => { const p = S.interpAtY(r.pts, y); return p ? Math.atan2(-p.vx, p.vy) * 180 / Math.PI : NaN; };
    const zone = (a, b) => [0, 1, 2, 3, 4].reduce((t, i) => t + ang(a + (b - a) * i / 4), 0) / 5;
    const im = S.pocketImpact(r, 15), dk = im && !im.miss ? S.deckRun(im, r) : null; if (dk) S.impactFromDeck(im, dk);
    let exit = NaN;
    if (dk) { const F = dk.frames, Y = 34, k = F.findIndex(f => f.ball[1] >= Y), f = k > 0 ? F[k - 1] : null, g = k > 0 ? F[k] : F.at(-1);
      const x = f ? f.ball[0] + (g.ball[0] - f.ball[0]) * (Y - f.ball[1]) / (g.ball[1] - f.ball[1]) : g.ball[0]; exit = 20 - x / (41.5 / 39); }
    // 3. Auto line for this ball, layout and style
    const au = S.bestStrikeLine(cfg, lane, 15, 2);
    const auArrows = au ? boardAt(au.run.pts, 15.5) : NaN;
    out.push({ ball: s.ball.replace(/^radical /, ''), layout: `${da}x${p2p}x${val}${s.pin === 'down' ? ' pin down' : ''}`, style: s.style, mph: sty.speed, rpm: sty.revs,
      laydown: s.laydown, target: s.target, simPinsOnRobotLine: robotLinePins,
      crossed: [s.boardsCrossed, crossed], hookPower: [s.hookPower, hookPower], entry: [s.entry, zone(51, 55)], impact: [s.impact, zone(57, 59.5)], at60: ms.entry, exit: [s.exit, exit],
      simArrows: ms.arrows, simBp: ms.bpBoard, simBpFt: ms.bpFt, simHookStart: ms.hookStart, aimStatus: a.status,
      autoLay: au?.c.laydown, autoArrows: auArrows, autoExp: au?.exp, strikeRobotLine: im && !im.miss ? S.strikeChance(im.board, im.entry, 15) : 0 });
  }
  window.__robot = out;
  return out;
}
