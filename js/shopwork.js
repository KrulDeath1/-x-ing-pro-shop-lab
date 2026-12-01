// X-ING Pro Shop Lab — pure logic for the Shop work board, the weekly summary and hand marks.
// No DOM, no network: the page (x-ing-pro-shop-lab.html) draws the UI and js/cloud.js stores the data.
// Tests: node --test js/shopwork.test.mjs
//
// Dates on the board are local calendar days written 'YYYY-MM-DD' (what <input type=date> gives). Timestamps
// (status_changed_at, ready_at) are ISO strings from the database; dayOf() turns either into a local day.

/* ==================== jobs ==================== */
export const STATUSES = [
  { key: 'dropped_off', label: 'Dropped off' },
  { key: 'in_progress', label: 'In progress' },
  { key: 'ready', label: 'Ready' },
  { key: 'picked_up', label: 'Picked up' }
];
export const STATUS_KEYS = STATUSES.map(s => s.key);
export const statusLabel = k => STATUSES.find(s => s.key === k)?.label || k;

/* Starting price list for a new shop (they edit it): typical US pro shop prices, 2025-26, plus time per service.
   work = hands-on minutes at the bench (the driller is busy); wait = minutes the ball sits (plug curing, extraction
   cycle) while the driller does other work. Wait counts only open bench hours (the shop's choice, 2026-11-23), so the
   overnight slow-cure plug is one shop day (6 h). Sources: a ~30 min minimum for measure + drill (pro shop operators,
   talktenpin.net); slow plug ~24 h per hole set vs quick plug 4-6 h (ballreviews.com); extraction units run up to
   2 h (Revivor). Shops adjust these in the price list. */
export const DEFAULT_SERVICES = [
  { name: 'Drill (layout + fit)', price: 50, work: 30, wait: 0 },
  { name: 'Plug & redrill', price: 45, work: 45, wait: 360 },
  { name: 'Resurface', price: 20, work: 15, wait: 0 },
  { name: 'Oil extraction', price: 25, work: 10, wait: 120 },
  { name: 'Thumb slug / insert', price: 15, work: 20, wait: 30 },
  { name: 'Finger inserts (pair)', price: 10, work: 10, wait: 0 },
  { name: 'Clean & polish', price: 15, work: 10, wait: 0 }
];
/** bench hours: hours a day someone drills, on which weekdays (0 = Monday ... 6 = Sunday) */
export const DEFAULT_BENCH = { hoursPerDay: 6, days: [0, 1, 2, 3, 4, 5] };
export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
/** days a picked-up job stays on the board before it hides (search still finds it) */
export const PICKED_UP_DAYS = 7;

const num = v => { const n = typeof v === 'number' ? v : parseFloat(String(v ?? '').replace(/[$,\s]/g, '')); return isFinite(n) ? n : 0; };
const round2 = n => Math.round(n * 100) / 100;
/** whole number 1..99 (how many times a service is done on the job); anything else is 1 */
export const cleanQty = q => { const n = Math.round(num(q)); return n >= 1 ? Math.min(99, n) : 1; };
/** job services cleaned up: names trimmed, unit prices >= 0 with cents, quantity 1..99 (default 1), blanks dropped */
export const cleanServices = list => (Array.isArray(list) ? list : [])
  .map(s => { const o = { name: String(s?.name ?? '').trim().slice(0, 80), price: Math.max(0, round2(num(s?.price))), qty: cleanQty(s?.qty) };
    if (s?.work != null && s.work !== '') o.work = cleanMin(s.work); if (s?.wait != null && s.wait !== '') o.wait = cleanMin(s.wait); return o; })
  .filter(s => s.name);
/** minutes 0..10080 (a week), whole; '' or junk is 0 */
export const cleanMin = m => Math.min(10080, Math.max(0, Math.round(num(m))));
/** the price list: name, default price, work + wait minutes */
export const cleanPriceList = list => cleanServices(list).map((s, i) => { const raw = list[i] && list[i].name?.trim() === s.name ? list[i] : (list.find(x => String(x?.name ?? '').trim() === s.name) || {});
  return { name: s.name, price: s.price, work: cleanMin(raw.work), wait: cleanMin(raw.wait) }; });
