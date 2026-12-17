import { it } from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES, GROUPS, filterArticles, articleById, articleText, chapterHTML, chapterNeighbors } from './help.js';
import { FIGURES } from './help-figures.js';
import { WIDGETS, axes, rgAbout } from './help-widgets.js';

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
  for (const a of book) for (const s of a.sections) if (s.widget) assert.ok(WIDGETS[s.widget], `${a.id}: no widget ${s.widget}`);
});

it('the RG-about-the-PAP diagram does the app’s math: chapter 4’s worked example', () => {
  const R = 27 / (2 * Math.PI), at = (lat, lon) => ({ lat, lon });
  // PAP at the pole of this frame, pin 4.5" away, PSA lined up behind the pin (90° past it)
  const th = 4.5 / R, pin = at(0, th), psa = at(0, th + Math.PI / 2), ax = axes(pin, psa);
  assert.equal(rgAbout(ax, [0, 0, 1], 2.5, 0.05, 0.015).toFixed(3), '2.538');
  assert.equal(rgAbout(ax, ax.low, 2.5, 0.05, 0.015).toFixed(3), '2.500'); // spinning on the pin = low RG
});

/* Numbers the book quotes, and the code they must still match (spec Q12). If a test here fails, the app changed:
   update the chapter text and this list together. [chapter id, text in the chapter, text in the app's code] */
