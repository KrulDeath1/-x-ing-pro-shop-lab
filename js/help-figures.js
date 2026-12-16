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

// chapter 2: the same release with balls of different RG (rpm ∝ 1 / RG²), from 275 rpm with an RG 2.54 ball
const revRows = [[2.46, 293], [2.50, 284], [2.54, 275], [2.60, 262], [2.80, 226]];
const revRg = svg(270, 'The same release spins a low RG ball faster than a high RG ball',
  `<text x="20" y="24" fill="var(--fig-muted)" font-size="13">Ball RG</text><text x="140" y="24" fill="var(--fig-muted)" font-size="13">Rev rate from the same release</text>` +
  revRows.map(([rg, rpm], i) => { const y = 42 + i * 40;
    return `<text x="20" y="${y + 13}" font-weight="600">${rg.toFixed(2)}</text>` + bar(140, y, (rpm - 180) * 3.2, rg === 2.54 ? 'var(--fig-alt)' : 'var(--fig-accent)') + `<text x="${148 + (rpm - 180) * 3.2}" y="${y + 13}">${rpm} rpm</text>`; }).join('') +
  `<text x="20" y="256" fill="var(--fig-muted)" font-size="13">Measured 275 rpm with an RG 2.54 ball (grey). 2.46–2.80 is the legal range. Bars start part-way.</text>`);

// chapter 2: revs off the hand vs the revs a fully rolling ball needs
const skidRoll = svg(210, 'A ball leaves the hand turning far slower than rolling needs, so it skids until it catches up',
  `<text x="20" y="28" font-weight="600">Off your hand</text>` + bar(200, 15, 300 * 0.62, 'var(--fig-alt)') + `<text x="${208 + 300 * 0.62}" y="28">300 rpm at 18 mph</text>` +
  `<text x="20" y="78" font-weight="600">Rolling at 18 mph</text>` + bar(200, 65, 704 * 0.62, 'var(--fig-line)') + `<text x="${208 + 704 * 0.62 - 90}" y="60" fill="var(--fig-muted)" font-size="13">704 rpm</text>` +
  `<text x="20" y="128" font-weight="600">Rolling at 16 mph</text>` + bar(200, 115, 626 * 0.62, 'var(--fig-accent)') + `<text x="${208 + 626 * 0.62 - 90}" y="110" fill="var(--fig-muted)" font-size="13">626 rpm</text>` +
  `<text x="20" y="172" fill="var(--fig-muted)" font-size="13">A rolling ball turns once every 27" it travels. Picking up the missing revs</text>` +
  `<text x="20" y="192" fill="var(--fig-muted)" font-size="13">is the skid; the friction that adds them also takes speed away.</text>`);

// chapter 3: axis tilt (seen from behind) and axis rotation (seen from above)
const tiltRotation = svg(300, 'Axis tilt is the spin axis tipped up from flat; axis rotation is the axis turned away from pointing across the lane',
  `<defs><marker id="hfArrow3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L9 5L1 9z" fill="context-stroke"/></marker></defs>
  <text x="160" y="24" text-anchor="middle" font-weight="600">Tilt: seen from behind</text>
  <circle cx="160" cy="150" r="80" fill="none" stroke="var(--fig-ink)" stroke-width="1.5"/>
  <line x1="40" y1="150" x2="280" y2="150" stroke="var(--fig-line)" stroke-dasharray="4 5"/>
  <line x1="62" y1="176" x2="258" y2="124" stroke="var(--fig-accent)" stroke-width="2.5" marker-end="url(#hfArrow3)"/>
  <path d="M 225 150 A 65 65 0 0 0 222 133" fill="none" stroke="var(--fig-ink)"/><text x="246" y="146" font-size="13">15°</text>
  <line x1="60" y1="232" x2="260" y2="232" stroke="var(--fig-ink)" stroke-width="2"/><text x="160" y="254" text-anchor="middle" fill="var(--fig-muted)" font-size="13">the lane</text>
  <text x="160" y="284" text-anchor="middle" fill="var(--fig-muted)" font-size="13">0° = spins like a wheel; more = more like a top</text>
  <text x="480" y="24" text-anchor="middle" font-weight="600">Rotation: seen from above</text>
  <circle cx="480" cy="150" r="80" fill="none" stroke="var(--fig-ink)" stroke-width="1.5"/>
  <line x1="480" y1="270" x2="480" y2="40" stroke="var(--fig-line)" stroke-dasharray="4 5"/><text x="488" y="52" fill="var(--fig-muted)" font-size="12">down the lane</text>
  <line x1="360" y1="150" x2="600" y2="150" stroke="var(--fig-line)" stroke-dasharray="4 5"/>
  <line x1="410" y1="190" x2="550" y2="110" stroke="var(--fig-accent)" stroke-width="2.5" marker-end="url(#hfArrow3)"/>
  <path d="M 545 150 A 65 65 0 0 0 536 118" fill="none" stroke="var(--fig-ink)"/><text x="566" y="140" font-size="13">30°</text>
  <text x="480" y="284" text-anchor="middle" fill="var(--fig-muted)" font-size="13">0° = pure forward roll; 90° = pure sidespin</text>`);

// chapter 3: how axis rotation splits the spin into forward roll and side roll
const rotRows = [[0, 100, 0], [30, 87, 50], [45, 71, 71], [60, 50, 87], [90, 0, 100]];
const spinSplit = svg(270, 'More axis rotation turns more of the spin into side roll, which is what makes the ball hook',
  `<text x="20" y="24" fill="var(--fig-muted)" font-size="13">Rotation</text><text x="120" y="24" fill="var(--fig-muted)" font-size="13">Forward roll</text><text x="380" y="24" fill="var(--fig-muted)" font-size="13">Side roll (hook)</text>` +
  rotRows.map(([r, f, s], i) => { const y = 42 + i * 40;
    return `<text x="20" y="${y + 13}" font-weight="600">${r}°</text>` + (f ? bar(120, y, f * 2, 'var(--fig-alt)') : '') + `<text x="${128 + f * 2}" y="${y + 13}">${f}%</text>`
      + (s ? bar(380, y, s * 2, 'var(--fig-accent)') : '') + `<text x="${388 + s * 2}" y="${y + 13}">${s}%</text>`; }).join('') +
  `<text x="20" y="256" fill="var(--fig-muted)" font-size="13">Share of the spin’s speed where the ball touches the lane (cos and sin of the rotation).</text>`);

export const FIGURES = { 'weight-speed-energy': weightSpeedEnergy, deflection, 'entry-deflection': entryDeflection,
  'rev-rg': revRg, 'skid-roll': skidRoll, 'tilt-rotation': tiltRotation, 'spin-split': spinSplit };
