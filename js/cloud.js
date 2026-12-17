// X-ING Pro Shop Lab — accounts, per-user cloud storage and plan gates.
//
// The app only ever talks to `store.get` / `store.set`. This module keeps that
// contract and adds:
//   • signed out  → the old behaviour: plain localStorage keys on this device ("guest").
//   • signed in   → keys are cached in localStorage as `u:<userId>:<key>` and every
//                   set() is pushed to Supabase (table user_store) shortly after.
//                   Edits made offline are remembered in a dirty list and pushed on
//                   the next load / when the browser comes back online.
// The module uses top-level await, so the app's own module starts only after the
// signed-in user's data has been pulled into the local cache.

import { merge3 } from './merge3.js';

const SUPABASE_URL = 'https://yeoraqksuvaohauxvvgt.supabase.co';
const SUPABASE_KEY = 'sb_publishable_yyPXb_0hDXRKt1_z_H_ung_5Pq1iI6n'; // publishable: safe in the browser, RLS protects the data
const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';
const AUTH_STORAGE_KEY = 'sb-yeoraqksuvaohauxvvgt-auth-token';
const RECOVERY = /type=recovery/.test(location.hash); // opened from a "reset your password" email (read before the library clears the link)

export const KEYS = ['layoutlab.bowlers', 'layoutlab.balls', 'xing.calib', 'xing.calibOil', 'layoutlab.mode', 'xing.shop',
  'xing.plug.recipes', 'xing.plug.tints', 'xing.plug.settings', 'xing.plug.ballColors', // Shop: plug color recipes, tint calibration, batch, remembered ball colors
  'xing.services', // Shop: the work board's service price list [{ name, price }]
  'xing.stock']; // Shop: balls flagged as in stock for the next-ball suggestion [id] (needs migration 20261201_stock_key)
const PAID_PLANS = ['pro', 'shop'];
const PAID_STATUS = ['trialing', 'active', 'past_due'];

/* ---------- raw localStorage, never throws ---------- */
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } }, // false: the device's storage is full
  del(k) { try { localStorage.removeItem(k); } catch {} }
};
const parse = (s, d) => { if (s == null) return d; try { return JSON.parse(s); } catch { return d; } };
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

/* ---------- state ---------- */
let sb = null;          // supabase client (null if the library could not load)
let user = null;        // { id, email }
let profile = null;     // row from public.profiles
let online = false;     // last pull from the server worked
let cloudEmpty = false; // signed in, but the account has no data yet
let status = 'guest';   // guest | saving | saved | offline | failed (the account refused it) | full (device storage full)
let failMsg = '';       // why the account refused the last save
const listeners = new Set();
const setStatus = s => { status = s; listeners.forEach(f => f()); };

const ns = k => (user ? `u:${user.id}:${k}` : k);
const metaKey = name => `u:${user.id}:__${name}`;
const dirty = () => new Set(parse(ls.get(metaKey('dirty')), []));
const saveDirty = s => ls.set(metaKey('dirty'), JSON.stringify([...s]));

/* ---------- the store the app uses ---------- */
export const store = {
  get(k, d) { return parse(ls.get(ns(k)), d); },
  set(k, v) { if (!ls.set(ns(k), JSON.stringify(v))) { setStatus('full'); return; } push(k); }
};

/* ---------- push (debounced per key) ----------
   Every key is saved only if the account still holds the copy this device last saw (its updated_at). If another device
   saved in between, the account's copy is fetched and merged with ours part by part (js/merge3.js), then saved. */
const timers = {}, ver = {};
const seen = {}; // key -> { at: updated_at, value } as last pulled from or saved to the account in this page
function push(k) {
  if (!user || !KEYS.includes(k)) return;
  const d = dirty(); d.add(k); saveDirty(d);
  ver[k] = (ver[k] || 0) + 1;
  clearTimeout(timers[k]);
  setStatus('saving');
  timers[k] = setTimeout(() => send(k), 800);
}
// saves value only over the copy we last saw; null = another device saved first
async function write(k, value) {
  const at = seen[k]?.at;
  const q = at ? sb.from('user_store').update({ value }).eq('user_id', user.id).eq('key', k).eq('updated_at', at)
    : sb.from('user_store').insert({ user_id: user.id, key: k, value });
  const { data, error } = await withTimeout(q.select('updated_at'), 15000);
  if (error?.code === '23505') return null; // the row was created on another device
  if (error) throw error;
  return data?.[0] || null;
}
async function send(k) {
  delete timers[k];
  if (!sb || !user) { setStatus('offline'); return; }
  const raw = ls.get(ns(k)); if (raw == null) return;
  const v = ver[k], sent = JSON.parse(raw);
  try {
    let value = sent, merged = false, row;
    for (let tries = 0; !(row = await write(k, value)); tries++) {
      if (tries === 2) throw new Error('timeout'); // keeps losing the race: try again later
      const { data: srv, error } = await withTimeout(sb.from('user_store').select('value,updated_at').eq('key', k).maybeSingle(), 15000);
      if (error) throw error;
      if (srv) { value = merge3(seen[k]?.value, value, srv.value); merged = true; }
      seen[k] = srv ? { at: srv.updated_at, value: srv.value } : undefined;
    }
    seen[k] = { at: row.updated_at, value };
    if (merged) {
      // keep edits made here while we were saving: they were made on top of `sent`
      const now = ver[k] === v ? value : merge3(sent, store.get(k, null), value);
      ls.set(ns(k), JSON.stringify(now));
      notice('Changes from your other device were added. Reload the page to see them.');
    }
    if (ver[k] === v) { const d = dirty(); d.delete(k); saveDirty(d); }
    failMsg = '';
    if (!Object.keys(timers).length) setStatus(dirty().size ? 'offline' : 'saved');
  } catch (e) {
    console.warn('[cloud] save failed, will retry', k, e);
    // 22xxx / 23xxx / 42xxx: the database refused the data (too big, not allowed); retrying won't help until that's fixed
    if (/^(22|23|42)/.test(e?.code || '')) { failMsg = e.message || e.code; setStatus('failed'); } else setStatus('offline');
  }
}
async function flush() {
  if (!user) return;
  for (const k of dirty()) { clearTimeout(timers[k]); await send(k); }
}
window.addEventListener('online', flush);
window.addEventListener('pagehide', () => { for (const k of Object.keys(timers)) { clearTimeout(timers[k]); send(k); } });

