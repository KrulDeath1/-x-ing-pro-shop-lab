# Help feature spec

Decided 2026-12-09 (grilling session). Guides a new user through every feature with steps and pictures.

## Who
- Separate guide per role/plan; only what that person can use is surfaced first.
- Bowler / Free set ships first; shop articles are a later batch.
- Locked features still get help, with the existing Pro badge + "See plans" upsell (`data-plan`, `data-upsell`).

## Form
- **Help view** in the sidebar (bottom item), routes `#help` and `#help/<article>`, like the other views.
- **"?" buttons** only on section headings that have an article: Bowler file, Layout, Ball motion, Log & stats, Spare system, PAP trace.
- **First-visit card** "Take the tour?" (dismissable); remembered per device (localStorage).
- **Tour**: 6 stops showing *where* things are, not how-to:
  1. Bowler file: start here, enter your numbers
  2. Drill: your layout and why
  3. Lane: watch the ball go down your lane
  4. Shots & games: log games, the lane learns
  5. Simple/Advanced switch
  6. Help: everything is explained here
  Phone uses the same stops on the phone layout; Shop users get one extra stop on Shop.
- Finding: list grouped by role + a simple filter box (titles and step text). Works offline.

## Source
- One file `js/help.js`: articles as plain data (title, role, plan, steps with text + picture).
- The app reads it directly (ships with the app, so offline for free).
- `build-site.js` renders the same data to public `/help/<article>/` pages.

## Article shape
1. What it's for (one line)
2. Before you start (what you need)
3. Numbered steps, one picture each
4. What you'll see (how to read the result)
5. If it looks wrong (2–3 common mistakes)

Plain-words voice; Dual Angle / VLS terms only in a "For drillers" note.
Pictures show a right-handed one-handed bowler; one-line notes where lefties / two-handers differ.

## Launch articles (bowler)
1. Set up your bowler file (speed, revs, tilt, rotation, hand)
2. Find your PAP from a photo (PAP trace)
3. Add a ball to your arsenal and get a layout + why
4. Read the ball motion on your lane / oil pattern
5. Log a game with the game wizard
6. Use the spare system
7. Getting around (sidebar, views, phone panels)

Later batch (shop): customers, fit specs, work board, drill sheets, plug colors.

## Pictures
- Annotated screenshots of the app; marks burned in at capture time.
- Playwright script in `tools/help-shots/` (dev-only, never shipped): opens the app with the sample bowler, shoots desktop and phone, rerun with one command when screens change.
- Separate phone/desktop pictures only where layouts truly differ (ball motion, game wizard).
- Off-screen tasks (PAP photo, release photo, puck photo): diagrams now, swapped for real shop photos later.

## Sample bowler
- Ships in the app, clearly labelled "Sample", read-only, deletable.
- Does **not** count toward plan limits (Free = 1 bowler, `js/cloud.js` LIMITS).
- Used by the tour and the screenshot script; new users can open it to explore.

## Build order (one branch + PR each)
1. `js/help.js` + Help view with the 7 bowler articles, text only
2. Sample bowler
3. Screenshot script, pictures added to articles
4. "?" buttons
5. Public `/help/` pages from `build-site.js`
6. First-visit card + tour
7. Shop article batch
