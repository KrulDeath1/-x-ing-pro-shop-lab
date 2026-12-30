// Retakes every Help picture (help/*.jpg) from the running app, with a highlight burned in around what each step points at.
// Dev-only, never shipped (build-site.js copies help/, not tools/). One command, from this folder:
//   npm install && npx playwright install chromium   (first time only)
//   npm run shots
// The browser is a throwaway profile that looks signed in but is offline: every Supabase request is blocked, so nothing
// is read from or saved to a real account. The Supabase library itself is swapped for fake-supabase.js, which answers
// the work board and customer list from made-up rows (so those pictures aren't empty) and everything else as offline. Signed in with no bowlers of its own, the app opens on the Sample bowler.
// The PAP-trace photo steps are hand-drawn diagrams (help/pap-*.svg), not taken here.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../', import.meta.url));
const out = path.join(root, 'help');
const PORT = 5329;
const FAKE = readFileSync(new URL('./fake-supabase.js', import.meta.url), 'utf8');
const SIZES = {
  desktop: { viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2 }, // 2x, like the phone: the Help pages mark every picture "2x" so it shows at real size
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

// helpers the shots use to get the page into the right state
const go = v => async p => { await p.evaluate(v => { location.hash = v; }, v); await p.waitForTimeout(300); };
const openInputs = async p => { if (await p.locator('#inSum').isVisible()) { await p.click('#inSum'); await p.waitForTimeout(200); } };
const laneTab = t => async p => { await go('lane')(p); if (await p.locator('#laneTabs').isVisible()) await p.click(`#laneTabs [data-lt="${t}"]`); await p.waitForTimeout(300); };
const panel = name => async p => { // phone: swipe the ball motion carousel to a panel
  await p.evaluate(n => [...document.querySelectorAll('#mPanels button')].find(b => b.textContent === n)?.click(), name);
  await p.waitForTimeout(700);
};
const hoverJob = id => p => p.hover(`.wb-card[data-id=${id}]`); // a board card's move buttons show on hover
const steps = (...fs) => async p => { for (const f of fs) await f(p); };
const gameMode = async p => { await laneTab('shots')(p); await p.click('#logMode [data-lm="game"]'); };
const wizard = async p => { await gameMode(p); await p.click('#gwOpen'); await p.waitForSelector('#gw[open], #gw:not([hidden])'); await p.waitForTimeout(300); };
const tapPins = (...ns) => async p => { for (const n of ns) await p.locator(`#gwDeck [data-pin="${n}"]`).click(); };
// the Sample bowler can't log games, so the game wizard shots save its numbers as a bowler of this throwaway profile
const own = async p => { await openInputs(p); await p.fill('#bName', 'My bowler'); await p.click('#bSave'); await openInputs(p); };
const noBowler = async p => { await openInputs(p); await p.selectOption('#bSaved', ''); await p.fill('#bName', ''); await openInputs(p); };
// a drawn ball (PAP 5" over, 1/2" up, seen from 3 ft) taken through the PAP steps to the answer; points are photo pixels
const papResult = async p => {
  const W = 720, H = 960, C = [372, 465], R = 235, holes = [[317, 596], [291, 335], [345, 334]];
  const ring = [[208, 305], [197, 325], [188, 348], [180, 372], [175, 399], [173, 427], [173, 456], [175, 483], [179, 512], [186, 540], [196, 568], [207, 593], [220, 616], [234, 637], [250, 655], [262, 666]];
  const url = await p.evaluate(([W, H, C, R, holes, ring]) => {
    const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d'), disc = (q, r, f) => { x.fillStyle = f; x.beginPath(); x.arc(...q, r, 0, 7); x.fill(); };
    x.fillStyle = '#b9ab95'; x.fillRect(0, 0, W, H); const g = x.createRadialGradient(C[0] - 70, C[1] - 80, 20, ...C, R); g.addColorStop(0, '#6d49a8'); g.addColorStop(1, '#2d1650'); disc(C, R, g);
    holes.forEach((q, i) => disc(q, i ? 21 : 26, '#080808')); x.strokeStyle = '#ffe600'; x.lineWidth = 3; x.beginPath(); ring.forEach(q => x.lineTo(...q)); x.stroke();
    return c.toDataURL('image/png');
  }, [W, H, C, R, holes, ring]);
  await p.click('#btnPapRing');
  await p.setInputFiles('#papFile', { name: 'ball.png', mimeType: 'image/png', buffer: Buffer.from(url.split(',')[1], 'base64') });
  const next = () => p.click('#papNext:not([disabled])'), at = async (q, whole) => { // photo pixels to the screen: the whole photo, or cropped to the ball
    const b = await p.locator('#papCanvas').boundingBox(), h = R * 1.08, k = b.width / (whole ? W : 2 * h); return [b.x + (q[0] - (whole ? 0 : C[0] - h)) * k, b.y + (q[1] - (whole ? 0 : C[1] - h)) * k]; };
  await next(); await p.mouse.click(...await at([C[0] + 40, C[1] + 150], true)); await next();
  for (const q of holes) { await p.mouse.click(...await at(q)); await next(); }
  const [a, ...rest] = await Promise.all(ring.map(q => at(q))); await p.mouse.move(...a); await p.mouse.down(); for (const q of rest) await p.mouse.move(...q); await p.mouse.up(); await next();
  if (await p.locator('#papGap').isVisible()) { await p.selectOption('#papGap', '36'); await next(); }
};
const game = (...fs) => steps(own, wizard, ...fs);

/* Each shot: file name (help/<name>.jpg), the view to set up (prep), what to highlight (mark: CSS selectors, one box
   around them all), and what to crop to (frame: a selector list, cropped to all its matches; default the whole screen). size: 'desktop' (default), 'phone' or 'both'
   (both writes <name>.jpg and <name>-phone.jpg; only where the phone layout truly differs). plan: 'pro' shows a Pro account. */
const SHOTS = [
  // Getting around
  { name: 'getting-around-1', prep: go('drill'), mark: ['nav.views'], frame: 'header .brand, nav.views' },
  { name: 'getting-around-2', prep: go('drill'), mark: ['#inSum'], frame: '#inSum, #layCard h2' },
  { name: 'getting-around-3', prep: go('drill'), mark: ['#btnRec'], frame: 'header .brand, header .hgroup' },
  { name: 'getting-around-4', prep: go('drill'), mark: ['#modeSeg'], frame: '#modeSeg, header label[data-plan=compare]' },
  { name: 'getting-around-5', size: 'phone', prep: steps(go('drill'), p => p.click('#moreBtn')), mark: ['#moreBtn'], frame: 'header' },
  // Set up your bowler file
  { name: 'bowler-file-1', prep: go('bowler'), mark: ['#bName'], frame: '#bowlerCard' },
  { name: 'bowler-file-2', prep: go('bowler'), mark: ['#hand', '#style'], frame: '#bowlerCard' },
  { name: 'bowler-file-3', prep: go('bowler'), mark: ['#papOver', '#papUp', '#papDir'], frame: '#bowlerCard' },
  { name: 'bowler-file-4', prep: go('bowler'), mark: ['#speed', '#speedSrc'], frame: '#bowlerCard' },
  { name: 'bowler-file-5', prep: go('bowler'), mark: ['#revs', '#revSrc'], frame: '#bowlerCard' },
  { name: 'bowler-file-6', prep: go('bowler'), mark: ['#tilt', '#rotation', '#relType'], frame: '#bowlerCard' },
  { name: 'bowler-file-7', prep: go('bowler'), mark: ['#bSave', '#bSaved'], frame: '#bowlerCard' },
  // Find your PAP from an oil ring photo (steps 1, 4-6 are diagrams)
  { name: 'pap-trace-2', prep: go('bowler'), mark: ['#btnPapRing'], frame: '#bowlerCard' },
  { name: 'pap-trace-3', prep: steps(go('bowler'), p => p.click('#btnPapRing')), mark: ['#papCamBtn'], frame: '#papDlg' },
  { name: 'pap-trace-7', prep: steps(go('bowler'), papResult), mark: ['#papApply'], frame: '#papDlg' },
  // Add a ball and get a layout
  { name: 'ball-and-layout-1', prep: go('bowler'), mark: ['#ballSearch', '#ballWt'], frame: '#ballCard' },
  { name: 'ball-and-layout-2', prep: go('bowler'), mark: ['#grit'], frame: '#ballCard' },
  { name: 'ball-and-layout-3', prep: go('drill'), mark: ['#btnRec'], frame: 'header .brand, header .hgroup' },
  { name: 'ball-and-layout-4', prep: go('drill'), mark: ['#layCard .ds-figs', '#layOutA .ds-marks'], frame: '#layCard h2, #layOutA .ds-figs, #layOutA .ds-marks' },
  { name: 'ball-and-layout-5', prep: go('drill'), mark: ['#viewGrip', '#viewPap'], frame: '#viewCard' },
  { name: 'ball-and-layout-6', prep: go('bowler'), mark: ['#arsAdd'], frame: '#arsCard' },
  // Watch the ball motion on your lane
  { name: 'ball-motion-1', size: 'both', prep: laneTab('motion'), mark: ['#patSearch'], frame: '#laneSet' },
  { name: 'ball-motion-2', size: 'both', prep: laneTab('motion'), mark: ['#patCond'], frame: '#laneSet' },
  { name: 'ball-motion-3', size: 'both', prep: laneTab('motion'), mark: ['#lineMode', '#laydown'], frame: '#laneSet' },
  { name: 'ball-motion-4', size: 'both', prep: laneTab('motion'), mark: ['#play', '#slowmo'], frame: '#motionCard' },
  { name: 'ball-motion-5', size: 'both', prep: laneTab('motion'), mark: ['#ballChips > *', '#tryBtn'], frame: '#motionCard' },
  { name: 'ball-motion-6', size: 'both', prep: steps(laneTab('motion'), panel('Pins')), mark: ['#playPins'], frame: '#motionCard' },
  // Log a game
  { name: 'log-a-game-1', size: 'both', prep: gameMode, mark: ['#logMode', '#gwOpen'], frame: '#logBox' },
  { name: 'log-a-game-2', size: 'both', prep: steps(noBowler, wizard), mark: ['#gwWhoSel', '#gwWhoName', '#gwWhoGo'], frame: '#gwWho' },
  { name: 'log-a-game-3', size: 'both', prep: game(), mark: ['#gwBall'], frame: '#gwPlay' },
  { name: 'log-a-game-4', size: 'both', prep: game(tapPins(7, 10)), mark: ['#gwDeck', '#gwStrike', '#gwNext'], frame: '#gwPlay' },
  { name: 'log-a-game-5', size: 'both', prep: game(tapPins(2, 4, 5), p => p.click('#gwNext')), mark: ['#gwTip'], frame: '#gwPlay', plan: 'pro' }, // the coach tip is Pro
  { name: 'log-a-game-6', size: 'both', prep: game(p => p.click('#gwStrike'), tapPins(10), p => p.click('#gwNext')), mark: ['#gwUndo', '#gwSheet'], frame: '#gwPlay' },
  { name: 'log-a-game-7', size: 'both', prep: game(async p => { for (let i = 0; i < 12; i++) await p.click('#gwStrike'); }), mark: ['#gwDone'], frame: '#gwEnd' },
  // Use the spare system
  { name: 'spare-system-1', prep: laneTab('spares'), mark: ['#spareCard h2'], frame: '#spareCard' },
  { name: 'spare-system-2', prep: laneTab('spares'), mark: ['#sp_lay'], frame: '#spareCard' },
  { name: 'spare-system-3', prep: laneTab('spares'), mark: ['#sp_drift', '#sp_driftDir', '#sp_driftL', '#sp_driftDirL'], frame: '#spareCard' },
  { name: 'spare-system-4', prep: laneTab('spares'), mark: ['[id^="sp_arrow_"]'], frame: '#spareCard' },
  { name: 'spare-system-5', prep: laneTab('spares'), mark: ['#spareHost td:nth-last-child(1)'], frame: '#spareCard' },
  // For pro shops (a Shop account; jobs and contact cards are fake-supabase.js's made-up rows)
  { name: 'customers-1', plan: 'shop', prep: go('shop/cust'), mark: ['.shopsub [data-k=cust]'], frame: '.shopsub' },
  { name: 'customers-2', plan: 'shop', prep: steps(go('shop/cust'), p => p.click('dialog.cust [data-a=new]')), mark: ['#custForm'], frame: 'dialog.cust' },
  { name: 'customers-3', plan: 'shop', prep: go('shop/cust'), mark: ['#custSearch'], frame: 'dialog.cust' },
  { name: 'customers-4', plan: 'shop', prep: go('shop/cust'), mark: ['.cust-row [data-a=open]'], frame: 'dialog.cust' },
  { name: 'fit-specs-1', prep: go('bowler'), mark: ['#fitHost'], frame: '#fitCard' },
  { name: 'fit-specs-2', prep: go('bowler'), mark: ['#fitHost .fc-ring'], frame: '#fitCard' },
  { name: 'fit-specs-3', prep: go('bowler'), mark: ['#fitHost .fc-sp'], frame: '#fitCard' },
  { name: 'fit-specs-4', plan: 'pro', prep: go('bowler'), mark: ['#fitReason', '#fitNew'], frame: '#fitCard' },
  { name: 'work-board-1', plan: 'shop', prep: go('shop/work'), mark: ['.wb-col h3'], frame: 'dialog.wb .wb-head, .wb-col h3, .wb-card' },
  { name: 'work-board-2', plan: 'shop', prep: go('shop/prices'), mark: ['dialog.wbp'], frame: 'dialog.wbp' },
  { name: 'work-board-3', plan: 'shop', prep: steps(go('shop/work'), p => p.click('dialog.wb [data-a=new]')), mark: ['dialog.wbf'], frame: 'dialog.wbf' },
  { name: 'work-board-4', plan: 'shop', prep: steps(go('shop/work'), hoverJob('j4')), mark: ['.wb-card.late', '.wb-card[data-id=j4] .wb-move'], frame: '.wb-col h3, .wb-card' },
  { name: 'work-board-5', plan: 'shop', prep: steps(go('shop/work'), hoverJob('j4'), p => p.click('.wb-card[data-id=j4] [data-to=ready]'), p => p.waitForSelector('dialog.wbr[open]'), p => p.evaluate(() => document.activeElement.blur())), mark: ['dialog.wbr [data-a=copy]', '#wbrSms', '#wbrMail'], frame: 'dialog.wbr' },
  { name: 'work-board-6', plan: 'shop', prep: steps(go('shop/work'), p => p.click('#wbView [data-v=cal]')), mark: ['#wbView'], frame: 'dialog.wb .wb-head, .wb-calbar, .wb-cal' },
  { name: 'drill-sheets-1', plan: 'pro', prep: go('bowler'), mark: ['#ballWt'], frame: '#ballCard' },
  { name: 'drill-sheets-2', plan: 'pro', prep: steps(go('drill'), p => p.click('#btnPrint')), mark: ['#printChkBody'], frame: '#printChk' },
  { name: 'plug-colors-1', plan: 'shop', prep: go('shop/plug'), mark: ['#pcBall'], frame: '#plugCard .pc-step:nth-of-type(1), #plugCard .pc-lead' },
  { name: 'plug-colors-2', plan: 'shop', prep: go('shop/plug'), mark: ['#pcPicker'], frame: '#plugCard .pc-step:nth-of-type(2)' },
  { name: 'plug-colors-3', plan: 'shop', prep: go('shop/plug'), mark: ['#pcTargets', '#pcGo'], frame: '#plugCard .pc-step:nth-of-type(3)' },
  { name: 'plug-colors-4', plan: 'shop', prep: go('shop/plug'), mark: ['#pcSearch', '#pcMin'], frame: '#plugCard .pc-step:nth-of-type(4)' },
  { name: 'plug-colors-5', plan: 'shop', prep: steps(go('shop/plug'), p => p.click('#pcKit summary')), mark: ['#pcKit summary'], frame: '#pcKit' },
];

// Draws the highlight over the marked elements, then returns the crop (screen pixels) of the frame, kept on screen.
function markAndCrop({ mark, frame }) {
  const vis = e => e.getClientRects().length;
  const els = [...document.querySelectorAll(mark.join(','))].filter(vis);
  if (!els.length) throw new Error('nothing to mark: ' + mark);
  const frs = frame ? [...document.querySelectorAll(frame)].filter(vis) : []; // a selector list: crop to all its matches
  const union = list => list.map(e => e.getBoundingClientRect()).reduce((a, r) => ({ l: Math.min(a.l, r.left), t: Math.min(a.t, r.top), r: Math.max(a.r, r.right), b: Math.max(a.b, r.bottom) }), { l: 1e9, t: 1e9, r: -1e9, b: -1e9 });
  // scroll the frame (or, if it's taller than the screen, the marked part) into view
  if (frs.length && union(frs).b - union(frs).t < innerHeight - 40) frs[0].scrollIntoView({ block: 'center' });
  else els[0].scrollIntoView({ block: 'center' });
  const u = union(els), P = 6;
  const o = document.createElement('div');
  o.id = 'hs-mark';
  Object.assign(o.style, { position: 'fixed', left: u.l - P + 'px', top: u.t - P + 'px', width: u.r - u.l + 2 * P + 'px', height: u.b - u.t + 2 * P + 'px',
    border: '3px solid #ff5a1f', borderRadius: '10px', boxShadow: '0 0 0 4px rgba(255,90,31,.25)', zIndex: 2147483647, pointerEvents: 'none' });
  ([...document.querySelectorAll('dialog[open]')].pop() || document.body).append(o); // inside the top open dialog, or it sits under the top layer
  const f = frs.length ? union(frs) : { l: 0, t: 0, r: innerWidth, b: innerHeight };
  const M = 10, x = Math.max(0, Math.min(f.l, u.l) - M), y = Math.max(0, Math.min(f.t, u.t) - M);
  return { x, y, width: Math.min(innerWidth, Math.max(f.r, u.r) + M) - x, height: Math.min(innerHeight, Math.max(f.b, u.b) + M) - y };
}

async function shoot(browser, shot, size) {
  const ctx = await browser.newContext({ ...SIZES[size], reducedMotion: 'reduce' });
  // the server is never reached; the auth library from the CDN is replaced by the stand-in
  await ctx.route(/supabase/, r => r.request().url().startsWith('https://cdn.jsdelivr.net/npm/@supabase/')
    ? r.fulfill({ contentType: 'text/javascript', headers: { 'Access-Control-Allow-Origin': '*' }, body: FAKE }) : r.abort());
  await ctx.addInitScript(plan => {
    // cloud.js, with the auth library blocked, stays signed in from this cached session (offline); u:<id>: keys are its storage
    localStorage.setItem('sb-yeoraqksuvaohauxvvgt-auth-token', JSON.stringify({ user: { id: 'help-shots', email: 'sample@example.com' } }));
    localStorage.setItem('u:help-shots:__profile', JSON.stringify({ display_name: 'Sample', plan, plan_status: 'active' }));
    localStorage.setItem('xing.tour', 'done'); // no first-visit tour card in the pictures
  }, shot.plan || 'free');
  const page = await ctx.newPage();
  page.on('dialog', d => d.dismiss());
  await page.goto(`http://127.0.0.1:${PORT}/x-ing-pro-shop-lab.html`);
  await page.waitForFunction(() => document.getElementById('bSaved')?.value === 'Sample bowler', null, { timeout: 20000 });
  await page.addStyleTag({ content: '.sync, #wbMsg, #custMsg { visibility: hidden }' }); // "Offline" and "Sign in to see…": true here, not what a reader sees
  await page.waitForTimeout(800);
  if (shot.prep) await shot.prep(page);
  await page.waitForTimeout(500);
  const clip = await page.evaluate(markAndCrop, { mark: shot.mark, frame: shot.frame });
  const file = path.join(out, `${shot.name}${size === 'phone' && shot.size === 'both' ? '-phone' : ''}.jpg`);
  await page.screenshot({ path: file, clip, type: 'jpeg', quality: 78 });
  await ctx.close();
  return path.relative(root, file);
}

const server = spawn(process.execPath, [path.join(root, '.claude', 'serve.js')], { env: { ...process.env, PORT }, stdio: 'ignore' });
const only = process.argv[2]; // optional: retake only shots whose name starts with this
let failed = 0;
try {
  mkdirSync(out, { recursive: true });
  await new Promise(r => setTimeout(r, 500));
  const browser = await chromium.launch();
  for (const shot of SHOTS.filter(s => !only || s.name.startsWith(only)))
    for (const size of shot.size === 'both' ? ['desktop', 'phone'] : [shot.size || 'desktop']) {
      try { console.log('✓', await shoot(browser, shot, size)); }
      catch (e) { failed++; console.error('✗', shot.name, size, e.message.split('\n')[0]); }
    }
  await browser.close();
} finally { server.kill(); }
if (failed) { console.error(`${failed} picture(s) failed`); process.exitCode = 1; }