/* ---------- start-up: restore session, pull data ---------- */
try {
  const { createClient } = await withTimeout(import(SUPABASE_JS), 8000);
  sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: AUTH_STORAGE_KEY },
    global: { fetch: (...a) => window.fetch(...a) } }); // looked up per call, so tests can stub it
  const { data } = await withTimeout(sb.auth.getSession(), 6000);
  const u = data?.session?.user; if (u) user = { id: u.id, email: u.email };
} catch (e) {
  console.warn('[cloud] auth library unavailable, working from this device', e);
  const cached = parse(ls.get(AUTH_STORAGE_KEY), null)?.user; // stay in the signed-in cache while offline
  if (cached?.id) user = { id: cached.id, email: cached.email };
}

if (user) {
  profile = parse(ls.get(metaKey('profile')), null);
  try {
    await flush();
    const [rows, prof] = await withTimeout(Promise.all([
      sb.from('user_store').select('key,value,updated_at'),
      sb.from('profiles').select('*').eq('id', user.id).single()
    ]), 8000);
    if (rows.error) throw rows.error;
    if (prof.data) { profile = prof.data; ls.set(metaKey('profile'), JSON.stringify(profile)); }
    const d = dirty();
    for (const r of rows.data) if (!d.has(r.key)) { ls.set(ns(r.key), JSON.stringify(r.value)); seen[r.key] = { at: r.updated_at, value: r.value }; }
    cloudEmpty = rows.data.length === 0 && !d.size;
    online = true;
    setStatus(d.size ? 'offline' : 'saved');
  } catch (e) {
    console.warn('[cloud] could not reach the server, using this device’s copy', e);
    setStatus('offline');
  }
  sb?.auth.onAuthStateChange((ev, session) => { if (ev === 'SIGNED_OUT' || (session && session.user.id !== user.id)) location.reload(); });
}

/* ---------- ball catalog: balls the admin typed in from the makers' spec sheets ----------
   Table public.balls: everyone reads, only an admin writes (enforced by the database). Loaded before the app starts
   and cached on this device, so the list still works offline. */
const CATALOG_CACHE = 'xing.catalogCache';
// cover_rating holds the maker's oil level 1-5 (5 heavy .. 1 light), a shop correction. oil_absorb / cover_rating come from migrations 20261112_ball_oil_absorb / 20261201_ball_cover_rating; until those are
// applied the read falls back to fewer columns
const BALL_COLS_OLD = 'id,brand,name,rg,diff,mb_diff,coverstock,cover_type,core,core_type,finish,weights,released,discontinued,updated_at';
const BALL_COLS_TRY = [BALL_COLS_OLD + ',oil_absorb,cover_rating', BALL_COLS_OLD + ',oil_absorb', BALL_COLS_OLD];
let BALL_COLS = BALL_COLS_TRY[0];
export let catalog = parse(ls.get(CATALOG_CACHE), []);
if (sb) {
  try {
    const get = () => withTimeout(sb.from('balls').select(BALL_COLS).order('brand').order('name'), 6000);
    let { data, error } = await get();
    for (let i = 1; error?.code === '42703' && i < BALL_COLS_TRY.length; i++) { BALL_COLS = BALL_COLS_TRY[i]; ({ data, error } = await get()); } // column not there yet
    if (error) throw error;
    catalog = data; ls.set(CATALOG_CACHE, JSON.stringify(data));
  } catch (e) { console.warn('[cloud] ball catalog not loaded, using this device’s copy', e?.message || e); }
}
const catErr = e => new Error(e?.code === '42501' || /row-level security/i.test(e?.message || '') ? 'Only an admin can change the ball list.'
  : e?.code === '23505' ? 'That brand already has a ball with this name. Edit that one instead.'
  : e?.message === 'timeout' ? 'Couldn’t reach the server. Check your connection and try again.' : (e?.message || 'Something went wrong.'));
