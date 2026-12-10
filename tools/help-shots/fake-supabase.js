// Stand-in for the Supabase library, served only to the Help-picture browser (shots.mjs) in place of the real CDN file.
// Nothing reaches a server: the work board and customer list read the made-up rows below, kept in memory for one page.
// Everything else (your data, the ball list) answers "offline", so the app runs from the device copy as before.
const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const now = new Date().toISOString();
const svc = (name, price, qty = 1) => ({ name, price, qty });
const job = (id, bowler_key, ball_name, services, status, dropped, promised) =>
  ({ id, bowler_key, ball_id: null, ball_name, snapshot: null, services, status, dropped_on: day(dropped), promised_on: day(promised),
    status_changed_at: now, ready_at: status === 'ready' ? now : null, notes: null, created_at: now, updated_at: now });
const tables = {
  jobs: [
    job('j1', 'Jordan Lee', 'Storm Phaze II', [svc('Drill (layout + fit)', 50), svc('Finger inserts (pair)', 10)], 'dropped_off', 0, 2),
    job('j2', 'Riley Chen', 'Roto Grip Hustle', [svc('Resurface', 20), svc('Oil extraction', 25)], 'dropped_off', 0, 1),
    job('j3', 'Sam Rivera', 'Hammer Black Widow 3.0', [svc('Plug & redrill', 45)], 'in_progress', -3, -1),
    job('j4', 'Pat Kim', 'Motiv Venom Shock', [svc('Drill (layout + fit)', 50), svc('Thumb slug / insert', 15)], 'in_progress', -1, 1),
    job('j5', 'Alex Morgan', 'Brunswick Prism', [svc('Clean & polish', 15)], 'ready', -2, 0),
    job('j6', 'Casey Brooks', 'Storm IQ Tour', [svc('Resurface', 20)], 'picked_up', -4, -2),
  ],
  customers: [['Jordan Lee', '0101'], ['Riley Chen', '0102'], ['Sam Rivera', '0103'], ['Pat Kim', '0104'], ['Alex Morgan', '0105'], ['Casey Brooks', '0106']]
    .map(([n, p], i) => ({ id: 'c' + i, bowler_key: n, phone: '555-' + p, email: n.split(' ')[0].toLowerCase() + '@example.com', notes: null, created_at: now, updated_at: now })),
};
function query(table) {
  let op = 'select', row = null, one = false; const eq = [];
  const run = () => {
    const t = tables[table];
    if (!t) return { data: null, error: { message: 'offline (help pictures)' } };
    if (op === 'select') { const d = t.filter(r => eq.every(([k, v]) => r[k] === v)); return { data: one ? d[0] ?? null : d, error: null }; }
    if (op === 'delete') { tables[table] = t.filter(r => !eq.every(([k, v]) => r[k] === v)); return { data: null, error: null }; }
    let r = op === 'update' ? t.find(x => eq.every(([k, v]) => x[k] === v)) : op === 'upsert' ? t.find(x => x.bowler_key === row.bowler_key) : null;
    if (r) Object.assign(r, row, { updated_at: new Date().toISOString() });
    else { r = { id: table[0] + Date.now(), created_at: now, updated_at: now, ...row }; t.push(r); }
    return { data: one ? r : [r], error: null };
  };
  const b = {
    select: () => b, order: () => b, single: () => { one = true; return b; }, eq: (k, v) => { eq.push([k, v]); return b; },
    insert: r => { op = 'insert'; row = r; return b; }, update: r => { op = 'update'; row = r; return b; },
    upsert: r => { op = 'upsert'; row = r; return b; }, delete: () => { op = 'delete'; return b; },
    then: (ok, no) => Promise.resolve(run()).then(ok, no),
  };
  return b;
}
export function createClient(url, key, opts) {
  const k = opts?.auth?.storageKey, cached = k && JSON.parse(localStorage.getItem(k) || 'null');
  return {
    from: query,
    auth: { getSession: async () => ({ data: { session: cached?.user ? { user: cached.user } : null } }), onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }) },
  };
}
