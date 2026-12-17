/* Interactive diagrams for How it works (js/help.js chapters put <figure data-widget="id"> where one goes).
   mountWidgets(root) fills them; the app's Help view and the public /help/ pages both call it. Colors come from the
   page (--fig-*), like js/help-figures.js. The ball is the app's: 27" around (radius 27 / 2π). */

const R = 27 / (2 * Math.PI), D2R = Math.PI / 180;
const V = { dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sc: (a, k) => a.map(v => v * k), sub: (a, b) => a.map((v, i) => v - b[i]),
  len: a => Math.hypot(...a), cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]] };
V.norm = a => V.sc(a, 1 / V.len(a));
// a point on the ball (lat / lon from the grip center) as a unit vector: +z grip center, +x toward the PAP side, +y fingers
const llToV = p => [Math.cos(p.lat) * Math.sin(p.lon), Math.sin(p.lat), Math.cos(p.lat) * Math.cos(p.lon)];
function dest(p, brg, inches) { // walk `inches` over the surface from p, heading brg (0 = toward the fingers, 90° = PAP side)
  const d = inches / R, lat = Math.asin(Math.sin(p.lat) * Math.cos(d) + Math.cos(p.lat) * Math.sin(d) * Math.cos(brg));
  return { lat, lon: p.lon + Math.atan2(Math.sin(brg) * Math.sin(d) * Math.cos(p.lat), Math.cos(d) - Math.sin(p.lat) * Math.sin(lat)) };
}
/** the three axes the app builds: low = pin, high = PSA squared to 90° from the pin, intermediate = low × high */
export function axes(pin, psa) {
  const low = llToV(pin); let high = llToV(psa);
  high = V.sub(high, V.sc(low, V.dot(high, low))); if (V.len(high) < 1e-6) high = V.cross(low, [0, 1, 0]);
  high = V.norm(high);
  return { low, high, int: V.cross(low, high) };
}
/** RG about a direction a: the three RGs blended by cos² of the angle to each axis */
export const rgAbout = (ax, a, rg, diff, intdiff) =>
  Math.sqrt(V.dot(a, ax.low) ** 2 * rg ** 2 + V.dot(a, ax.high) ** 2 * (rg + diff) ** 2 + V.dot(a, ax.int) ** 2 * (rg + diff - intdiff) ** 2);

const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.innerHTML = html; return e; };
function slider(host, label, min, max, step, value, fmt) {
  const id = 'w' + Math.random().toString(36).slice(2, 8), row = el('label', { class: 'help-w-row', for: id });
  row.append(el('span', {}, label)); const inp = el('input', { type: 'range', id, min, max, step, value }); row.append(inp);
  const out = el('output', { for: id }); row.append(out); host.append(row);
  const get = () => +inp.value; const show = () => { out.textContent = fmt(get()); }; show();
  return { get, on: f => inp.addEventListener('input', () => { show(); f(); }) };
}
// parsed from markup so it is a real SVG element (document.createElement('svg') would not be)
const SVG = (h, label) => { const w = document.createElement('div'); w.innerHTML = `<svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}" class="help-fig" font-family="inherit"></svg>`; return w.firstChild; };
const LOW = 'var(--fig-accent)', HIGH = 'var(--fig-alt)', INT = 'var(--fig-muted)', INK = 'var(--fig-ink)';