export const ballAdmin = {
  async save(row) {
    if (!sb || !user) throw new Error('Sign in first.');
    try {
      for (const c of ['oil_absorb', 'cover_rating']) if (!BALL_COLS.includes(c)) delete row[c]; // database not migrated yet
      const q = row.id ? sb.from('balls').update(row).eq('id', row.id) : sb.from('balls').insert(row);
      const { data, error } = await withTimeout(q.select(BALL_COLS).single(), 10000); if (error) throw error;
      catalog = [...catalog.filter(b => b.id !== data.id), data]; ls.set(CATALOG_CACHE, JSON.stringify(catalog)); return data;
    } catch (e) { throw catErr(e); }
  },
  async remove(id) {
    if (!sb || !user) throw new Error('Sign in first.');
    try { const { error } = await withTimeout(sb.from('balls').delete().eq('id', id), 10000); if (error) throw error;
      catalog = catalog.filter(b => b.id !== id); ls.set(CATALOG_CACHE, JSON.stringify(catalog)); }
    catch (e) { throw catErr(e); }
  }
};

/* ---------- plans ---------- */
export const cloud = {
  get user() { return user; },
  get profile() { return profile; },
  get status() { return status; },
  get isPaid() { return !!profile && PAID_PLANS.includes(profile.plan) && PAID_STATUS.includes(profile.plan_status); },
  get isShop() { return this.isPaid && profile.plan === 'shop'; },
  get plan() { return this.isShop ? 'shop' : this.isPaid ? 'pro' : 'free'; },
  /** site admin (profiles.is_admin, set in the database only): may edit the shared ball list */
  get isAdmin() { return !!profile?.is_admin; },
  /** how many bowlers, and balls in each bowler's arsenal, the plan can edit (more are kept, read-only) */
  get limits() { return LIMITS[this.plan]; },
  onChange(f) { listeners.add(f); },
  /** true if the user's plan includes this feature (no dialog) */
  can(feature) { return (FEATURES[feature]?.tier || 'pro') === 'shop' ? this.isShop : this.isPaid; },
  /** returns true if the user may use the feature; otherwise shows the upgrade dialog */
  require(feature) { if (this.can(feature)) return true; openUpsell(feature); return false; },
  /** marks every [data-plan] control the user's plan doesn't include as .locked (greyed out + Pro/Shop badge) */
  markLocks(root = document) {
    root.querySelectorAll('[data-plan]').forEach(e => e.classList.toggle('locked', !this.can(e.dataset.plan)));
  }
};

/* ---------- Shop: customer contact cards ----------
   Table public.customers, one row per bowler (bowler_key = the bowler's name in 'layoutlab.bowlers').
   The database only lets a paid Shop account read or write it, so this needs the server (no offline copy). */
const CUST_COLS = 'id,bowler_key,phone,email,notes,created_at,updated_at';
const custErr = e => {
  const missing = e && (e.code === '42P01' || e.code === 'PGRST205' || /customers/.test(e.message || '') && /not find|does not exist/.test(e.message || ''));
  if (e?.code === '42501') return new Error('Your plan doesn’t include the customer list. It’s part of Shop.');
  return new Error(missing ? 'The customer list isn’t set up on the server yet.' : e?.message === 'timeout' || !online ? 'Couldn’t reach the server. Check your connection and try again.' : (e?.message || 'Something went wrong.'));
};
export const customers = {
  async list() {
    if (!sb || !user) throw new Error('Sign in to see your customers.');
    try { const { data, error } = await withTimeout(sb.from('customers').select(CUST_COLS).order('bowler_key'), 10000); if (error) throw error; return data; }
    catch (e) { throw custErr(e); }
  },
  /** creates or updates the contact card for one bowler */
  async save({ bowler_key, phone, email, notes }) {
    if (!sb || !user) throw new Error('Sign in first.');
    const row = { shop_id: user.id, bowler_key: bowler_key.trim(), phone: phone?.trim() || null, email: email?.trim() || null, notes: notes?.trim() || null };
    try { const { data, error } = await withTimeout(sb.from('customers').upsert(row, { onConflict: 'shop_id,bowler_key' }).select(CUST_COLS).single(), 10000); if (error) throw error; return data; }
    catch (e) { throw custErr(e); }
  },
  async remove(id) {
    if (!sb || !user) throw new Error('Sign in first.');
    try { const { error } = await withTimeout(sb.from('customers').delete().eq('id', id), 10000); if (error) throw error; }
    catch (e) { throw custErr(e); }
  },
  /** renames a bowler on the server: their contact card and every work board job move to the new name */
  async rename(from, to) {
    if (!sb || !user) throw new Error('Sign in first.');
    for (const [t, err] of [['customers', custErr], ['jobs', jobErr]]) {
      try { const { error } = await withTimeout(sb.from(t).update({ bowler_key: to }).eq('bowler_key', from), 10000); if (error) throw error; }
      catch (e) { throw err(e); }
    }
  }
};

/* ---------- Shop: work board jobs ----------
   Table public.jobs (migration 20261123_jobs.sql): one row per ball a customer dropped off, with a snapshot of the
   arsenal record (ball, layout, fit) as it was at drop-off. Shop only, enforced by the database; needs the server. */
