// Strike chance comes from the pin-deck sim's table and tracks the USBC 2014 per-board carry data.
// Run:  node --test js/strike.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import { carryFromTable } from './pin-deck.js';
import { PIN_CARRY } from './pin-carry-table.js';

const strike = (b, e, w = 15) => carryFromTable(PIN_CARRY, b, e, w).strike;
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a.toFixed(1)} vs ${b}`);

it('around 4-5 degrees it is the study board by board, leaves included', () => {
  for (const [b, p] of [[15.5, 49], [16, 51], [16.5, 58], [17, 76], [17.5, 85], [18, 74]]) near((strike(b, 4) + strike(b, 5)) / 2, p, 1);
  assert.deepEqual(carryFromTable(PIN_CARRY, 17.5, 4.5, 15).leaves[0], ['9', 8]); // the pocket 9
  assert.deepEqual(carryFromTable(PIN_CARRY, 16.5, 4.5, 15).leaves[1], ['5-8', 11]);
});
it('the pocket carries best; big misses carry nothing; more angle helps a light hit', () => {
  assert.ok(strike(17.25, 5) > strike(15, 5) + 15 && strike(17.25, 5) > strike(19.5, 5) + 15);
  assert.equal(strike(12.5, 4), 0); assert.equal(strike(22.5, 4), 0);
  assert.ok(strike(16.75, 6) > strike(16.75, 1.5));
});
it('a light hit most often leaves the 10, a high one the 4 or the 7', () => {
  const top = (b, e) => carryFromTable(PIN_CARRY, b, e, 15).leaves.slice(0, 2).map(l => l[0]);
  assert.ok(top(16.75, 4.5).includes('10'), top(16.75, 4.5).join(','));
  assert.ok(top(18.5, 4.5).some(k => k === '4' || k === '7'), top(18.5, 4.5).join(','));
});
