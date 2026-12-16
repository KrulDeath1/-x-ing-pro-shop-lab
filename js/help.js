/* Help articles (no DOM). One source for the app's Help view (#help/<id>) and, later, the public /help/ pages.
   Spec: help-feature-spec.md. Each article: what it's for, before you start, numbered steps (a picture each:
   step.img, plus step.imgPhone where the phone layout differs; retaken by tools/help-shots), what you'll see, if it looks wrong, and an optional note for drillers. Strings may hold <b> and <i> only. */

import { FIGURES } from './help-figures.js';

export const GROUPS = [
  { role: 'bowler', title: 'For bowlers' },
  { role: 'shop', title: 'For pro shops' },
  { role: 'physics', title: 'How it works' },
];

export const ARTICLES = [
  {
    id: 'getting-around', role: 'bowler', plan: 'free',
    title: 'Getting around',
    for: 'Where everything lives, on a computer and on a phone.',
    need: [],
    steps: [
      { text: 'The sidebar on the left (the tab bar at the bottom on a phone) has the views: <b>Drill</b>, <b>Lane</b>, <b>Bowler file</b> and <b>Help</b>. Shop accounts also see <b>Shop</b>.', img: 'help/getting-around-1.jpg' },
      { text: 'Your numbers (the <b>Bowler</b> card) and the ball you are looking at (the <b>Ball</b> card) are on <b>Bowler file</b>. On <b>Drill</b> and <b>Lane</b> (and every view on a phone) they fold into one line at the top, so the answer gets the room: press <b>Edit</b> to open them, <b>Close</b> to fold them again.', img: 'help/getting-around-2.jpg' },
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
      { text: 'In the <b>Bowler</b> card press <b>Find PAP from an oil ring photo</b>.', img: 'help/pap-trace-2.jpg' },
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
      { text: 'Open <b>Bowler file</b> (or press <b>Edit</b> on the line at the top of Drill). In the <b>Ball</b> card, type in <b>Search all balls</b>: a name, brand, core, cover or year. Pick the ball and its <b>Weight</b>.', img: 'help/ball-and-layout-1.jpg' },
      { text: 'Set the <b>Surface</b> grit the ball has now (out of the box, or after a resurface).', img: 'help/ball-and-layout-2.jpg' },
      { text: 'Press <b>Recommend layout</b> at the top. The app picks a layout for this ball and you and opens <b>Drill</b>.', img: 'help/ball-and-layout-3.jpg' },
      { text: 'Read the <b>Layout</b> card: the layout comes first, then why it fits you. To try other numbers, open <b>Change layout</b> under it.', img: 'help/ball-and-layout-4.jpg' },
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
  // For pro shops (spec: the later batch). Pictures from tools/help-shots with a Shop account.
  {
    id: 'customers', role: 'shop', plan: 'shop',
    title: 'Keep your customer list',
    for: 'Every bowler you drill for, with their phone, email and notes, one tap from their specs.',
    need: ['A Shop account'],
    steps: [
      { text: 'Open <b>Shop</b> and pick <b>Customers</b>. Every bowler you have saved is already listed.', img: 'help/customers-1.jpg' },
      { text: 'Press <b>Add customer</b>, type the <b>Bowler name</b>, and add a <b>Phone</b>, <b>Email</b> and <b>Notes</b> if you like. Press <b>Save</b>.', img: 'help/customers-2.jpg' },
      { text: 'Type in the search box to find someone by name, phone, email or a word in the notes.', img: 'help/customers-3.jpg' },
      { text: 'Press <b>Open</b> to load that bowler’s file, fit and arsenal. A customer with no bowler saved yet opens an empty file to fill in.', img: 'help/customers-4.jpg' },
    ],
    see: ['Each row shows how many balls the bowler has and when you last drilled one. <i>No contact details</i> means you saved the bowler but not their phone or email.'],
    wrong: [
      'Someone is missing: contact details are saved to your account, so the list needs a connection to load them.',
      'You want to forget someone’s phone and email: press <b>Edit</b>, then <b>Remove contact details</b>. Their bowler file stays.',
    ],
  },
  {
    id: 'fit-specs', role: 'shop', plan: 'free',
    title: 'Record a bowler’s fit',
    for: 'Write the grip down like a pro shop fit card, so the next ball fits like the last one.',
    need: ['A span ruler and the bowler’s current ball, or their old fit card'],
    steps: [
      { text: 'Open <b>Bowler file</b> and find <b>Fit specs</b>. It is laid out like a grip card, looking at the ball with the finger holes up.', img: 'help/fit-specs-1.jpg' },
      { text: 'Type each hole size inside its circle and each pitch in the box on the side it points to. Sizes are in inches and 1/64ths.', img: 'help/fit-specs-2.jpg' },
      { text: 'For each span, pick <b>Cut to cut</b> (thumb-hole edge to finger-hole edge, which the layout math uses) or <b>Full span</b>, then type it.', img: 'help/fit-specs-3.jpg' },
      { text: 'When the fit changes, write why (for example <i>thumb too tight, span +1/8</i>) and press <b>Save as new fit</b> (Pro). The old fit goes into <b>Fit history</b>.', img: 'help/fit-specs-4.jpg' },
    ],
    see: ['The fit is saved with the bowler. It prints on the drill sheet and, with <b>Print fit card</b> (Pro), on its own card.'],
    wrong: [
      'The holes land in the wrong place on the ball view: check that the spans are cut to cut, not full span with inserts.',
      'Two-handed bowler: set <b>Grip</b> to <i>Two-handed (no thumb)</i>; the thumb boxes go away.',
    ],
  },
  {
    id: 'work-board', role: 'shop', plan: 'shop',
    title: 'Track jobs on the work board',
    for: 'Every ball a customer drops off, from drop-off to pick-up, with what you promised and what it costs.',
    need: ['A Shop account', 'Your services and prices in <b>Price list</b> (do this once)'],
    steps: [
      { text: 'Open <b>Shop</b> and pick <b>Work board</b>. Jobs sit in four columns: <b>Dropped off</b>, <b>In progress</b>, <b>Ready</b> and <b>Picked up</b>.', img: 'help/work-board-1.jpg' },
      { text: 'Press <b>Price list</b> once to set your services, prices and how long each takes.', img: 'help/work-board-2.jpg' },
      { text: 'Press <b>New job</b>. Pick the <b>Customer</b> and the <b>Ball</b>, tick the services, and set the <b>Promised ready</b> date. Press <b>Save</b>.', img: 'help/work-board-3.jpg' },
      { text: 'As you work, drag the job to the next column, or use its arrow buttons. A job past its promised date is marked late.', img: 'help/work-board-4.jpg' },
      { text: 'When a job reaches <b>Ready</b>, the app writes a message to the customer. <b>Copy</b> it, or open your own texts or email with it filled in. X-ING sends nothing itself.', img: 'help/work-board-5.jpg' },
      { text: 'Switch to <b>Calendar</b> to see jobs by promised date, by week or month. <b>Weekly summary</b> totals the week.', img: 'help/work-board-6.jpg' },
    ],
    see: ['Each card shows the customer, the ball, the total and the promised date. <b>Due for service</b> lists balls with enough games on them since their last service to need a resurface and oil extraction.'],
    wrong: [
      'The board is empty after you added jobs: jobs are saved to your account, so you need to be online.',
      'A total looks wrong: check the price and quantity of each service in the job, then your <b>Price list</b>.',
    ],
  },
  {
    id: 'drill-sheets', role: 'shop', plan: 'pro',
    title: 'Print a drill sheet',
    for: 'One page for the drill press: the grip, the layout and the ball, checked before you print.',
    need: ['A bowler with fit specs', 'The ball and Layout A on screen', 'A Pro or Shop account'],
    steps: [
      { text: 'Load the bowler, pick the ball and its <b>Weight</b>, and get the layout you want as <b>Layout A</b>.', img: 'help/drill-sheets-1.jpg' },
      { text: 'Press <b>Print drill sheet</b>. <b>Check before printing</b> shows the grip, the layout and the weight. Anything marked <i>not entered</i> prints blank.', img: 'help/drill-sheets-2.jpg' },
      { text: 'Press <b>Back to edit</b> to fill a gap, or <b>Print drill sheet</b> to print. On the work board, a job’s <b>Drill sheet</b> button prints the same page for that ball.' },
    ],
    see: ['The sheet has the bowler, the fit card, the ball, Layout A in Dual Angle and VLS with the pin and PSA positions, and notes for the driller. Shop accounts get their shop name and logo at the top.'],
    wrong: [
      'The grip is blank on the sheet: fill in <b>Fit specs</b> on the Bowler file first.',
      'The weight is missing: pick it in the <b>Ball</b> card. The layout math changes with the weight.',
    ],
    drillers: 'The sheet gives the layout both ways: Dual Angle (drilling angle, pin to PAP, VAL angle) and VLS (pin to PAP, PSA to PAP, pin buffer).',
  },
  {
    id: 'plug-colors', role: 'shop', plan: 'shop',
    title: 'Match a plug color',
    for: 'Drop recipes for your tint kit, so a plug blends into the ball’s cover.',
    need: ['A Shop account', 'A photo of the ball’s cover, in daylight if you can', 'Your plug material and tint kit'],
    steps: [
      { text: 'Open <b>Shop</b> and pick <b>Plug colors</b>. Find the ball by name, if it is in the list.', img: 'help/plug-colors-1.jpg' },
      { text: 'Add a photo of the cover.', img: 'help/plug-colors-2.jpg' },
      { text: 'Tap the colors in the photo you want the plug to match, then press <b>Get recipes</b>.', img: 'help/plug-colors-3.jpg' },
      { text: 'Save the recipe you mix. Saved recipes can be searched and rated, so the good ones are easy to find next time.', img: 'help/plug-colors-4.jpg' },
      { text: 'Once, under <b>Tints and batch size</b>: photograph a small cured puck of each tint to calibrate it. Every recipe after that uses your kit’s real colors.', img: 'help/plug-colors-5.jpg' },
    ],
    see: ['A few recipes, each in drops of each tint per batch. A recipe is a starting point: test-mix a small batch before you plug the ball.'],
    wrong: [
      'The mix is too dark or too light: calibrate the tints from cured pucks. Until then the tint colors are rough guesses.',
      'You changed the batch size: double the batch and each drop is half as strong, so calibrate again.',
    ],
  },

  /* How it works: the physics book (spec: physics-book-spec.md). A chapter has sections of prose (p) with an optional
     diagram (fig, from js/help-figures.js), optional "Drillers disagree" notes and an optional "The numbers" box. */
  {
    id: 'speed-weight-energy', role: 'physics', plan: 'free', chapter: 1,
    title: 'Speed, weight and energy',
    for: 'Speed matters far more than weight. A lighter ball you can throw a little faster hits the pins harder, and it is knocked off line only a hair more.',
    sections: [
      { h: 'Two ways a ball “hits hard”', p: [
        'People mean two different things by a ball that hits hard. One is <b>momentum</b>: how hard the ball is to stop or turn. It is weight times speed. The other is <b>energy</b>: how much work the ball can do to the pins. It is half the weight times the speed <i>squared</i>.',
        'That square is the whole story. Make a ball twice as heavy and you double both. Make it twice as fast and you double the momentum but get <b>four times</b> the energy. Speed is the strong lever; weight is the weak one.',
      ] },
      { h: 'A heavier ball leaves your hand slower', p: [
        'Your swing, your footwork and your strength give the ball about the same push whatever it weighs. Put that same push into a heavier ball and it comes off your hand slower. A bowler who throws a 15 lb ball at 16 mph throws a 16 lb ball at about 15 mph, and a 14 lb ball at about 17 mph.',
        'Work it through and the lighter ball wins on energy: about 186 joules for the 14 lb ball against 163 for the 16 lb ball, roughly 7% more for every pound you drop. Momentum comes out the same for all three, because the push was the same. So “throw the heavy ball harder” doesn’t work: if you are already using all your push, there is none left over.',
      ], fig: 'weight-speed-energy' },
      { h: 'Deflection: what happens at the headpin', p: [
        'When the ball hits the headpin, both bounce off each other. The pin flies one way and the ball is knocked a little the other way. That bend in the ball’s path is <b>deflection</b>. Too much of it and the ball goes behind the headpin and leaves pins it should have carried.',
        'Where the pin goes depends only on where on the pin the ball touched. Hit the pocket, about board 17½ for a right-hander, and the headpin leaves about 24° to the left. The ball bends about 11½° to the right.',
      ], fig: 'deflection' },
      { h: 'Lighter balls deflect only a hair more', p: [
        'A lighter ball is knocked off line a little more, because the pin is a bigger share of the weight in the collision. How much more? About 1° per pound. By the time the ball reaches the 3-pin, that is about ⅛ of an inch per pound, so a 12 lb ball ends up about half a board off where a 16 lb ball would. Most bowlers will never see it.',
        'Speed doesn’t change the deflection angle at all. A faster ball sends the pin off faster and keeps more of its own speed, but both bend by the same angle. “Throw it harder so it drives through” doesn’t change where the ball goes after the hit.',
      ] },
      { h: 'Entry angle beats weight', p: [
        'What keeps the ball on line is <b>entry angle</b>: how much the ball is angled toward the pins when it gets there. The hit still bends its path, but the ball started out heading left, so it ends up pointing much closer to straight down the lane, toward the 5-pin instead of away from it. Every degree of entry angle takes about 1.3° off where the ball heads after the hit. Coming in at 6°, the ball leaves the headpin heading only about 3½° right; coming in straight, 11½°. That is far more than any change in weight can do.',
        'This is why a ball that hooks into the pocket carries better than one that rolls straight in, even when it hits the same board. The chapter on the pocket goes further into angle and carry.',
      ], fig: 'entry-deflection' },
      { h: 'More energy, more pin action', p: [
        'A lighter, faster ball does give the headpin more energy, about 10% more per pound lighter at the same push. A faster pin hits its neighbors harder, and those pins hit theirs: that chain is what bowlers call <b>pin action</b>. It is what turns a slightly off hit into a strike, or carries the corner pin that stood up last week.',
      ] },
      { h: 'Picking a weight', p: [
        'Use the lightest ball you can throw accurately and comfortably. That is not the lightest ball you can lift. A ball that is too heavy drags your swing down: lower backswing, slower speed, fewer revs, a ball that drifts away from your body. A ball that is too light gets muscled and thrown instead of swung, and gets flipped off line at the release.',
        'One catch: under about 14 lb, many balls don’t have the core the maker designed. They get a simpler weight block, so the RG and differential (chapter 4) are different from the 15 and 16 lb balls. A pro shop can make up for that with the layout.',
      ] },
      { h: 'Monitor speed and release speed', p: [
        'The speed a bowling center shows is usually measured part-way down the lane, and the ball has already slowed down by then: it loses a couple of miles an hour as it skids and rolls. The speed off your hand is higher. In your bowler file, tell the app which one you entered. If you entered the monitor’s number, the app adds 2.5 mph to get your release speed.',
      ] },
      { h: 'What the app does with this', p: [
        'In <b>Lane</b>, the Ball motion card shows the pocket hit worked out exactly this way: the board the ball hits, the headpin’s angle and speed, and how far the ball is knocked right (left for a left-hander) after the hit. It uses the real ball weight and a 3.5 lb pin.',
        'If your speed and revs were measured with a different ball, enter that ball’s weight (and RG) under <b>Advanced</b> in your bowler file. The app then works out your speed and revs with the ball on screen, using the same push: a lighter ball comes out faster, a heavier one slower. You will see it on the Ball motion card as <b>With this ball</b>.',
      ] },
    ],
    disagree: [
      'Monitor and release speed: the app adds 2.5 mph to a monitor reading. Lane measurements usually put the gap at 1–2 mph, depending on where the monitor sits and how much the ball skids. If your center’s monitor is near the pins, your real release speed may be a little higher than the app assumes; near the foul line, a little lower.',
      'The same push for any weight is a simplification. Real bowlers change their swing with a ball that is too heavy or too light, and that part can’t be worked out from physics.',
    ],
    numbers: [
      '<b>Momentum</b> = mass × speed. <b>Energy</b> = ½ × mass × speed².',
      '<b>Same push, different weight:</b> momentum stays the same, so speed = momentum ÷ mass. A 15 lb ball (6.80 kg) at 16 mph (7.15 m/s) has momentum 48.7 kg·m/s and energy ½ × 6.80 × 7.15² = 174 J. A 14 lb ball (6.35 kg) with the same momentum goes 7.67 m/s (17.1 mph) and has ½ × 6.35 × 7.67² = 186 J.',
      '<b>The headpin hit</b> is worked out as two balls bouncing off each other, seen from above. The pin is 3.5 lb, so it is 0.233 of a 15 lb ball. Hitting board 17½ puts the contact 2.66" off center, and the centers are 6.66" apart (ball radius plus the pin’s radius where it is hit), so the pin leaves at sin⁻¹(2.66 ÷ 6.66) = 23.6°. The pin’s speed is 2 × 16 × cos 23.6° ÷ 1.233 = 23.9 mph, and what is left over bends the ball 11.5°.',
      'Every speed in that calculation scales together, which is why the angles don’t change with speed.',
    ],
  },
];

/* One chapter of How it works, as HTML, for both the app's Help view and the public /help/ pages.
   h: the heading tag for sections ('h3' in the app, 'h2' on the public pages). */
export function chapterHTML(a, h = 'h3') {
  const sec = s => `<${h}>${s.h}</${h}>${s.p.map(x => `<p>${x}</p>`).join('')}${s.fig && FIGURES[s.fig] ? `<figure class="help-figure">${FIGURES[s.fig]}</figure>` : ''}`;
  return `<p class="help-short"><b>In short:</b> ${a.for}</p>${a.sections.map(sec).join('')}
    ${a.disagree?.length ? `<${h}>Drillers disagree</${h}><ul class="help-disagree">${a.disagree.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    ${a.numbers?.length ? `<details class="help-numbers"><summary>The numbers</summary>${a.numbers.map(x => `<p>${x}</p>`).join('')}</details>` : ''}`;
}
/** the chapters before and after this one (for Previous / Next links) */
export function chapterNeighbors(a) {
  const book = ARTICLES.filter(x => x.chapter).sort((x, y) => x.chapter - y.chapter), i = book.indexOf(a);
  return { prev: book[i - 1] || null, next: book[i + 1] || null };
}

// shortcut: plain substring match over the text; fine for a few dozen articles, swap for an index if it grows past that.
const plain = s => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').toLowerCase();
export function articleText(a) {
  if (a.sections) return plain([a.title, a.for, ...a.sections.flatMap(s => [s.h, ...s.p]), ...(a.disagree || []), ...(a.numbers || [])].join(' '));
  return plain([a.title, a.for, ...a.need, ...a.steps.map(s => s.text), ...a.see, ...a.wrong, a.lefty || '', a.drillers || ''].join(' '));
}
export function filterArticles(q, list = ARTICLES) {
  const words = plain(q).split(/\s+/).filter(Boolean);
  return list.filter(a => { const t = articleText(a); return words.every(w => t.includes(w)); });
}
export const articleById = id => ARTICLES.find(a => a.id === id);
