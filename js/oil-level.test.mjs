import { it } from 'node:test';
import assert from 'node:assert/strict';
import { coverStep, OIL_LEVEL } from './oil-level.js';

it('cover step: oil level straight from Medium, 0 when unrated', () => {
  assert.equal(coverStep(1), -2);
  assert.equal(coverStep(3), 0);
  assert.equal(coverStep(5), 2);
  assert.equal(coverStep(null), 0);
  assert.equal(coverStep(0), 0);
});
it('oil level data: levels 1-5 with wording and source', () => {
  for (const [k, v] of Object.entries(OIL_LEVEL)) {
    assert.match(k, /^[^|]+\|[^|]+$/);
    assert.ok(Number.isInteger(v[0]) && v[0] >= 1 && v[0] <= 5, k);
    assert.ok(v[1] && v[2], k);
  }
});
