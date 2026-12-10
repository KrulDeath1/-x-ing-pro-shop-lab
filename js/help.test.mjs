import { it } from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES, GROUPS, filterArticles, articleById } from './help.js';

it('every article has the spec shape, a known group and a unique url-safe id', () => {
  const roles = GROUPS.map(g => g.role), ids = new Set();
  for (const a of ARTICLES) {
    assert.match(a.id, /^[a-z0-9-]+$/, a.id);
    assert.ok(!ids.has(a.id), `duplicate ${a.id}`); ids.add(a.id);
    assert.ok(roles.includes(a.role), a.id);
    assert.ok(['free', 'pro', 'shop'].includes(a.plan), a.id);
    assert.ok(a.title && a.for, a.id);
    assert.ok(Array.isArray(a.need) && a.steps.length && a.see.length && a.wrong.length, a.id);
  }
});

it('article text uses only <b>, <i> and &amp; markup', () => {
  for (const a of ARTICLES) {
    const all = JSON.stringify(a);
    assert.deepEqual(all.match(/<\/?(?!b>|i>|\/b>|\/i>)[^>]*>/g), null, a.id);
    assert.deepEqual(all.match(/&(?!amp;)/g), null, a.id);
  }
});

it('filter matches every word anywhere in the article, ignoring case and markup', () => {
  assert.equal(filterArticles('').length, ARTICLES.length);
  assert.deepEqual(filterArticles('wax PENCIL').map(a => a.id), ['pap-trace']);
  assert.ok(filterArticles('stand on').some(a => a.id === 'spare-system'));
  assert.deepEqual(filterArticles('zzz'), []);
  assert.equal(articleById('log-a-game').title, 'Log a game');
  assert.equal(articleById('nope'), undefined);
});