// The ball in 3D: grip center, PAP, pin, PSA and the three axes; drag to turn it
function threeAxes(fig) {
  const svg = SVG(340, 'The ball with its three axes. Drag to turn it; the sliders move the pin and the PSA.'); fig.append(svg);
  const ctl = el('div', { class: 'help-w-ctl' }); fig.append(ctl);
  const p2p = slider(ctl, 'Pin to PAP', 0.5, 6.5, 0.25, 4, v => `${v.toFixed(2)}"`);
  const pb = slider(ctl, 'Pin direction from the PAP', 0, 355, 5, 290, v => `${v}°`);
  const sb = slider(ctl, 'PSA direction from the pin', 0, 355, 5, 200, v => `${v}°`);
  const tbl = el('p', { class: 'help-w-out' }); fig.append(tbl);
  let yaw = -0.55, pitch = 0.3; const CX = 170, CY = 170, S = 140;
  const prj = v => { const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = v[0] * cy + v[2] * sy, z1 = -v[0] * sy + v[2] * cy; return [CX + S * x1, CY - S * (v[1] * cp - z1 * sp), v[1] * sp + z1 * cp]; };
  const ring = f => { let fr = '', bk = '', pf = null; for (let i = 0; i <= 72; i++) { const [x, y, z] = prj(f(i / 72 * 2 * Math.PI)), front = z >= 0;
    if (front) fr += (pf === true ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); else bk += (pf === false ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); pf = front; }
    return `<path d="${bk}" fill="none" stroke="${INT}" stroke-width=".7" stroke-dasharray="2 3" opacity=".6"/><path d="${fr}" fill="none" stroke="${INT}" stroke-width=".7"/>`; };
  const dot = (v, col, lab, hollow) => { const [x, y, z] = prj(v), op = z < 0 ? .45 : 1;
    return `<circle cx="${x}" cy="${y}" r="6" fill="${hollow ? 'none' : col}" stroke="${col}" stroke-width="2" opacity="${op}"/><text x="${x + 10}" y="${y - 8}" font-size="13" fill="${INK}" opacity="${op}">${lab}</text>`; };
  const line = (v, col, dash) => { const a = prj(v), b = prj(V.sc(v, -1)); return `<line x1="${b[0]}" y1="${b[1]}" x2="${a[0]}" y2="${a[1]}" stroke="${col}" stroke-width="2" ${dash ? 'stroke-dasharray="6 4"' : ''}/>`; };
  const draw = () => {
    const pap = dest(dest({ lat: 0, lon: 0 }, Math.PI / 2, 5), 0, 0.5), pin = dest(pap, pb.get() * D2R, p2p.get()), psa = dest(pin, sb.get() * D2R, 6.75);
    const ax = axes(pin, psa), vP = llToV(pap);
    svg.innerHTML = `<circle cx="${CX}" cy="${CY}" r="${S}" fill="none" stroke="${INK}" stroke-width="1"/>`
      + ring(t => [Math.sin(t), 0, Math.cos(t)]) + ring(t => [0, Math.sin(t), Math.cos(t)])
      + line(ax.low, LOW) + line(ax.high, HIGH) + line(ax.int, INT, true)
      + dot([0, 0, 1], INK, 'Grip') + dot(ax.int, INT, 'Int') + dot(ax.high, HIGH, 'PSA (high)') + dot(ax.low, LOW, 'Pin (low)') + dot(vP, INK, 'PAP', true)
      + `<g font-size="13" fill="${INK}"><text x="350" y="60">Pin = the low RG axis</text><text x="350" y="84">PSA = the high RG axis, 6¾" from the pin</text>`
      + `<text x="350" y="108">Intermediate: 6¾" from both</text><text x="350" y="150" fill="${INT}">Faded = back of the ball.</text><text x="350" y="172" fill="${INT}">Drag the ball to turn it.</text></g>`;
    const deg = v => Math.round(Math.acos(Math.min(1, Math.abs(V.dot(v, vP)))) / D2R);
    tbl.textContent = `From the PAP: pin ${deg(ax.low)}°, PSA ${deg(ax.high)}°, intermediate ${deg(ax.int)}° (90° = 6¾" on the ball).`;
  };
  [p2p, pb, sb].forEach(s => s.on(draw));
  let drag = null;
  svg.style.touchAction = 'none'; svg.style.cursor = 'grab';
  svg.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, yaw, pitch]; svg.setPointerCapture(e.pointerId); });
  svg.addEventListener('pointermove', e => { if (!drag) return; yaw = drag[2] + (e.clientX - drag[0]) * 0.01; pitch = Math.max(-1.5, Math.min(1.5, drag[3] + (e.clientY - drag[1]) * 0.01)); draw(); });
  svg.addEventListener('pointerup', () => { drag = null; });
  draw();
}