export function cleanBench(b) {
  const h = num(b?.hoursPerDay), days = Array.isArray(b?.days) ? [...new Set(b.days.map(Number).filter(d => Number.isInteger(d) && d >= 0 && d <= 6))].sort() : null;
  return { hoursPerDay: h > 0 ? Math.min(24, Math.round(h * 4) / 4) : DEFAULT_BENCH.hoursPerDay, days: days && days.length ? days : [...DEFAULT_BENCH.days] };
}
/** what's saved under 'xing.services': an array (price list only, older) or { services, bench } */
export function readPriceStore(v) {
  const list = Array.isArray(v) ? v : Array.isArray(v?.services) ? v.services : [];
  const services = cleanPriceList(list);
  return { services: services.length ? services : DEFAULT_SERVICES.map(s => ({ ...s })), bench: cleanBench(Array.isArray(v) ? null : v?.bench) };
}
/** total work + wait minutes for a job's services (× quantity). A line without its own times uses the price list's. */
export function serviceTimes(services, priceList = []) {
  let work = 0, wait = 0;
  for (const s of cleanServices(services)) {
    const raw = (services || []).find(x => String(x?.name ?? '').trim() === s.name) || {};
    const pl = priceList.find(p => p.name.toLowerCase() === s.name.toLowerCase()) || {};
    work += cleanMin(raw.work ?? pl.work) * s.qty; wait += cleanMin(raw.wait ?? pl.wait) * s.qty;
  }
  return { work, wait };
}
/** '45 min', '2 h', '1 h 15 min', '0 min' */
export const fmtMinutes = m => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ` ${r} min` : ''}` : `${r} min`; };
/** Earliest ready day for a job. Bench time needed = this job's work + the longer of (work of jobs ahead of it on the
    bench) or (its own wait): the ball can cure / extract while the driller works the queue. Only open bench hours
    count, starting on the drop-off day (if the shop is open). -> { work, wait, queue, need, ready, days } */
export function estimateReady({ services, priceList = [], ahead = [], start, bench }) {
  const b = cleanBench(bench), { work, wait } = serviceTimes(services, priceList);
  const queue = ahead.reduce((t, j) => t + serviceTimes(j.services, priceList).work, 0);
  const need = work + Math.max(queue, wait), perDay = b.hoursPerDay * 60;
  let left = need, day = start, days = 0;
  for (let i = 0; i < 400; i++, day = addDays(day, 1)) {
    if (!b.days.includes(weekdayMon(day))) continue;
    days++; left -= perDay;
    if (left <= 0) break;
  }
  return { work, wait, queue, need, ready: need > 0 ? day : start, days: need > 0 ? days : 0 };
}
export const lineTotal = s => round2(s.price * s.qty);
export const jobTotal = services => round2(cleanServices(services).reduce((t, s) => t + lineTotal(s), 0));
/** 'Drill' or 'Resurface ×2' */
export const serviceText = s => `${s.name}${cleanQty(s.qty) > 1 ? ` ×${cleanQty(s.qty)}` : ''}`;
export const money = n => (n < 0 ? '-$' : '$') + Math.abs(round2(num(n))).toFixed(2);

/* ---------- calendar days ---------- */
const pad = n => String(n).padStart(2, '0');
/** a Date (local) -> 'YYYY-MM-DD' */
export const isoDay = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
/** 'YYYY-MM-DD' or an ISO timestamp -> local 'YYYY-MM-DD' ('' for nothing) */
export function dayOf(v) {
  if (!v) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  const d = new Date(v); return isNaN(d) ? '' : isoDay(d);
}
// day arithmetic in UTC so daylight saving can't shift a day
const toUTC = iso => { const [y, m, d] = iso.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const fromUTC = t => { const d = new Date(t); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`; };
export const addDays = (iso, n) => fromUTC(toUTC(iso) + n * 864e5);
/** whole days from a to b (b - a) */
export const dayDiff = (a, b) => Math.round((toUTC(b) - toUTC(a)) / 864e5);
/** 0 = Monday ... 6 = Sunday */
export const weekdayMon = iso => (new Date(toUTC(iso)).getUTCDay() + 6) % 7;
/** the Monday of the week (Mon–Sun) that holds iso */
export const weekStart = iso => addDays(iso, -weekdayMon(iso));
export const weekDays = iso => { const s = weekStart(iso); return Array.from({ length: 7 }, (_, i) => addDays(s, i)); };
/** weeks (Mon–Sun, 7 days each) that cover the month holding iso; days outside the month are included to fill the rows */
export function monthGrid(iso) {
  const first = iso.slice(0, 8) + '01', last = addDays(addMonths(first, 1), -1), weeks = [];
  for (let s = weekStart(first); s <= last; s = addDays(s, 7)) weeks.push(Array.from({ length: 7 }, (_, i) => addDays(s, i)));
  return weeks;
}
export const addMonths = (iso, n) => { const [y, m] = iso.split('-').map(Number), t = new Date(Date.UTC(y, m - 1 + n, 1)); return fromUTC(t.getTime()); };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
/** 'Mon Nov 23' style short date ('' for nothing) */
export const shortDay = iso => iso ? `${DOW[weekdayMon(iso)]} ${MON[+iso.slice(5, 7) - 1]} ${+iso.slice(8, 10)}` : '';
/** 'Nov 23 – 29, 2026' / 'Nov 30 – Dec 6, 2026' */
export function weekLabel(iso) {
  const s = weekStart(iso), e = addDays(s, 6), ms = MON[+s.slice(5, 7) - 1], me = MON[+e.slice(5, 7) - 1];
  return `${ms} ${+s.slice(8)} – ${me === ms ? '' : me + ' '}${+e.slice(8)}, ${e.slice(0, 4)}`;
}
export const monthLabel = iso => `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+iso.slice(5, 7) - 1]} ${iso.slice(0, 4)}`;