const JOB_COLS = 'id,bowler_key,ball_id,ball_name,snapshot,services,status,dropped_on,promised_on,status_changed_at,ready_at,notes,created_at,updated_at';
const JOB_FIELDS = ['bowler_key', 'ball_id', 'ball_name', 'snapshot', 'services', 'status', 'dropped_on', 'promised_on', 'status_changed_at', 'ready_at', 'notes'];
const jobErr = e => {
  const missing = e && (e.code === '42P01' || e.code === 'PGRST205' || /jobs/.test(e.message || '') && /not find|does not exist/.test(e.message || ''));
  if (e?.code === '42501') return new Error('Your plan doesn’t include the work board. It’s part of Shop.');
  return new Error(missing ? 'The work board isn’t set up on the server yet.' : e?.message === 'timeout' || !online ? 'Couldn’t reach the server. Check your connection and try again.' : (e?.message || 'Something went wrong.'));
};
export const jobs = {
  async list() {
    if (!sb || !user) throw new Error('Sign in to see the work board.');
    try { const { data, error } = await withTimeout(sb.from('jobs').select(JOB_COLS).order('promised_on', { nullsFirst: false }), 12000); if (error) throw error; return data; }
    catch (e) { throw jobErr(e); }
  },
  /** creates (no id) or updates a job; only the known fields are sent ('' is stored as null) */
  async save(job) {
    if (!sb || !user) throw new Error('Sign in first.');
    const row = Object.fromEntries(JOB_FIELDS.filter(k => job[k] !== undefined).map(k => [k, job[k] === '' ? null : job[k]]));
    try {
      const q = job.id ? sb.from('jobs').update(row).eq('id', job.id) : sb.from('jobs').insert({ ...row, shop_id: user.id });
      const { data, error } = await withTimeout(q.select(JOB_COLS).single(), 12000); if (error) throw error; return data;
    } catch (e) { throw jobErr(e); }
  },
  async remove(id) {
    if (!sb || !user) throw new Error('Sign in first.');
    try { const { error } = await withTimeout(sb.from('jobs').delete().eq('id', id), 10000); if (error) throw error; }
    catch (e) { throw jobErr(e); }
  }
};

/* ---------- Shop: branding on printouts ----------
   Saved as the synced key 'xing.shop' { name, address, phone, email, web, logo } (logo = small data URL).
   brand() returns it only for a paid Shop account with a shop name; otherwise prints stay unbranded. */
export function brand() {
  if (!cloud.can('branding')) return null;
  const b = store.get('xing.shop', null);
  return b && b.name?.trim() ? b : null;
}
// shrink an uploaded logo so it stays small in the synced record: at most 480 x 200 px, PNG if it has transparency
function shrinkLogo(file) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 480 / img.width, 200 / img.height), w = Math.max(1, Math.round(img.width * k)), h = Math.max(1, Math.round(img.height * k));
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
      const px = g.getImageData(0, 0, w, h).data; let alpha = false; for (let i = 3; i < px.length; i += 4) if (px[i] < 250) { alpha = true; break; }
      res(alpha ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.88));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('That file isn’t an image the browser can read.')); };
    img.src = url;
  });
}
export function openShopDetails() {
  if (!cloud.require('branding')) return;
  const b = store.get('xing.shop', {}) || {};
  if (!b.name && profile?.display_name) b.name = profile.display_name;
  let logo = b.logo || '';
  const d = dialog(`<form method="dialog" novalidate>
    <h2>Shop details</h2>
    <div class="hint">Printed at the top of drill sheets, spec sheets and fit cards.</div>
    <label>Shop name<input name="name" maxlength="80" required></label>
    <label>Address<input name="address" maxlength="160" placeholder="Street, city, state, zip"></label>
    <label>Phone<input name="phone" maxlength="40" autocomplete="off"></label>
    <label>Email<input name="email" type="email" maxlength="120" autocomplete="off"></label>
    <label>Website<input name="web" maxlength="120" autocomplete="off"></label>
    <label>Logo <span class="hint">(PNG or JPG; shrunk to fit)</span><input name="logo" type="file" accept="image/png,image/jpeg,image/webp,image/gif"></label>
    <div class="logo-row" style="display:flex;gap:10px;align-items:center"><img class="logo-prev" alt="Logo preview" style="max-height:48px;max-width:160px;background:#fff;border-radius:4px;padding:2px"><button class="link" type="button" data-a="nologo">Remove logo</button></div>
    <div class="msg"></div>
    <div class="row2"><button class="btn" type="button" data-a="cancel">Cancel</button><button class="btn primary" type="submit">Save</button></div>
  </form>`);
  const f = d.querySelector('form'), msg = d.querySelector('.msg'), prev = d.querySelector('.logo-prev'), row = d.querySelector('.logo-row');
  for (const k of ['name', 'address', 'phone', 'email', 'web']) f[k].value = b[k] || '';
  const showLogo = () => { row.style.display = logo ? 'flex' : 'none'; prev.src = logo || ''; };
  showLogo();
  f.logo.addEventListener('change', async () => {
    const file = f.logo.files[0]; if (!file) return;
    try { logo = await shrinkLogo(file); msg.textContent = ''; showLogo(); } catch (e) { msg.textContent = e.message; msg.className = 'msg err'; }
  });
  d.querySelector('[data-a=nologo]').addEventListener('click', () => { logo = ''; f.logo.value = ''; showLogo(); });
  d.querySelector('[data-a=cancel]').addEventListener('click', () => d.close());
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = k => f[k].value.trim();
    if (!v('name')) { msg.textContent = 'Enter the shop name.'; msg.className = 'msg err'; f.name.focus(); return; }
    store.set('xing.shop', { name: v('name'), address: v('address'), phone: v('phone'), email: v('email'), web: v('web'), logo });
    d.close();
  });
}

