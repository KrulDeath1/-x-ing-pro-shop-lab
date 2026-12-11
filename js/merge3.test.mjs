// Tests for js/merge3.js.  Run:  node --test js/merge3.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import { merge3 } from './merge3.js';

const base = { Ann: { speed: 16, shots: [{ id: 's1', pins: 9 }] }, Bob: { speed: 17, shots: [] } };

it('two devices change different bowlers: both changes stay', () => {
  const pc = { ...base, Ann: { ...base.Ann, speed: 18 } };                      // PC edits Ann
  const phone = { ...base, Cat: { speed: 15, shots: [] } };                     // phone adds Cat
  assert.deepEqual(merge3(base, pc, phone), { Ann: { speed: 18, shots: [{ id: 's1', pins: 9 }] }, Bob: base.Bob, Cat: phone.Cat });
});

it('shots logged on the phone survive a fit change on the PC for the same bowler', () => {
  const pc = { ...base, Ann: { ...base.Ann, speed: 18 } };
  const phone = { ...base, Ann: { ...base.Ann, shots: [...base.Ann.shots, { id: 's2', pins: 10 }] } };
  assert.deepEqual(merge3(base, pc, phone).Ann, { speed: 18, shots: [{ id: 's1', pins: 9 }, { id: 's2', pins: 10 }] });
});

it('a bowler deleted on one device and untouched on the other is deleted', () => {
  const pc = { Ann: base.Ann }, phone = { ...base, Ann: { ...base.Ann, speed: 18 } };
  assert.deepEqual(merge3(base, pc, phone), { Ann: { ...base.Ann, speed: 18 } });
});

it('same value changed on both: this device wins', () => {
  const pc = { ...base, Bob: { ...base.Bob, speed: 19 } }, phone = { ...base, Bob: { ...base.Bob, speed: 14 } };
  assert.equal(merge3(base, pc, phone).Bob.speed, 19);
});

it('id lists (stocked balls) merge as sets', () => {
  assert.deepEqual(merge3(['a', 'b'], ['a', 'b', 'c'], ['b', 'd']), ['b', 'd', 'c']);
});

it('no base (first sync of an old offline edit): nothing from either side is dropped', () => {
  assert.deepEqual(merge3(undefined, { Ann: 1 }, { Bob: 2 }), { Bob: 2, Ann: 1 });
});
