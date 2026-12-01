// One rev/speed balance check: classify and bookCheck both follow the balance table.  Run:  node --test js/balance.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const h = fs.readFileSync(new URL('../x-ing-pro-shop-lab.html', import.meta.url), 'utf8');
const grab = n => { const i = h.indexOf(`function ${n}(`); let d = 0; for (let k = h.indexOf('{', i); ; k++) { if (h[k] === '{') d++; else if (h[k] === '}' && !--d) return h.slice(i, k + 1); } };
const table = h.match(/const BOOK_BALANCE = [^;]+;/)[0];
const { classify, bookCheck } = new Function(table + ['releaseSpeed', 'monitorSpeed', 'classify', 'bookCheck'].map(grab).join('\n') + '; return { classify, bookCheck };')();
const b = (mon, rpm) => ({ speed: mon, speedSrc: 'monitor', revs: rpm, revsTrue: rpm });

it('table middle is matched and both checks agree', () => {
  for (const [mon, rpm] of [[14.5, 225], [16.5, 325], [17.5, 375]]) {
    assert.equal(classify(b(mon, rpm)).cls, 'Matched');
    assert.match(bookCheck(b(mon, rpm)), /in balance/);
  }
});
it('fast for the revs is speed-dominant and "faster than balanced"', () => {
  assert.match(classify(b(18, 300)).cls, /speed-dominant/);
  assert.match(bookCheck(b(18, 300)), /faster than balanced/);
});
it('slow for the revs is rev-dominant and "slower than balanced"', () => {
  assert.match(classify(b(14, 350)).cls, /rev-dominant/);
  assert.match(bookCheck(b(14, 350)), /slower than balanced/);
});