/* ---------- status ---------- */
export const isOpen = j => j.status === 'dropped_off' || j.status === 'in_progress';
/** promised day has passed and the ball isn't ready yet */
export const isOverdue = (j, today) => isOpen(j) && !!j.promised_on && j.promised_on < today;
/** picked up more than PICKED_UP_DAYS days ago: off the board unless a search finds it */
export const isStale = (j, today) => j.status === 'picked_up' && dayDiff(dayOf(j.status_changed_at) || today, today) > PICKED_UP_DAYS;
/** the next / previous column, or null at either end */
export function stepStatus(status, dir) {
  const at = STATUS_KEYS.indexOf(status); if (at < 0) return null;
  return STATUS_KEYS[at + (dir < 0 ? -1 : 1)] || null;
}
/** the fields to write when a job moves to `status` (nothing if it doesn't move). ready_at keeps when it last became
    Ready: set on Ready, kept on Picked up, cleared when it goes back to the bench. */
export function statusPatch(job, status, now = new Date().toISOString()) {
  if (!STATUS_KEYS.includes(status) || job.status === status) return {};
  // back from Picked up keeps the old Ready time, so the job stays in the week it was really done
  const ready_at = status === 'ready' ? (job.status === 'picked_up' && job.ready_at) || now : status === 'picked_up' ? (job.ready_at || now) : null;
  return { status, status_changed_at: now, ready_at };
}
/** every typed word must appear in the customer, ball, a service, the notes or the status */
export function jobMatches(j, query) {
  const words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const t = [j.bowler_key, j.ball_name, j.notes, statusLabel(j.status), ...(j.services || []).map(s => s.name)].join(' ').toLowerCase();
  return words.every(w => t.includes(w));
}
/** the board: jobs per column, newest promise last; stale picked-up jobs hidden (counted) unless the search hits them */
export function boardColumns(jobs, today, query = '') {
  const cols = Object.fromEntries(STATUS_KEYS.map(k => [k, []])); let hidden = 0;
  const q = String(query || '').trim();
  for (const j of jobs) {
    if (!cols[j.status] || !jobMatches(j, q)) continue;
    if (!q && isStale(j, today)) { hidden++; continue; }
    cols[j.status].push(j);
  }
  const by = (a, b) => (a.promised_on || '9999').localeCompare(b.promised_on || '9999') || (a.dropped_on || '').localeCompare(b.dropped_on || '');
  for (const k of STATUS_KEYS) cols[k].sort(k === 'picked_up' ? (a, b) => String(b.status_changed_at || '').localeCompare(String(a.status_changed_at || '')) : by);
  return { cols, hidden };
}
/** jobs by promised day (open + ready ones; picked-up only if asked) for the calendar */
export function jobsByDay(jobs, { pickedUp = false } = {}) {
  const m = new Map();
  for (const j of jobs) if (j.promised_on && (pickedUp || j.status !== 'picked_up')) { if (!m.has(j.promised_on)) m.set(j.promised_on, []); m.get(j.promised_on).push(j); }
  return m;
}

