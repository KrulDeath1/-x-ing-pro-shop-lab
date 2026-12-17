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

// chapter 5: how hard the core tips the axis toward the PSA, by pin-to-PAP (sin 2θ, θ = pin-to-PAP as an angle)
const flareTorque = svg(260, 'The core pulls the spin axis hardest when the pin is about 3⅜ inches from the PAP, and not at all at 0 or 6¾',
  (() => { const X = x => 60 + x / 6.75 * 520, Y = v => 200 - v * 150; let d = '';
    for (let i = 0; i <= 54; i++) { const x = i / 8; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(Math.sin(2 * x / 6.75 * Math.PI / 2)).toFixed(1); }
    return `<line x1="60" y1="200" x2="580" y2="200" stroke="var(--fig-line)"/><line x1="60" y1="40" x2="60" y2="200" stroke="var(--fig-line)"/>
    <path d="${d}" fill="none" stroke="var(--fig-accent)" stroke-width="3"/>
    ${[0, 2, 3.375, 4.5, 6, 6.75].map(x => `<line x1="${X(x)}" y1="200" x2="${X(x)}" y2="206" stroke="var(--fig-ink)"/><text x="${X(x)}" y="222" text-anchor="middle" font-size="13">${{ 3.375: '3⅜"', 6.75: '6¾"' }[x] || x + '"'}</text>`).join('')}
    <text x="${X(3.375)}" y="38" text-anchor="middle" font-size="13">most pull</text>
    <text x="70" y="56" fill="var(--fig-muted)" font-size="13">pull on the axis</text>
    <text x="320" y="248" text-anchor="middle" fill="var(--fig-muted)" font-size="13">pin to PAP</text>`; })());

// chapter 6: grip by cover type, in the oil and on the dry (the app's cover factors × its base friction)
const covers = [['Solid', 1.15, 1.12], ['Hybrid', 1.0, 1.08], ['Pearl', 0.8, 1.05], ['Urethane', 1.35, 0.7], ['Plastic', 0.55, 0.35]];
const coverGrip = svg(290, 'Grip by cover: in the oil and on the dry boards',
  `<text x="130" y="24" fill="var(--fig-muted)" font-size="13">In the oil (× 0.02)</text><text x="380" y="24" fill="var(--fig-muted)" font-size="13">On the dry (× 0.155)</text>` +
  covers.map(([n, o, d], i) => { const y = 42 + i * 44;
    return `<text x="20" y="${y + 13}" font-weight="600">${n}</text>` + bar(130, y, o * 140, 'var(--fig-alt)') + `<text x="${138 + o * 140}" y="${y + 13}">${o.toFixed(2)}</text>`
      + bar(380, y, d * 170, 'var(--fig-accent)') + `<text x="${388 + d * 170}" y="${y + 13}">${d.toFixed(2)}</text>`; }).join('') +
  `<text x="20" y="276" fill="var(--fig-muted)" font-size="13">1.00 = a hybrid in the oil. Dry boards grip about 8 times harder than oil.</text>`);

// chapter 7: the path down the lane in three phases (a right-hander's typical house-shot shot, not to scale sideways)
const phases = svg(250, 'A ball skids through the oil, hooks once it grips, then rolls into the pins',
  `<rect x="40" y="60" width="560" height="110" fill="none" stroke="var(--fig-line)"/>
  <rect x="40" y="60" width="${40 * 560 / 60}" height="110" fill="var(--fig-line)" opacity=".35"/>
  <text x="${40 + 20 * 560 / 60}" y="52" text-anchor="middle" fill="var(--fig-muted)" font-size="13">oil (0–40 ft)</text>
  <path d="M40 150 L 320 102 Q 430 84 530 128 L 600 156" fill="none" stroke="var(--fig-accent)" stroke-width="3"/>
  <circle cx="600" cy="156" r="5" fill="var(--fig-ink)"/><text x="604" y="190" text-anchor="end" font-size="13">pins (60 ft)</text>
  ${[[180, 'Skid'], [430, 'Hook'], [560, 'Roll']].map(([x, t]) => `<text x="${x}" y="210" text-anchor="middle" font-weight="600">${t}</text>`).join('')}
  <line x1="320" y1="200" x2="320" y2="214" stroke="var(--fig-ink)"/><line x1="530" y1="200" x2="530" y2="214" stroke="var(--fig-ink)"/>
  <text x="40" y="240" fill="var(--fig-muted)" font-size="13">Sliding faster than it turns → grips and turns → turning exactly as fast as it moves.</text>`);