/* ==================== UI ==================== */
const css = `
.acct { display:inline-flex; align-items:center; gap:8px; }
.acct .sync { font-size:var(--fs-meta); color:var(--ink-2); }
.acct .sync:is(.offline, .failed, .full) { color:var(--warn-ink); }
.plan-badge { display:inline-block; font-size:12px; font-weight:700; padding:1px 7px; border-radius:999px; background:var(--chip); color:var(--ink-2); }
.plan-badge.paid { background:var(--accent); color:var(--accent-ink); }
dialog.xd { border:1px solid var(--line); border-radius:12px; background:var(--panel); color:var(--ink); padding:0; width:min(420px, calc(100% - 32px)); }
dialog.xd::backdrop { background:rgba(0,0,0,.55); }
.xd form, .xd .body { padding:18px 20px; display:grid; gap:10px; }
.xd h2 { margin:0; font-size:18px; }
.xd label { display:grid; gap:4px; font-size:var(--fs-meta); color:var(--ink-2); }
.xd input, .xd select { font:inherit; font-size:14px; padding:7px 9px; border:1px solid var(--line); border-radius:8px; background:var(--panel-2); color:var(--ink); }
.xd .tabs { display:flex; border-bottom:1px solid var(--line); }
.xd .tabs button { flex:1; background:none; border:0; padding:12px; font:inherit; font-weight:600; color:var(--ink-2); cursor:pointer; border-bottom:2px solid transparent; }
.xd .tabs button.on { color:var(--ink); border-bottom-color:var(--accent); }
.xd .row2 { display:flex; gap:8px; justify-content:flex-end; flex-wrap:wrap; }
.xd .msg { font-size:13px; min-height:1em; }
.xd .msg.err { color:#c0392b; }
.xd .msg.ok { color:var(--good); }
.xd .link { background:none; border:0; padding:0; color:var(--accent); cursor:pointer; font:inherit; font-size:var(--fs-meta); justify-self:start; }
.xd ul { margin:0; padding-left:18px; }
.import-banner { display:flex; gap:10px; align-items:center; flex-wrap:wrap; padding:8px 16px; background:var(--warn-bg); color:var(--warn-ink); border-bottom:1px solid var(--line); font-size:13px; }
#logBox.locked > span:first-child::after, .locked[data-badge]::after { content:attr(data-badge); margin-left:6px; font-size:12px; font-weight:600; padding:1px 6px; border-radius:999px; background:var(--chip); color:var(--ink-2); vertical-align:middle; }
#logBox.locked > span:first-child::after { content:'Pro'; }
.locked[data-badge] { opacity:.6; white-space:nowrap; }
.locked[data-badge]:hover { opacity:.85; }
.plan-lock { display:inline-flex; gap:6px; align-items:center; }
/* Signed out: the page reads as a worked example. Text stays at full contrast and readable by screen readers; every
   control in it is disabled (still announced with its value, just not changeable), and the header tools are dimmed.
   "Create free account" is the one primary action. */
.guest-dim { opacity:.45; filter:grayscale(.4); user-select:none; }
body.guest-locked main :is(input, select, textarea, button):disabled { opacity:.75; cursor:not-allowed; }
body.guest-locked :is(.guest-dim .btn.primary, .btn.primary.guest-dim, main .btn.primary) { background:transparent; color:var(--ink-2); border-color:var(--line); font-weight:500; }
.guest-banner { background:var(--panel-2); color:var(--ink); padding:12px 16px; gap:8px 16px; }
.guest-banner .gb-text { flex:1 1 420px; display:grid; gap:2px; }
.guest-banner .gb-text b { font:700 18px/1.2 var(--font-ui, system-ui); }
.guest-banner .gb-text span { color:var(--ink-2); font-size:13px; max-width:68ch; }
.guest-banner .gb-acts { display:flex; gap:8px; flex-wrap:wrap; }
.guest-banner .btn.primary { padding:8px 16px; }
`;
const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); Object.assign(e, attrs); if (html) e.innerHTML = html; return e; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const planName = () => !profile ? 'Free' : (cloud.isPaid ? (profile.plan === 'shop' ? 'Shop' : 'Pro') : 'Free');

