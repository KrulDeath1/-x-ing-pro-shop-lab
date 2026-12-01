import { it } from 'node:test';
import assert from 'node:assert/strict';
import { fitOil, expectedOil, coverStep, OIL_LEVEL } from './oil-level.js';

it('oil fit recovers a known linear rule from box specs', () => {
  const truth = s => 1 + (s.cover === 'solid') * 1.5 + (s.cover === 'pearl') * 0.5 + 2 * (s.gritMult - 1) - 20 * (s.rg - 2.5) + 10 * s.diff;
  const rows = [];
  for (const cover of ['solid', 'hybrid', 'pearl', 'urethane']) for (const gritMult of [0.76, 1, 1.18]) for (const rg of [2.47, 2.52, 2.58]) for (const diff of [0.02, 0.05])
    rows.push({ cover, gritMult, rg, diff, mb: 0, lvl: truth({ cover, gritMult, rg, diff }) });
  const coef = fitOil(rows);
  for (const r of rows) assert.ok(Math.abs(expectedOil(coef, r) - r.lvl) < 1e-6);
});
it('cover step: 0 when the specs explain the level, signed and clamped otherwise, 0 when unrated', () => {
  const coef = [3, 0, 0, 0, 0, 0, 0, 0], s = { cover: 'solid', gritMult: 1, rg: 2.5, diff: 0.05 };
  assert.equal(coverStep(3, s, coef), 0);
  assert.equal(coverStep(4, s, coef), 1);
  assert.equal(coverStep(1, { ...s }, [5, 0, 0, 0, 0, 0, 0, 0]), -2);
  assert.equal(coverStep(null, s, coef), 0);
  assert.equal(coverStep(4, s, null), 0);
});
it('oil level data: levels 1-5 with wording and source', () => {
  for (const [k, v] of Object.entries(OIL_LEVEL)) {
    assert.match(k, /^[^|]+\|[^|]+$/);
    assert.ok(Number.isInteger(v[0]) && v[0] >= 1 && v[0] <= 5, k);
    assert.ok(v[1] && v[2], k);
  }
});
