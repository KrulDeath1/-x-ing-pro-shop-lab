// Tests for js/shopwork.js.  Run:  node --test js/shopwork.test.mjs
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  cleanServices, cleanQty, cleanPriceList, cleanBench, readPriceStore, serviceTimes, estimateReady, fmtMinutes, DEFAULT_SERVICES, serviceText, jobTotal, money, addDays, dayDiff, weekStart, weekDays, monthGrid, addMonths, weekdayMon, weekLabel, dayOf,
  isOverdue, isStale, stepStatus, statusPatch, jobMatches, boardColumns, jobsByDay, readyMessage, weekSummary,
  handZone, handMirrored, markAdvice, parseMarks, HAND, MARK_TYPES, ZONES
} from './shopwork.js';

describe('money', () => {
  it('cleans services and totals them to the cent', () => {
    assert.deepEqual(cleanServices([{ name: ' Drill ', price: '50' }, { name: '', price: 5 }, { name: 'Resurface', price: '$19.999' }, { name: 'Free', price: -3 }, null]),
      [{ name: 'Drill', price: 50, qty: 1 }, { name: 'Resurface', price: 20, qty: 1 }, { name: 'Free', price: 0, qty: 1 }]);
    assert.equal(jobTotal([{ name: 'a', price: 0.1 }, { name: 'b', price: 0.2 }]), 0.3);
    assert.equal(jobTotal(null), 0);
    assert.equal(money(45), '$45.00');
  });
  it('quantity: whole number 1..99, multiplies the unit price', () => {
    assert.equal(cleanQty(undefined), 1); assert.equal(cleanQty(''), 1); assert.equal(cleanQty('0'), 1); assert.equal(cleanQty(-2), 1);
    assert.equal(cleanQty('3'), 3); assert.equal(cleanQty(2.6), 3); assert.equal(cleanQty(500), 99);
    assert.equal(jobTotal([{ name: 'Inserts', price: 4.5, qty: 3 }, { name: 'Drill', price: 50 }]), 63.5);
    assert.equal(serviceText({ name: 'Inserts', qty: 3 }), 'Inserts ×3'); assert.equal(serviceText({ name: 'Drill' }), 'Drill');
    assert.deepEqual(cleanPriceList([{ name: 'Drill', price: '50', qty: 4, work: '30', wait: '' }]), [{ name: 'Drill', price: 50, work: 30, wait: 0 }]);
    assert.equal(money(1234.5), '$1234.50');
  });
});

describe('calendar days', () => {
  it('adds days across months, years and DST', () => {
    assert.equal(addDays('2026-11-30', 1), '2026-12-01');
    assert.equal(addDays('2026-12-31', 1), '2027-01-01');
    assert.equal(addDays('2026-03-08', 1), '2026-03-09');      // US DST start
    assert.equal(addDays('2026-11-01', -1), '2026-10-31');     // US DST end
    assert.equal(dayDiff('2026-11-23', '2026-12-01'), 8);
  });
  it('weeks run Monday to Sunday', () => {
    assert.equal(weekdayMon('2026-11-23'), 0);                // a Monday
    assert.equal(weekStart('2026-11-29'), '2026-11-23');      // Sunday belongs to the week before it
    assert.equal(weekStart('2026-11-23'), '2026-11-23');
    assert.equal(weekStart('2027-01-01'), '2026-12-28');
    assert.deepEqual(weekDays('2026-11-25'), ['2026-11-23', '2026-11-24', '2026-11-25', '2026-11-26', '2026-11-27', '2026-11-28', '2026-11-29']);
    assert.equal(weekLabel('2026-11-25'), 'Nov 23 – 29, 2026');
    assert.equal(weekLabel('2026-12-02'), 'Nov 30 – Dec 6, 2026');
  });
  it('month grid covers the month in whole weeks', () => {
    const g = monthGrid('2026-11-15');                         // Nov 1 2026 is a Sunday, Nov 30 a Monday
    assert.equal(g[0][0], '2026-10-26'); assert.equal(g[0][6], '2026-11-01');
    assert.equal(g.at(-1)[0], '2026-11-30'); assert.equal(g.length, 6);
    const f = monthGrid('2027-02-10');                         // Feb 2027 starts on a Monday: exactly 4 weeks
    assert.equal(f.length, 4); assert.equal(f[0][0], '2027-02-01'); assert.equal(f[3][6], '2027-02-28');
    assert.equal(addMonths('2026-12-15', 1), '2027-01-01');
    assert.equal(addMonths('2026-01-31', -1), '2025-12-01');
  });
  it('dayOf takes days and timestamps', () => {
    assert.equal(dayOf('2026-11-23'), '2026-11-23');
    assert.equal(dayOf(new Date(2026, 10, 23, 23, 30).toISOString()), '2026-11-23'); // local day, not the UTC one
    assert.equal(dayOf(''), '');
  });
});

