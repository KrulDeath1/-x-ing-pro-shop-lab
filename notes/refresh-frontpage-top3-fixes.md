# Session refresh: front page, top 3 critique fixes

Continuing work in `C:\Users\ryuza\Documents\X-ING Pro Shop Lab` (X-ING Pro Shop Lab, a bowling drilling-layout app for pro shop operators and serious bowlers, weighted equally). The front page is the static file `landing/index.html`. `node build-site.js` builds it into `dist/`, and `preview_start` "site-dist" serves it on port 8788.

## Where things stand
- The fifth front-page critique (2026-11-12) scored 24/32 (Good). The trend is 21 → 23 → 25 → 24 → 24. The snapshot is `.impeccable/critique/2026-11-12T21-27-57Z__landing-index-html.md`.
- The last commit is 18d60c6. Nothing from this round is changed or committed yet.
- Already checked, don't redo:
  - The phone sticky action bar already hides inside #plans.
  - The detector's cramped-padding hits on the table ticks are false positives.

## The user's choices
Fix the **top 3 only**, in this order:
1. **Footer overlap (first).** At 1366x768, the giant closing `.close__word` "X-ING" covers `.closing__links` (about 402–608px against 444–696px with the page scrolled to the bottom). Give the word its own row with space before the links. Verify at 1280, 1366, 1440 and phone width. (`/impeccable layout`)
2. **Two audiences, one front door.** The user chose **tabs that swap the example**. Turn the hero's "I bowl" / "I run a pro shop" chips into a real Bowler / Pro shop tab pair. The tabs switch the #app worked example between the bowler's view and a counter example (fit in 1/64ths through to the drill sheet). Consider a "For bowlers" counterpart to the nav's "Pro shops" link. Use only real capabilities from `PRODUCT.md`: no invented proof, no prices, no source names. (`/impeccable shape`, then build)
3. **One claim told four times.** #app, #statement, #features, #lane and #questions repeat "a layout from your numbers, on your pattern" and the lane retuning. Give each section one new fact, fold #lane into #features, and consider moving #statement. Keep the 3D lane clip prominent. (`/impeccable distill`)

Out of scope this round: phone heading line spacing, the 12–13px text, small tap targets, and the grey-on-grey plan cards.

## Done means
- All three fixes are made, `node build-site.js` is run, and the page is checked in the browser pane at 1366x768 and 375x812 with screenshots.
- `/impeccable polish` is run on the sections you touched.
- Ask before committing or deploying.

## Files to open
- `PRODUCT.md`, `DESIGN.md`
- `landing/index.html`
- `landing/tools/loaded-files.txt` (the kit files the page actually loads)
- The critique snapshot above
- Memory folder: deploy steps, plan decisions, and the sub-agent policy (Sonnet by default, five at most)

## Environment notes
- **Impeccable launcher:** `/c/Users/ryuza/.claude/skills/impeccable/scripts/impeccable`. Run `context --target landing/index.html` once, and read craft-floor.md before any UI edit.
- **Scripting:** there's no Python. Use node, and write multi-line scripts to the scratchpad with the Write tool.
- **Git:** `.gitignore` excludes `landing/assets/**`, so new images there need `git add -f`.
- **Browser account:** the browser pane is signed in to an X-ING account. Never press anything that writes to it.
- **Remote Control:** the user works over Remote Control, so write closing messages that stand on their own.
