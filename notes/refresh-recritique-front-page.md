# Session refresh — re-critique the front page

Continuing work in `C:\Users\ryuza\Documents\X-ING Pro Shop Lab` (X-ING Pro Shop Lab: static front page at `/`, single-HTML app at `/app/`, Supabase accounts, Cloudflare Pages). Goal of this session: run `/impeccable critique landing/index.html` again to see how the score has changed since the first run (21/32, Acceptable), then ask which fixes to make next.

## Where things stand
- First front-page critique (2026-11-11): 21/32 (Acceptable, 66%). Heuristics 7 and 10 were scored n/a (persuade page). It found 0 P0 and 2 P1 issues. The snapshot is `.impeccable/critique/2026-11-11T21-34-01Z__landing-index-html.md`, and it is closed.
- Every fix from that critique is committed and live (commit 3defc4d, deployed to https://x-ing-pro-shop-lab.pages.dev):
  - **Hero:** "Know the layout before you drill", with both audiences and PAP explained, plus "I bowl" / "I run a pro shop" chips.
  - **Worked example:** bowler numbers → layout and reasons, plus an "At the counter" line.
  - **Screenshots:** cropped to results by `landing/tools/crops.mjs`, which leaves out the lines that named sources.
  - **Pro shops section:** Measure / Pick / Drill / Print.
  - **Plans:** quieter prices, 3–4 key differences per card, "Email us to get Pro" with a line saying what happens next, and fixed 3D names.
  - **Hero background:** a lane seen from above replaces the painted sky.
  - **Finishing:** darker grey text (`--p-muted` #4b515c), 12px smallest text on phones, a shorter statement section, a cleaner footer.
- The app's last on-screen source name ("Rico") was removed in commit 4ac4788.
- Nothing is pushed to GitHub.
- Known leftovers:
  - Desktop nav links (36px) and inline links (27px) are short click targets. They come from the shared kit, not the page.
  - The phone page is about 13,500px long.
  - The detector's cramped-padding warnings are false positives: the table ticks and screenshot frames. I left them standing rather than adding an ignore rule.

## Next steps
1. Run `node build-site.js` so `dist/` is current, then `/impeccable critique landing/index.html`. It's a persuade page, so heuristics 7 and 10 may be scored n/a. Compare against the 21/32 run.
2. Run the two assessments as two isolated sub-agents, Sonnet per the sub-agent policy in memory, each in its own new browser tab. Test at 1366×768 and at phone size.
3. Write the report in chat, save the snapshot, and read the trend line, which should show 21/32 → new score. Ask the targeted questions last.
4. Make no edits until the user picks fixes. Ask before committing or deploying.

## Files to open (read these, don't re-derive)
- `PRODUCT.md`: audiences weighted equally, the claims allowed, prices "coming soon", no invented proof, no source names on screen.
- `landing/index.html`: the front page.
- `.impeccable/critique/2026-11-11T21-34-01Z__landing-index-html.md`: the first front-page critique, for comparing scores.
- `landing/tools/loaded-files.txt`: the kit files the page actually loads. Anything else under `landing/` is draft-only.
- `landing/tools/crops.mjs`: how the result crops are made from `landing/assets/app/*.png`.
- `build-site.js`: builds `dist/`.
- Memory folder `C:\Users\ryuza\.claude\projects\C--Users-ryuza-Documents-X-ING-Pro-Shop-Lab\memory\`: deploy steps, plan decisions, sub-agent policy.

## Environment notes
- **Preview:** `preview_start` "site-dist" (port 8788) serves `dist/`. Port 5317 (the page and app source) may already be running from another chat; it's fine to use it as is.
- **Browser account:** the browser pane is signed in as X-ING Proshop. Never press anything that writes to the account.
- **Impeccable launcher:** `/c/Users/ryuza/.claude/skills/impeccable/scripts/impeccable` (`context --target`, `detect --json`, `critique-storage slug|write|trend|latest`, `live-server --background`, `live-server stop --keep-inject`).
- **Scripting:** there's no Python. Use node, and write multi-line scripts to the scratchpad with the Write tool, because bash heredocs failed here.
- **Git:** `.gitignore` excludes `landing/assets/**`, so new images there need `git add -f`.
- **Remote Control:** the user works over Remote Control. Write closing messages as if they can't see the next-step box.
