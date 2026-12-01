// Strike chance follows the USBC 2014 per-board carry data.  Run:  node --test js/strike.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const h = fs.readFileSync(new URL('../x-ing-pro-shop-lab.html', import.meta.url), 'utf8');
const grab = n => { const i = h.indexOf(`function ${n}(`); let d = 0; for (let k = h.indexOf('{', i); ; k++) { if (h[k] === '{') d++; else if (h[k] === '}' && !--d) return h.slice(i, k + 1); } };
const { strikeChance } = new Function('const clamp = (x, a, b) => Math.max(a, Math.min(b, x));' + h.match(/const CARRY_4DEG = [^;]+;/)[0]
  + ['strikePeak', 'strikeChance'].map(grab).join('\n') + '; return { strikeChance };')();
const near = (a, b, tol = 1.5) => assert.ok(Math.abs(a - b) <= tol, `${a.toFixed(1)} vs ${b}`);

it('at 4 degrees it matches the study board by board', () => {
  for (const [b, p] of [[15.5, 49], [16, 51], [16.5, 58], [17, 76], [17.5, 85], [18, 74]]) near(strikeChance(b, 4), p);
});
it('board 18 carries worse than 17.5; flat entries are narrower; more angle never hurts', () => {
  assert.ok(strikeChance(18, 4) < strikeChance(17.5, 4));
  near(strikeChance(16.5, 2), 30, 4);
  for (const b of [17, 17.5, 18]) assert.ok(strikeChance(b, 8) >= strikeChance(b, 6));
  assert.equal(strikeChance(12, 4), 0); assert.equal(strikeChance(22, 4), 0);
});