function mount() {
  document.head.appendChild(el('style', {}, css));
  const hg = document.querySelector('header .hgroup');
  const box = el('div', { className: 'acct' });
  hg.after(box);   // its own spot in the header, so phones can keep it on the first row
  const render = () => {
    if (!user) {
      box.innerHTML = `<button class="btn" type="button" data-a="signin">Sign in</button>`;
      return;
    }
    const s = { saving: 'Saving…', saved: 'Saved', offline: 'Offline — saved on this device', failed: 'Saved on this device only',
      full: 'Device storage full — last change not saved' }[status] || '';
    box.innerHTML = `<span class="sync ${status}" title="${esc(status === 'failed' ? failMsg : '')}">${s}</span><button class="btn" type="button" data-a="account" title="${esc(user.email)}">${esc(profile?.display_name || user.email)} <span class="plan-badge ${cloud.isPaid ? 'paid' : ''}">${planName()}</span></button>`;
  };
  box.addEventListener('click', e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'signin') openAuth('signin'); if (a === 'account') openAccount(); });
  cloud.onChange(render); render();

  // shot log is a Pro feature
  const lb = document.getElementById('logBox');
  if (lb && !cloud.isPaid) lb.classList.add('locked');
  // every other gated control carries data-plan="<feature>"; the badge text comes from the feature's tier
  document.querySelectorAll('[data-plan]').forEach(e => { if (!e.dataset.badge) e.dataset.badge = (FEATURES[e.dataset.plan]?.tier === 'shop' ? 'Shop' : 'Pro'); });
  cloud.markLocks();

  if (user && online && cloudEmpty && KEYS.some(k => ls.get(k) != null)) showImportBanner();
  if (!user) lockForGuests(hg, box);
  if (user && RECOVERY) openNewPassword();
  // the front page's "Create a free account" links land on app/#signup: open the sign-up window straight away
  if (location.hash === '#signup') {
    history.replaceState(null, '', location.pathname + location.search);
    if (!user) openAuth('signup');
  }
}

// Signed out: the app stays visible as a worked example, but nothing can be changed until the visitor signs in
// (signing in reloads the page). The header tools are `inert`. In the page itself every form control is disabled
// rather than inert, so a screen reader can still read the example and its values; controls the app draws later
// (re-rendered cards, tables) are caught by the observer, which also undoes any code that re-enables one.
function lockForGuests(hg, box) {
  document.body.classList.add('guest-locked');
  [...hg.children, ...document.querySelectorAll('header .hfoot > *')].filter(c => c !== box).forEach(t => { t.inert = true; t.classList.add('guest-dim'); });
  const main = document.querySelector('main');
  if (main) {
    const CTL = ':is(input, select, textarea, button):not([data-guest-ok])'; // data-guest-ok: only moves around the page, changes nothing
    const lock = root => { if (root.matches?.(CTL) && !root.disabled) root.disabled = true; root.querySelectorAll?.(CTL).forEach(c => { if (!c.disabled) c.disabled = true; }); };
    lock(main);
    new MutationObserver(recs => recs.forEach(r => r.type === 'attributes' ? lock(r.target) : r.addedNodes.forEach(lock)))
      .observe(main, { subtree: true, childList: true, attributes: true, attributeFilter: ['disabled'] });
  }
  const b = el('section', { className: 'import-banner guest-banner', ariaLabel: 'Get started' },
    `<div class="gb-text"><b>This is a worked example</b>
       <span>The layout, the ball view and the ball motion below come from the example numbers on the left. Create a free account to enter your own bowler. Everything you enter is saved to your account.</span></div>
     <div class="gb-acts"><button class="btn primary" type="button" data-a="signup">Create free account</button><button class="btn" type="button" data-a="signin">Sign in</button></div>`);
  b.addEventListener('click', e => { const a = e.target.dataset.a; if (a) openAuth(a); });
  document.querySelector('header').after(b);
}

function dialog(html) {
  const d = el('dialog', { className: 'xd' }, html);
  document.body.appendChild(d);
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.showModal();
  return d;
}