// chapter 8: a house shot vs a sport shot, oil across the lane (the app's edge factors)
const houseSport = svg(260, 'A house shot has much less oil outside than in the middle; a sport shot is nearly flat',
  (() => { const col = (x0, f, lab) => { let s = `<text x="${x0 + 130}" y="24" text-anchor="middle" font-weight="600">${lab}</text>`;
      for (let b = 1; b <= 39; b++) { const v = f(Math.min(b, 40 - b)), h = v * 150; s += `<rect x="${x0 + (b - 1) * 6.8}" y="${200 - h}" width="6" height="${h}" fill="var(--fig-alt)"/>`; }
      return s + `<line x1="${x0}" y1="200" x2="${x0 + 265}" y2="200" stroke="var(--fig-ink)"/><text x="${x0}" y="218" font-size="12" fill="var(--fig-muted)">gutter</text><text x="${x0 + 265}" y="218" text-anchor="end" font-size="12" fill="var(--fig-muted)">gutter</text><text x="${x0 + 132}" y="218" text-anchor="middle" font-size="12" fill="var(--fig-muted)">middle</text>`; };
    return col(30, e => e < 5 ? 0.45 : e < 8 ? 0.6 : e < 12 ? 0.8 : 1, 'House shot') + col(345, e => e < 5 ? 0.85 : 1, 'Sport shot')
      + `<text x="20" y="248" fill="var(--fig-muted)" font-size="13">Oil across the lane, middle = 100%. The outside of a house shot guides a missed shot back.</text>`; })());

// chapter 9: USBC's 2014 measured strike rate by pocket board at about 4° entry (the numbers the app's carry table is set onto)
const carryRows = [[15.5, 49], [16, 51], [16.5, 58], [17, 76], [17.5, 85], [18, 74]];
const carryBoard = svg(290, 'Strike rate by the board the ball hits: highest at 17½, falling off faster on the light side',
  `<text x="20" y="24" fill="var(--fig-muted)" font-size="13">Board</text><text x="110" y="24" fill="var(--fig-muted)" font-size="13">Strikes per 100 shots (about 4° entry)</text>` +
  carryRows.map(([b, s], i) => { const y = 42 + i * 38, lab = String(b).replace('.5', '½');
    return `<text x="20" y="${y + 13}" font-weight="600">${lab}</text>` + bar(110, y, s * 5.2, b === 17.5 ? 'var(--fig-accent)' : 'var(--fig-alt)') + `<text x="${118 + s * 5.2}" y="${y + 13}">${s}</text>`; }).join('') +
  `<text x="20" y="276" fill="var(--fig-muted)" font-size="13">Lower board numbers = lighter (for a right-hander, farther right of the headpin).</text>`);