const job = o => ({ id: Math.random().toString(36), bowler_key: 'Pat Lee', ball_name: 'Storm Phaze II', services: [{ name: 'Drill', price: 50 }], status: 'dropped_off', dropped_on: '2026-11-20', promised_on: '2026-11-25', status_changed_at: '2026-11-20T10:00:00', notes: '', ...o });

describe('status', () => {
  it('overdue only while the ball is on the bench', () => {
    assert.equal(isOverdue(job({ promised_on: '2026-11-22' }), '2026-11-23'), true);
    assert.equal(isOverdue(job({ promised_on: '2026-11-23' }), '2026-11-23'), false);  // due today is not late
    assert.equal(isOverdue(job({ promised_on: '2026-11-22', status: 'ready' }), '2026-11-23'), false);
    assert.equal(isOverdue(job({ promised_on: null }), '2026-11-23'), false);
  });
  it('picked-up jobs go stale after 7 days', () => {
    assert.equal(isStale(job({ status: 'picked_up', status_changed_at: '2026-11-16T12:00:00' }), '2026-11-23'), false);
    assert.equal(isStale(job({ status: 'picked_up', status_changed_at: '2026-11-15T12:00:00' }), '2026-11-23'), true);
    assert.equal(isStale(job({ status: 'ready', status_changed_at: '2026-10-01T12:00:00' }), '2026-11-23'), false);
  });
  it('steps between columns', () => {
    assert.equal(stepStatus('dropped_off', 1), 'in_progress');
    assert.equal(stepStatus('dropped_off', -1), null);
    assert.equal(stepStatus('picked_up', 1), null);
    assert.equal(stepStatus('ready', -1), 'in_progress');
    assert.equal(stepStatus('nope', 1), null);
  });
  it('remembers when a job became ready', () => {
    const t1 = '2026-11-23T10:00:00.000Z', t2 = '2026-11-24T10:00:00.000Z';
    assert.deepEqual(statusPatch(job(), 'ready', t1), { status: 'ready', status_changed_at: t1, ready_at: t1 });
    assert.deepEqual(statusPatch(job({ status: 'ready', ready_at: t1 }), 'picked_up', t2), { status: 'picked_up', status_changed_at: t2, ready_at: t1 });
    assert.deepEqual(statusPatch(job({ status: 'in_progress' }), 'picked_up', t2), { status: 'picked_up', status_changed_at: t2, ready_at: t2 });
    assert.deepEqual(statusPatch(job({ status: 'ready', ready_at: t1 }), 'in_progress', t2), { status: 'in_progress', status_changed_at: t2, ready_at: null });
    assert.deepEqual(statusPatch(job({ status: 'picked_up', ready_at: t1 }), 'ready', t2), { status: 'ready', status_changed_at: t2, ready_at: t1 });
    assert.deepEqual(statusPatch(job(), 'dropped_off', t2), {});
    assert.deepEqual(statusPatch(job(), 'bogus', t2), {});
  });
});

describe('board', () => {
  it('search matches customer, ball, service and notes', () => {
    const j = job({ notes: 'tape thumb' });
    assert.ok(jobMatches(j, 'pat phaze')); assert.ok(jobMatches(j, 'DRILL')); assert.ok(jobMatches(j, 'tape'));
    assert.ok(!jobMatches(j, 'pat hammer')); assert.ok(jobMatches(j, '  '));
  });
  it('columns sort by promise and hide stale picked-up jobs unless searched', () => {
    const a = job({ promised_on: '2026-11-28' }), b = job({ promised_on: '2026-11-24' }), c = job({ promised_on: null });
    const old = job({ status: 'picked_up', status_changed_at: '2026-11-01T09:00:00', bowler_key: 'Sam' });
    const recent = job({ status: 'picked_up', status_changed_at: '2026-11-21T09:00:00' });
    const r = boardColumns([a, b, c, old, recent], '2026-11-23');
    assert.deepEqual(r.cols.dropped_off, [b, a, c]);
    assert.deepEqual(r.cols.picked_up, [recent]); assert.equal(r.hidden, 1);
    const s = boardColumns([a, old], '2026-11-23', 'sam');
    assert.deepEqual(s.cols.picked_up, [old]); assert.equal(s.hidden, 0); assert.equal(s.cols.dropped_off.length, 0);
  });
  it('calendar groups by promised day', () => {
    const m = jobsByDay([job({ promised_on: '2026-11-25' }), job({ promised_on: '2026-11-25' }), job({ promised_on: '2026-11-25', status: 'picked_up' }), job({ promised_on: null })]);
    assert.equal(m.get('2026-11-25').length, 2); assert.equal(m.size, 1);
  });
});