/* ---------- "your ball is ready" message ---------- */
const firstName = n => String(n || '').trim().split(/\s+/)[0] || '';
/** text + sms: / mailto: links. The app only opens the bowler's own text or mail app; it sends nothing. */
export function readyMessage({ name, ball, shop, total, phone, email, text: own, subject: subj }) {
  const who = firstName(name), what = ball ? `your ${ball}` : 'your ball';
  const text = own || `Hi${who ? ' ' + who : ''}, ${what} is ready to pick up${shop ? ` at ${shop}` : ''}.${total > 0 ? ` Total: ${money(total)}.` : ''} Thanks!`;
  const tel = String(phone || '').replace(/[^\d+]/g, '');
  const subject = subj || `${ball || 'Your ball'} is ready`;
  return {
    text,
    sms: tel ? `sms:${tel}?&body=${encodeURIComponent(text)}` : '',   // "?&body=" works on both iPhone and Android
    mailto: email ? `mailto:${encodeURIComponent(String(email).trim())}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}` : ''
  };
}

/* ---------- weekly summary ---------- */
/** One week (Mon–Sun holding `weekOf`):
    done = jobs that moved to Ready that week (ready_at), grouped by service with count (quantities added up) + total;
    overdue = open jobs promised before `asOf` (today, or the day after the week if the week is over);
    dueNext = open or not-yet-ready jobs promised in the following Mon–Sun;
    newCustomers = names first saved that week (customers: [{ name, created }]). */
export function weekSummary({ jobs = [], customers = [], weekOf, today }) {
  const start = weekStart(weekOf), end = addDays(start, 6), nextS = addDays(start, 7), nextE = addDays(start, 13);
  const inWeek = d => d && d >= start && d <= end;
  const doneJobs = jobs.filter(j => (j.status === 'ready' || j.status === 'picked_up') && inWeek(dayOf(j.ready_at)));
  const by = new Map();
  for (const j of doneJobs) for (const s of cleanServices(j.services)) {
    const r = by.get(s.name) || { name: s.name, count: 0, total: 0 }; r.count += s.qty; r.total = round2(r.total + lineTotal(s)); by.set(s.name, r);
  }
  const asOf = today && today <= end ? today : addDays(end, 1);
  // still on the bench at the end of that week (a past week stays as it was, even if the ball is ready now)
  const notReadyBy = j => isOpen(j) || (asOf > end && dayOf(j.ready_at) > end);
  const byPromise = (a, b) => (a.promised_on || '').localeCompare(b.promised_on || '') || String(a.bowler_key).localeCompare(String(b.bowler_key));
  const seen = new Set(), newCustomers = [];
  for (const c of customers) { const d = dayOf(c.created); if (inWeek(d) && c.name && !seen.has(c.name)) { seen.add(c.name); newCustomers.push({ name: c.name, day: d }); } }
  newCustomers.sort((a, b) => a.day.localeCompare(b.day) || a.name.localeCompare(b.name));
  return {
    start, end, nextStart: nextS, nextEnd: nextE, asOf,
    done: { jobs: doneJobs, count: doneJobs.length, total: round2(doneJobs.reduce((t, j) => t + jobTotal(j.services), 0)),
      byService: [...by.values()].sort((a, b) => b.total - a.total || b.count - a.count || a.name.localeCompare(b.name)) },
    overdue: jobs.filter(j => notReadyBy(j) && j.promised_on && j.promised_on < asOf).sort(byPromise),
    dueNext: jobs.filter(j => notReadyBy(j) && j.promised_on >= nextS && j.promised_on <= nextE).sort(byPromise),
    newCustomers
  };
}

/* ==================== hand marks ==================== */
export const MARK_TYPES = [
  { key: 'sore', label: 'Sore spot / bruise', color: '#d9822b' },
  { key: 'callus', label: 'Callus', color: '#c9a227' },
  { key: 'blister', label: 'Blister', color: '#d64545' },
  { key: 'swelling', label: 'Swelling', color: '#8e5bd6' },
  { key: 'cut', label: 'Cut / split', color: '#c2185b' },
  { key: 'numb', label: 'Numbness / tingling', color: '#3b82c4' }
];
export const markType = k => MARK_TYPES.find(t => t.key === k) || MARK_TYPES[0];

