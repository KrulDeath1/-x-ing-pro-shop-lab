// The front page's motion and controls. Everything here starts from a complete static page: without this script, or
// with reduced motion, the 50 x 4 x 30 layout shows still and every section is visible.
import { LAYOUTS } from './data/layouts.js';
import { leaveRead, leaveMove } from './data/leave.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 40rem)');
const root = document.documentElement;
root.classList.add('js'); if (!still) root.classList.add('motion');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
let current = LAYOUTS[0];

/* ---------- the lane: the app's path for the chosen layout, rolled once ---------- */
const lanePath = $('#lanePath'), laneBall = $('#laneBall'), laneSpin = $('#laneBallSpin');
let rollRaf = 0, rolled = false;
function placeBall(d) {
  const p = lanePath.getPointAtLength(d);
  laneBall.setAttribute('transform', `translate(${p.x} ${p.y})`);
  laneSpin.setAttribute('transform', `rotate(${d * 3.6})`);
}
function drawLane(L) {
  lanePath.setAttribute('d', L.d);
  for (const k of ['laydown', 'bp', 'pocket']) {
    const [x, y, text] = L.marks[k];
    const lead = $(`[data-lead="${k}"]`), dot = $(`[data-dot="${k}"]`), lab = $(`[data-mark="${k}"]`);
    lead.setAttribute('x1', x); lead.setAttribute('x2', x); lead.setAttribute('y1', y);
    dot?.setAttribute('cx', x); dot?.setAttribute('cy', y);
    lab.textContent = text; lab.style.left = (x / 1230 * 100).toFixed(2) + '%';
    const pl = $(`[data-lead-phone="${k}"]`), pt = $(`[data-mark-phone="${k}"]`);   // the upright phone lane: x' = y, y' = 1230 - x
    pl.setAttribute('x1', y); pl.setAttribute('y1', 1230 - x); pl.setAttribute('y2', 1230 - x);
    const [first, ...rest] = text.split(', ');   // two lines, so the label fits beside the upright lane
    pt.setAttribute('y', 1230 - x + 8 - (rest.length ? 14 : 0));
    pt.innerHTML = `<tspan x="232">${first}${rest.length ? ',' : ''}</tspan>` + (rest.length ? `<tspan x="232" dy="1.15em">${rest.join(', ')}</tspan>` : '');
  }
}
function roll() {
  cancelAnimationFrame(rollRaf);
  const L = lanePath.getTotalLength();
  if (still) { lanePath.style.strokeDasharray = ''; lanePath.style.strokeDashoffset = ''; placeBall(L); rolled = true; return; }
  rolled = false; lanePath.style.strokeDasharray = L; lanePath.style.strokeDashoffset = L; placeBall(0);
  const t0 = performance.now(), T = 2800;
  const step = now => {
    const t = clamp((now - t0) / T), d = L * (1 - Math.pow(1 - t, 1.5));
    lanePath.style.strokeDashoffset = L - d; placeBall(d);
    if (t < 1) rollRaf = requestAnimationFrame(step); else rolled = true;
  };
  rollRaf = requestAnimationFrame(step);
}
if (!still) {
  const L = lanePath.getTotalLength(); lanePath.style.strokeDasharray = L; lanePath.style.strokeDashoffset = L; placeBall(0);
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { io.disconnect(); setTimeout(roll, 300); }
    else if (e.boundingClientRect.bottom < 0) { io.disconnect(); lanePath.style.strokeDashoffset = 0; placeBall(L); rolled = true; }   // opened below the hero: show it rolled
  }, { threshold: 0.35 });
  io.observe($('figure.lane'));
} else rolled = true;

/* ---------- the 3D ball: the app's own scene, drag to turn ---------- */
let ball3d = null;
import('./ball3d.js').then(({ mountBall }) => {
  ball3d = mountBall($('#ball3d'), { still });
  if (ball3d) { ball3d.show(current.ball, { animate: false }); $('#ball3d').classList.add('is-live'); }
}).catch(() => { /* no WebGL or no network: the still image stays */ });