describe('ready message', () => {
  it('builds text, sms and mailto links', () => {
    const r = readyMessage({ name: 'Pat Lee', ball: 'Storm Phaze II', shop: 'Strike Zone', total: 65, phone: '(555) 123-4567', email: 'pat@example.com' });
    assert.equal(r.text, 'Hi Pat, your Storm Phaze II is ready to pick up at Strike Zone. Total: $65.00. Thanks!');
    assert.ok(r.sms.startsWith('sms:5551234567?&body=Hi%20Pat'));
    assert.ok(r.mailto.startsWith('mailto:pat%40example.com?subject=Storm%20Phaze%20II%20is%20ready&body='));
    const n = readyMessage({ name: '', ball: '', total: 0 });
    assert.equal(n.text, 'Hi, your ball is ready to pick up. Thanks!'); assert.equal(n.sms, ''); assert.equal(n.mailto, '');
  });
});

describe('weekly summary', () => {
  const jobs = [
    job({ status: 'ready', ready_at: '2026-11-24T15:00:00', services: [{ name: 'Drill', price: 50 }, { name: 'Resurface', price: 20 }] }),
    job({ status: 'picked_up', ready_at: '2026-11-29T15:00:00', services: [{ name: 'Drill', price: 45 }, { name: 'Resurface', price: 10, qty: 2 }] }),
    job({ status: 'picked_up', ready_at: '2026-11-30T09:00:00', services: [{ name: 'Drill', price: 50 }] }),     // next week
    job({ status: 'ready', ready_at: '2026-11-22T09:00:00', services: [{ name: 'Drill', price: 50 }] }),         // last week
    job({ status: 'in_progress', promised_on: '2026-11-20', bowler_key: 'Late' }),
    job({ status: 'dropped_off', promised_on: '2026-12-02', bowler_key: 'Next' }),
    job({ status: 'dropped_off', promised_on: '2026-12-07', bowler_key: 'Too far' })
  ];
  it('counts jobs done the week they moved to Ready, by service', () => {
    const s = weekSummary({ jobs, weekOf: '2026-11-26', today: '2026-11-26', customers: [] });
    assert.equal(s.start, '2026-11-23'); assert.equal(s.end, '2026-11-29');
    assert.equal(s.done.count, 2); assert.equal(s.done.total, 135);
    assert.deepEqual(s.done.byService, [{ name: 'Drill', count: 2, total: 95 }, { name: 'Resurface', count: 3, total: 40 }]);
  });
  it('lists overdue and due next week', () => {
    const s = weekSummary({ jobs, weekOf: '2026-11-26', today: '2026-11-26', customers: [] });
    assert.deepEqual(s.overdue.map(j => j.bowler_key), ['Late']);
    assert.deepEqual(s.dueNext.map(j => j.bowler_key), ['Next']);
    // a past week is judged as of the day after it ended
    const p = weekSummary({ jobs, weekOf: '2026-11-16', today: '2026-11-26', customers: [] });
    assert.equal(p.asOf, '2026-11-23'); assert.deepEqual(p.overdue.map(j => j.bowler_key), ['Late']);
    assert.equal(p.dueNext.length, 3);                                            // promised Nov 25, still on the bench when that week ended
  });
  it('a past week keeps a job overdue that was only finished later', () => {
    const late = job({ status: 'ready', ready_at: '2026-11-25T10:00:00', promised_on: '2026-11-19', bowler_key: 'Fixed late' });
    const p = weekSummary({ jobs: [late], weekOf: '2026-11-16', today: '2026-11-26', customers: [] });
    assert.deepEqual(p.overdue.map(j => j.bowler_key), ['Fixed late']);
    const s = weekSummary({ jobs: [late], weekOf: '2026-11-26', today: '2026-11-26', customers: [] });
    assert.equal(s.overdue.length, 0);                                            // this week it's ready, not overdue
  });
  it('new customers that week, once each', () => {
    const s = weekSummary({ jobs: [], weekOf: '2026-11-26', today: '2026-11-26',
      customers: [{ name: 'Ana', created: '2026-11-25T12:00:00' }, { name: 'Ana', created: '2026-11-25' }, { name: 'Bo', created: '2026-11-22T12:00:00' }, { name: 'Cy', created: '2026-11-23' }] });
    assert.deepEqual(s.newCustomers, [{ name: 'Cy', day: '2026-11-23' }, { name: 'Ana', day: '2026-11-25' }]);
  });
});