const QUOTED = [
  ['speed-weight-energy', 'adds 1.5 mph', "b.speedSrc === 'monitor' ? b.speed + 1.5"],
  ['speed-weight-energy', 'a 3.5 lb pin', 'const PIN_LB = 3.5'],
  ['speed-weight-energy', 'board 17½', 'strikeChance(17.5'],
  ['revs-rev-rate', 'under 250 is low, 250 to 350 medium, 350 to 450 high', "rpm < 250 ? 'Low revs' : rpm < 350 ? 'Medium revs' : rpm < 450 ? 'High revs'"],
  ['revs-rev-rate', '50 × monitor mph − 500', 'const expected = 50 * mon - 500'],
  ['revs-rev-rate', 'under 0.85 strongly speed-dominant, 0.85–0.95 speed-dominant, 0.95–1.10 matched, 1.10–1.30', "ratio < 0.85 ? 'Strongly speed-dominant' : ratio < 0.95 ? 'Speed-dominant' : ratio <= 1.10 ? 'Matched' : ratio <= 1.30"],
  ['revs-rev-rate', 'uses two thirds of it', "b.revSrc === 'tracking' ? 2 / 3 : 1"],
  ['revs-rev-rate', 'rings × (monitor speed + 1) × 88 ÷ pattern length', 'n * (s + 1) * 88 / L'],
  ['revs-rev-rate', 'revolutions ÷ frames × frames per second × 60', 'r / f * fps * 60'],
  ['axis-pap-tilt-rotation', 'about 5¼" over and ½" up', 'id="papOver" value="5 1/4"'],
  ['axis-pap-tilt-rotation', 'over 20°', 'if (tilt.v > 20)'],
  ['axis-pap-tilt-rotation', 'under 10°', 'else if (tilt.v < 10)'],
  ['axis-pap-tilt-rotation', 'past 60°', 'if (rot.v > 60)'],
  ['axis-pap-tilt-rotation', 'or 45° if you don’t pick one', 'return { v: m || 45, est: true }'],
  ['axis-pap-tilt-rotation', '27" around', 'const R = 27 / (2 * Math.PI)'],
  ['inside-the-ball', '1" from the thumb hole toward your PAP side', 'const SYM_PSA_OFF = 1'],
  ['inside-the-ball', 'lowers it 0.007 for pin-down', 'PIN_DOWN_RG = -0.007'],
  ['layouts', '50° × 4½" × 40°', "'0': { da: 50, p2p: 4.5, val: 40"],
  ['layouts', '25° × 3⅜" × 30°', "'-3': { da: 25, p2p: 3.375, val: 30"],
  ['layouts', '80° × 6" × 65°', "'4': { da: 80, p2p: 6, val: 65"],
  ['layouts', 'narrow under 85°, neutral 85–105°, wide over 105°', 'const N_NARROW = 85, N_WIDE = 105'],
  ['layouts', 'capped at two either way', 'clamp(adj, -2, 2)'],
  ['layouts', '44 feet or more', 'lane.len >= 44'],
  ['layouts', '37 feet or less', 'lane.len <= 37'],
  ['layouts', '500 abralon at the strongest end', "s <= -3 || (s <= -2 && vol === 'heavy') ? ['500'"],
  ['cover-surface-oil', '0.02 in oil, 0.155 on dry boards', 'const MU_OIL = 0.02, MU_DRY = 0.155'],
  ['cover-surface-oil', 'solid 1.15 / 1.12, hybrid 1.00 / 1.08, pearl 0.80 / 1.05, urethane 1.35 / 0.70, plastic 0.55 / 0.35', "solid: { oil: 1.15, dry: 1.12 }, hybrid: { oil: 1.0, dry: 1.08 }, pearl: { oil: 0.8, dry: 1.05 }, urethane: { oil: 1.35, dry: 0.7 }, plastic: { oil: 0.55, dry: 0.35 }"],
  ['cover-surface-oil', '500 = 1.30, 1000 = 1.18, 2000 = 1.00, 4000 = 0.87, polish = 0.76', "'500': 1.3, '1000': 1.18, '1500': 1.1, '2000': 1.0, '3000': 0.92, '4000': 0.87, '1500p': 0.85, 'polish': 0.76"],
  ['cover-surface-oil', 'a quarter in thick oil, 1.3 times in the thinnest', '(0.25 + 1.05 * clamp(thin, 0, 1))'],
  ['cover-surface-oil', 'fast 1.5 ×, medium 1 ×, slow 0.55 ×', 'const ABSORB_RATE = { fast: 1.5, med: 1, slow: 0.55 }'],
  ['cover-surface-oil', '10% × (1 − e^(−games ÷ 70))', 'const WEAR_G = 70, WEAR_MAX = 0.10'],
  ['cover-surface-oil', 'each step moderate (10%)', 'const CR_OIL = 0.1, CR_DRY = 0.1'],
  ['how-a-ball-moves', 'dropped to three quarters', 'p.slip < 0.75 * s0'],
  ['oil-patterns', 'exit board = pattern length − 31', 'clamp(len - 31, 2, 20)'],
  ['oil-patterns', 'outside 5 boards 45%, next 3 boards 60%, next 4 boards 80%', 'edge < 5 ? 0.45 : edge < 8 ? 0.6 : edge < 12 ? 0.8 : 1'],
  ['oil-patterns', 'keeps 85% on the outside 5 boards', 'else o *= edge < 5 ? 0.85 : 1'],
  ['oil-patterns', 'about half their oil on the right-hander’s side, 85% on the left-hander’s side', "lane.hand === 'L' ? 0.85 : 0.45"],
  ['oil-patterns', 'feet 2 boards left and your target 1 board left', 'const mv = (f, e, d) => `${f} and ${e} ${d} (feet ${f}, eyes ${e})`'],
  ['pocket-carry', '15½: 49%, 16: 51%, 16½: 58%, 17: 76%, 17½: 85%, 18: 74%', '(15.5: 49, 16: 51, 16.5: 58, 17: 76, 17.5: 85, 18: 74 at ~4 deg)'],
  ['leaves-spares', 'pins 12" apart, rows 10⅜" apart, the headpin 60 ft', 'Headpin 720" from the foul line, rows 10.375" apart, pins 12" apart'],
  ['leaves-spares', 'about 187" out, each arrow toward the gutter 6" closer', 'arY = 187 - 6 * Math.abs(arrow - 4)'],
  ['leaves-spares', 'flat 10 ≈ board 16, ringing 10 ≈ 16½, light 7 ≈ 15¾', "{ cls: 'light', hit: 15.75, label: `${nm} pin – light` }"],
  ['leaves-spares', 'nose hit (4-6) ≈ 20, way light (2-10) ≈ 14', "{ cls: 'high', hit: 20, label: 'Nose hit' }"],
  ['adjusting', 'start about a foot farther back', 'add a little speed (start about a foot farther back)'],
  ['adjusting', 'if two moves don’t fix it, change balls', 'If two moves don’t fix it, change balls.'],
  ['adjusting', 'way light → 5 and 5 or 5 and 3 in', 'Make a big move: ${mv(5, 5, inn)} or ${mv(5, 3, inn)}'],
  ['how-the-app-works', 'steps of a thousandth of a second', 'dt = 0.001'],
  ['how-the-app-works', '0.02 in oil, 0.155 dry', 'const MU_OIL = 0.02, MU_DRY = 0.155'],
  ['words-drillers-use', 'up to 3 oz', 'const STATIC_MAX = 3'],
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
