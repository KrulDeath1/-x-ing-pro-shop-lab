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
      { text: 'On a phone, the <b>⋯</b> button at the top opens Print, your account, Simple/Advanced, Compare and the colors.', img: 'help/getting-around-5.jpg' },
    ],
    see: [
      'The app remembers the last view you were on, on this device.',
      '<b>Auto / Light / Dark</b> at the bottom of the sidebar (in the <b>⋯</b> menu on a phone) sets the colors on this device. Auto follows your device; if it stays light when you want dark, pick <b>Dark</b>.',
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
      { text: 'Open <b>Bowler file</b>. In the <b>Bowler</b> card type your <b>Name</b>. Adding someone else? Press <b>New bowler</b> first: it clears every box, so nothing from the last bowler carries over.', img: 'help/bowler-file-1.jpg' },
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
      { text: 'Press <b>Next</b>, and the app takes you through one step at a time. Tap <b>anywhere on the ball</b> and check the yellow circle is on its edge. Then tap the <b>thumb</b>, <b>middle</b> and <b>ring</b> holes, one per step: each zooms in, and you slide the photo until the hole sits in the ring. Press <b>Next</b> after each.', img: 'help/pap-trace-5.svg' },
      { text: '<b>Slide a finger along the ring</b> you traced, then press <b>Next</b>. If the app can’t tell how far the phone was from the ball, it asks.', img: 'help/pap-trace-6.svg' },
      { text: 'Check the PAP it shows and press <b>Use this PAP</b>.', img: 'help/pap-trace-7.jpg' },
    ],
    see: ['The PAP fills in the Bowler card, and the note beside the button says where it came from. Each one is kept under <b>PAP history</b>.'],
    wrong: [
      'The PAP looks far off: the photo was taken at an angle. Retake it straight down over the grip.',
      'It says a mark is outside the yellow circle: the circle isn’t on the ball’s edge. Press <b>Fix the ball edge</b>; your marks stay.',
      'No thumb hole: set <b>Style</b> to <i>Two-handed</i>, or <b>Grip</b> in <b>Fit specs</b> to <i>Two-handed (no thumb)</i>. Before the photo, draw a straight line from between the finger holes down toward the palm, square to them and about 4" long. The app asks you to tap it in place of the thumb hole. You can skip it, but up and down will be rough.',
      'A mark is in the wrong place: press <b>Back</b> to that step and move it, or press <b>Clear this step</b> and mark it again. The other marks stay.',
      'Distance matters: the app works out phone-to-ball from your fit spans if they’re on file. If not, it asks. To correct it, press <b>Change distance</b> on the last step.',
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
      'Two-handed bowler: set <b>Grip</b> to <i>Two-handed (no thumb)</i>; the thumb boxes go away, and the photo finders stop asking for a thumb hole.',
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
        'The square is why speed wins. Make a ball twice as heavy and you double both. Make it twice as fast and you double the momentum but get <b>four times</b> the energy.',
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
        'A lighter ball is knocked off line a little more, because the pin is a bigger share of the weight in the collision, but only by about 1° per pound. By the time the ball reaches the 3-pin, that is about ⅛ of an inch per pound, so a 12 lb ball ends up about half a board off where a 16 lb ball would. Most bowlers will never see it.',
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
        'The speed a bowling center shows is usually measured part-way down the lane, and the ball has already slowed down by then: it loses a couple of miles an hour as it skids and rolls. The speed off your hand is higher. In your bowler file, tell the app which one you entered. If you entered the monitor’s number, the app adds 1.5 mph to get your release speed.',
      ] },
      { h: 'What the app does with this', p: [
        'In <b>Lane</b>, the Ball motion card shows the pocket hit worked out exactly this way: the board the ball hits, the headpin’s angle and speed, and how far the ball is knocked right (left for a left-hander) after the hit. It uses the real ball weight and a 3.5 lb pin.',
        'If your speed and revs were measured with a different ball, enter that ball’s weight (and RG) under <b>Advanced</b> in your bowler file. The app then works out your speed and revs with the ball on screen, using the same push: a lighter ball comes out faster, a heavier one slower. You will see it on the Ball motion card as <b>With this ball</b>.',
      ] },
    ],
    disagree: [
      'Monitor and release speed: the app adds 1.5 mph to a monitor reading, the gap for a monitor that times the ball from the foul line to the pins (its average speed). Monitors differ: one that reads the speed at the pins shows about 3.5 mph less than release. If yours does, enter your release speed instead.',
      'The same push for any weight is a simplification. Real bowlers change their swing with a ball that is too heavy or too light, and that part can’t be worked out from physics.',
    ],
    numbers: [
      '<b>Momentum</b> = mass × speed. <b>Energy</b> = ½ × mass × speed².',
      '<b>Same push, different weight:</b> momentum stays the same, so speed = momentum ÷ mass. A 15 lb ball (6.80 kg) at 16 mph (7.15 m/s) has momentum 48.7 kg·m/s and energy ½ × 6.80 × 7.15² = 174 J. A 14 lb ball (6.35 kg) with the same momentum goes 7.67 m/s (17.1 mph) and has ½ × 6.35 × 7.67² = 186 J.',
      '<b>The headpin hit</b> is worked out as two balls bouncing off each other, seen from above. The pin is 3.5 lb, so it is 0.233 of a 15 lb ball. Hitting board 17½ puts the contact 2.66" off center, and the centers are 6.66" apart (ball radius plus the pin’s radius where it is hit), so the pin leaves at sin⁻¹(2.66 ÷ 6.66) = 23.6°. The pin’s speed is 2 × 16 × cos 23.6° ÷ 1.233 = 23.9 mph, and what is left over bends the ball 11.5°.',
      'Every speed in that calculation scales together, which is why the angles don’t change with speed.',
    ],
  },
  {
    id: 'revs-rev-rate', role: 'physics', plan: 'free', chapter: 2,
    title: 'Revs and rev rate',
    for: 'Rev rate is how fast the ball turns off your hand. Most bowlers think theirs is higher than it is, the ball you throw changes it, and it only means something next to your speed.',
    sections: [
      { h: 'What rev rate is', p: [
        '<b>Rev rate</b> is how many times the ball turns over in a minute, counted right after it leaves your hand: revolutions per minute, or rpm. A league bowler is usually somewhere between 200 and 300. Strong one-handed players are around 350 to 400. Two-handers can go past 500.',
        'The app sorts rev rates like this: under 250 is low, 250 to 350 medium, 350 to 450 high, and more than that very high. A low band is no judgment; plenty of great bowlers have low rev rates.',
      ] },
      { h: 'Where revs come from', p: [
        'Revs come from your fingers pulling the ball forward and up as it leaves your hand. The thumb has to come out first, so the fingers have something to turn. Bending your wrist and fingers forward through the release adds revs; letting the wrist fold back (“snapping it open”) takes them away, because it pushes the holes the wrong way.',
        'How long your fingers stay on the ball matters too. A two-hander keeps both hands on it for much longer than a one-hander, which is a big reason two-handers rev the ball so much more.',
      ] },
      { h: 'The ball changes your rev rate', p: [
        'Your release puts the same twist into any ball, but a ball that is harder to spin turns slower. How hard a ball is to spin is set by its weight and its <b>RG</b>, how far from the center its weight sits (chapter 4). A ball with a lower RG has its weight closer to the middle and spins up faster.',
        'A bowler measured at 275 rpm with an RG 2.54 ball gets about 293 rpm from the same release with a 2.46 ball, and about 226 with a 2.80 ball. So you have a rev range, not one number. It is also why low RG balls feel stronger: part of it is that you are spinning them faster.',
      ], fig: 'rev-rg' },
      { h: 'Why the ball revs up down the lane', p: [
        'Watch a ball go down the lane and it seems to rev up near the end. It does, and it isn’t the core. A ball leaves your hand turning far slower than it would need to just roll: a ball rolling at 16 mph turns about 626 times a minute, more than twice what almost anyone throws. So for the first part of the lane the ball is <b>skidding</b>, sliding over the oil faster than it is turning.',
        'Friction slowly closes that gap. Each bit of friction adds a little spin and takes away a little speed, until the ball is turning exactly once for every 27 inches it travels. That is <b>roll</b>. The energy for the extra revs comes out of the ball’s speed, so a ball that leaves your hand with more revs has less to make up, and gets to the pins a little faster.',
      ], fig: 'skid-roll' },
      { h: 'Speed and revs go together', p: [
        'Rev rate only means something next to your speed. More revs for your speed and the ball reads the lane early and hooks a lot; more speed for your revs and it goes long and straighter. The app calls a bowler <b>matched</b> when the rev rate is close to what the speed wants: about 300 rpm at 16 mph on the lane monitor, 350 at 17 mph, 50 more for each mile an hour.',
        'On the <b>Bowler read</b> card you will see one of five labels, from <i>strongly speed-dominant</i> to <i>strongly rev-dominant</i>. They decide which way the app leans when it picks a layout: a rev-dominant bowler gets a layout that saves energy for later, a speed-dominant one gets a layout that starts the ball earlier.',
      ] },
      { h: 'Measuring your rev rate', p: [
        'The best way is video. Put a strip of tape on the ball, film it from behind going down the lane, and count frames: revolutions ÷ frames × frames per second × 60. Two full turns in 15 frames of 30 fps video is 240 rpm. Do it for three shots and take the average. The rev-rate calculator in the Bowler card (<b>Advanced</b>) does the arithmetic.',
        'A rougher way uses the oil rings on the ball after a shot: count the rings, then rings × (monitor speed + 1) × 88 ÷ pattern length in feet. The calculator does that too.',
        'Be careful with numbers from lane tracking systems and TV. They don’t measure the revs; they estimate them from how much the ball hooks, and they tend to read about half again too high. If your number came from one of those, set <b>Rev rate came from</b> to tracking, and the app uses two thirds of it.',
      ] },
    ],
    disagree: [
      'When your rev rate was measured with a different ball, the app adjusts it with the ball’s catalog RG. By the physics, the RG about your PAP (chapter 4) is the one your release actually has to turn, so the adjustment can be off by 1–3%.',
      'Tracking systems differ, and some newer ones measure the ball directly. The two-thirds rule is for systems that estimate revs from the ball path.',
    ],
    numbers: [
      '<b>Revs from a release:</b> twist = how hard it is to spin × how fast the spin builds. How hard it is to spin = mass × RG². So for the same release, rpm × mass × RG² stays the same.',
      '<b>Example:</b> 275 rpm with a 15 lb, RG 2.54 ball. With an RG 2.46 ball of the same weight: 275 × (2.54 ÷ 2.46)² = 293 rpm. With a 14 lb ball of the same RG: 275 × 15 ÷ 14 = 295 rpm.',
      '<b>Rolling:</b> a rolling ball turns once per 27" (its circumference). At 16 mph it covers 16 × 5,280 × 12 ÷ 60 = 16,896" a minute, so it turns 16,896 ÷ 27 = 626 times a minute.',
      '<b>Matched:</b> the app’s balanced rev rate is 50 × monitor mph − 500. The ratio of your rev rate to that sorts you: under 0.85 strongly speed-dominant, 0.85–0.95 speed-dominant, 0.95–1.10 matched, 1.10–1.30 rev-dominant, over 1.30 strongly rev-dominant.',
    ],
  },
  {
    id: 'axis-pap-tilt-rotation', role: 'physics', plan: 'free', chapter: 3,
    title: 'Your axis: PAP, tilt and rotation',
    for: 'The ball spins around an axis. Where that axis comes out of the ball is your PAP; how it leans is your tilt and rotation. Rotation makes the ball hook, tilt makes it skid, and the PAP is where every layout is measured from.',
    sections: [
      { h: 'The axis and the PAP', p: [
        'Any spinning ball turns around a line through its center: the <b>axis</b>. Where that line comes out of the ball on your side is your <b>positive axis point</b>, or <b>PAP</b>. It is the one spot on the ball that doesn’t roll over the lane at the start of the shot; everything else turns around it.',
        'Your PAP is measured from the <b>grip center</b>, the middle of the line between your thumb hole and the gap between your fingers. It is given as two numbers: how far over toward your PAP side, and how far up (toward the fingers) or down. A typical right-hander’s PAP is about 5¼" over and ½" up. A two-hander has no thumb hole, so the grip center is the middle of the finger holes.',
        'Every layout is measured from the PAP, so a wrong PAP means every layout is off by the same amount. Finding it is worth doing properly: from an oil ring photo (Help: <i>Find your PAP from an oil ring photo</i>) or by a pro shop.',
      ] },
      { h: 'Tilt and rotation', p: [
        'Two angles say how the axis leans. <b>Axis tilt</b> is how far the axis is tipped up from flat, seen from behind. At 0° the ball spins like a car wheel; the more tilt, the more it spins like a top. <b>Axis rotation</b> is how far the axis is turned away from pointing straight across the lane, seen from above. At 0° the ball rolls straight forward like a wheel; at 90° it spins purely sideways.',
        'Most league bowlers have 10° to 20° of tilt and 30° to 60° of rotation. A “spinner” has a lot of tilt; a “stroker” has little rotation; a “cranker” has more of both, along with a lot of revs.',
      ], fig: 'tilt-rotation' },
      { h: 'Rotation makes it hook', p: [
        'Where the ball touches the lane, its spin is moving the surface backward and sideways. The backward part is forward roll; the sideways part is <b>side roll</b>. Once the ball reaches the dry boards and grips, the side roll is what pulls it sideways into a hook.',
        'With no rotation all the spin is forward roll and the ball goes straight, however many revs it has. At 30° half the spin’s speed is side roll; at 45° about 70%; at 90° all of it, but then nothing is left to roll the ball forward, and it slides. Most of the hook in the middle range comes from rotation.',
      ], fig: 'spin-split' },
      { h: 'Tilt makes it skid', p: [
        'Tilt puts the part of the ball that touches the lane closer to the axis, on a smaller circle. A smaller circle moves slower for the same rev rate, so the spin has less grip on the lane. A ball with a lot of tilt skids farther before it hooks, and hooks less, even with the same revs.',
        'That is why a spinner’s ball goes long and a ball with very little tilt reads the lane early. In the app, a lot of tilt (over 20°) moves the layout one step earlier and stronger, to make up for the extra skid; very little tilt (under 10°) adds length.',
      ] },
      { h: 'Your track shows your tilt', p: [
        'The oil ring the ball leaves after a shot is its <b>track</b>: the circle of ball that touches the lane. It always sits a quarter of the way around the ball from the PAP, plus the tilt. On the app’s ball, 27" around, a quarter turn is 6¾". So with no tilt, the track is 6¾" from your PAP and goes around the ball’s widest circle, 13½" across measured over the ball. Each degree of tilt moves it about 0.075" farther from the PAP and makes it smaller.',
        'That gives a way to measure tilt without a camera: measure from your PAP to the track, or the track’s width over the ball, and enter it under <b>Advanced</b> in the Bowler card. A track 8" from the PAP means about 17° of tilt.',
      ] },
      { h: 'When the app has to guess', p: [
        'If you don’t enter tilt and rotation, the app estimates them. Tilt is guessed from your PAP: a PAP closer to the grip, or higher up, usually goes with more tilt. Rotation is guessed from the release type you pick, or 45° if you don’t pick one. Both are labeled as estimates, because the same PAP can come from quite different releases.',
        'For real numbers, use <b>Measure tilt &amp; rotation from a release photo</b>, enter your track, or enter what a release tracker reports.',
      ] },
    ],
    disagree: [
      'The app’s tilt guess from the PAP alone is rough: two bowlers with the same PAP can have tilts 15° apart. Drillers who measure every customer would rather not guess at all.',
      'How much rotation helps past about 45° is argued. More rotation adds side roll but takes away forward roll, and some coaches say very high rotation mostly adds skid. The app follows the physics: past 60° it treats the ball as skidding a bit more.',
    ],
    numbers: [
      '<b>Spin at the lane:</b> a ball turning ω times a second has its surface moving at ω × radius × cos(tilt) where it touches the lane. Of that, a cos(rotation) share is forward roll and a sin(rotation) share is side roll.',
      '<b>Example:</b> 300 rpm, 15° tilt, 45° rotation. The ball’s radius is 27 ÷ 2π = 4.30". Surface speed: 300 × 2π × 4.30 × cos 15° = 7,820" a minute, about 7.4 mph. Side roll: 7.4 × sin 45° = 5.2 mph; forward roll the same.',
      '<b>Track position:</b> PAP to track = (90° + tilt) of the way around, or 6¾" + tilt × 0.075". A track 8" from the PAP: (8 − 6.75) ÷ 0.075 = 17° of tilt. The track’s width over the ball is 13½" − tilt × 0.15".',
    ],
  },
  {
    id: 'inside-the-ball', role: 'physics', plan: 'free', chapter: 4,
    title: 'Inside the ball: RG, differential and the three axes',
    for: 'A ball’s numbers describe where its weight sits. RG says how far from the center, differential how lopsided it is. Drilling decides which way the lopsided part faces your PAP, and that sets the RG your ball actually spins with.',
    sections: [
      { h: 'RG: where the weight sits', p: [
        '<b>RG</b> (radius of gyration) is a ball’s average distance of weight from its center, in inches. A low RG means the weight is packed toward the middle, so the ball is easy to spin and changes direction early. A high RG means more weight toward the cover: harder to spin, so it holds its line longer and changes later and more sharply.',
        'The rules allow 2.46 to 2.80. Most strike balls are between 2.46 and 2.60: about 2.46–2.50 counts as low, 2.51–2.55 as medium, and 2.56 up as high. The number on the box is the <b>low RG</b>: the RG when the ball spins around its easiest axis.',
      ] },
      { h: 'Differential: how lopsided', p: [
        'A bowling ball’s core isn’t round, so the ball is easier to spin one way than another. The <b>differential</b> is the gap between its highest RG and its lowest RG. Zero would be a perfectly even ball; the rules allow up to 0.060. The bigger the differential, the more the ball’s spin axis wanders during the shot, which shows as <b>track flare</b>: rings of oil spread across the cover instead of one ring.',
        'Some cores have a third number, the <b>intermediate differential</b> (asymmetric cores). It says the ball isn’t even around the other axis either. Its effect is small.',
      ] },
      { h: 'Three axes: pin, PSA and the one between', p: [
        'Every ball has three special axes, each a quarter of the way around the ball from the other two: 6¾" apart on the cover.',
        'The <b>low RG axis</b> comes out at the <b>pin</b>, the colored dot. Spinning around it is easiest. The <b>high RG axis</b> comes out at the <b>PSA</b> (preferred spin axis), which asymmetric balls mark with a second dot, the mass bias. Spinning around it is hardest. The <b>intermediate axis</b> is the third, square to both.',
        'A symmetric ball has no marked PSA. Its high RG direction is anywhere on the circle 6¾" from the pin, and the holes you drill decide where: the app puts it 1" from the thumb hole toward your PAP side, which is where drilling usually leaves it.',
      ], widget: 'three-axes' },
      { h: 'The RG your ball actually spins with', p: [
        'Your ball doesn’t spin around the pin, or the PSA. It spins around your PAP. So the RG that counts is the <b>RG about your PAP</b>: a blend of the three RGs, weighted by how close each axis is to your PAP. An axis right on the PAP counts fully; an axis 6¾" away doesn’t count at all.',
        'Put the pin on your PAP and the ball spins at its low RG. Move the pin 6¾" away and the PSA and intermediate axes take over. Most layouts land in between. This is why makers’ drilling charts list the RG for each layout: it depends on the layout as well as the ball.',
        'And as the axis wanders down the lane, it moves along a path where the RG stays about the same. So the RG about your PAP is close to the RG the ball has for the whole shot.',
      ], widget: 'rg-pap' },
      { h: 'Drilling changes the numbers', p: [
        'Drilling removes weight, so it changes the RGs a little. Measurements put it at about +0.01 to +0.02 when the holes take weight from the side of the core (pin up), and about −0.01 when they take it from the end of the core (pin down). The app uses the maker’s drilling chart where it has one: the chart lists the RG and differentials for each layout, and the app follows the nearest layouts on it. Without a chart it uses a general model.',
        'The weight blocks in balls under about 14 lb are often different, so their RG and differential can be quite far from the 15 and 16 lb numbers. The app uses each weight’s own numbers where the maker publishes them.',
      ] },
      { h: 'What matters most', p: [
        'For how a ball rolls, the cover matters most by far (chapter 6), then the RG, then the surface and the layout. Differential and flare come last. Two cores with different shapes but the same RG numbers roll the same way: the shape is only a way to get the numbers.',
        'In the app, <b>Advanced</b> shows the drilled RG, differential and intermediate differential for the layout on screen, the <b>RG at the PAP</b>, and the simulated flare.',
      ] },
    ],
    disagree: [
      'The app lets the intermediate differential and the pin-to-spin line (where the wandering axis crosses the line from the pin to the PSA) add some grip. That is a common driller’s rule of thumb. Measured research finds the intermediate differential has little effect, and the axis rarely gets near the pin or the PSA in a shot.',
      'Without a drilling chart, the app keeps the box RG for pin-up layouts (maker charts show drilling barely moves the RG at the PAP there) and lowers it 0.007 for pin-down layouts, where the holes take out plain cover instead of the top weight. Measured pin-down balls often drop closer to 0.01, so the app may read a little high.',
      'How much the differential matters is argued. A well-known USBC study put it at only about 6% of a ball’s motion; many drillers feel it more than that. The app’s simulation lets the physics decide and doesn’t add an extra effect for it.',
    ],
    numbers: [
      '<b>RG about the PAP</b> = √( low RG² × cos²a + high RG² × cos²b + intermediate RG² × cos²c ), where a, b and c are the angles from the PAP to the pin, the PSA and the intermediate axis. The three cos² add up to 1. 6¾" on the ball is 90°.',
      '<b>Example:</b> low RG 2.500, differential 0.050, intermediate 0.015, so high 2.550 and intermediate 2.535. Pin 4½" from the PAP (60°), PSA lined up behind it: cos²60° = 0.25 for the pin, 0.75 for the PSA. RG about the PAP = √(0.25 × 2.500² + 0.75 × 2.550²) = 2.538.',
      'The app does this with the real positions of the pin, PSA and PAP on the ball, as three arrows from the ball’s center.',
    ],
  },
  {
    id: 'layouts', role: 'physics', plan: 'free', chapter: 5,
    title: 'Layouts: what the three numbers change',
    for: 'A layout is where the pin and PSA sit compared with your PAP. It changes the RG your ball spins with and how hard the core pulls the axis, so it tunes when the ball turns, but it can’t turn a weak ball into a strong one.',
    sections: [
      { h: 'The three numbers', p: [
        'A <b>Dual Angle</b> layout is written as three numbers, like <b>50° × 4½" × 40°</b>. The middle one is the <b>pin to PAP</b>: how far the pin is from your PAP. The first is the <b>drilling angle</b>: the angle at your PAP between the pin and the <b>VAL</b>, a line through your PAP that runs the same way as your grip. The last is the <b>VAL angle</b>: the angle between the VAL and the line from the pin through the PSA (the mass bias).',
        'Drillers also write layouts as <b>VLS</b>, three distances: pin to PAP × PSA to PAP × pin buffer (how far the pin sits from the VAL). It is the same layout in other words; the app shows both and turns one into the other.',
      ] },
      { h: 'Pin to PAP: how hard the core pulls', p: [
        'The core is lopsided (chapter 4), so when the ball spins around any axis other than the pin or the PSA, the core pulls the axis toward the PSA. That pull is what makes the axis wander down the lane and leaves the flare rings.',
        'The pull is strongest when the pin is a quarter of the way between, 3⅜" from the PAP, and fades to nothing at 0" and at 6¾". Pin to PAP also sets the RG your ball spins with: nearer the pin, the low RG; farther, more of the high RG. So short pin distances (3–4") are the strong, early layouts, and long ones (5½–6") save energy for later.',
      ], fig: 'flare-torque' },
      { h: 'Drilling and VAL angle: when it turns', p: [
        'The two angles mostly change timing, not strength. Add them together: a small total (under 85°) turns the ball sooner and smoother; a large total (over 105°) makes it go longer before it turns. This is often drawn as an “N” through the pin, the PSA and your PAP, and called narrow or wide.',
        'Their balance matters too. A drilling angle large next to the VAL angle gives a later, sharper turn; small next to it, a sooner, heavier roll. In the app only the first half shows: with a large drilling angle the ball grips a little less in the oil, so it moves later.',
      ] },
      { h: 'The ladder the app uses', p: [
        'The app picks from a ladder of eight layouts, from <b>25° × 3⅜" × 30°</b> (earliest, strongest) to <b>80° × 6" × 65°</b> (most length). The middle step, <b>50° × 4½" × 40°</b>, is the benchmark: where a matched bowler on a normal house shot starts.',
        'Your speed and revs pick the starting step: rev-dominant bowlers go toward length, speed-dominant ones toward strength. Then it moves for the rest: a step stronger for a lot of tilt (over 20°) or for heavy or long oil (44 feet or more), a step weaker for light or short oil (37 feet or less), and so on. <b>Why this recommendation</b> on the Layout card (Advanced) lists each step it took. It never moves more than two steps from your speed and revs: past that, a different surface or ball does the job better than a layout.',
      ] },
      { h: 'Surface goes with the layout', p: [
        'Each step on the ladder has a matching surface: 500 Abralon at the strongest end, 2000 or the box finish at the benchmark, polish at the length end. Surface is easy to change later; holes aren’t. That’s why drillers say to pick the layout for the bowler and the surface for the lane (chapter 6).',
      ] },
      { h: 'What a layout can’t do', p: [
        'The whole ladder, strongest to weakest, moves a ball’s hook by far less than changing the cover does. A layout times the ball’s motion; it doesn’t change how much friction the cover has. If a ball is too weak for a pattern, the fix is a stronger cover or a rougher surface, not a stronger layout.',
        'The app shows this in <b>Compare A / B</b>: put the same ball in both with different layouts, then try a different ball, and compare the lane lines.',
      ] },
    ],
    disagree: [
      'The ladder steps are a driller’s rule of thumb, not physics. The app simulates whichever layout you pick, so if you know better for a bowler, type your own layout and the lane line follows it.',
      'The timing from the angle total and balance is from a maker’s experience-based guide; the app adds it as a small extra on top of its physics. Some drillers say the drilling angle alone matters far more than the VAL angle.',
      'Pin-up and pin-down mean pin above or below the fingers, and are a result of the layout, not a separate choice. The app’s ladder only uses pin-up positions; pin-down layouts still work when you type them.',
    ],
    numbers: [
      '<b>Pull on the axis:</b> for a spin axis at angle θ from the pin, the core’s pull toward the PSA goes with (high RG² − low RG²) × sin θ × cos θ. That is largest at θ = 45°, which is 6¾" × 45 ÷ 90 = 3⅜" on the ball.',
      '<b>Angle total:</b> drilling angle + VAL angle. Narrow under 85°, neutral 85–105°, wide over 105°. The benchmark 50° + 40° = 90° is neutral.',
      '<b>Adjustments:</b> the starting step comes from your speed/rev ratio; tilt, rotation, oil and goal add steps, capped at two either way.',
    ],
  },
  {
    id: 'cover-surface-oil', role: 'physics', plan: 'free', chapter: 6,
    title: 'Cover, surface and oil: where the grip comes from',
    for: 'The cover is the strongest thing about a ball. Oil takes away most of its grip; the cover type, its surface and the oil it has soaked up decide how much is left, and that is different in the front, middle and back of the lane.',
    sections: [
      { h: 'Friction in the oil and on the dry', p: [
        'Every bit of hook comes from friction between the cover and the lane. On oil there is very little: the app uses 0.02, meaning the lane pushes sideways with 2% of the ball’s weight. On dry boards it uses 0.155, more than seven times as much. That gap is why a ball goes nearly straight in the oil and turns once it leaves it.',
      ] },
      { h: 'Cover types', p: [
        '<b>Solid</b> reactive covers have the most grip in the oil, so they read the lane early and arc. <b>Pearl</b> covers have pearl added, which makes them slicker in the oil, so they go longer and turn harder when they leave it. <b>Hybrid</b> is in between. <b>Urethane</b> grips well in the oil but much less on the dry, so it turns early and gently: good for control and short patterns. <b>Plastic</b> (polyester) barely grips anywhere, which is why it makes a good spare ball (chapter 10).',
        'Ball makers also rate each ball for oil, from light to heavy. The app uses that rating as a small step on top of the cover type.',
      ], fig: 'cover-grip' },
      { h: 'Surface: the grit', p: [
        'Sanding the cover leaves tiny ridges that cut through the oil. The number is the sandpaper grit: a lower number is rougher. In thinning oil, a 500-grit cover grips far more than the 2000 box finish, and a polished one far less.',
        'Where it matters changes along the lane. In thick oil at the front, the oil lifts the cover off the lane and grit hardly matters. In the thinning oil in the middle it matters most. On the dry back end it flips: a smooth cover touches more lane and grips a few percent more. That is why sanded balls read early and arc, and polished ones skid and then snap.',
      ] },
      { h: 'Oil on the ball', p: [
        'A ball picks up oil as it goes through the pattern, and that film keeps working on the dry boards until it wipes off over a few turns. A sanded cover squeegees it off in about three turns; a polished pearl rides on it longer. This is part of why a shiny ball goes so long.',
        'Reactive covers also soak oil up. How fast is called <b>absorption</b>: USBC times a drop of oil on the cover, and a new ball has to take at least 2:15 for it to disappear. That is minutes, far longer than a shot, so inside one shot the oil on the track only wipes off on dry boards. Over many games the oil that soaks in deadens the cover, sooner on a fast-absorbing one: the app counts about 6% less grip after 70 games for a typical solid, up to 10%, until the ball is resurfaced and the oil taken out.',
      ] },
      { h: 'What to change first', p: [
        'Cover type is the biggest change you can make, then surface, then layout. A rough solid and a polished pearl can be farther apart than any two layouts on the same ball. That’s why the app’s arsenal and ball picks lean on cover and oil rating first.',
      ] },
    ],
    disagree: [
      'The app’s cover numbers come from tests and from fitting to robot shots, not from measuring each ball. Two balls with the same cover name can differ, and makers change covers without changing names.',
      'Absorption: USBC doesn’t publish the drop times per ball, so the app’s fast/medium/slow steps are estimates. They only change how fast the cover wears.',
      'Makers rate their own balls for oil, and every maker’s scale is a bit different. The app keeps each step moderate (10%) because robot shots showed balls of different ratings closer than their ratings suggest.',
    ],
    numbers: [
      '<b>Base friction:</b> 0.02 in oil, 0.155 on dry boards. Each cover multiplies those: solid 1.15 / 1.12, hybrid 1.00 / 1.08, pearl 0.80 / 1.05, urethane 1.35 / 0.70, plastic 0.55 / 0.35 (oil / dry).',
      '<b>Grit:</b> 500 = 1.30, 1000 = 1.19, 2000 = 1.00, 4000 and polish = 0.75, set from the surface roughness USBC measured at each grit (4000 and polish measure about the same). In the oil the app multiplies by it, and again by a share of it that grows as the oil thins (a quarter in thick oil, 1.3 times in the thinnest). On dry boards it flips and is small: polish grips about 4% more than 2000, 500 about 5% less.',
      '<b>Absorption:</b> fast 1.5 ×, medium 1 ×, slow 0.55 × the cover type’s usual rate. <b>Wear:</b> grip loss = 10% × (1 − e^(−games ÷ 70)) for a medium solid: about 6% at 70 games.',
    ],
  },
  {
    id: 'how-a-ball-moves', role: 'physics', plan: 'free', chapter: 7,
    title: 'How a ball moves: skid, hook and roll',
    for: 'Every shot has three parts. The ball skids because it leaves your hand turning too slowly, hooks once it grips, and rolls when its turning catches up with its speed. A rolling ball stops hooking.',
    sections: [
      { h: 'Skid', p: [
        'For the first part of the lane the ball is sliding: it is moving forward faster than it is turning (chapter 2), and its axis points partly down the lane. In the oil, friction is small, so the slide lasts. The ball goes almost straight and slows only a little.',
      ] },
      { h: 'Hook', p: [
        'When the ball reaches thinner oil, friction grows. It pushes the ball sideways, in the direction the side roll points (chapter 3), so the ball curves. At the same time it adds forward turning and takes away speed. The app marks the start of the hook where the sliding has dropped to three quarters of what it was.',
        'The spot where the ball is farthest out and turns back toward the pocket is the <b>breakpoint</b>. Bowlers usually aim for a breakpoint about 40–45 feet down a 60-foot lane.',
      ], fig: 'phases' },
      { h: 'Roll', p: [
        'Once the ball turns exactly as fast as it moves, there is nothing left sliding, and friction has nothing to push against. The ball rolls straight from there. That is why a ball that rolls too early “dies”: it has stopped hooking before the pins and comes in with little angle. Drillers call that <b>rolling out</b>.',
        'You want the ball to finish hooking just before the pins, still turning into the pocket with as much angle as possible (chapter 9).',
      ] },
      { h: 'Track flare', p: [
        'As the core pulls the axis around (chapter 5), the ball turns on a slightly different circle every revolution. Each circle leaves its own oil ring, so the track spreads into a band of rings: <b>track flare</b>. The app’s simulation works this out from the core and layout, and shows it as <b>Track flare (simulated)</b> in Advanced.',
        'For a long time flare was sold as the source of hook, because fresh, dry cover keeps coming into contact. Tests that changed flare a lot found only a small change in hook. The app follows those tests: flare mostly matters for where the rings cross the holes, so the driller can keep them clear.',
      ] },
      { h: 'The pin-to-spin line', p: [
        'Drillers watch for the axis to cross the line from the pin to the PSA. Their rule says that when it does, the core’s pull flips and the ball turns over more quickly: a rev-up. The <b>Pin-to-spin line</b> row in Advanced tells you where your layout crosses it. The app shows the crossing but adds no extra grip there (see below).',
      ] },
    ],
    disagree: [
      'How much flare adds to hook is one of the oldest arguments in drilling. Some makers measure 5–10 boards between minimum and maximum flare; controlled tests found about half a board. The app follows the tests.',
      'The pin-to-spin rev-up is a driller’s rule. Research finds the only real rev-up is the ball going from skid to roll, and the app matches robot-thrown shots better without the extra kick, so it leaves it out.',
    ],
    numbers: [
      '<b>Skid:</b> sliding friction slows a ball by friction × g. In oil: 0.02 × 32.2 = 0.64 ft/s² (about 0.4 mph a second). On dry boards: 0.155 × 32.2 = 5.0 ft/s².',
      '<b>Air and rolling losses:</b> air drag (drag coefficient 0.47) and rolling resistance (1.5% of the ball’s weight) slow it all the way down the lane, rolling or not. With friction, a ball loses about 3–3.5 mph from release to the pins, as measured shots do.',
      '<b>Roll:</b> a ball rolls when its turning speed × radius = its speed. Friction gets it there; the app follows the ball in steps along the lane and marks hook start (sliding down to 75%) and the roll point (sliding near zero).',
      '<b>Flare:</b> the app follows the ball as a spinning body whose axis is pulled by its core (the pull in chapter 5), so flare comes out of the motion instead of a formula.',
    ],
  },
  {
    id: 'oil-patterns', role: 'physics', plan: 'free', chapter: 8,
    title: 'Oil patterns and how they break down',
    for: 'Oil length sets where the ball can start to hook; the shape across the lane sets how forgiving it is. Every shot moves oil, so the lane you finish on isn’t the one you started on.',
    sections: [
      { h: 'Length and volume', p: [
        'A pattern is measured by how far down the lane the oil goes, usually 32 to 47 feet. Longer oil means the ball has to wait longer to hook, so it needs more strength or a straighter line. More volume (thicker oil) makes the ball skid farther too.',
        'The brushes that spread the oil leave a thin buff past the end, so many patterns play a few feet longer than they say. The app shows this as “plays like ~41 ft” when it knows the pattern.',
      ] },
      { h: 'House shots and sport shots', p: [
        'A <b>house shot</b>, the pattern most league centers use, puts much more oil in the middle than outside. A shot missed inside hits more oil and skids back; a shot missed outside hits drier boards and hooks back. The lane steers your misses toward the pocket. A <b>sport shot</b> is much flatter, so a miss stays a miss. That is why sport scores are lower.',
      ], fig: 'house-sport' },
      { h: 'The Rule of 31', p: [
        'A quick guide to where to play: take the pattern length in feet, subtract 31, and that board is about where your ball should be when it leaves the oil. A 41-foot pattern gives board 10. The app shows this next to where its line actually leaves the oil, but it picks the line by the best strike chance, not by the rule.',
      ] },
      { h: 'Breakdown', p: [
        'Every ball takes some oil off the lane where it goes. After a few games, the area most bowlers use (around boards 5 to 15 for right-handers, from about 18 feet to the end of the oil) has lost much of its oil. The ball grips there earlier and starts to hook early, then roll out. The app treats a transitioned lane as having about half the oil left in that area on the right-hander’s side. Left-handers are fewer, so their side stays close to fresh.',
      ] },
      { h: 'Carry-down', p: [
        'Balls also drag oil down the lane past the end of the pattern. That oil makes the back end slicker, so the ball skids longer and hooks late. It shows up early in a block, especially after plastic and urethane balls, which carry more oil down than they soak up.',
      ] },
      { h: 'How the app tells you to move', p: [
        'Moves are written as feet and eyes: “2 and 1 left” means move your feet 2 boards left and your target 1 board left. Moving in (left for right-handers) with the feet more than the eyes opens your angle into the drier middle as the lanes break down. Moving out does the opposite for carry-down.',
        'When the ball comes in light, the app offers both reads, because they look the same at the pins: carry-down (the ball skidded long: move out or use a stronger ball) or roll out (the ball hooked early and died: move in, or a stronger ball). You pick the one your ball showed. On sport shots it suggests parallel moves, feet and eyes the same, to keep the angle.',
      ] },
    ],
    disagree: [
      'The Rule of 31 is a rough guide. It assumes a typical bowler and ball; a high-rev player can be well inside it, a straight player well outside.',
      'Real breakdown depends on how many bowlers, balls and covers are on the pair. The app’s one “transitioned” setting is a single middle-of-the-road picture.',
    ],
    numbers: [
      '<b>Rule of 31:</b> exit board = pattern length − 31. 45 ft → board 14; 38 ft → board 7.',
      '<b>Oil across a house shot</b> in the app (middle = 100%): outside 5 boards 45%, next 3 boards 60%, next 4 boards 80%. A sport shot keeps 85% on the outside 5 boards.',
      '<b>Transitioned:</b> boards 5–15 from 18 ft to the end of the oil keep about half their oil on the right-hander’s side, 85% on the left-hander’s side.',
    ],
  },
  {
    id: 'pocket-carry', role: 'physics', plan: 'free', chapter: 9,
    title: 'The pocket: entry angle, deflection and carry',
    for: 'Strikes come from hitting board 17½ with some angle. Missing light costs more than missing high, and a bit more angle forgives a light hit. Speed and ball weight matter much less than bowlers think.',
    sections: [
      { h: 'Where the pocket is', p: [
        'The <b>pocket</b> is between the 1 and 3 pins for a right-hander (1 and 2 for a left-hander). The board that counts is the one under the middle of the ball when it first touches the headpin. The best one is <b>board 17½</b>, counted from your side’s gutter.',
        'USBC measured strike rates board by board with a bowling robot. At about 4° of entry angle, board 17½ struck 85 times in 100. Half a board high, board 18, gave 74; a board light, 16½, gave 58. Light costs more than high.',
      ], fig: 'carry-board' },
      { h: 'Why angle helps', p: [
        'Chapter 1 showed the ball gets pushed off line when it hits the pins. Coming in at an angle points the ball into the pins it needs to reach, the 5 and the 9 for a right-hander, so it still gets there after being pushed. More angle helps most on light hits, which is why strong hook bowlers can strike on hits that would leave a 10 pin for a straighter player.',
        'Most good shots come in at 4° to 6°. Past about 6° the gain is small.',
      ] },
      { h: 'Speed and weight', p: [
        'More speed makes the ball deflect a little less, but it also sends the pins in straighter lines with less mixing. Within normal speeds, the strike rate barely changes. A lighter ball deflects a bit more, so it carries a little less on the same hit, but the difference between 14 and 16 lb is only a few strikes in a hundred (chapter 1).',
      ] },
      { h: 'How the app works out carry', p: [
        'The app runs a pin simulation: the ball and all ten pins colliding, with the pins hitting each other, the kickbacks and the pit. It runs every combination of board, angle and ball weight many times, with the pins nudged slightly on their spots each time, as they are in a real pin deck. The results are kept in a table and set to match USBC’s measured strike rates.',
        'The bounce between ball and pin uses USBC’s measurement: the pin leaves with 70% of the push a perfect bounce would give. The app’s <b>Auto line</b> picks the line with the best strike chance for your ball and release, and <b>Strike chance</b> shows it.',
      ] },
    ],
    disagree: [
      'Many coaches say 6° of entry is the target. The app’s carry table, like USBC’s data, shows most of the gain by 4° to 5°.',
      'The app’s pin simulation leaves some pins less often than real lanes do: a pocket 9, a 5 pin and a light 7. Its numbers for those leaves come mostly from the USBC data.',
    ],
    numbers: [
      '<b>USBC 2014, about 4° entry:</b> board 15½: 49%, 16: 51%, 16½: 58%, 17: 76%, 17½: 85%, 18: 74% strikes.',
      '<b>Ball–pin bounce</b> 0.70 (USBC’s measured coefficient of restitution). A 3.5 lb pin is hit by a ball 4 to 5 times heavier.',
      '<b>Entry angle:</b> the angle between the ball’s path and the boards, as it reaches the headpin.',
    ],
  },
  {
    id: 'leaves-spares', role: 'physics', plan: 'free', chapter: 10,
    title: 'Leaves and spares',
    for: 'The pins left standing tell you where the ball hit. Spares are a geometry problem: shoot them straight with a ball that doesn’t hook, from a spot worked out for each pin.',
    sections: [
      { h: 'Reading your leaves', p: [
        'Most single-pin leaves after a pocket hit come from the ball being a little off. For a right-hander: a <b>flat 10</b> (the 6 lies down in front of it) means the ball was light, about board 16. A <b>ringing 10</b> (the 6 flies around it) is only a touch light, but it can also just be bad luck. A <b>7 pin</b> is usually light too, and a <b>4 pin</b> or a <b>9 pin</b> usually means a little high. A <b>4 and 6</b> together is a nose hit, right on the headpin.',
        'A ball that hits the right board and still leaves the <b>5 pin</b>, or the 8, didn’t have the angle or strength to drive through: chapter 9. If it leaves pins on the far side, like the <b>2 and 10</b>, it was very light and went behind the headpin.',
        'In <b>Log &amp; stats</b>, tap the pins left and the app reads them this way and suggests a move (chapter 11). For a lone 10, 7, 8 or 9 it asks how the pin stood, because the same pin can mean light or high.',
      ] },
      { h: 'Shoot spares straight', p: [
        'Hook is great for strikes and bad for spares. The lane changes during a block, and a hooking ball reads those changes differently every time. A straight ball doesn’t care. That is why good players shoot corner pins, and often every spare, straight, many of them with a plastic ball that barely hooks (chapter 6).',
      ] },
      { h: 'A calculated spare system', p: [
        'If the ball goes straight, where to stand is simple geometry. Pick a pin and an arrow to roll over; the line from the pin through the arrow, carried back to the foul line, tells you the board to start on. The app works it out from the real lane: pins 12" apart, rows 10⅜" apart, the headpin 60 ft from the foul line, and the arrows about 15 ft out.',
        'For a right-hander rolling over the center arrow, the 10 pin line starts on board 25½ at the foul line and the 7 pin on board 14½. Add the boards from the foul line back to where you stand, and your drift (how many boards you walk sideways), and you have a starting spot for every spare. That is what the <b>Spare system</b> card does.',
      ], fig: 'spare-lines' },
      { h: 'Picking the arrow', p: [
        'Any arrow works as long as the start board is on the approach. Many bowlers use the same arrow for every spare and only change where they stand, so the aim never changes. Others aim closer to the side the pin is on, to keep the ball away from the gutter. The card shows every arrow so you can pick.',
      ] },
    ],
    disagree: [
      'Many bowlers use the older “3-6-9” system: move a fixed number of boards for each pin and keep your strike target. It works with a hooking ball on fresh lanes; it gets less reliable as lanes change, which is the reason for shooting straight.',
      'Reading a leave is about likelihoods. A pocket 10 can happen on a perfect shot; the app asks how the pin stood to help, but one leave isn’t enough to move. Look for the same leave two or three times.',
    ],
    numbers: [
      '<b>Start board</b> = the board where the line from the pin through your arrow crosses the foul line (similar triangles), then plus your stand-back and drift.',
      '<b>Lane:</b> 41½" wide, 39 boards. Headpin 720" (60 ft) from the foul line; rows 10⅜" apart; the center arrow about 187" out, each arrow toward the gutter 6" closer.',
      '<b>Leave reads</b> the app uses: flat 10 ≈ board 16, ringing 10 ≈ 16½, light 7 ≈ 15¾, high 4 or 9 ≈ 19, nose hit (4-6) ≈ 20, way light (2-10) ≈ 14.',
    ],
  },
  {
    id: 'adjusting', role: 'physics', plan: 'free', chapter: 11,
    title: 'Adjusting: moves, ball changes and your arsenal',
    for: 'Change one thing at a time, smallest first: your hand and speed, then where you stand, then the ball. An arsenal is a ladder of different strengths, so there is always a ball for the lane you have.',
    sections: [
      { h: 'Small changes first', p: [
        'When the ball hooks a bit too much, try the changes that don’t move you first: a little more speed, a little more tilt or loft, a weaker ball or a shinier surface. A board or so high, the app says to stay where you are and add speed (start about a foot farther back) before you move.',
        'When those aren’t enough, move. The usual move toward the middle is “2 and 1”: feet two boards, eyes one board. Moving your feet more than your eyes opens your angle, which gets the ball into the oil earlier and out of it at a better angle.',
      ] },
      { h: 'Light: two reasons, two fixes', p: [
        'A light hit can come from opposite problems. <b>Carry-down</b>: the ball skidded long and hooked too late. Move out (away from the middle), or use a stronger ball. <b>Roll out</b>: the ball hooked early and ran out of hook before the pins. Move in, or use a stronger ball that saves its energy. They look the same at the pins, so watch the ball: where did it start to turn?',
        'The app shows both reads for a light hit, and asks you to pick. If two moves don’t fix it, change balls.',
      ] },
      { h: 'When to change balls', p: [
        'A move changes where the ball goes; a ball changes how it reacts. If you have moved far enough that you’re fighting the lane, a bigger angle that needs more hook or a straighter one that needs less, it is time for another ball. As the lanes break down, players usually go to a weaker or shinier ball and move in.',
      ] },
      { h: 'Building an arsenal', p: [
        'A good arsenal is a set of balls that each do something different, from strongest to weakest: a strong ball for heavy oil and fresh lanes, a benchmark ball that reads the lane and is easy to control, a weaker or shinier ball for drier lanes and later in a block, and a plastic ball for spares. Two balls that react the same fill only one spot.',
        'The <b>Arsenal coverage</b> chart simulates every ball in your bag for you, on the pattern you pick, all thrown the same way: laydown 10, over the second arrow. Left to right is when the hook starts; bottom to top is how much it hooks in all. Gaps on the chart are where the next ball should go, and <b>Suggest next ball</b> lists balls that would fill the biggest one.',
      ] },
      { h: 'Surface is the cheap change', p: [
        'Before you buy a ball, try changing a ball you have. Sanding moves a ball toward stronger and earlier (chapter 6); polish moves it toward longer and sharper. A ball sanded to 1000 and the same ball polished can cover a fair part of an arsenal between them.',
      ] },
    ],
    disagree: [
      'Some coaches move eyes first and feet second; others always move both the same (a “parallel move”). The app uses 2 and 1 on house shots and parallel moves on sport shots, where opening the angle runs into more oil.',
      'How many balls you need is argued. The app’s coverage chart shows what each ball does for you; it doesn’t say you need six.',
    ],
    numbers: [
      '<b>Move sizes</b> the app suggests on a house shot. Carry-down: a touch light → 1 and 1 out; light → 2 and 2 out, or a stronger ball. Roll out: a touch light → 1 and 1 in; light → 2 and 1 or 3 and 2 in; way light → 5 and 5 or 5 and 3 in. High: a board or so → stay and add speed, then 1 and 1 or 2 and 1 in; more → 2 and 1 or 3 and 2 in.',
      '<b>Coverage chart:</b> x = distance where the hook starts (ft); y = total swing (boards out to the breakpoint and back to where it reaches the pins). Every ball starts on board 10 and crosses board 10 at the arrows.',
      '<b>Back end</b> (Balls table) = total swing ÷ (60 − hook start), in boards per foot, on that same throw. It is a simulated number for comparing balls in one bag, not a rating of the ball’s shape.',
    ],
  },
  {
    id: 'how-the-app-works', role: 'physics', plan: 'free', chapter: 12,
    title: 'How the app works it out, and where it can be wrong',
    for: 'The app simulates the ball as a spinning body on a lane with real oil, then runs the pins. It is tuned to measured data, but it is a model: use it to compare choices, and trust what you see on the lane.',
    sections: [
      { h: 'The lane simulation', p: [
        'The app treats the ball as a solid body with the three RGs from chapter 4, turned the way your layout puts them. It starts it with your speed, revs, tilt and rotation, and moves it down the lane in steps of a thousandth of a second. At each step it works out the friction where the ball touches the lane (from the oil there, the cover, the surface and the oil on the ball) and how that friction changes the ball’s speed, direction and spin.',
        'Nothing is drawn on afterward: skid, hook, roll, the breakpoint, flare and entry angle all come out of those steps. The method follows published bowling physics research from the 1970s to today.',
      ], fig: 'sim-flow' },
      { h: 'The oil', p: [
        'When you pick a known pattern, the app uses its real oil, board by board and foot by foot. With a generic pattern it builds one from the length, volume and shape you pick. A transitioned lane takes oil out of the middle track (chapter 8).',
      ] },
      { h: 'Tuned to real shots', p: [
        'Where the physics has a number nobody has measured well, the app was tuned to real data. The dry-lane friction and the oil on the ball were set so that a robot’s shots, with known speed, revs and axis, land where the robot’s did. The pins were set onto USBC’s measured strike rates. Each of these is noted in the chapters where it matters.',
      ] },
      { h: 'What it can’t know', p: [
        'The app doesn’t know your lanes’ shape: real lanes have dips and crowns of a few thousandths of an inch that move the ball. It doesn’t know how many people bowled before you, how your release changes when you are tired, or how a ball’s cover has changed since it was made. Its numbers for your speed, revs and axis are only as good as what you enter; an estimated tilt (chapter 3) can be quite far off.',
        'So treat its lines and strike chances as a way to compare: this layout against that one, this ball against that one, on the same lane. When the lane disagrees with the app, the lane is right. Log your shots in <b>Shots &amp; games</b>: each breakpoint you enter tunes the lane to what your ball really did.',
      ] },
      { h: 'Where to read more', p: [
        'The app’s physics comes from published research on ball motion and pin action, USBC’s ball motion and pin carry studies, ball makers’ drilling guides, and real robot shots. Where these disagree, the chapters say so in <b>Drillers disagree</b>, and say which one the app follows.',
      ] },
    ],
    disagree: [
      'A simulation can make choices look more certain than they are. Two layouts that come out a board apart in the app may bowl the same on a real lane.',
      'Some drillers trust feel and experience over any model. The app is meant to be used alongside that experience.',
    ],
    numbers: [
      '<b>Steps:</b> 1,000 a second, about 2,500 for a shot. At each one: friction = the lane’s grip × the ball’s weight, pointing against the way the contact point slides.',
      '<b>Friction</b> 0.02 in oil, 0.155 dry, times the cover, surface and oil-rating factors (chapter 6).',
      '<b>Pins:</b> the pin table holds strike chance and the likely leaves for every board, angle and weight.',
    ],
  },
  {
    id: 'words-drillers-use', role: 'physics', plan: 'free', chapter: 13,
    title: 'Words drillers use',
    for: 'The words in this book and in the app, in plain language, with the chapter that explains each one.',
    sections: [
      { h: 'Axis, PAP, tilt and rotation', p: [
        '<b>Axis:</b> the line the ball spins around. <b>PAP</b> (positive axis point): where it comes out of the ball on your side, measured from the grip center. <b>Axis tilt:</b> how far the axis is tipped from flat. <b>Axis rotation:</b> how far it is turned from pointing across the lane. Chapter 3.',
      ] },
      { h: 'Benchmark ball', p: ['A medium-strength ball that reads the lane smoothly: the first ball you throw to see what the lane is doing. Chapter 11.'] },
      { h: 'Breakpoint', p: ['Where the ball is farthest from the pocket and turns back toward it. Chapter 7.'] },
      { h: 'Carry-down', p: ['Oil dragged past the end of the pattern by balls. Makes the ball skid long and hook late. Chapter 8.'] },
      { h: 'CG and static weight', p: ['<b>CG:</b> the center of gravity mark on older balls. <b>Static weight:</b> how far the drilled ball is out of balance top/bottom or side to side. USBC allows up to 3 oz.'] },
      { h: 'Core (symmetric, asymmetric)', p: ['The weight block inside. A <b>symmetric</b> core is the same around one axis; an <b>asymmetric</b> core isn’t, and has an intermediate differential and a marked PSA. Chapter 4.'] },
      { h: 'Cover and surface', p: ['<b>Cover:</b> the outer shell (solid, pearl, hybrid, urethane, plastic). <b>Surface:</b> how rough it is sanded, by grit number: lower is rougher. Chapter 6.'] },
      { h: 'Deflection', p: ['How far the ball is pushed off its line by the pins. Chapter 1.'] },
      { h: 'Differential and intermediate differential', p: ['How lopsided the core is: high RG minus low RG. The intermediate differential is the same for the other axis. Chapter 4.'] },
      { h: 'Drilling angle, VAL and VAL angle', p: ['<b>VAL:</b> a line through your PAP running the same way as your grip. <b>Drilling angle:</b> the angle at the PAP between the VAL and the pin. <b>VAL angle:</b> the angle between the VAL and the line from the pin through the PSA. Chapter 5.'] },
      { h: 'Dual Angle and VLS', p: ['Two ways to write a layout: drilling angle × pin to PAP × VAL angle, or pin to PAP × PSA to PAP × pin buffer. Chapter 5.'] },
      { h: 'Entry angle', p: ['The angle the ball comes into the pins at. 4° to 6° is good. Chapter 9.'] },
      { h: 'Flare (track flare)', p: ['Oil rings spread across the cover as the axis moves. Chapter 7.'] },
      { h: 'Grip center', p: ['The middle of the line from the thumb hole to the gap between the fingers; the middle of the finger holes for a two-hander. Chapter 3.'] },
      { h: 'Leave, split and washout', p: ['<b>Leave:</b> the pins left after the first ball. <b>Split:</b> a leave with a gap and no headpin. <b>Washout:</b> a gap with the headpin standing, like the 1-2-10. Chapter 10.'] },
      { h: 'Oil pattern', p: ['How oil is laid on the lane: length, volume and shape. <b>House shot:</b> more oil in the middle; <b>sport shot:</b> flatter. Chapter 8.'] },
      { h: 'Pin, PSA and mass bias', p: ['<b>Pin:</b> the colored dot at the low RG axis. <b>PSA</b> (preferred spin axis), marked by the <b>mass bias</b>: the high RG axis. Chapter 4.'] },
      { h: 'Pin to PAP and pin buffer', p: ['<b>Pin to PAP:</b> the distance from the pin to your PAP. <b>Pin buffer:</b> the distance from the pin to the VAL. Chapter 5.'] },
      { h: 'Pin-to-spin line', p: ['The line from the pin to the PSA. Drillers say the ball revs up when the axis crosses it; the app shows the crossing. Chapter 7.'] },
      { h: 'Pin up, pin down', p: ['Whether the pin ends up above or below your fingers after drilling. Chapter 5.'] },
      { h: 'Pocket', p: ['The 1-3 pocket for a right-hander (1-2 for a left-hander). Best at board 17½. Chapter 9.'] },
      { h: 'Rev rate', p: ['How many times the ball turns in a minute off your hand. Chapter 2.'] },
      { h: 'RG', p: ['Radius of gyration: how far from the center a ball’s weight sits. Lower spins up easier. Chapter 4.'] },
      { h: 'Rolling out', p: ['When a ball hooks too early and stops hooking before the pins. Chapter 7.'] },
      { h: 'Rule of 31', p: ['Pattern length − 31 = the board to be on where the oil ends. Chapter 8.'] },
      { h: 'Skid, hook and roll', p: ['The three parts of a shot: sliding through the oil, curving, then rolling straight. Chapter 7.'] },
      { h: 'Speed- and rev-dominant', p: ['Whether your speed or your revs are ahead of the other. Chapter 2.'] },
      { h: 'Track', p: ['The oil ring the ball leaves where it touches the lane. Chapter 3.'] },
      { h: 'Transition (breakdown)', p: ['How the oil changes as people bowl: the middle track dries out. Chapter 8.'] },
    ],
  },
];

/* One chapter of How it works, as HTML, for both the app's Help view and the public /help/ pages.
   h: the heading tag for sections ('h3' in the app, 'h2' on the public pages). */
export function chapterHTML(a, h = 'h3') {
  // an interactive diagram (js/help-widgets.js) fills its figure once mountWidgets runs; until then, or without scripts, a line says so
  const sec = s => `<${h}>${s.h}</${h}>${s.p.map(x => `<p>${x}</p>`).join('')}${s.fig && FIGURES[s.fig] ? `<figure class="help-figure">${FIGURES[s.fig]}</figure>` : ''}`
    + (s.widget ? `<figure class="help-figure help-widget" data-widget="${s.widget}"><p class="help-w-fallback">An interactive diagram goes here; it needs JavaScript.</p></figure>` : '');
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
