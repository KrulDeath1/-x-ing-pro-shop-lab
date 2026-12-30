// Tests for the photo finders' steps (papSteps, papAfter) in x-ing-pro-shop-lab.html.  Run:  node --test js/photo-steps.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const h = fs.readFileSync(new URL('../x-ing-pro-shop-lab.html', import.meta.url), 'utf8');
const grab = n => { const i = h.indexOf(`function ${n}(`); let d = 0; for (let k = h.indexOf('{', i); ; k++) { if (h[k] === '{') d++; else if (h[k] === '}' && !--d) return h.slice(i, k + 1); } };
// undone = the steps whose mark is missing or outside the ball
const load = (pap, core, undone = [], noThumb = false) => new Function('pap', 'core', 'undone', 'noThumb', `const papNoThumb = () => noThumb; const $ = () => ({ value: core }), papAsk = () => pap.ask, papDone = s => !undone.includes(s), papGo = s => { pap.step = s; };
  ${grab('papSteps')} ${grab('papAfter')} return { papSteps, papAfter };`)(pap, core, undone, noThumb);
const steps = (pap, core = 'asym') => load({ m: {}, ...pap }, core).papSteps().join(' ');
const after = (p, undone) => { const pap = { mode: 'layout', m: {}, ...p }; load(pap, 'asym', undone).papAfter(); return [pap.step, pap.ret]; };

it('lists the steps of each finder', () => {
  assert.equal(steps({ mode: 'ring' }), 'photo edge th mf rf trace result');
  assert.equal(steps({ mode: 'layout' }), 'photo edge th mf rf pin PSA CG result');
  assert.equal(steps({ mode: 'layout' }, 'sym'), 'photo edge th mf rf pin CG result');
  assert.equal(steps({ mode: 'span' }), 'photo edge th mf rf result');
  assert.equal(steps({ mode: 'release' }), 'photo center edge tape result');
});
it('no thumb hole: a centerline step takes its place, and a skipped one is not a missing mark', () => {
  const nt = mode => load({ m: {}, mode }, 'asym', [], true).papSteps().join(' ');
  assert.equal(nt('ring'), 'photo edge mf rf line trace result');
  assert.equal(nt('layout'), 'photo edge mf rf line pin PSA CG result');
  assert.equal(nt('span'), 'photo edge mf rf result');
  const pap = { mode: 'ring', m: {}, step: 'edge', ret: 'result' }; load(pap, 'asym', ['line'], true).papAfter(); assert.equal(pap.step, 'result');
});
it('asks the phone distance only when it is not known, and traces a last ring only when asked to', () => {
  assert.equal(steps({ mode: 'span', ask: true }), 'photo edge th mf rf gap result');
  assert.equal(steps({ mode: 'ring', ask: true, flare: true }), 'photo edge th mf rf trace gap ring2 result');
});
it('goes to the next step, or straight back after a detour', () => {
  assert.deepEqual(after({ step: 'edge' }, []), ['th', null]);
  assert.deepEqual(after({ step: 'edge', ret: 'PSA' }, []), ['PSA', null]);
  assert.deepEqual(after({ step: 'edge', ret: 'PSA' }, ['mf']), ['mf', 'PSA'], 'stops at a mark the new edge left outside');
  assert.deepEqual(after({ step: 'edge', ret: 'result' }, ['CG']), ['result', null], 'a skipped CG is not a missing mark');
});
