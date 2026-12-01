// Tests for surfaceRec in x-ing-pro-shop-lab.html.  Run:  node --test js/surface.test.mjs
import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const h = fs.readFileSync(new URL('../x-ing-pro-shop-lab.html', import.meta.url), 'utf8');
const i = h.indexOf('function surfaceRec('); let d = 0, src;
for (let k = h.indexOf('{', i); ; k++) { if (h[k] === '{') d++; else if (h[k] === '}' && !--d) { src = h.slice(i, k + 1); break; } }
const surfaceRec = new Function(src + '; return surfaceRec;')();
const ball = { cover: 'solid' };

it('heavy oil drops the floor to 500 grit; otherwise the strongest step still starts at 1000', () => {
  assert.equal(surfaceRec(-2, ball, 'heavy').grit, '500');
  assert.equal(surfaceRec(-2, ball, 'medium').grit, '1000');
  assert.equal(surfaceRec(-3, ball, 'light').grit, '500');
  assert.equal(surfaceRec(-1, ball, 'heavy').grit, '1000–1500');
});
