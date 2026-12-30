// Tests for js/bowler.js.  Run:  node --test js/bowler.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import * as BW from './bowler.js';

const rec = (id, games, every) => ({ id, ball: { name: 'Ball ' + id, games }, dueEvery: every });

it('care: no interval = count only, never due', () => {
  assert.deepEqual(BW.careState(rec('a', 80)), { games: 80, every: 0, due: false, left: null, last: '' });
  assert.equal(BW.careState(rec('a', 59, 60)).left, 1);
  assert.equal(BW.careState(rec('a', 60, 60)).due, true);
  assert.equal(BW.careState({ ball: {} }).games, 0);
});
it('care: due list across bowlers, most overdue first; serviced starts over', () => {
  const all = { Ann: { arsenal: [rec('a', 70, 60), rec('b', 10, 60)] }, Bo: { arsenal: [rec('c', 100, 50), rec('d', 99)] } };
  assert.deepEqual(BW.dueList(all).map(x => x.r.id), ['c', 'a']);
  const r = BW.markServiced(all.Ann.arsenal[0], '2026-11-30');
  assert.equal(r.ball.games, 0); assert.equal(r.serviced, '2026-11-30');
  assert.match(BW.dueText({ name: 'Ann Lee', ball: 'Phaze', games: 70 }), /^Hi Ann, your Phaze has about 70 games/);
});
it('fit history: entries keep the reason and show only what changed', () => {
  const p = {};
  BW.addFit(p, { date: '2026-01-01', reason: ' first ', fit: { a: '1', b: '2' } });
  BW.addFit(p, { date: '2026-02-01', reason: 'thumb tight', fit: { a: '1', b: '3' } });
  assert.equal(p.fitHistory[0].reason, 'first');
  assert.deepEqual(BW.fitChanges(p.fitHistory[0].fit, p.fitHistory[1].fit, ['a', 'b']), [{ id: 'b', from: '2', to: '3' }]);
  assert.deepEqual(BW.fitChanges(null, { a: '1' }, ['a']), [{ id: 'a', from: '', to: '1' }]);
});
it('next ball: strength follows cover, then RG, then surface; differential does not count', () => {
  const solid = BW.strength({ cover: 'solid', rg: 2.48, diff: 0.05 }, 1.0), pearl = BW.strength({ cover: 'pearl', rg: 2.48, diff: 0.05 }, 1.0);
  assert.ok(solid > pearl);
  assert.ok(BW.strength({ cover: 'pearl', rg: 2.48, diff: 0.05 }, 1.18) > BW.strength({ cover: 'pearl', rg: 2.48, diff: 0.05 }, 0.76));
  assert.ok(BW.strength({ cover: 'hybrid', rg: 2.48, diff: 0.03 }) > BW.strength({ cover: 'hybrid', rg: 2.55, diff: 0.05 }));
  assert.equal(BW.strength({ cover: 'solid', rg: 2.5, diff: 0.06 }), BW.strength({ cover: 'solid', rg: 2.5, diff: 0.02 }));
});
it('next ball: cover step (oil level beyond the specs) moves a ball inside its cover type; none = 0', () => {
  const b = { cover: 'hybrid', rg: 2.5, diff: 0.045 };
  assert.equal(BW.strength(b), BW.strength({ ...b, cs: 0 }));
  assert.equal(BW.strength(b), BW.strength({ ...b, cs: '' }));
  assert.ok(BW.strength({ ...b, cs: 1.2 }) > BW.strength({ ...b, cs: 0.4 }) && BW.strength({ ...b, cs: -0.4 }) > BW.strength({ ...b, cs: -1.5 }));
  assert.equal(BW.strength({ ...b, cs: 9 }), BW.strength({ ...b, cs: 2 })); // clamped
  // the strongest pearl cover still sits below the weakest solid of the same shape: cover type first
  assert.ok(BW.strength({ ...b, cover: 'solid', cs: -2 }) > BW.strength({ ...b, cover: 'pearl', cs: 2 }));
});
it('next ball: fills the biggest gap; empty bag gets the middle; stocked wins a near tie', () => {
  assert.ok(Math.abs(BW.gapTarget([]).at - 2.7) < 1e-9);
  const g = BW.gapTarget([4.4, 4.2]); // only strong balls: the gap is at the weak end
  assert.equal(g.above, 4.2); assert.ok(g.at < 3);
  const m = BW.gapTarget([1.5, 4.4, 1.3, 4.5]); assert.equal(m.below, 1.5); assert.equal(m.above, 4.4); assert.ok(Math.abs(m.at - 2.95) < 1e-9);
  assert.deepEqual(BW.rankNext([{ id: 'a', s: 3.0 }, { id: 'b', s: 3.1, stocked: true }, { id: 'c', s: 4 }], 3.0, 2).map(c => c.id), ['b', 'a']);
});

