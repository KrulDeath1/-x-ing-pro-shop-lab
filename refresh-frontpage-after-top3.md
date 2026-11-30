# Session refresh: front page, after the top 3 fixes

Continuing work in `C:\Users\ryuza\Documents\X-ING Pro Shop Lab` (X-ING Pro Shop Lab, a bowling drilling-layout app for pro shop operators and serious bowlers, weighted equally). The front page is the static file `landing/index.html`. `node build-site.js` builds it into `dist/`, copying only the files listed in `landing/tools/loaded-files.txt` (add any new asset there). `preview_start` "site-dist" serves it on port 8788.

## Where things stand
- The top 3 fixes from the critique `.impeccable/critique/2026-11-12T21-27-57Z__landing-index-html.md` (24/32) are done:
  - The footer's big X-ING word has its own row.
  - #app has Bowler / Pro shop tabs; the hero chips and the nav's Bowlers / Pro shops links open them.
  - #lane is folded into #features as a Shot log row, #statement moved up and shortened, #shops rewritten.
- Commits `bacead9` and `5788565` are pushed to origin main and live at https://x-ing-pro-shop-lab.pages.dev (deployed 2026-11-12).
- Nothing is in progress.

## Next: ask the user which of these to do
Last round's out-of-scope issues:
1. Phone heading line spacing: H1 about 0.98 and H2 about 1.03 at 375px; aim for 1.08–1.12. (`/impeccable typeset`)
2. 12–13px read text (step numbers, chips, table values); aim for a 14px floor.
3. Small tap targets (footer links 20px, inline links 27px); aim for 44px on touch.
4. Grey-on-grey plan cards; the Pro outline is faint. (`/impeccable polish`)

Or a new `/impeccable critique` to re-score the page.

## Done means
- The chosen fixes are made and `node build-site.js` is run.
- The page is checked in the browser pane at 1366x768 and 375x812, with screenshots.
- Ask before committing or deploying.

## Files to open
- `PRODUCT.md`, `DESIGN.md`, `landing/index.html`, the critique snapshot above
- Memory folder: deploy steps (`cloudflare-pages-deploy.md`), plan decisions, sub-agent policy

## Environment notes
- **Deploy and push:** run both in a Terminal panel tab (run_in_terminal), because sandboxed Bash can't resolve DNS. Wrangler login needs the user at the PC.
- **Impeccable launcher:** `/c/Users/ryuza/.claude/skills/impeccable/scripts/impeccable`.
- **Scripting:** there's no Python; use node.
- **Detector:** cramped-padding hits on the comparison table ticks are known false positives.
- **Browser account:** the browser pane is signed in to an X-ING account; never press anything that writes to it.
- **Remote Control:** the user works over Remote Control, so closing messages must stand on their own.