function openAuth(tab = 'signin') {
  const d = dialog(`
    <div class="tabs"><button type="button" data-t="signin">Sign in</button><button type="button" data-t="signup">Create account</button></div>
    <form method="dialog" novalidate>
      <div class="up"><label>Your name or shop name<input name="name" autocomplete="name" maxlength="80"></label></div>
      <div class="up"><label>I am a<select name="type"><option value="bowler">Bowler</option><option value="shop">Pro shop (many bowlers)</option></select></label></div>
      <label>Email<input name="email" type="email" autocomplete="email" required></label>
      <label>Password<input name="password" type="password" minlength="8" required></label>
      <button class="link in" type="button" data-a="forgot">Forgot password?</button>
      <div class="msg"></div>
      <div class="row2"><button class="btn" type="button" data-a="cancel">Cancel</button><button class="btn primary" type="submit">Sign in</button></div>
    </form>`);
  const f = d.querySelector('form'), msg = d.querySelector('.msg'), submit = f.querySelector('[type=submit]');
  const say = (t, kind = 'err') => { msg.textContent = t; msg.className = 'msg ' + kind; };
  const setTab = t => {
    tab = t;
    d.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === t));
    d.querySelectorAll('.up').forEach(x => (x.hidden = t !== 'signup'));
    d.querySelectorAll('.in').forEach(x => (x.hidden = t !== 'signin'));
    f.password.autocomplete = t === 'signup' ? 'new-password' : 'current-password';
    submit.textContent = t === 'signup' ? 'Create account' : 'Sign in';
    say('');
  };
  d.querySelector('.tabs').addEventListener('click', e => { const t = e.target.dataset.t; if (t) setTab(t); });
  d.querySelector('[data-a=cancel]').addEventListener('click', () => d.close());
  d.querySelector('[data-a=forgot]').addEventListener('click', async () => {
    const email = f.email.value.trim(); if (!email) return say('Enter your email first.');
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    say(error ? error.message : 'If that email has an account, a reset link is on its way.', error ? 'err' : 'ok');
  });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!sb) return say('Can’t reach the sign-in service. Check your connection.');
    const email = f.email.value.trim(), password = f.password.value;
    if (!email || !password) return say('Enter your email and password.');
    if (tab === 'signup' && password.length < 8) return say('Use at least 8 characters for the password.');
    submit.disabled = true; say('');
    try {
      if (tab === 'signin') {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        location.reload();
      } else {
        const { data, error } = await sb.auth.signUp({ email, password, options: {
          emailRedirectTo: location.origin + location.pathname,
          data: { display_name: f.name.value.trim() || undefined, account_type: f.type.value } } });
        if (error) throw error;
        if (data.session) return location.reload();
        d.close();
        notice(`Almost done: we sent a confirmation link to ${email}. Click it to finish creating your account, then sign in.`);
      }
    } catch (err) { say(err.message || 'Something went wrong.'); }
    finally { submit.disabled = false; }
  });
  setTab(tab);
}

// the reset-password email signs the user in; ask for the new password straight away
function openNewPassword() {
  const d = dialog(`<form method="dialog" novalidate>
    <h2>Set a new password</h2>
    <label>New password<input name="password" type="password" minlength="8" autocomplete="new-password" required></label>
    <div class="msg"></div>
    <div class="row2"><button class="btn" type="button" data-a="cancel">Later</button><button class="btn primary" type="submit">Save password</button></div>
  </form>`);
  const f = d.querySelector('form'), msg = d.querySelector('.msg');
  d.querySelector('[data-a=cancel]').addEventListener('click', () => d.close());
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (f.password.value.length < 8) { msg.textContent = 'Use at least 8 characters for the password.'; msg.className = 'msg err'; return; }
    const { error } = await sb.auth.updateUser({ password: f.password.value });
    if (error) { msg.textContent = error.message; msg.className = 'msg err'; return; }
    d.close(); notice('Your new password is saved.');
  });
}

function openAccount() {
  const p = profile || {};
  const renews = p.plan_renews_at ? new Date(p.plan_renews_at).toLocaleDateString() : '';
  const d = dialog(`<div class="body">
    <h2>${esc(p.display_name || user.email)}</h2>
    <div>${esc(user.email)} · ${p.account_type === 'shop' ? 'Pro shop' : 'Bowler'}</div>
    <div>Plan: <span class="plan-badge ${cloud.isPaid ? 'paid' : ''}">${planName()}</span>${p.plan_status === 'trialing' ? ' (trial)' : ''}${renews ? ` · renews ${esc(renews)}` : ''}</div>
    <div class="hint">${status === 'offline' ? 'Some changes are only on this device. They upload when you’re back online.'
      : status === 'failed' ? `Some changes are saved only on this device because your account wouldn’t accept them. Email Proshoplab@gmail.com and include this message: ${esc(failMsg)}`
      : status === 'full' ? 'This device’s storage is full, so your last change wasn’t saved. Delete bowlers or balls you no longer need.'
      : 'Your bowlers, balls, shots and lane calibration are saved to your account.'}</div>
    <div class="row2">
      ${cloud.isPaid ? '' : '<button class="btn primary" type="button" data-a="upgrade">See Pro plans</button>'}
      ${cloud.isShop || p.account_type === 'shop' ? '<button class="btn" type="button" data-a="shop">Shop details</button>' : ''}
      ${cloud.isAdmin ? '<button class="btn" type="button" data-a="balladmin">Ball list admin</button>' : ''}
      <button class="btn" type="button" data-a="signout">Sign out</button>
      <button class="btn" type="button" data-a="close">Close</button>
    </div></div>`);
  d.querySelector('[data-a=close]').addEventListener('click', () => d.close());
  d.querySelector('[data-a=upgrade]')?.addEventListener('click', () => { d.close(); openUpsell(); });
  d.querySelector('[data-a=shop]')?.addEventListener('click', () => { d.close(); openShopDetails(); });
  d.querySelector('[data-a=balladmin]')?.addEventListener('click', () => { d.close(); window.dispatchEvent(new Event('xing:ball-admin')); });
  d.querySelector('[data-a=signout]').addEventListener('click', async () => {
    await flush();
    // a shared computer keeps nothing of this account, unless some change never reached it (before signOut: it reloads the page)
    if (!dirty().size) Object.keys(localStorage).filter(k => k.startsWith(`u:${user.id}:`)).forEach(k => ls.del(k));
    await sb?.auth.signOut();
    location.reload();
  });
}