const play = list => { const f = []; for (const st of list) assert.ok(BW.addBall(f, st), JSON.stringify(st)); return f; };
const X = [], ALL = BW.ALL_PINS;
it('games: perfect game is 300, gutter game 0, all 9-spares = 190', () => {
  assert.equal(BW.gameScore(play(Array(12).fill(X))), 300);
  assert.equal(BW.nextBall(play(Array(12).fill(X))), null);
  assert.equal(BW.gameScore(play(Array(20).fill(ALL))), 0);
  const spares = []; for (let i = 0; i < 10; i++) spares.push([10], []); spares.push([10]);
  assert.equal(BW.gameScore(play(spares)), 190);
});
it('games: open 10th ends after two balls; bonus waits; wrong pins refused; undo', () => {
  const f = play([...Array(18).fill(ALL), [7, 10], [7]]);
  assert.equal(BW.nextBall(f), null); assert.equal(BW.gameScore(f), 9);
  const g = play([X, [10]]); assert.deepEqual(BW.scoreFrames(g).slice(0, 2), [null, null]);
  assert.equal(BW.addBall(g, [5]), false);            // the 5 wasn't standing
  assert.ok(BW.addBall(g, [])); assert.deepEqual(BW.scoreFrames(g).slice(0, 2), [20, null]);
  assert.deepEqual(BW.marks(g[0]), ['X']); assert.deepEqual(BW.marks(g[1]), ['9', '/']);
  BW.undoBall(g); BW.undoBall(g); assert.equal(g.length, 1); assert.deepEqual(BW.nextBall(g), { frame: 1, ball: 0, standing: ALL });
});
it('games: stats count spare tries by leave, best ball per pattern and repeat leaves', () => {
  const mk = (ball, list) => ({ ball, pattern: 'House', frames: play(list) });
  const tenPin = [[10], [10], ...Array(11).fill(X)];   // missed 10 pin, then strikes out
  const g1 = mk('A', tenPin), g2 = mk('A', tenPin), g3 = mk('B', Array(12).fill(X));
  assert.equal(BW.nextBall(g1.frames), null);
  const s = BW.gameStats([g1, g2, g3]);
  assert.equal(s.games, 3); assert.deepEqual(s.byLeave[0], { leave: '10', tries: 2, made: 0 });
  assert.equal(s.best[0].ball, 'B');
  assert.deepEqual(BW.leaveTrends([g1, g2, g1], 5, 3), [{ leave: '10', count: 3, of: 3 }]);
});
it('event bag: start, later and weaker balls first, then the spare, then the strength range', () => {
  const r = (id, s, f, t, spare) => ({ id, s, spare, fresh: { P: f }, trans: { P: t } });
  const rows = [r('strong', 4.5, 60, 40), r('bench', 3.5, 70, 55), r('pearl', 2.5, 50, 65), r('weak', 1.6, 30, 50), r('mid', 3.0, 40, 40), r('spare', 0, 0, 0, true)];
  const { bag, plan } = BW.eventBag(rows, ['P'], 4);
  assert.deepEqual(plan, [{ pat: 'P', start: 'bench', later: 'pearl', last: 'weak' }]);
  assert.deepEqual(bag, ['bench', 'pearl', 'spare', 'weak']);
  assert.deepEqual(BW.eventBag(rows, ['P'], 6).bag.slice(4), ['strong', 'mid']);
});
it('ghost ticks: add keeps order, untick removes, at most 4, no duplicates', () => {
  assert.deepEqual(BW.toggleTick(['a'], 'b', true), ['a', 'b']);
  assert.deepEqual(BW.toggleTick(['a', 'b'], 'a', false), ['b']);
  assert.deepEqual(BW.toggleTick(['a'], 'a', true), ['a']);
  assert.deepEqual(BW.toggleTick(['a', 'b', 'c', 'd'], 'e', true), ['a', 'b', 'c', 'd']);
  assert.deepEqual(BW.toggleTick(['a', 'b', 'c', 'd'], 'c', true), ['a', 'b', 'c', 'd']);
});

it('arsenal edit: the new specs and layout replace the old, the ball keeps its id, dates, notes, care and flare', () => {
  const old = { id: 'x1', date: '2026-10-01', driller: 'Sam', serial: 'S9', notes: 'spare ball', dueEvery: 60, serviced: '2026-11-01',
    flare: [{ in: 2.5, date: '2026-11-20' }], layout: { da: 45 }, weight: '15', ball: { name: 'Phaze', grit: '2000', games: 33 } };
  const fresh = { id: 'new', date: '2026-12-09', driller: '', serial: '', notes: '', layout: { da: 60 }, weight: '14', ball: { name: 'Phaze', grit: '3000', games: 0 } };
  const u = BW.updateRecord(old, fresh, '2026-12-09');
  assert.deepEqual([u.id, u.date, u.driller, u.serial, u.notes, u.dueEvery, u.serviced, u.updated], ['x1', '2026-10-01', 'Sam', 'S9', 'spare ball', 60, '2026-11-01', '2026-12-09']);
  assert.deepEqual([u.layout.da, u.weight, u.ball.grit, u.ball.games], [60, '14', '3000', 33]);
  assert.equal(u.flare, old.flare);
});
it('measured flare: newest first, rounded, at most 10', () => {
  const r = { ball: {} };
  for (let i = 0; i < 12; i++) BW.addFlare(r, 2 + i / 3, 'd' + i);
  assert.equal(r.flare.length, 10); assert.deepEqual(r.flare[0], { in: 5.67, date: 'd11' });
});

it('back end: boards per foot after the hook starts, blank when it cannot be measured', () => {
  assert.equal(BW.backEnd(13.8, 45.3).toFixed(2), '0.94');
  assert.equal(BW.backEnd(17.2, 34.3).toFixed(2), '0.67');
  for (const [s, h] of [[NaN, 40], [12, null], [12, undefined], [3, 58]]) assert.equal(BW.backEnd(s, h), null);
});