// chapter 10: straight spare lines from the foul line over the center arrow (right-hander, boards counted from the right)
const spareLines = svg(330, 'Shooting the 10 pin and the 7 pin straight over the center arrow: each line starts on a different board',
  (() => { const X = b => 80 + (39 - b) * 12, Yf = 300, Ya = 230, Yp = 40; // board → x (right-hander's right gutter on the right)
    const line = (fb, pb, col, t) => `<line x1="${X(fb)}" y1="${Yf}" x2="${X(pb)}" y2="${Yp}" stroke="${col}" stroke-width="2.5"/><text x="${X(fb)}" y="${Yf + 18}" text-anchor="middle" font-size="13">${t}</text>`;
    return `<rect x="${X(39.5)}" y="30" width="${39 * 12}" height="${Yf - 30}" fill="none" stroke="var(--fig-line)"/>
      ${[5, 10, 15, 20, 25, 30, 35].map(b => `<path d="M${X(b) - 5} ${Ya + 8} L${X(b)} ${Ya - 6} L${X(b) + 5} ${Ya + 8}z" fill="var(--fig-muted)"/>`).join('')}
      <text x="${X(39.5) - 8}" y="${Ya + 6}" text-anchor="end" font-size="12" fill="var(--fig-muted)">arrows</text>
      ${[[20, 'var(--fig-ink)'], [3.5, 'var(--fig-ink)'], [36.5, 'var(--fig-ink)']].map(([b]) => `<circle cx="${X(b)}" cy="${Yp}" r="6" fill="none" stroke="var(--fig-ink)" stroke-width="2"/>`).join('')}
      <text x="${X(3.5)}" y="${Yp - 14}" text-anchor="middle" font-size="13">10</text><text x="${X(36.5)}" y="${Yp - 14}" text-anchor="middle" font-size="13">7</text><text x="${X(20)}" y="${Yp - 14}" text-anchor="middle" font-size="13">1</text>
      ${line(25.5, 3.5, 'var(--fig-accent)', 'board 25½')}${line(14.5, 36.5, 'var(--fig-alt)', 'board 14½')}
      <text x="${X(39.5) - 8}" y="${Yf + 4}" text-anchor="end" font-size="12" fill="var(--fig-muted)">foul line</text>`; })());

// chapter 12: what the app works out, in order
const simFlow = svg(250, 'How the app works out a shot: your release and ball go into a lane simulation, then a pin simulation',
  (() => { const box = (x, y, w, t1, t2) => `<rect x="${x}" y="${y}" width="${w}" height="64" rx="8" fill="none" stroke="var(--fig-ink)" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + 27}" text-anchor="middle" font-weight="600">${t1}</text><text x="${x + w / 2}" y="${y + 47}" text-anchor="middle" font-size="12" fill="var(--fig-muted)">${t2}</text>`;
    const arr = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2 - 4}" y2="${y}" stroke="var(--fig-accent)" stroke-width="2" marker-end="url(#hfArrowS)"/>`;
    return `<defs><marker id="hfArrowS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L9 5L1 9z" fill="context-stroke"/></marker></defs>`
      + box(10, 20, 140, 'You', 'speed, revs, axis') + box(10, 110, 140, 'The ball', 'cover, core, layout')
      + box(200, 65, 140, 'Lane sim', '1,000 steps a second') + box(390, 65, 110, 'Pin sim', 'ball + 10 pins')
      + box(540, 65, 90, 'Answer', 'line, strike %')
      + `<line x1="150" y1="52" x2="196" y2="90" stroke="var(--fig-accent)" stroke-width="2" marker-end="url(#hfArrowS)"/><line x1="150" y1="142" x2="196" y2="106" stroke="var(--fig-accent)" stroke-width="2" marker-end="url(#hfArrowS)"/>`
      + arr(340, 390, 97) + arr(500, 540, 97)
      + `<text x="270" y="160" text-anchor="middle" font-size="12" fill="var(--fig-muted)">oil pattern, friction</text><text x="445" y="160" text-anchor="middle" font-size="12" fill="var(--fig-muted)">board, angle, weight</text>
      <text x="20" y="226" fill="var(--fig-muted)" font-size="13">Auto line: the app tries lines and keeps the one with the best strike chance.</text>`; })());

export const FIGURES = { 'carry-board': carryBoard, 'spare-lines': spareLines, 'sim-flow': simFlow, 'flare-torque': flareTorque, 'cover-grip': coverGrip, phases, 'house-sport': houseSport, 'weight-speed-energy': weightSpeedEnergy, deflection, 'entry-deflection': entryDeflection,
  'rev-rg': revRg, 'skid-roll': skidRoll, 'tilt-rotation': tiltRotation, 'spin-split': spinSplit };
