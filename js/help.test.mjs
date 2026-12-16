import { it } from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES, GROUPS, filterArticles, articleById, articleText, chapterHTML, chapterNeighbors } from './help.js';
import { FIGURES } from './help-figures.js';

it('every article has the spec shape, a known group and a unique url-safe id', () => {
  const roles = GROUPS.map(g => g.role), ids = new Set();
  for (const a of ARTICLES) {
    assert.match(a.id, /^[a-z0-9-]+$/, a.id);
    assert.ok(!ids.has(a.id), `duplicate ${a.id}`); ids.add(a.id);
    assert.ok(roles.includes(a.role), a.id);
    assert.ok(['free', 'pro', 'shop'].includes(a.plan), a.id);
    assert.ok(a.title && a.for, a.id);
    if (a.role === 'physics') assert.ok(Number.isInteger(a.chapter) && a.sections.length && a.sections.every(s => s.h && s.p.length), a.id);
    else assert.ok(Array.isArray(a.need) && a.steps.length && a.see.length && a.wrong.length, a.id);
  }
});

it('chapters are numbered 1, 2, 3… with no gaps, every diagram exists, and they render', () => {
  const book = ARTICLES.filter(a => a.chapter).sort((a, b) => a.chapter - b.chapter);
  assert.deepEqual(book.map(a => a.chapter), book.map((_, i) => i + 1));
  for (const a of book) {
    for (const s of a.sections) if (s.fig) assert.ok(FIGURES[s.fig], `${a.id}: no figure ${s.fig}`);
    const html = chapterHTML(a);
    assert.ok(html.includes('In short') && html.includes(a.sections[0].h), a.id);
    if (a.numbers) assert.ok(html.includes('<summary>The numbers</summary>'), a.id);
  }
  assert.equal(chapterNeighbors(book[0]).prev, null);
});

/* Numbers the book quotes, and the code they must still match (spec Q12). If a test here fails, the app changed:
   update the chapter text and this list together. [chapter id, text in the chapter, text in the app's code] */
const QUOTED = [
  ['speed-weight-energy', 'adds 2.5 mph', "b.speedSrc === 'monitor' ? b.speed + 2.5"],
  ['speed-weight-energy', 'a 3.5 lb pin', 'const PIN_LB = 3.5'],
  ['speed-weight-energy', 'board 17½', 'strikeChance(17.5'],
];
it('numbers quoted in How it works still match the app', async () => {
  const { readFileSync } = await import('node:fs');
  const code = readFileSync(new URL('../x-ing-pro-shop-lab.html', import.meta.url), 'utf8');
  for (const [id, quote, src] of QUOTED) {
    assert.ok(articleText(articleById(id)).includes(quote.toLowerCase()), `${id} no longer says “${quote}”`);
    assert.ok(code.includes(src), `the app no longer has “${src}” (quoted in ${id} as “${quote}”)`);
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

it('every bowler step has a picture, and every picture is in help/ (shipped by build-site.js)', async () => {
  const { existsSync } = await import('node:fs');
  for (const a of ARTICLES.filter(a => a.steps))
    for (const s of a.steps) for (const f of [s.img, s.imgPhone].filter(Boolean)) {
      assert.match(f, /^help\/[a-z0-9-]+\.(jpg|svg)$/, a.id);
      assert.ok(existsSync(new URL('../' + f, import.meta.url)), f);
    }
  for (const a of ARTICLES.filter(a => a.role === 'bowler')) assert.ok(a.steps.every(s => s.img), a.id);
});
