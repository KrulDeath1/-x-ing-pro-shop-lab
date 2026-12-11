# Session refresh — continue the Impeccable fix steps on the app

Continuing work in `C:\Users\ryuza\Documents\X-ING Pro Shop Lab` (X-ING Pro Shop Lab: single-HTML bowling pro shop app at `/app/`, static front page at `/`, Supabase accounts, Cloudflare Pages). Goal of this session: work through the remaining fix steps from the app critique, in order, using the `impeccable` skill.

## Where things stand
- The `/impeccable critique` of the app (`x-ing-pro-shop-lab.html`, Operate surface) scored **23/40, Acceptable**, with 3 P1 and 2 P2 issues. User choices: **all 5 issues**, layout first, **more pro-shop character** (not just keeping the current generic dark-dashboard look).
- **Step 1 `/impeccable layout` is done but NOT committed or deployed:**
  - The Ball card moved into the inputs column (Bowler → Ball → Grip).
  - Fit specs moved after Ball motion.
  - The `.form` inputs column is sticky under the header on screens of 901px and wider, with its own scroll. `--hdr` is the header height, set by a ResizeObserver next to `fillBallSelect(startBall)`.
  - At 1440×900: layout now at 332px (was ~3,000), lane at 1,669px. Checked at 1440, 1024 and 375; no errors.
- Ball view and motion are still stacked, not side by side; that would need their inner grids reworked.
- `PRODUCT.md` (written by `/impeccable init`) is also uncommitted; the user said "not now" to committing it.
- Impeccable is installed user-wide with hooks (after each Edit/Write, and at Stop) in `~/.claude/settings.json`.

## Next steps
1. `/impeccable typeset` (P2 + "pro-shop character"):
   - Real type scale. Today it's body 12px, h2/h3 13px, ten sizes from 9 to 20px, system-ui.
   - Make the layout result read like the drill sheet: big angles, then pin and PSA.
   - Add a "check before printing" summary of grip, layout and weight before Print drill sheet.
2. `/impeccable audit` then `/impeccable harden` (P1):
   - 12px minimum labels; the fit-grid labels are 9–10px.
   - Placeholders to 4.5:1; today #757575 on dark is 3.3:1.
   - A `:focus-visible` ring on every control; today only `input:focus, select:focus` has one.
   - Labels for `papUp`, `refWt`, `refRg` and `papFile`, plus about 19 placeholder-only fields.
   - A text summary for each of the 6 canvases.
   - `prefers-reduced-motion`.
   - No `h1`; the "Layout A A" heading; the 2.7:1 white-on-blue "A" badge.
3. `/impeccable onboard` (P1): the signed-out state dims the whole tool (`inert` + `guest-dim`, set in `js/cloud.js` `lockForGuests`). While locked, make "Create free account" the only primary action and tone down "Recommend layout". Ideally add a read-only sample bowler.
4. `/impeccable adapt` (P2): the phone header is about 200px at 375 wide. Use one row under 600px, drop the tagline, add jump chips (Bowler · Layout · Motion · Log · Arsenal).
5. `/impeccable polish` last, then re-run `/impeccable critique` on `x-ing-pro-shop-lab.html` to compare with 23/40.
6. Ask before committing and deploying.

## Files to open (read these, don't re-derive)
- `.impeccable/critique/2026-11-11T20-54-17Z__x-ing-pro-shop-lab-html.md` — the critique snapshot: scores, priority issues and fixes, which `/impeccable polish` reads.
- `PRODUCT.md` — product truth for every Impeccable command: users weighted equally, positioning, plans, principles, no invented proof.
- `x-ing-pro-shop-lab.html` — the app. It's large, so grep it: CSS is at the top, `main`/`.form`/`.out` around lines 48–120, cards around 237–485.
- `js/cloud.js` — the account bar, guest lock, upsell and Ball list admin.
- `C:\Users\ryuza\.claude\projects\C--Users-ryuza-Documents-X-ING-Pro-Shop-Lab\memory\` — memory: deploy steps and plan decisions.

## Environment notes
- Preview: `preview_start` "layout-lab" (http://localhost:5317/x-ing-pro-shop-lab.html).
- If the preview shows signed out, lift the lock in your own tab to view only: `document.querySelectorAll('[inert]').forEach(e=>{e.inert=false;e.classList.remove('guest-dim')})`. If it shows signed in as X-ING Proshop, never press Save, Delete or anything else that writes to the account.
- Syntax check: extract the `<script type="module">` blocks with node and run `node --check` on them.
- Impeccable launcher: `/c/Users/ryuza/.claude/skills/impeccable/scripts/impeccable`, with `context`, `detect --json [--scope layout] <file>` and `critique-storage`.
- The router's DNS drops often. Retry after `nslookup` answers; curl needs `--ssl-revoke-best-effort`. Deploy is `node build-site.js`, then `npx.cmd -y wrangler@4 pages deploy dist --project-name x-ing-pro-shop-lab --branch main --commit-dirty=true`.
- The user works over Remote Control: write closing messages as if they can't see the next-step box, and resend screenshots if uploads fail on DNS.
