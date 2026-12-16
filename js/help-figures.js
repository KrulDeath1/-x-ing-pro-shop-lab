/* Diagrams for the How it works chapters (js/help.js), as inline SVG so they take the page's colors: the app and the
   public /help/ pages each set --fig-ink, --fig-muted, --fig-line, --fig-accent and --fig-alt. No DOM. */

const svg = (h, title, body) => `<svg class="help-fig" viewBox="0 0 640 ${h}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><g font-family="inherit" font-size="14" fill="var(--fig-ink)">${body}</g></svg>`;
const bar = (x, y, w, fill) => `<rect x="${x}" y="${y}" width="${w}" height="16" rx="3" fill="${fill}"/>`;

// same push from the swing, three ball weights: speed and energy change, momentum doesn't
const weightRows = [['14 lb', 17.1, 186], ['15 lb', 16.0, 174], ['16 lb', 15.0, 163]];
const weightSpeedEnergy = svg(250, 'Same swing, three ball weights: a lighter ball leaves faster and carries more energy',
  `<text x="120" y="24" fill="var(--fig-muted)" font-size="13">Speed off the hand</text><text x="390" y="24" fill="var(--fig-muted)" font-size="13">Energy into the pins</text>` +
  weightRows.map(([lb, mph, j], i) => { const y = 50 + i * 56;
    return `<text x="20" y="${y + 13}" font-weight="600">${lb}</text>` +
      bar(120, y, (mph - 12) * 30, 'var(--fig-accent)') + `<text x="${128 + (mph - 12) * 30}" y="${y + 13}">${mph.toFixed(1)} mph</text>` +
      bar(390, y, (j - 140) * 3.2, 'var(--fig-alt)') + `<text x="${398 + (j - 140) * 3.2}" y="${y + 13}">${j} J</text>`; }).join('') +
  `<text x="20" y="236" fill="var(--fig-muted)" font-size="13">Momentum (the “drive”) is the same for all three. Bars start part-way, to show the differences.</text>`);

// top view of a pocket hit on board 17.5, straight in: the pin goes left, the ball is knocked right
const deflection = svg(330, 'Pocket hit from above: the headpin flies left 23.6 degrees, the ball is knocked right 11.5 degrees',
  `<defs><marker id="hfArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L9 5L1 9z" fill="context-stroke"/></marker></defs>
  <line x1="40" y1="300" x2="40" y2="20" stroke="var(--fig-line)" stroke-dasharray="4 6"/><text x="48" y="30" fill="var(--fig-muted)" font-size="12">down the lane</text>
  <circle cx="200" cy="140" r="28" fill="none" stroke="var(--fig-ink)" stroke-width="2"/><text x="200" y="145" text-anchor="middle" font-size="12">pin</text>
  <circle cx="232" cy="213" r="52" fill="none" stroke="var(--fig-accent)" stroke-width="2"/><text x="232" y="218" text-anchor="middle" font-size="12">ball</text>
  <line x1="232" y1="320" x2="232" y2="270" stroke="var(--fig-accent)" stroke-width="2" marker-end="url(#hfArrow)"/>
  <line x1="189" y1="114" x2="157" y2="42" stroke="var(--fig-ink)" stroke-width="2.5" marker-end="url(#hfArrow)"/>
  <line x1="242" y1="162" x2="262" y2="64" stroke="var(--fig-accent)" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#hfArrow)"/>
  <text x="330" y="70" font-weight="600">Headpin: 23.6° left, 23.9 mph</text>
  <text x="330" y="94" fill="var(--fig-muted)" font-size="13">Where it goes depends only on where it was hit.</text>
  <text x="330" y="150" font-weight="600">Ball: knocked 11.5° right, 11.1 mph</text>
  <text x="330" y="174" fill="var(--fig-muted)" font-size="13">That bend is the deflection.</text>
  <text x="330" y="250" fill="var(--fig-muted)" font-size="13">15 lb ball, 16 mph, straight in,</text>
  <text x="330" y="270" fill="var(--fig-muted)" font-size="13">hitting on board 17½ (the pocket).</text>`);

// entry angle vs deflection, same hit
const entryRows = [[0, 11.5], [2, 8.9], [4, 6.2], [6, 3.5]];
const entryDeflection = svg(240, 'The more angle the ball comes in with, the straighter it heads after the pocket hit',
  `<text x="20" y="24" fill="var(--fig-muted)" font-size="13">Entry angle</text><text x="140" y="24" fill="var(--fig-muted)" font-size="13">Where the ball heads after the hit (degrees right of straight)</text>` +
  entryRows.map(([e, d], i) => { const y = 46 + i * 44;
    return `<text x="20" y="${y + 13}" font-weight="600">${e}°</text>` + bar(140, y, d * 34, 'var(--fig-accent)') + `<text x="${148 + d * 34}" y="${y + 13}">${d.toFixed(1)}°</text>`; }).join('') +
  `<text x="20" y="226" fill="var(--fig-muted)" font-size="13">15 lb, 16 mph, hitting board 17½. Speed doesn’t change these numbers at all.</text>`);

export const FIGURES = { 'weight-speed-energy': weightSpeedEnergy, deflection, 'entry-deflection': entryDeflection };