/* A right hand seen from the palm side, fingers up (the thumb is on the left), in a 200 x 260 box.
   Each digit is a capsule from its base to its tip; the back view and a left hand are mirror images, so a mark is
   stored in this frame plus which view it was tapped on. */
export const HAND_W = 200, HAND_H = 260;
export const HAND = {
  palm: { x: 48, y: 118, w: 104, h: 118, r: 26 },
  digits: [
    { key: 'thumb', label: 'Thumb', base: [62, 206], tip: [16, 132], r: 14 },
    { key: 'index', label: 'Index finger', base: [64, 124], tip: [58, 42], r: 11 },
    { key: 'middle', label: 'Middle finger', base: [89, 120], tip: [89, 22], r: 11.5 },
    { key: 'ring', label: 'Ring finger', base: [114, 122], tip: [118, 34], r: 11 },
    { key: 'pinky', label: 'Little finger', base: [138, 130], tip: [150, 66], r: 9.5 }
  ]
};
/** does this view show the hand flipped left-right from the frame above? (back view or a left hand, not both) */
export const handMirrored = (view, hand) => (view === 'back') !== (hand === 'L');

export const ZONES = {
  thumb_pad: 'pad', thumb_back: 'back / nail side', thumb_side: 'side', thumb_web: 'base / web',
  finger_tip: 'tip / pad', finger_inside: 'inside', finger_joint: 'first joint / knuckle',
  palm_index: 'under the index finger', palm: 'palm'
};
// position of p along a capsule: t = 0 at the base, 1 at the tip; s = sideways distance in radii (signed)
function along(d, [x, y]) {
  const [bx, by] = d.base, [tx, ty] = d.tip, vx = tx - bx, vy = ty - by, L2 = vx * vx + vy * vy;
  const t = ((x - bx) * vx + (y - by) * vy) / L2, L = Math.sqrt(L2);
  const s = ((x - bx) * vy - (y - by) * vx) / L / d.r;
  const tc = Math.max(0, Math.min(1, t)), cx = bx + vx * tc, cy = by + vy * tc;
  return { t, s, dist: Math.hypot(x - cx, y - cy) / d.r };
}
const inPalm = ([x, y]) => { const p = HAND.palm; return x >= p.x - 2 && x <= p.x + p.w + 2 && y >= p.y - 4 && y <= p.y + p.h + 2; };
/** where on the hand a point (in the palm-view frame) is, or null off the hand.
    -> { digit: 'thumb'|'index'|...|'palm', zone: one of ZONES, label: 'Thumb — pad' } */
export function handZone(view, [x, y]) {
  let best = null;
  for (const d of HAND.digits) { const a = along(d, [x, y]); if (a.dist <= 1.12 && a.t >= -0.15 && (!best || a.dist < best.a.dist)) best = { d, a }; }
  // the bottom of a finger overlaps the palm: count it as the palm there
  if (best && best.d.key !== 'thumb' && best.a.t < 0.08 && inPalm([x, y])) best = null;
  if (!best) {
    if (!inPalm([x, y])) return null;
    const p = HAND.palm, zone = x < p.x + 30 && y > p.y + 40 ? 'thumb_web' : x < p.x + 34 && y < p.y + 34 ? 'palm_index' : 'palm';
    const digit = zone === 'thumb_web' ? 'thumb' : 'palm';
    return { digit, zone, label: zone === 'thumb_web' ? 'Thumb — base / web' : `Palm${zone === 'palm_index' ? ' — under the index finger' : ''}` };
  }
  const { d, a } = best, back = view === 'back';
  let zone;
  if (d.key === 'thumb') zone = a.t < 0.32 ? 'thumb_web' : Math.abs(a.s) > 0.62 ? 'thumb_side' : back ? 'thumb_back' : 'thumb_pad';
  else if (back) zone = a.t > 0.82 ? 'finger_tip' : 'finger_joint';
  else zone = a.t > 0.8 ? 'finger_tip' : a.t > 0.6 ? 'finger_joint' : 'finger_inside';
  return { digit: d.key, zone, label: `${d.label} — ${ZONES[zone]}` };
}

