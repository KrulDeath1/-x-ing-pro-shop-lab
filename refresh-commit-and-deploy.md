# Session refresh — commit and deploy the drilling-chart / holes / flare work

Continuing work in `C:\Users\ryuza\Documents\X-ING Pro Shop Lab` (X-ING Pro Shop Lab: single-HTML bowling pro shop app, Supabase accounts, live on Cloudflare Pages). Goal of this session: commit the uncommitted app changes, push, and deploy the app to https://x-ing-pro-shop-lab.pages.dev.

## Where things stand
- **Committed, not pushed or deployed:** `156c63d` (Fit specs: span type dropdown, insert dropdowns, drop bevel and cut/depth). The live site is still on `0edb7eb`.
- **Uncommitted in `x-ing-pro-shop-lab.html`** (all tested in the preview, syntax-checked with `node --check`):
  1. **Radical drilling charts** (`DRILL_CHARTS`, `chartCorrections`, `drilledSpecs(ball, L, geo)`, `modelSpecs`): Evil Eye Pearl, Guru Oracle Pearl, Outer Limits Black Hole, Intel Recon Hybrid and Vexed Variant. Drilled int diff, diff and RG at the PAP for each chart layout; low RG solved back from RG at PAP; other layouts blended by inverse distance. Matches the charts exactly for Guru Oracle Pearl and Vexed Variant. Evil Eye Pearl is 0.001–0.002 high because the ball DB lists 2.495 / 0.046 undrilled vs the chart's 2.493 / 0.045.
  2. **Holes drilled from the Fit specs** (`gripHoles`, `gripFit`, `BallView.drillHole` with stencil cut-outs, `holeCut`): per-finger center-to-center spans, bridge spacing, sizes, thumb oval, pitches, typical depths. Falls back to the Grip card span. Verified on screen.
  3. **Two-handed layouts** (`TWO_HAND_LAYOUTS`, `makerLayouts`, `#A_maker` menu): 45° × 4 1/2" × 45° (more flare) and 60° × 2" × 45° (control). Only the pin ranges come from Radical's no-thumb guide; the angles are app picks. No-thumb grip center is now the center of the finger holes. This changes the PAP reference for every existing two-handed bowler.
  4. **Thumb lock** (`fitThumbUI`): choosing "Two-handed (no thumb)" in Fit specs disables the thumb fields and both span boxes; stored values are kept.
  5. **Flare rings** (`flareRings`): one ring per real revolution around the revolution-averaged axis; smoothed axis path in the ball view and the lane view. This fixed the early jump toward the grip. The physics was left unchanged (it follows the RG contour, as USBC found).
- The temporary `window.__dbgLast` debug hook was removed (grep should find 0).
- The user is signed in to their own Shop account in the preview. Don't save bowler/fit changes on their account while testing.

## Next steps
1. Look at `git diff --stat`. Commit **only** `x-ing-pro-shop-lab.html`, describing the 5 items above. Leave the front-page work alone (`landing/`, `build-site.js`, `.claude/launch.json`, `.gitignore`), which still waits on the user's contact email and their OK. Also leave the `refresh-*.md` notes uncommitted.
2. Ask before pushing and deploying, then push `main`.
3. Deploy the app only: build a dist folder in the scratchpad from `HEAD` (`git show HEAD:x-ing-pro-shop-lab.html > dist/index.html`, `git show HEAD:js/cloud.js > dist/js/cloud.js`, `_redirects` with `/x-ing-pro-shop-lab.html / 301`). Then run `npx.cmd -y wrangler@4 pages deploy <dist> --project-name x-ing-pro-shop-lab --branch main --commit-dirty=true`.
4. Check the live URL loads and the ball view shows the drilled holes.

## Files to open (read these, don't re-derive)
- `x-ing-pro-shop-lab.html` — the app, too big to read whole. Grep the function names above.
- `backups/x-ing-pro-shop-lab.before-drill-charts.html` — the version before items 1–3, for comparison or rollback.
- Memory `cloudflare-pages-deploy` — the Wrangler sign-in quirk: in PowerShell use `npx.cmd`, because `npx.ps1` is blocked.
- `C:\Users\ryuza\Downloads\2026-Radical-*-Drilling-Instructions*.pdf` — the five source charts, if a number needs rechecking.

## Open follow-ups (not this session unless asked)
- On strong layouts the axis keeps migrating through the grip center and about 1 1/2" past it in the dry, so late rings come back toward the ring finger. That follows the rigid-body physics and matches Radical's diagrams, but Lane #1's figure shows a shorter path (https://lane1.powweb.com/techdata/drill-specs/pdf/Lane1-Boomerang-Core_Rg-Contours.pdf). Tune it only with a better source, such as the USBC "Marketing vs Physics" PDF, which failed to download.
- Optionally fix Evil Eye Pearl / Intel Recon Hybrid undrilled specs in the ball DB to match the charts.

## Environment notes
- The router's DNS drops out often. Retry once `nslookup` answers; curl needs `--ssl-revoke-best-effort`.
- The PC ran out of memory last session ("paging file is too small", the browser tab crashed). If the preview dies, restart it with `preview_start` "layout-lab" (http://localhost:5317).