describe('hand marks', () => {
  const tipOf = k => HAND.digits.find(d => d.key === k).tip, baseOf = k => HAND.digits.find(d => d.key === k).base;
  const lerp = (k, t) => { const [bx, by] = baseOf(k), [tx, ty] = tipOf(k); return [bx + (tx - bx) * t, by + (ty - by) * t]; };
  it('finds the zone from the tap', () => {
    assert.equal(handZone('palm', lerp('thumb', 0.8)).zone, 'thumb_pad');
    assert.equal(handZone('back', lerp('thumb', 0.8)).zone, 'thumb_back');
    assert.equal(handZone('palm', lerp('thumb', 0.15)).zone, 'thumb_web');
    const [x, y] = lerp('thumb', 0.6), d = HAND.digits[0], L = Math.hypot(d.tip[0] - d.base[0], d.tip[1] - d.base[1]);
    const nx = (d.tip[1] - d.base[1]) / L, ny = -(d.tip[0] - d.base[0]) / L;     // sideways unit vector
    assert.equal(handZone('palm', [x + nx * d.r * 0.9, y + ny * d.r * 0.9]).zone, 'thumb_side');
    assert.equal(handZone('palm', lerp('middle', 0.92)).zone, 'finger_tip');
    assert.equal(handZone('palm', lerp('middle', 0.7)).zone, 'finger_joint');
    assert.equal(handZone('palm', lerp('ring', 0.4)).zone, 'finger_inside');
    assert.equal(handZone('back', lerp('ring', 0.4)).zone, 'finger_joint');
    assert.equal(handZone('palm', lerp('ring', 0.4)).label, 'Ring finger — inside');
    assert.equal(handZone('palm', [HAND.palm.x + 12, HAND.palm.y + 12]).zone, 'palm_index');
    assert.equal(handZone('palm', [HAND.palm.x + 70, HAND.palm.y + 80]).zone, 'palm');
    assert.equal(handZone('palm', [195, 10]), null);
  });
  it('mirrors for the back view and a left hand', () => {
    assert.equal(handMirrored('palm', 'R'), false); assert.equal(handMirrored('back', 'R'), true);
    assert.equal(handMirrored('palm', 'L'), true); assert.equal(handMirrored('back', 'L'), false);
  });
  it('gives the cause note for the type and zone', () => {
    assert.match(markAdvice('blister', 'thumb_back').cause, /^Squeezing/);
    assert.match(markAdvice('blister', 'thumb_back').check, /pitch and span before shrinking/);
    assert.match(markAdvice('blister', 'thumb_side').cause, /oval thumb/);
    assert.match(markAdvice('blister', 'finger_tip').check, /Shorten the span/);
    assert.match(markAdvice('blister', 'finger_inside').check, /insert size/);
    assert.match(markAdvice('callus', 'thumb_web').cause, /too wide/);
    assert.match(markAdvice('callus', 'palm_index').cause, /normal wear/);
    assert.match(markAdvice('sore', 'thumb_pad').cause, /top edge/);
    assert.equal(markAdvice('sore', 'thumb_web').cause, 'Span too long.');
    assert.match(markAdvice('sore', 'finger_joint').check, /90° → 0 pitch/);
    assert.match(markAdvice('swelling', 'thumb_pad').check, /see a doctor/);
    assert.match(markAdvice('swelling', 'finger_joint').check, /see a doctor/);
    assert.match(markAdvice('cut', 'finger_tip').cause, /sharp hole edge/);
    for (const z of Object.keys(ZONES)) { const n = markAdvice('numb', z); assert.match(n.cause, /bowler’s thumb/); assert.ok(n.doctor); }
    for (const t of MARK_TYPES) for (const z of Object.keys(ZONES)) { const a = markAdvice(t.key, z); assert.ok(a.cause && a.check, `${t.key} ${z}`); }
  });
  it('parses saved marks safely', () => {
    assert.deepEqual(parseMarks(''), []); assert.deepEqual(parseMarks('not json'), []); assert.deepEqual(parseMarks('{}'), []);
    const m = parseMarks(JSON.stringify([{ id: 'a', type: 'blister', view: 'back', x: 10.123, y: '20', note: 'hi', date: '2026-11-23' }, { type: 'nope', x: 1, y: 1 }, { type: 'cut', x: 'x', y: 1 }]));
    assert.deepEqual(m, [{ id: 'a', type: 'blister', view: 'back', x: 10.1, y: 20, note: 'hi', date: '2026-11-23' }]);
  });
});