/* Likely cause + what to check, by mark type and zone. From fit guides and pro shop forums; worded as things for the
   driller to check, not a diagnosis. */
const A = {
  squeeze: ['Squeezing — usually too much reverse thumb pitch, too much bevel or a short span, not just a big thumb hole.', 'Check thumb pitch and span before shrinking the hole.'],
  lateral: ['Lateral thumb pitch off, or a round hole on an oval thumb.', 'Adjust the lateral pitch or oval the hole.'],
  drag: ['The thumb dragging over the top edge of the hole on the way out (squeezing).', 'Check the bevel and thumb pitch; snug the fit with tape.'],
  wide: ['Span too wide, probably with too much reverse pitch.', 'Check the span and reverse thumb pitch; adding bevel can make squeezing worse.'],
  webLong: ['Span too long.', 'Check the span (shorten it).'],
  tip: ['Span too long or the wrong finger pitch.', 'Shorten the span or adjust the finger pitch.'],
  inside: ['Finger hole or insert too tight, or the lateral finger pitch.', 'Check the insert size and lateral pitch.'],
  joint: ['Span too long (or too short), too much reverse finger pitch, or inserts too snug.', 'Match the finger pitch to how far the first joint bends (about 90° → 0 pitch, about 45° → ½" reverse); check span and insert size.'],
  wear: ['Often normal wear.', 'Protect it with tape and file it down; no fit change needed.'],
  swell: ['Thumb (and finger) size changes day to day.', 'Use tape layers to adjust the fit. If swelling lasts after bowling, see a doctor.'],
  cut: ['A sharp hole edge or no bevel.', 'Smooth or bevel the edge; protect the spot with tape.'],
  numb: ['Can be bowler’s thumb: nerve pressure from a tight thumb hole or squeezing.', 'Loosen the thumb hole, and see a doctor.'],
  general: ['Friction or pressure at this spot.', 'Look at how the hand sits in the nearest hole (span, pitch, insert size) and protect the spot with tape.']
};
const ADVICE = {
  blister: { thumb_back: 'squeeze', thumb_side: 'lateral', thumb_pad: 'drag', thumb_web: 'wide', finger_tip: 'tip', finger_inside: 'inside', finger_joint: 'joint' },
  callus: { thumb_web: 'wide', finger_tip: 'wear', palm_index: 'wear', thumb_back: 'squeeze', thumb_side: 'lateral', thumb_pad: 'drag', finger_inside: 'inside', finger_joint: 'joint' },
  sore: { thumb_pad: 'drag', thumb_web: 'webLong', finger_joint: 'joint', thumb_back: 'squeeze', thumb_side: 'lateral', finger_tip: 'tip', finger_inside: 'inside' },
  swelling: { finger_joint: 'joint' },
  cut: {},
  numb: {}
};
const TYPE_DEFAULT = { swelling: 'swell', cut: 'cut', numb: 'numb' };
/** -> { cause, check, doctor } for a mark type at a zone */
export function markAdvice(type, zone) {
  const k = ADVICE[type]?.[zone] || TYPE_DEFAULT[type] || 'general';
  let [cause, check] = A[k];
  if (type === 'swelling' && k === 'joint') check += ' Size changes day to day: use tape layers. If swelling lasts after bowling, see a doctor.';
  return { cause, check, doctor: type === 'numb' || type === 'swelling' };
}

/** the marks saved in a fit (fit.fit_marks is a JSON string so it rides along with the other fit fields) */
export function parseMarks(s) {
  let a; try { a = typeof s === 'string' ? (s.trim() ? JSON.parse(s) : []) : s; } catch { return []; }
  if (!Array.isArray(a)) return [];
  return a.filter(m => m && isFinite(m.x) && isFinite(m.y) && MARK_TYPES.some(t => t.key === m.type))
    .map(m => ({ id: String(m.id || ''), type: m.type, view: m.view === 'back' ? 'back' : 'palm', x: Math.round(+m.x * 10) / 10, y: Math.round(+m.y * 10) / 10,
      note: String(m.note || '').slice(0, 300), date: /^\d{4}-\d{2}-\d{2}$/.test(m.date) ? m.date : '' }));
}
export const markZone = m => handZone(m.view, [m.x, m.y]);
