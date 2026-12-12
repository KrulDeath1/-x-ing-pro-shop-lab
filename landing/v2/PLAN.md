# Front page v2: build plan

**Status:** approved 2026-12-11. DESIGN.md now holds this Midnight system for the website.

A fresh landing page for X-ING Pro Shop Lab, drafted in `landing/v2/` next to the live page. Nothing is committed and the live `landing/index.html` is untouched until you approve.

## Your answers

- **Look:** a new look. After you approve, the site section of DESIGN.md gets rewritten.
- **Tone:** technical, a lane at night.
- **Where:** a new draft file, `landing/v2/index.html`.

## The idea

**The page is the questions a bowler or a driller asks at the counter, each answered by the app itself.** Most bowling and software pages run a hero, three feature cards and a sign-up band. This one asks real questions ("Which layout fits my release?", "How will it roll on my pattern?") and answers each one with a real screen from the app.

**Approved mockup: 2, the lane** (`.impeccable/mocks/comp-2-lane-real.png`). The opening screen shows the headline beside the app's own drilled-ball render for **50° × 4″ × 30° on PAP 5″ over, ½″ up**, over a full-width top-down lane. The ball rolls the app's real path for that layout once when the lane comes into view: it lays down on board 23, revs up at 25 ft, reaches board 11 at 46 ft and enters the pocket. On a phone the lane stands upright like the app's lane view.

## Hallmark picks

- **Shape:** Conversational FAQ (Hallmark draw f16883). Genre: atmospheric. Job: sign up, with the action in the hero and again at the close.
- **Theme:** Midnight (dealt 2 of 3). Deep midnight-blue ground to every edge, cool white ink, Mona Sans set wide and light for headings, square corners, one azure signal colour.
- **Changes from the draw:**
  - Banner hero becomes a Stage hero, because the 3D ball needs the room.
  - The search-led nav becomes an edge-aligned bar, because the site has nothing to search.
  - The "code sample" close becomes the printed drill sheet, because that's what this product hands over.
  - The index-column footer becomes a statement footer, because there are only a few links.
- **Nav:** the wordmark on the left. On the right: Plans, Questions, Sign in, and **Start free**.
- **Hero:** Stage over a lane band. The head, line and buttons on the left, the ball card on the right, the lane full width below, all inside 1280×800.
- **Signature:** the app's real path, rolled down the lane into the pocket.
- **Sections:**
  1. Hero: "See the layout roll before you drill." The ball card and the rolling lane, with Start free and Watch it roll.
  2. "Which layout fits my release?" A pinned run: the bowler read, then the layout with its reasons, then the ball view. Real captures.
  3. "How will it roll on my pattern?" A full-width showcase: the 3D lane chase video and the 2D lane, with three facts (flare, axis migration, the Rule of the N).
  4. "Does it learn from my shots?" A split: the shot-log capture beside the answer.
  5. "Can my whole shop run on it?" A bento: fit card, arsenal, drill sheet, compare and coverage.
  6. "What does it cost?" A plan table (Free, Pro, Shop). Pro and Shop show "price coming soon", which is true today.
  7. Four short questions as rows: offline use, left-handed and two-handed bowlers, the 567-ball list, and why an account is needed.
  8. Close: the printed drill sheet, with Start free.
  9. Statement footer.
- **Material:**
  - **Real:** everything in PRODUCT.md (plans, the 567 balls, Dual Angle and VLS, offline use, the contact email), plus the existing app captures in `landing/assets/app/`.
  - **Absent:** testimonials, customer counts, logos, prices. None of these get invented.
- **Motion:**
  - The hero ball rolls the lane once. With reduced motion, or no scripting, the finished line shows as a still.
  - The 3D lane video plays only while on screen, and not with reduced motion.
  - Hover only steps a surface lighter.
  - No parallax and no cursor effects.

## Impeccable direction contract (short form)

- **THESIS:** The page answers the counter's questions with the app's own screens. It refuses the usual hero, three cards and pricing band.
- **OWN-WORLD:**
  - Midnight-blue ground in steps of lightness.
  - Wide, light Mona Sans headings.
  - Square cuts, hairline rules, one azure signal.
  - App captures shown as lit sheets on the dark ground.
- **STORY:** A bowler or driller sees their ball turn, then sees why the layout fits. They watch it roll, see that it learns and that it runs a shop, check the plans, and start free.
- **FIRST VIEWPORT:**
  - Left: the head, the line, and two buttons (Start free filled azure, Watch it roll outlined).
  - Right: the app's ball render for 50° × 4″ × 30°.
  - Below, full width: the top-down lane with the real path, ten pins at true spacing, and four labels.
- **FORM:** Conversational FAQ, pinned by your answers. That skips Impeccable's concept roll, and the build is code-led because no image generator is set up.

## Second pass: scroll and click (your answers, 2026-12-11)

- **Bolder:** bigger section heads and leads, a bigger ball card, the same Midnight world.
- **Fly-in:** every head, capture and card flies in from far away as you scroll (small, tilted, faded), keeps going past you, and runs backwards when you scroll up. Normal browser scrolling.
- **Pinned layout card:** the drilled ball turns large while the card builds line by line: layout, pin, PSA, revs up, flare, why.
- **One ball through the page:** after the pocket the lane ball leaves the lane, becomes the big drilled ball in the layout card, then lands beside the 3D lane video, the pin deck and the last Start free.
- **Edge lane:** a small ball rolls down a thin lane at the right edge as you scroll. Click a tick to jump to that section.
- **Layout chips:** 50°×4″×30°, 90°×2¼″×45° and 20°×4½″×40° (your pick, 2026-12-11). Each swaps the 3D ball, re-rolls the lane with that layout's path, and rewrites the card. All of it comes from the app (`data/layouts.js`).
- **Turnable ball:** the app's own ball scene (pin, PAP, PSA, lines, labels, holes) rebuilt in three.js. Drag to turn it.
- **Pin deck:** tap the pins left standing to get the app's own read of the leave and the move it suggests. The logic is copied from the app by `tools/build-leave.mjs`.
- **Phones:** no pinned card, no edge lane, no travelling ball. The chips, the deck and the turnable ball stay.
- **Reduced motion:** everything static and complete, the lane drawn in full.

## Not done in this draft

- **PAP trace section:** it needs a real photo of a bowled ball showing its oil ring. There isn't one in the repo.
- **Score sheet section:** the sample bowler has no saved games, so there's nothing real to show yet.
- **Oil in the lane drawing:** a simple 45 ft taper, not the app's real pattern data.
- **Captures:** the app captures are reused as they are. Some predate the app's latest look. `landing/tools/shots.mjs` can re-take them before launch.
- **Data refresh:** `data/layouts.js` comes from a one-off capture script outside the repo. `data/leave.js` is rebuilt with `node landing/v2/tools/build-leave.mjs`.
- **Front page:** since 2026-12-11 this is `landing/index.html`, loading its files from `landing/v2/`. Run the sweep from `landing/` on `index.html v2/site.css`. `share.jpg` is the hero at 1200x630, retaken with `tools/share-shot.mjs`.
