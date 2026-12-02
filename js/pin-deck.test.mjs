import { it } from 'node:test';
import assert from 'node:assert/strict';
import { simulateDeck, carry, carryFromTable } from './pin-deck.js';

it('pin deck: a pocket hit carries far better than a big miss, and a miss leaves the headpin', () => {
  const pocket = carry({ board: 17.5, entry: 5, mph: 14, weight: 15 }, 20).strike;
  const light = carry({ board: 14.5, entry: 2, mph: 14, weight: 15 }, 20).strike;
  assert.ok(pocket >= 50, `pocket ${pocket}`);
  assert.ok(pocket > light + 20, `pocket ${pocket} vs light ${light}`);
  const wide = simulateDeck({ board: 10, entry: 1, mph: 14, weight: 15 }, { seed: 3 }).standing;
  assert.ok(wide.includes(1) && wide.includes(2), wide.join(','));
});
it('pin deck: same seed, same outcome; recorded frames end with the pins where they lie', () => {
  const a = simulateDeck({ board: 17, entry: 4, mph: 14, weight: 15 }, { seed: 7, record: true });
  const b = simulateDeck({ board: 17, entry: 4, mph: 14, weight: 15 }, { seed: 7 });
  assert.deepEqual(a.standing, b.standing);
  assert.ok(a.frames.length > 5 && a.frames.at(-1).pins.length === 10);
});
it('carry table lookup interpolates board, entry and weight and is 0 off the table', () => {
  const T = { boards: [16, 17, 18], entries: [0, 4], weights: [12, 16],
    strike: [[0, 40, 20], [10, 80, 40], [0, 60, 30], [20, 100, 60]], leaves: [[[], [], []], [[], [['10', 9]], []], [[], [], []], [[], [], []]] };
  assert.equal(carryFromTable(T, 17, 4, 12).strike, 80);
  assert.equal(carryFromTable(T, 16.5, 4, 12).strike, 45);
  assert.equal(carryFromTable(T, 17, 2, 14).strike, 70);
  assert.equal(carryFromTable(T, 15, 4, 12).strike, 0);
  assert.deepEqual(carryFromTable(T, 17.1, 3.9, 12.5).leaves, [['10', 9]]);
});