describe('time estimate', () => {
  const pl = [{ name: 'Drill', price: 50, work: 30, wait: 0 }, { name: 'Plug', price: 45, work: 45, wait: 360 }, { name: 'Inserts', price: 10, work: 10, wait: 0 }];
  const bench = { hoursPerDay: 6, days: [0, 1, 2, 3, 4, 5] };   // Mon-Sat
  it('reads old and new price list shapes', () => {
    const a = readPriceStore([{ name: 'Drill', price: 40 }]);
    assert.deepEqual(a.services, [{ name: 'Drill', price: 40, work: 0, wait: 0 }]); assert.deepEqual(a.bench, { hoursPerDay: 6, days: [0, 1, 2, 3, 4, 5] });
    const b = readPriceStore({ services: pl, bench: { hoursPerDay: '8', days: [4, 0, 0, 9] } });
    assert.equal(b.services.length, 3); assert.deepEqual(b.bench, { hoursPerDay: 8, days: [0, 4] });
    assert.equal(readPriceStore(null).services.length, DEFAULT_SERVICES.length);
    assert.deepEqual(cleanBench({ hoursPerDay: 0, days: [] }), { hoursPerDay: 6, days: [0, 1, 2, 3, 4, 5] });
  });
  it('adds work and wait times by quantity, with the price list as fallback', () => {
    assert.deepEqual(serviceTimes([{ name: 'Drill', price: 50 }, { name: 'Inserts', price: 10, qty: 2 }], pl), { work: 50, wait: 0 });
    assert.deepEqual(serviceTimes([{ name: 'Plug', price: 45, work: 60, wait: 120 }], pl), { work: 60, wait: 120 }); // the job's own times win
    assert.deepEqual(serviceTimes([{ name: 'Mystery', price: 5 }], pl), { work: 0, wait: 0 });
  });
  it('formats minutes', () => { assert.equal(fmtMinutes(45), '45 min'); assert.equal(fmtMinutes(120), '2 h'); assert.equal(fmtMinutes(75), '1 h 15 min'); assert.equal(fmtMinutes(0), '0 min'); });
  it('a short job is ready the drop-off day', () => {
    const e = estimateReady({ services: [{ name: 'Drill', price: 50 }], priceList: pl, start: '2026-11-23', bench });
    assert.equal(e.work, 30); assert.equal(e.need, 30); assert.equal(e.ready, '2026-11-23'); assert.equal(e.days, 1);
  });
  it('a plug cures in open hours: 45 + 360 min needs 2 shop days', () => {
    const e = estimateReady({ services: [{ name: 'Plug', price: 45 }], priceList: pl, start: '2026-11-23', bench });
    assert.equal(e.need, 405); assert.equal(e.ready, '2026-11-24');
  });
  it('closed days are skipped (Saturday drop-off, Sunday closed)', () => {
    const e = estimateReady({ services: [{ name: 'Plug', price: 45 }], priceList: pl, start: '2026-11-28', bench });
    assert.equal(e.ready, '2026-11-30');
  });
  it('jobs ahead on the bench push it back, but the wait overlaps the queue', () => {
    const ahead = Array.from({ length: 14 }, () => ({ services: [{ name: 'Drill', price: 50 }] }));   // 7 h of drilling
    const d = estimateReady({ services: [{ name: 'Drill', price: 50 }], priceList: pl, ahead, start: '2026-11-23', bench });
    assert.equal(d.queue, 420); assert.equal(d.need, 450); assert.equal(d.ready, '2026-11-24');
    const p = estimateReady({ services: [{ name: 'Plug', price: 45 }], priceList: pl, ahead: ahead.slice(0, 2), start: '2026-11-23', bench });
    assert.equal(p.need, 45 + 360);                                                               // the 60 min queue fits inside the cure
  });
  it('no services: ready the drop-off day, nothing needed', () => {
    const e = estimateReady({ services: [], priceList: pl, start: '2026-11-23', bench });
    assert.equal(e.need, 0); assert.equal(e.ready, '2026-11-23'); assert.equal(e.days, 0);
  });
});