// RG about the PAP: the three RGs blended by how close each axis is to the PAP
function rgPap(fig) {
  const svg = SVG(300, 'RG about the PAP: three bars show how much each axis counts'); fig.append(svg);
  const ctl = el('div', { class: 'help-w-ctl' }); fig.append(ctl);
  const d = slider(ctl, 'Pin to PAP', 0, 6.75, 0.25, 4.5, v => `${v.toFixed(2)}"`);
  const phi = slider(ctl, 'PSA off the pin–PAP line', 0, 90, 5, 30, v => `${v}°`);
  const rg = slider(ctl, 'Low RG', 2.46, 2.6, 0.001, 2.5, v => v.toFixed(3));
  const df = slider(ctl, 'Differential', 0.01, 0.06, 0.001, 0.05, v => v.toFixed(3));
  const idf = slider(ctl, 'Intermediate differential', 0, 0.025, 0.001, 0.015, v => v.toFixed(3));
  const out = el('p', { class: 'help-w-out' }); fig.append(out);
  const draw = () => {
    const th = d.get() / R, ph = phi.get() * D2R, rL = rg.get(), rH = rL + df.get(), rI = rH - idf.get();
    const w = [Math.cos(th) ** 2, Math.cos(ph) ** 2 * Math.sin(th) ** 2, Math.sin(ph) ** 2 * Math.sin(th) ** 2];
    const rp = Math.sqrt(w[0] * rL * rL + w[1] * rH * rH + w[2] * rI * rI);
    const CX = 150, CY = 160, S = 110, pt = (a, s = S) => [CX + s * Math.sin(a), CY - s * Math.cos(a)];
    const [px, py] = pt(th), hx = CX + S * Math.cos(ph) * Math.cos(th), hy = CY + S * Math.cos(ph) * Math.sin(th);
    const rows = [['Low (pin)', w[0], rL, LOW], ['High (PSA)', w[1], rH, HIGH], ['Intermediate', w[2], rI, INT]];
    svg.innerHTML = `<circle cx="${CX}" cy="${CY}" r="${S}" fill="none" stroke="${INK}"/>
      <line x1="${CX}" y1="${CY}" x2="${CX}" y2="${CY - S}" stroke="${INK}" stroke-width="2.5"/><text x="${CX}" y="${CY - S - 10}" text-anchor="middle" font-size="13" fill="${INK}">PAP</text>
      <line x1="${CX}" y1="${CY}" x2="${px}" y2="${py}" stroke="${LOW}" stroke-width="2.5"/><text x="${px + 8}" y="${py}" font-size="13" fill="${INK}">Pin</text>
      <line x1="${CX}" y1="${CY}" x2="${hx}" y2="${hy}" stroke="${HIGH}" stroke-width="2.5"/><text x="${hx + 8}" y="${hy + 14}" font-size="13" fill="${INK}">PSA</text>`
      + `<text x="320" y="40" font-size="14" font-weight="600" fill="${INK}">How much each axis counts</text>`
      + rows.map(([n, wt, r, c], i) => { const y = 70 + i * 66; return `<text x="320" y="${y}" font-size="13" fill="${INK}">${n} · RG ${r.toFixed(3)}</text>
        <rect x="320" y="${y + 8}" width="280" height="14" rx="3" fill="none" stroke="${INT}" stroke-width=".7"/><rect x="320" y="${y + 8}" width="${(280 * wt).toFixed(1)}" height="14" rx="3" fill="${c}"/>
        <text x="600" y="${y + 40}" text-anchor="end" font-size="13" fill="${INK}">${Math.round(wt * 100)}%</text>`; }).join('');
    out.innerHTML = `<b>RG about the PAP: ${rp.toFixed(3)}</b> (low ${rL.toFixed(3)}, high ${rH.toFixed(3)}).`;
  };
  [d, phi, rg, df, idf].forEach(s => s.on(draw)); draw();
}

export const WIDGETS = { 'three-axes': threeAxes, 'rg-pap': rgPap };
/** fills every <figure data-widget> under root that isn't filled yet */
export function mountWidgets(root = document) {
  root.querySelectorAll('[data-widget]:not([data-mounted])').forEach(f => { const w = WIDGETS[f.dataset.widget]; if (!w) return; f.dataset.mounted = '1'; f.querySelector('.help-w-fallback')?.remove(); w(f); });
}
