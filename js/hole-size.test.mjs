// Tests for impossible hole sizes in the fit card (x-ing-pro-shop-lab.html).  Run:  node --test js/hole-size.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const h = fs.readFileSync(new URL('../x-ing-pro-shop-lab.html', import.meta.url), 'utf8');
const grab = n => { const i = h.indexOf(`function ${n}(`); let d = 0; for (let k = h.indexOf('{', i); ; k++) { if (h[k] === '{') d++; else if (h[k] === '}' && !--d) return h.slice(i, k + 1); } };
const M = new Function('const escH = s => s;' + ['holeIn', 'badHoleText', 'fitCC'].map(grab).join('\n') + h.slice(h.indexOf('function parseIn('), h.indexOf('function fmtIn(')) + 'return { holeIn, badHoleText, fitCC };')();

it('keeps real hole sizes and drops impossible ones', () => {
  assert.equal(M.holeIn('31/32'), 31 / 32); assert.equal(M.holeIn('1 1/16'), 1.0625);
  assert.ok(isNaN(M.holeIn('31'))); assert.ok(isNaN(M.holeIn(''))); assert.ok(isNaN(M.holeIn(undefined)));
});
it('an impossible thumb size leaves the spans out and says so', () => {
  const f = { fit_th_size: '31', fit_mf_size: '3/4', fit_mf_sfull: '4', fit_bridge: '1/4', fit_rf_size: '3/4' };
  assert.ok(isNaN(M.fitCC(f).ccM)); assert.equal(M.fitCC(f).space, 1);
  assert.match(M.badHoleText(f), /thumb hole size 31"/);
  assert.equal(M.badHoleText({ ...f, fit_grip: 'Two-handed (no thumb)' }), '');
  assert.equal(M.badHoleText({ ...f, fit_th_size: '1' }), '');
});
it('the whole app script parses (the other tests only read single functions out of it)', () => {
  const run = spawnSync(process.execPath, ['--check', '--input-type=module', '-'], { input: h.match(/<script type="module">([\s\S]*?)<\/script>/)[1], encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
});
