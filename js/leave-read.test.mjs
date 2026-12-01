// Tests for leaveRead / leaveMove in x-ing-pro-shop-lab.html.  Run:  node --test js/leave-read.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// the functions live inline in the page: pull their source out by name
const h = fs.readFileSync(new URL('../x-ing-pro-shop-lab.html', import.meta.url), 'utf8');
const grab = n => { const i = h.indexOf(`function ${n}(`); let d = 0; for (let k = h.indexOf('{', i); ; k++) { if (h[k] === '{') d++; else if (h[k] === '}' && !--d) return h.slice(i, k + 1); } };
const { leaveRead, leaveMove } = new Function(['pinsTouch', 'leaveInfo', 'leaveRead', 'leaveMove'].map(grab).join('\n') + '; return { leaveRead, leaveMove };')();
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
it('small misses get small moves', () => {
  assert.match(leaveMove(leaveRead([10], 'R', 'ringing'), 'R'), /feet ½ board right/);
  assert.match(leaveMove(leaveRead([7, 10], 'R'), 'R'), /2 boards light: move your feet and target 1 board right/);
  assert.match(leaveMove(leaveRead([4], 'R'), 'R'), /stay put/);
  assert.match(leaveMove(leaveRead([9], 'R', 'pocket'), 'R'), /stay put/);
});
