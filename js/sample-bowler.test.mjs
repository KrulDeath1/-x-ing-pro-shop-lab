import { it } from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE_NAME, SAMPLE_BOWLER as S, withoutSample } from './sample-bowler.js';
import * as BL from './bowler.js';

it('the sample is flagged, named as it is listed, and dated', () => {
  assert.equal(S.sample, true);
  assert.equal(S.bName, SAMPLE_NAME);
  assert.ok(S.created <= S.saved);
});

it('every arsenal ball has an id, a ball and a layout the app can load', () => {
  const ids = new Set();
  for (const r of S.arsenal) {
    assert.ok(r.id && !ids.has(r.id)); ids.add(r.id);
    assert.ok(r.ball?.name && r.presetId && r.layout && r.bowler && r.fit, r.id);
  }
});

it('both games are finished and score like a real sheet', () => {
  for (const g of S.games) {
    assert.equal(BL.nextBall(g.frames), null, g.id); // nothing left to bowl
    const score = BL.scoreFrames(g.frames).at(-1);
    assert.ok(score > 150 && score <= 300, `${g.id}: ${score}`);
  }
});

it('saving keeps every real bowler and drops only the sample', () => {
  const real = { saved: '2026-12-01', arsenal: [{ id: 'a' }] };
  assert.deepEqual(withoutSample({ Pat: real, [SAMPLE_NAME]: structuredClone(S), Lee: {} }), { Pat: real, Lee: {} });
  assert.deepEqual(withoutSample({ 'Sample bowler': real }), { 'Sample bowler': real }); // a real bowler with that name stays
  assert.deepEqual(withoutSample({}), {});
});
