/* Help articles (no DOM). One source for the app's Help view (#help/<id>) and, later, the public /help/ pages.
   Spec: help-feature-spec.md. Each article: what it's for, before you start, numbered steps (a picture each:
   step.img, plus step.imgPhone where the phone layout differs; retaken by tools/help-shots), what you'll see, if it looks wrong, and an optional note for drillers. Strings may hold <b> and <i> only. */

export const GROUPS = [
  { role: 'bowler', title: 'For bowlers' },
  { role: 'shop', title: 'For pro shops' },
];

export const ARTICLES = [
  {
    id: 'getting-around', role: 'bowler', plan: 'free',
    title: 'Getting around',
    for: 'Where everything lives, on a computer and on a phone.',
    need: [],
    steps: [
      { text: 'The sidebar on the left (the tab bar at the bottom on a phone) has the views: <b>Drill</b>, <b>Lane</b>, <b>Bowler file</b> and <b>Help</b>. Shop accounts also see <b>Shop</b>.', img: 'help/getting-around-1.jpg' },
      { text: 'Your numbers (the <b>Bowler</b> card) and the ball you are looking at (the <b>Ball</b> card) sit beside every view. On a phone they fold into one line at the top: tap it to open them, tap <b>Close</b> to fold them again.', img: 'help/getting-around-2.jpg' },
      { text: '<b>Recommend layout</b> at the top picks a layout for the bowler and ball on screen and opens Drill.', img: 'help/getting-around-3.jpg' },
      { text: '<b>Simple</b> shows only what most bowlers need. <b>Advanced</b> (Pro) shows every measurement, the rev-rate calculator, static weights and lane tuning.', img: 'help/getting-around-4.jpg' },
      { text: 'On a phone, the <b>⋯</b> button at the top opens Print, your account, Simple/Advanced and Compare.', img: 'help/getting-around-5.jpg' },
    ],
    see: [
      'The app remembers the last view you were on, on this device.',
      'A <b>Sample bowler</b> under <b>Saved bowlers</b> has balls and games to look around with. It can’t be changed and doesn’t count toward your plan; pick it and press <b>Delete</b> when you’re done.',
    ],
    wrong: [
      'A view looks empty: pick a bowler first. On a phone the line at the top says <i>No bowler</i> until you do.',
      'A button has a <b>Pro</b> badge: that part needs the Pro plan. Tapping it shows the plans.',
    ],
  },
  {
    id: 'bowler-file', role: 'bowler', plan: 'free',
    title: 'Set up your bowler file',
    for: 'Your numbers drive every layout and every simulated shot, so this comes first.',
    need: ['Your ball speed and rev rate, from a lane monitor, a tracker or a video', 'Your PAP, if a pro shop has measured it (or see <i>Find your PAP from a photo</i>)'],
    steps: [
      { text: 'Open <b>Bowler file</b>. In the <b>Bowler</b> card type your <b>Name</b>.', img: 'help/bowler-file-1.jpg' },
      { text: 'Pick your <b>Hand</b> (right or left) and <b>Style</b> (one-handed or two-handed).', img: 'help/bowler-file-2.jpg' },
      { text: 'Enter <b>PAP over</b> and <b>PAP vertical</b> in inches, with <b>up</b> or <b>down</b>. Not sure? Leave the defaults and use <i>Find your PAP from an oil ring photo</i> later.', img: 'help/bowler-file-3.jpg' },
      { text: 'Enter <b>Ball speed</b> and say where it was <b>measured</b>: at release (a tracker) or by the lane monitor, which reads lower.', img: 'help/bowler-file-4.jpg' },
      { text: 'Enter <b>Rev rate</b> and where it <b>came from</b>. A tracking system, TV or a guess usually reads about half again too high, so the app scales it down.', img: 'help/bowler-file-5.jpg' },
      { text: 'Leave <b>Axis tilt</b> and <b>Axis rotation</b> on <i>auto</i> unless you have them from a photo or a tracker. In Simple mode, picking a <b>Release type</b> helps the guess.', img: 'help/bowler-file-6.jpg' },
      { text: 'Press <b>Save</b>. The bowler now shows under <b>Saved bowlers</b> and keeps its fit, arsenal and games.', img: 'help/bowler-file-7.jpg' },
    ],
    see: ['On Drill, the <b>Bowler read</b> card sums you up, for example <i>Speed-dominant</i>, and says what that means for layouts.'],
    wrong: [
      'Every ball hooks far too early or too late: check where the speed and rev rate came from. Monitor speed and tracker revs are the usual mix-ups.',
      'You can’t add a second bowler: the Free plan keeps one bowler; Pro keeps five.',
    ],
    lefty: 'Left-handers: pick <b>Left</b> and enter the PAP the same way. Every view mirrors for you.',
    drillers: 'PAP over is measured from the grip center along the midline; vertical is up or down from it. Advanced mode adds the reference ball weight and RG the speed and revs were measured with.',
  },
  {
    id: 'pap-trace', role: 'bowler', plan: 'free',
    title: 'Find your PAP from an oil ring photo',
    for: 'Get your PAP from one photo of the oil ring, without a pro shop measuring it.',
    need: ['A drilled ball you throw well', 'A wax pencil or a dry-erase marker', 'A phone with a camera'],
    steps: [
      { text: 'Wipe the ball clean, throw 2 or 3 good shots, and trace the <b>first oil ring</b> on the ball in wax pencil.', img: 'help/pap-trace-1.svg' },
      { text: 'In the <b>Bowler</b> card press <b>📷 Find PAP from an oil ring photo</b>.', img: 'help/pap-trace-2.jpg' },
      { text: 'Press <b>Use the camera</b> (or pick a photo you already took). Hold the phone flat, straight down over the grip, and move until the ball fills the circle. Best: stand back about 3 ft and zoom in.', img: 'help/pap-trace-3.jpg' },
      { text: 'Keep all three holes and the whole ring in the shot and take the photo.', img: 'help/pap-trace-4.svg' },
      { text: 'Tap <b>anywhere on the ball</b>, then inside the <b>thumb</b>, <b>middle</b> and <b>ring</b> holes. Drag a dot to move it.', img: 'help/pap-trace-5.svg' },
      { text: '<b>Slide a finger along the ring</b> you traced.', img: 'help/pap-trace-6.svg' },
      { text: 'Check the PAP it shows and press <b>Use this PAP</b>.', img: 'help/pap-trace-7.jpg' },
    ],
    see: ['The PAP fills in the Bowler card, and the note beside the button says where it came from. Each one is kept under <b>PAP history</b>.'],
    wrong: [
      'The PAP looks far off: the photo was taken at an angle. Retake it straight down over the grip.',
      'Distance matters: the app works out phone-to-ball from your fit spans if they’re on file. If not, set <b>Phone to ball</b> before you tap.',
      'The photo stays on this device; it is never uploaded.',
    ],
  },
  {
    id: 'ball-and-layout', role: 'bowler', plan: 'free',
    title: 'Add a ball and get a layout',
    for: 'Pick a ball, get the layout that suits you with the reasons, and keep it in your arsenal.',
    need: ['A bowler file with your numbers'],
    steps: [
      { text: 'In the <b>Ball</b> card, type in <b>Search all balls</b>: a name, brand, core, cover or year. Pick the ball and its <b>Weight</b>.', img: 'help/ball-and-layout-1.jpg' },
      { text: 'Set the <b>Surface</b> grit the ball has now (out of the box, or after a resurface).', img: 'help/ball-and-layout-2.jpg' },
      { text: 'Press <b>Recommend layout</b> at the top. The app picks a layout for this ball and you and opens <b>Drill</b>.', img: 'help/ball-and-layout-3.jpg' },
      { text: 'Read the <b>Layout</b> card: it gives the layout and, underneath, why it fits you.', img: 'help/ball-and-layout-4.jpg' },
      { text: 'Look at the <b>Ball view</b>: drag to turn the ball. <b>Face grip</b> and <b>Face PAP</b> jump to those sides.', img: 'help/ball-and-layout-5.jpg' },
      { text: 'Open <b>Bowler file</b> and press <b>+ Add current ball &amp; Layout A</b> in <b>Arsenal &amp; drill history</b>. Add the driller, serial number or notes if you like.', img: 'help/ball-and-layout-6.jpg' },
    ],
    see: [
      'The Ball view marks the <b>PAP</b> (green), the <b>pin</b> (yellow) and the <b>PSA</b> (red), with the flare rings the ball will leave.',
      'Your arsenal lists every ball with its layout and date. The ball shows as a chip on <b>Lane</b> so you can switch to it.',
    ],
    wrong: [
      'The ball isn’t in the search: type less (just the name), or try the brand.',
      'The Free plan keeps 9 balls; Pro has no limit.',
      'Want to see two layouts side by side? <b>Compare A / B</b> (Pro) adds Layout B.',
    ],
    drillers: 'The Layout card gives Dual Angle (drilling angle × pin-to-PAP × VAL angle) and VLS / Pin Buffer, with the pin and PSA positions from the grip. Advanced mode shows RG, differentials and static weights.',
  },
  {
    id: 'ball-motion', role: 'bowler', plan: 'free',
    title: 'Watch the ball motion on your lane',
    for: 'See how a ball will skid, hook and roll on the oil pattern you bowl on, before it is drilled.',
    need: ['A bowler file and a ball', 'The name of your oil pattern (your house shot or a sport pattern), if you know it'],
    steps: [
      { text: 'Open <b>Lane</b>. Under <b>Lane</b>, type in <b>Search patterns</b> (a name, a length like <i>41 ft</i>, or <i>sport</i>) and pick yours. For a house shot, pick a house pattern of about the right length.', img: 'help/ball-motion-1.jpg', imgPhone: 'help/ball-motion-1-phone.jpg' },
      { text: 'Pick the <b>Condition</b>: <i>Fresh</i> for the start of a session, <i>Transitioned</i> once the oil has moved.', img: 'help/ball-motion-2.jpg', imgPhone: 'help/ball-motion-2-phone.jpg' },
      { text: 'Pick a <b>Line</b>: <i>Auto line</i> finds the line with the best strike chance; <i>Pocket from laydown</i> aims for the pocket from your <b>Laydown board</b>; <i>My line</i> uses your own laydown and arrows board.', img: 'help/ball-motion-3.jpg', imgPhone: 'help/ball-motion-3-phone.jpg' },
      { text: 'Press <b>▶ Play</b>. Use the speed menu to slow it down.', img: 'help/ball-motion-4.jpg', imgPhone: 'help/ball-motion-4-phone.jpg' },
      { text: 'Tap a ball chip at the top to switch balls, or <b>+ Try a ball</b> to try one you don’t own.', img: 'help/ball-motion-5.jpg', imgPhone: 'help/ball-motion-5-phone.jpg' },
      { text: 'Press <b>▶ Pins</b> under <b>Pin deck</b> to watch the hit and what the pins do.', img: 'help/ball-motion-6.jpg', imgPhone: 'help/ball-motion-6-phone.jpg' },
    ],
    see: [
      'The path is faded while the ball skids, full while it hooks and thick once it rolls, with a tick where each part starts.',
      'Beside the lane: <b>Breakpoint</b>, <b>Entry angle</b>, <b>Pocket hit</b> and <b>Strike chance</b> (Pro).',
      'On a phone, swipe sideways between the <b>Lane</b>, <b>Ghosts</b>, <b>Pins</b> and <b>Notes</b> panels.',
    ],
    wrong: [
      'The ball misses the pocket on Auto line: your speed, revs or tilt may be off. Check the bowler file first.',
      'It doesn’t match what you see at the lanes: log some shots (see <i>Log a game</i>). In Advanced mode the lane retunes to your real shots.',
      '<b>3D</b>, <b>ghost lines</b> (up to 4 balls at once) and <b>Strike chance</b> need Pro.',
    ],
  },
  {
    id: 'log-a-game', role: 'bowler', plan: 'free',
    title: 'Log a game',
    for: 'Score a game frame by frame. The app reads each leave and suggests your move.',
    need: ['A bowler file', 'The ball you’re throwing, in your arsenal'],
    steps: [
      { text: 'Open <b>Lane</b> (on a phone, the <b>Shots</b> tab). Under <b>Shots &amp; games</b> pick <b>Game</b> and press <b>Start game</b>.', img: 'help/log-a-game-1.jpg', imgPhone: 'help/log-a-game-1-phone.jpg' },
      { text: 'If no bowler is picked, choose one under <b>Who is bowling?</b> or type a new name, then <b>Continue</b>.', img: 'help/log-a-game-2.jpg', imgPhone: 'help/log-a-game-2-phone.jpg' },
      { text: 'Check the <b>Ball</b> at the top. Change it there if you switch balls mid-game.', img: 'help/log-a-game-3.jpg', imgPhone: 'help/log-a-game-3-phone.jpg' },
      { text: 'After each ball, tap the pins <b>still standing</b> and press <b>Next ball</b>, or press <b>Strike ✕</b>. Second ball: tap what’s still standing and press <b>Missed</b>, or press <b>Spare /</b>.', img: 'help/log-a-game-4.jpg', imgPhone: 'help/log-a-game-4-phone.jpg' },
      { text: 'Read the tip under the pins after a leave: it names the leave and gives a move, like <i>2 and 1 left (feet 2, eyes 1)</i>.', img: 'help/log-a-game-5.jpg', imgPhone: 'help/log-a-game-5-phone.jpg' },
      { text: 'Made a mistake? Press <b>Undo</b>, or tap a frame on the score sheet to fix it.', img: 'help/log-a-game-6.jpg', imgPhone: 'help/log-a-game-6-phone.jpg' },
      { text: 'After the 10th frame press <b>Done</b>, or <b>New game</b> to keep going.', img: 'help/log-a-game-7.jpg', imgPhone: 'help/log-a-game-7-phone.jpg' },
    ],
    see: [
      'The score sheet fills in as you go. The game is saved with the bowler under <b>Log &amp; stats</b>, with strike, spare and leave counts.',
      'Single shot mode logs one shot at a time without keeping score.',
    ],
    wrong: [
      'The game sits in the wrong bowler: pick the right one before you start. A refresh brings the game back where you left it.',
      'Fixing a past game changes the score and stats, never the lane.',
    ],
    drillers: 'Open <b>Add line</b> on a frame to log laydown, arrows and the miss. In Advanced mode a shot with a breakpoint retunes the lane for this bowler’s ball.',
  },
  {
    id: 'spare-system', role: 'bowler', plan: 'free',
    title: 'Use the spare system',
    for: 'Know exactly where to stand and which arrow to hit for every single-pin spare, shooting straight.',
    need: ['A friend to watch a few spare shots', 'A plastic (spare) ball helps, so it goes straight'],
    steps: [
      { text: 'Open <b>Lane</b> (on a phone, the <b>Spares</b> tab) and find <b>Spare system</b>.', img: 'help/spare-system-1.jpg' },
      { text: 'Have a friend watch from behind. Enter your <b>Laydown distance</b>: boards from the inside edge of your slide shoe to the middle of the ball at the foul line. 5–6 is typical.', img: 'help/spare-system-2.jpg' },
      { text: 'Enter your <b>Drift</b> for right-side spares (10, 6, 3, 9) and left-side spares (7, 4, 2, 8): how many boards your feet move, and which way.', img: 'help/spare-system-3.jpg' },
      { text: 'In the table, pick the arrow you like for each pin under <b>Your arrow</b>.', img: 'help/spare-system-4.jpg' },
      { text: 'Read <b>Stand on</b> for each pin: that’s your feet board. Walk straight and hit your arrow.', img: 'help/spare-system-5.jpg' },
    ],
    see: ['The stand board for every pin, saved with the bowler. It prints on the bowler spec sheet.'],
    wrong: [
      'You keep missing on one side: re-check the drift for that side. Most bowlers drift more on one side than the other.',
      'The ball hooks on spares: throw it flatter or use a plastic ball. The system assumes a straight shot.',
    ],
    lefty: 'Left-handers: the table mirrors for you, so read it the same way.',
  },
];

// shortcut: plain substring match over the text; fine for a few dozen articles, swap for an index if it grows past that.
const plain = s => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').toLowerCase();
export function articleText(a) {
  return plain([a.title, a.for, ...a.need, ...a.steps.map(s => s.text), ...a.see, ...a.wrong, a.lefty || '', a.drillers || ''].join(' '));
}
export function filterArticles(q, list = ARTICLES) {
  const words = plain(q).split(/\s+/).filter(Boolean);
  return list.filter(a => { const t = articleText(a); return words.every(w => t.includes(w)); });
}
export const articleById = id => ARTICLES.find(a => a.id === id);
