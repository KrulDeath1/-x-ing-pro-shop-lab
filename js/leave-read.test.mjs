// Tests for leaveRead / leaveMove in x-ing-pro-shop-lab.html.  Run:  node --test js/leave-read.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// the functions live inline in the page: pull their source out by name
const h = fs.readFileSync(new URL('../x-ing-pro-shop-lab.html', import.meta.url), 'utf8');
const grab = n => { const i = h.indexOf(`function ${n}(`); let d = 0; for (let k = h.indexOf('{', i); ; k++) { if (h[k] === '{') d++; else if (h[k] === '}' && !--d) return h.slice(i, k + 1); } };
const { leaveRead, leaveMove, moveCheck } = new Function(['pinsTouch', 'leaveInfo', 'leaveRead', 'leaveMove', 'moveCheck'].map(grab).join('\n') + '; return { leaveRead, leaveMove, moveCheck };')();
const read = (pins, type = null, hand = 'R') => { const r = leaveRead(pins, hand, type); return [r.cls, r.hit]; };

it('10 pins are light hits; only a sure pocket hit is a bad break', () => {
  assert.deepEqual(read([10]), ['light', 16.5]);
  assert.deepEqual(read([10], 'ringing'), ['light', 16.5]);
  assert.deepEqual(read([10], 'flat'), ['light', 16]);
  assert.deepEqual(read([10], 'pocket'), ['pocket', 17.5]);
  assert.deepEqual(read([10], 'solid'), ['light', 16.5]); // shots saved before the change
});
it('7, 7-10 and leaves with the 5 are light', () => {
  assert.deepEqual(read([7]), ['light', 15.75]);
  assert.deepEqual(read([7], 'high'), ['pocket', 18]);
  assert.deepEqual(read([7, 10]), ['light', 15.75]);
  for (const p of [[5], [5, 7], [4, 5], [5, 7, 10]]) assert.deepEqual(read(p), ['light', 16]);
});
it('8 is a board light unless sure of the pocket; 9 is a pocket hit unless high', () => {
  assert.deepEqual(read([8]), ['light', 16.5]);
  assert.deepEqual(read([8], 'pocket'), ['pocket', 17.5]);
  assert.deepEqual(read([8, 10]), ['light', 16.5]);
  assert.deepEqual(read([9]), ['pocket', 17.5]);
  assert.deepEqual(read([9], 'high'), ['high', 19]);
  for (const p of [[4, 9], [9, 10], [4, 7, 9, 10]]) assert.deepEqual(read(p), ['high', 19]);
});
it('a lone 4 or 4-10 is a high pocket hit unless the ball covered the headpin', () => {
  assert.deepEqual(read([4]), ['pocket', 18]);
  assert.deepEqual(read([4], 'high'), ['high', 19]);
  assert.deepEqual(read([4, 10]), ['pocket', 18]);
  assert.deepEqual(read([4, 7]), ['high', 19]);
});
it('5-8 and 5-8-10 are light; 2-10 family is a hit behind the headpin', () => {
  assert.deepEqual(read([5, 8]), ['light', 16.5]);
  assert.deepEqual(read([5, 8, 10]), ['light', 16.75]);
  for (const p of [[2, 10], [2, 8, 10], [2, 4, 8, 10], [2, 7, 10]]) assert.deepEqual(read(p), ['vlight', 14]);
  assert.deepEqual(read([2, 4, 5, 8]), ['weak', 17]);
});
it('lefties are mirrored', () => {
  assert.deepEqual(read([6], null, 'L'), ['pocket', 18]);
  assert.deepEqual(read([3, 7], null, 'L'), ['vlight', 14]);
  assert.deepEqual(read([7], null, 'L'), ['light', 16.5]);
  assert.deepEqual(read([10], null, 'L'), ['light', 15.75]);
});
it('labels say what the hit was', () => {
  assert.equal(leaveRead([10], 'R', 'ringing').label, 'Ringing 10 – a touch light');
  assert.equal(leaveRead([10], 'R', null).label, '10 pin – a touch light');
  assert.equal(leaveRead([1, 2, 4], 'R').label, 'Missed the head pin – way light');
});
it('a light hit always shows both reads, whatever the lane setting', () => {
  const ten = leaveRead([10], 'R', 'ringing');
  for (const cond of ['fresh', 'trans']) {
    const m = leaveMove(ten, 'R', { shape: 'house', cond });
    assert.match(m, /<span class="mv">• <b>Ball skidding long, hooking late<\/b> \(carry down.*1 and 1 right \(feet 1, eyes 1\) \(or just ½ board right/);
    assert.match(m, /<b>Ball hooking early and dying<\/b> \(roll out.*Move 1 and 1 left \(feet 1, eyes 1\)\. Go to a stronger ball/);
    assert.match(m, /If two moves don’t fix it, change balls\.<\/span>$/);
  }
  const light = leaveMove(leaveRead([7, 10], 'R'), 'R', { shape: 'house' });
  assert.match(light, /2 and 2 right \(feet 2, eyes 2\), same ball, or a stronger ball/);
  assert.match(light, /2 and 1 left \(feet 2, eyes 1\) or 3 and 2 left \(feet 3, eyes 2\)/);
  assert.match(leaveMove(leaveRead([2, 10], 'R'), 'R', { shape: 'house' }), /big move: 5 and 5 left \(feet 5, eyes 5\) or 5 and 3 left/);
});
it('sport: carry down stays and changes the ball; roll out moves parallel', () => {
  const m = leaveMove(leaveRead([7, 10], 'R'), 'R', { shape: 'sport', cond: 'fresh' });
  assert.match(m, /carry down.*Stay and get the ball reading earlier.*more oil/);
  assert.match(m, /roll out.*Move 2 and 2 left \(feet 2, eyes 2\)/);
  assert.doesNotMatch(m, /right \(feet/);
});
it('a lefty is mirrored', () => {
  const m = leaveMove(leaveRead([7], 'L', 'ringing'), 'L', { shape: 'house' });
  assert.match(m, /carry down.*1 and 1 left \(feet 1, eyes 1\)/);
  assert.match(m, /roll out.*Move 1 and 1 right/);
  assert.match(leaveMove(leaveRead([4, 6], 'L'), 'L', { shape: 'house' }), /2 and 1 right/);
});
it('high, nose and Brooklyn hits keep a single tip: speed, tilt, loft or a weaker ball, then a move in', () => {
  const hi = leaveRead([4, 6], 'R');
  for (const shape of ['house', 'sport']) for (const rd of [hi, leaveRead([1, 3, 6], 'R'), leaveRead([9], 'R', 'high')]) {
    const m = leaveMove(rd, 'R', { shape, cond: 'fresh' });
    assert.doesNotMatch(m, /class="mv"|right/);
    assert.match(m, /speed.*left \(feet/);
  }
  assert.match(leaveMove(hi, 'R', { shape: 'house' }), /more speed.*2 and 1 left \(feet 2, eyes 1\) or 3 and 2 left/);
  assert.match(leaveMove(hi, 'R', { shape: 'sport' }), /2 and 2 left \(feet 2, eyes 2\)/);
  assert.match(leaveMove(leaveRead([4], 'R'), 'R'), /stay put/);
  assert.match(leaveMove(leaveRead([9], 'R', 'pocket'), 'R'), /stay put/);
});
it('the likely cause of a light hit goes first: carry down early in a session, roll out later', () => {
  const ten = leaveRead([10], 'R', 'ringing'), first = m => m.indexOf('carry down') < m.indexOf('roll out') ? 'cd' : 'ro';
  assert.equal(first(leaveMove(ten, 'R', { shape: 'house' }, 'early')), 'cd');
  assert.equal(first(leaveMove(ten, 'R', { shape: 'house' }, 'late')), 'ro');
  assert.match(leaveMove(ten, 'R', { shape: 'house' }, 'late'), /roll out, the likely one/);
  assert.equal(first(leaveMove(ten, 'R', { shape: 'house' })), 'cd');
});
it('a weak (rolled out) hit gets a big move in and a stronger ball', () => {
  assert.match(leaveMove(leaveRead([2, 4, 5, 8], 'R'), 'R', { shape: 'house' }), /5 and 5 left \(feet 5, eyes 5\) or 5 and 3 left.*stronger ball/);
});
it('two line moves, or a move that flipped the miss, means change balls', () => {
  const fr = (balls, move) => ({ balls, ...(move ? { move } : {}) }), L = { feet: 1, eyes: 1, dir: 'right' };
  const g = frames => ({ frames: [...frames, fr([[10]])] }), rd = leaveRead([10], 'R', null);
  assert.equal(moveCheck(g([fr([[10]], L)]), 'R', rd), '');
  assert.equal(moveCheck(g([fr([[10]], L), fr([[7]], L)]), 'R', rd), 'two');
  assert.equal(moveCheck(g([fr([[4, 6]], L)]), 'R', rd), 'flip');
  assert.equal(moveCheck(g([fr([[10]], L), fr([[10]], { ball: 'stronger' }), fr([[10]], L)]), 'R', rd), ''); // counts again after a ball change
  assert.equal(moveCheck(g([fr([[10]], L), fr([[7]], L)]), 'R', leaveRead([9], 'R', 'pocket')), ''); // pocket hit: no move needed
});