/* ---------- the layout chips ---------- */
const FRAC = { '1/8': '⅛', '1/4': '¼', '3/8': '⅜', '1/2': '½', '5/8': '⅝', '3/4': '¾', '7/8': '⅞' };
const tidy = s => {
  const t = (s || '').split(' (')[0].replace(/(up|down|over)(toward|away)/g, '$1, $2').replace(/"/g, '″')
    .replace(/(\d)? ?\b([1357]\/[248])(?!\d)/g, (m, whole, f) => (whole || '') + FRAC[f]);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
function choose(key) {
  const L = LAYOUTS.find(l => l.key === key); if (!L || L === current) return;
  current = L;
  for (const c of $$('.chip')) c.setAttribute('aria-pressed', String(c.dataset.layout === key));
  for (const el of $$('[data-title]')) el.textContent = L.title;
  for (const el of $$('[data-card]')) el.textContent = tidy(L.card[+el.dataset.card][1]);
  $('[data-reasons]').textContent = [L.reasons[0], L.reasons.at(-1)].join(' ');
  for (const img of [$('#ballStill'), $('#layoutStill')]) { img.src = new URL(`./img/ball-${key}.png`, import.meta.url).href; img.alt = img.alt.replace(/\d+° × [\d½¼]+″ × \d+°/, L.title); }
  drawLane(L); roll();
  ball3d?.show(L.ball);
  $('.ballcard').classList.remove('is-swapped'); void $('.ballcard').offsetWidth; $('.ballcard').classList.add('is-swapped');
}
for (const c of $$('.chip')) c.addEventListener('click', () => choose(c.dataset.layout));
for (const el of $$('[data-card]')) el.textContent = tidy(current.card[+el.dataset.card][1]);

/* ---------- the pin deck: the app's read of the leave and its move ---------- */
const standing = new Set();
for (const b of $$('.pinbtn')) b.addEventListener('click', () => {
  const p = +b.dataset.pin; standing.has(p) ? standing.delete(p) : standing.add(p);
  b.setAttribute('aria-pressed', String(standing.has(p)));
  b.classList.remove('is-hit'); void b.offsetWidth; b.classList.add('is-hit');
  const name = $('.leave__name'), move = $('.leave__move');
  if (!standing.size) { name.textContent = 'Tap the pins left standing.'; move.innerHTML = ''; return; }
  const pins = [...standing].sort((a, b) => a - b), rd = leaveRead(pins, 'R', null);
  name.textContent = `${rd.label}.`;
  move.innerHTML = leaveMove(rd, 'R', null);   // the app's own wording, generated from its source (data/leave.js)
});

/* ---------- the 3D lane video plays only while on screen ---------- */
const video = $('#rollVideo');
if (!still) {
  video.removeAttribute('controls');
  new IntersectionObserver(([e]) => { e.isIntersecting ? video.play().catch(() => {}) : video.pause(); }, { threshold: 0.3 }).observe(video);
}

if (!still) {
  /* ---------- scroll: depth fly-in that keeps going, the pinned card, the travelling ball, the progress lane ---------- */
  const flies = $$('[data-fly]');
  const story = $('.story'), steps = $$('#layoutCard [data-step]'), bigNest = $('[data-nest="layout"]');
  const thread = $('.thread'), threadBall = $('.thread__ball');
  const nests = ['roll', 'learn', 'close'].map(k => $(`[data-nest="${k}"]`));
  const progBall = $('.progress__ball'), progLinks = $$('.progress a');
  const docTop = el => el.getBoundingClientRect().top + scrollY;

  function flyFrame(vh) {
    const lite = phone.matches;
    for (const el of flies) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > 2 * vh) continue;
      const p = (r.top + r.height / 2 - vh / 2) / vh;   // 0 at the middle of the screen, + below, - above
      let x = 0, y = 0, z = 0, rx = 0, o = 1;
      if (p > 0.12) { const e = ease(clamp((p - 0.12) / 0.55)); y = (lite ? 40 : 110) * e; z = lite ? 0 : -720 * e; rx = lite ? 0 : 22 * e; o = 1 - 0.95 * e;
        if (el.dataset.fly === 'side') x = (el.sectionRowIndex % 2 ? 1 : -1) * (lite ? 40 : 320) * e; }
      else if (p < -0.3) { const e = ease(clamp((-p - 0.3) / 0.5)); y = -(lite ? 20 : 70) * e; z = lite ? 0 : 220 * e; rx = lite ? 0 : -9 * e; o = 1 - 0.8 * e; }
      el.style.transform = `perspective(1100px) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg)`;
      el.style.opacity = o.toFixed(3);
    }
  }

  function storyFrame(vh) {
    if (phone.matches) { for (const s of steps) s.classList.add('on'); bigNest.style.transform = ''; return 0; }
    const r = story.getBoundingClientRect(), q = clamp(-r.top / Math.max(1, r.height - vh));
    steps.forEach((s, i) => s.classList.toggle('on', q > (i + 0.3) / (steps.length + 0.6)));
    bigNest.style.transform = `perspective(1200px) rotateY(${(-18 + 36 * q).toFixed(2)}deg) scale(${(0.86 + 0.14 * ease(clamp(q * 2))).toFixed(3)})`;
    return q;
  }

  // where the ball should be, in page coordinates at the scroll s where it gets there: the pocket, the big ball while
  // the layout card is pinned (it is inside it then, so hidden), then each section's nest
  function anchors(vh) {
    const svg = lanePath.ownerSVGElement, pocket = lanePath.getPointAtLength(lanePath.getTotalLength()).matrixTransform(svg.getScreenCTM());
    const pin = story.querySelector('.story__pin'), pr = pin.getBoundingClientRect(), br = bigNest.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    const sIn = docTop(story) - top, sOut = docTop(story) + story.offsetHeight - pin.offsetHeight - top;
    const bx = br.left + br.width / 2, by = br.top - pr.top + top + br.height / 2;   // where the big ball sits once pinned
    const size = Math.min(br.width, br.height) * 0.8;
    const at = el => { const r = el.getBoundingClientRect(), s = docTop(el) - vh / 2; return { x: r.left + r.width / 2, y: r.top + r.height / 2 + scrollY, s, size: r.width }; };
    return [
      { x: pocket.x, y: pocket.y + scrollY, s: 0, size: 32 * svg.getBoundingClientRect().width / 1230 },
      { x: bx, y: by + sIn, s: sIn, size, inside: true },
      { x: bx, y: by + sOut, s: sOut, size },
      ...nests.map(at),
    ];
  }

  function threadFrame(vh) {
    if (phone.matches || !rolled || scrollY < 8) { thread.classList.remove('on'); laneBall.style.opacity = ''; bigNest.style.opacity = ''; return; }
    const A = anchors(vh), s = scrollY;
    let i = 0; while (i < A.length - 1 && s >= A[i + 1].s) i++;
    const a = A[i], b = A[Math.min(i + 1, A.length - 1)];
    const f = b === a ? 0 : clamp((s - a.s) / Math.max(1, b.s - a.s)), e = ease(f), arc = a.inside ? 0 : Math.sin(Math.PI * f);
    const x = a.x + (b.x - a.x) * e + arc * (i % 2 ? -1 : 1) * innerWidth * 0.1;
    const y = a.y + (b.y - a.y) * e - s - arc * vh * 0.06;
    const size = (a.size + (b.size - a.size) * e) * (1 + 0.15 * arc);
    // the travelling ball becomes the big drilled ball: one hands over to the other near the pinned card
    const near = i === 0 ? clamp((f - 0.8) / 0.2) : i === 1 ? 1 : i === 2 ? 1 - clamp(f / 0.2) : 0;
    thread.classList.add('on'); laneBall.style.opacity = '0';
    thread.style.transform = `translate3d(${(x - size / 2).toFixed(1)}px, ${(y - size / 2).toFixed(1)}px, 0)`;
    threadBall.style.width = threadBall.style.height = size.toFixed(1) + 'px';
    threadBall.style.transform = `rotate(${(s * 0.5).toFixed(1)}deg)`;
    thread.style.opacity = (1 - near).toFixed(3);
    bigNest.style.opacity = (0.15 + 0.85 * near).toFixed(3);
  }

  function progressFrame() {
    const max = document.documentElement.scrollHeight - innerHeight, q = max > 0 ? scrollY / max : 0;
    const travel = progBall.parentElement.clientHeight - progBall.offsetHeight;
    progBall.style.transform = `translate3d(0, ${(q * travel).toFixed(1)}px, 0) rotate(${(scrollY * 0.6).toFixed(1)}deg)`;
    const here = progLinks.findLast(a => { const t = $(a.getAttribute('href')); return t && docTop(t) - innerHeight * 0.4 <= scrollY; });
    for (const a of progLinks) a.toggleAttribute('aria-current', a === here);
  }
  function placeTicks() {
    const max = document.documentElement.scrollHeight - innerHeight;
    for (const a of progLinks) { const t = $(a.getAttribute('href')); a.style.top = (clamp((t ? docTop(t) : 0) / Math.max(1, max)) * 100).toFixed(2) + '%'; }
  }

  let queued = false;
  const frame = () => { queued = false; const vh = innerHeight; flyFrame(vh); storyFrame(vh); threadFrame(vh); progressFrame(); };
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', () => { placeTicks(); request(); });
  addEventListener('load', () => { placeTicks(); request(); });
  // keep following the hero roll so the hand-off to the travelling ball lands where the lane ball stopped
  (function watch() { request(); if (!rolled) requestAnimationFrame(watch); })();
  placeTicks(); frame();
}