// plan limits (decided 2026-11-11): the ball database itself is never limited, only what's saved to an arsenal
const LIMITS = { free: { bowlers: 1, balls: 9 }, pro: { bowlers: 5, balls: Infinity }, shop: { bowlers: Infinity, balls: Infinity } };
// every gated feature: what it's called in the upsell and the lowest plan that includes it
const FEATURES = {
  bowlers2: { label: 'More than one bowler', tier: 'pro' },
  bowlers6: { label: 'More than 5 bowlers', tier: 'shop' },
  balls10:  { label: 'More than 9 balls in an arsenal', tier: 'pro' },
  shotlog:  { label: 'The shot log and lane calibration', tier: 'pro' },
  autoline: { label: 'Auto line (best strike line)', tier: 'pro' },
  strike:   { label: 'Strike chance', tier: 'pro' },
  lane3d:   { label: 'The 3D lane view', tier: 'pro' },
  compare:  { label: 'Compare A / B', tier: 'pro' },
  ghosts:   { label: 'Ghost lines (other balls on the lane at once)', tier: 'pro' },
  print:    { label: 'Printing drill and spec sheets', tier: 'pro' },
  coverage: { label: 'The arsenal coverage chart', tier: 'pro' },
  export:   { label: 'Exporting your data', tier: 'pro' },
  advanced: { label: 'Advanced mode', tier: 'pro' },
  customers: { label: 'The customer list', tier: 'shop' },
  branding: { label: 'Your shop’s name and logo on printouts', tier: 'shop' },
  plugcolor: { label: 'Plug color matching', tier: 'shop' },
  workboard: { label: 'The work board (drill and service jobs)', tier: 'shop' },
  weeksummary: { label: 'The weekly summary', tier: 'shop' },
  handmarks: { label: 'Hand marks (sore spots, calluses, blisters)', tier: 'pro' },
  nextball: { label: 'Next-ball suggestions', tier: 'pro' },
  eventprep: { label: 'Event prep (which balls to bring and when to switch)', tier: 'pro' },
  coach:    { label: 'Coach tips and leave details in games', tier: 'pro' },
  gamestats: { label: 'Game stats (spares by leave, best ball per pattern)', tier: 'pro' },
  stock:    { label: 'Flagging balls you stock', tier: 'shop' },
  care:     { label: 'Ball care (games since service, due reminders)', tier: 'pro' },
  fithistory: { label: 'Fit history (each new fit with the reason)', tier: 'pro' }
};
function openUpsell(feature) {
  const f = FEATURES[feature], plan = f?.tier === 'shop' ? 'Shop' : 'Pro';
  const d = dialog(`<div class="body">
    <h2>${f ? `${esc(f.label)} is part of ${plan}` : 'X-ING plans'}</h2>
    <ul>
      <li><b>Free</b>: one bowler with up to 9 balls in the arsenal, a game score sheet, every ball in the database, layout recommendations, PAP, ball motion, the 3D drilled ball, the top-down lane, and import.</li>
      <li><b>Pro</b> (bowlers): up to 5 bowlers with unlimited arsenals, plus Advanced mode (ball specs, track and rev measuring, My line, lane calibration), Auto line and strike chance, the 3D lane, Compare A / B, arsenal coverage, printing drill and spec sheets, export, hand marks and fit history, ball care reminders, next-ball suggestions, event prep, game coach tips and stats, and the shot log with lane calibration.</li>
      <li><b>Shop</b> (pro shops): everything in Pro with unlimited bowlers, plus the customer list, the work board with a weekly summary and a due-for-service list, your shop’s name and logo on printouts, and plug color matching.</li>
    </ul>
    <div class="hint">${user ? 'Online checkout is coming soon.' : 'Create a free account first, then upgrade.'}</div>
    <div class="row2">
      ${user ? '' : '<button class="btn primary" type="button" data-a="signup">Create account</button>'}
      <button class="btn" type="button" data-a="close">Close</button>
    </div></div>`);
  d.querySelector('[data-a=close]').addEventListener('click', () => d.close());
  d.querySelector('[data-a=signup]')?.addEventListener('click', () => { d.close(); openAuth('signup'); });
}

function notice(text) {
  document.querySelector('.import-banner.note')?.remove();
  const b = el('div', { className: 'import-banner note', role: 'status' });
  b.append(el('span', { textContent: text }), el('button', { className: 'btn sm', type: 'button', textContent: 'OK' }));
  b.querySelector('button').addEventListener('click', () => b.remove());
  document.querySelector('header').after(b);
}

function showImportBanner() {
  const b = el('div', { className: 'import-banner' }, `<span>This device has X-ING data saved from before you signed in. Copy it into your account?</span>
    <button class="btn sm" type="button" data-a="yes">Copy it into my account</button><button class="btn sm" type="button" data-a="no">Not now</button>`);
  document.querySelector('header').after(b);
  b.addEventListener('click', async e => {
    const a = e.target.dataset.a; if (!a) return;
    if (a === 'no') { b.remove(); return; }
    e.target.disabled = true;
    for (const k of KEYS) { const raw = ls.get(k); if (raw != null) { ls.set(ns(k), raw); push(k); } }
    await flush();
    location.reload();
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
