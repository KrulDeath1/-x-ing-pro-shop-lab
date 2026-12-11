# Session refresh — fix the fit specs: span dropdown, insert dropdowns, drop bevel and cut/depth

Continuing work in `C:\Users\ryuza\Documents\X-ING Pro Shop Lab` (X-ING Pro Shop Lab: a single-HTML bowling pro shop app with Supabase accounts, live on Cloudflare Pages). Goal of this session: rework the Fit specs card (the grip-card layout built last session):
1. Remove the **Bevel** and **Cut / depth** rows.
2. On each span box in the diagram, add a dropdown to choose **Cut to cut** or **Full span**. Move the old "Span — actual" value into it, rename it **Full span**, and remove the "Span — actual" table row.
3. Turn **Insert style** and **Insert size** into dropdowns of the most common real-world options. Search the web for current thumb/finger insert products and sizes, and keep a way to type something not on the list.

## Where things stand
- **Live and pushed through commit `0edb7eb`** (app-only deploy to https://x-ing-pro-shop-lab.pages.dev):
  - Shop customer list. Supabase table `customers`; row-level security through `private.is_paid_shop()`; migration file `supabase/migrations/20261110_customers.sql`; applied and tested with rolled-back SQL. The user's account ("X-ING Proshop", id 073efa0f-…) is now on plan **shop**.
  - Fit specs remodelled on the standard pro shop grip card (template: `C:\Users\ryuza\Downloads\balllayout.jpg.pdf`). Two finger holes over the thumb, with reverse / lateral / forward pitch boxes around each hole, hole size in the circle, bridge, cut-to-cut spans, thumb oval degree + width, then a table (insert style, insert size, span actual, cut/depth, bevel). Printed sheets use `fitPrintCard()`; there's also a "Print fit card" button.
- **How fit data is stored (keep it compatible):** every field is `fit_<hole>_<key>`, hole = th / mf / rf, saved with the bowler through `readFit()` / `setFit()` and `FIT_IDS`. Keys: `size`, `ins` (insert style), `insz` (insert size), `sfull` (span cut to cut, on the diagram), `sfit` (span actual, in the table, becoming "Full span"), `fp`+`fpd` (F/R), `lp`+`lpd` (L/R), `oval` (cut/depth), `bev` (bevel); plus `fit_grip`, `fit_bridge`, `fit_ovaldeg`, `fit_ovalw`, `fit_notes`. The pitch boxes have no id and sync into hidden `fp`/`lp` fields, so `FIT_IDS` filters out empty ids.
- **Decide early:**
  - **Span:** either keep both values and have the dropdown switch which one the box edits and shows, or store one value plus a type. `fitCC()` (center-to-center math, "Use for layout") needs cut to cut. If only a full span is entered, either convert it or say clearly that the layout needs cut to cut. The printed SPAN box should show the chosen value with its label.
  - **Removed rows:** old saved `oval` / `bev` values. Hide them, or drop them from storage? Hiding is safest.
- **Not done yet:** saving a customer from inside the signed-in app (DNS blocked it; the database side is proven). The front page (`landing/`, `build-site.js`, `.claude/launch.json`, `.gitignore`) is still uncommitted and waiting on the user's contact email + OK to launch.
- The router's DNS drops out often. Retry network commands once `nslookup` answers. curl needs `--ssl-revoke-best-effort`.

## Next steps
1. Back up `x-ing-pro-shop-lab.html` to `backups/` (e.g. `x-ing-pro-shop-lab.before-fit-dropdowns.html`).
2. Research common insert styles and sizes (web search): thumb inserts and slugs (Vise, Turbo, Storm/others; oval vs round; thumb sizes by 64ths) and finger inserts (Vise, Turbo; sizes as numbers or fractions). Build two option lists with an "Other…" choice that allows free text.
3. Edit the fit section. Grep `FIT_TABLE`, `fcHole`, `fitHTML`, `fitBoxesFromStore`, `fitCC`, `fitDerivedText` and `fitPrintCard`, plus the `.fc-` CSS and the `#sheet .fcard` print CSS. Update the hint text in `#fitCard` and the print card (span label, inserts).
4. Syntax-check: extract the last `<script type="module">` and run `node --check`. Test in the preview: `preview_start` "layout-lab" (http://localhost:5317; restart it if requests return 000). Signed out, `main` is inert, so set `document.querySelector('main').inert = false` in the tab for testing. To try printing, stub `window.print` and `(await import('/js/cloud.js')).cloud.can = () => true`. Check:
   - each dropdown saves and reloads;
   - an old saved fit with `sfit` / `sfull` / `oval` / `bev` values still loads;
   - center-to-center still computes;
   - the printed card shows the new fields.
5. Ask before committing, pushing or deploying. To deploy the app on its own: build a dist in the scratchpad from the commit (`git show HEAD:x-ing-pro-shop-lab.html > dist/index.html`, `git show HEAD:js/cloud.js > dist/js/cloud.js`, plus `_redirects` with `/x-ing-pro-shop-lab.html / 301`). Then run `npx -y wrangler@4 pages deploy <dist> --project-name x-ing-pro-shop-lab --branch main --commit-dirty=true`.

## Files to open (read these, don't re-derive)
- `x-ing-pro-shop-lab.html` — the app; the fit spec code is in the "fit specs" section (grep the names above). Too big to read whole.
- `C:\Users\ryuza\Downloads\balllayout.jpg.pdf` — the grip card template the layout follows.
- `backups/x-ing-pro-shop-lab.before-fit-card.html` — the pre-grip-card version, for comparison.
- Memory `cloudflare-pages-deploy` — Wrangler sign-in quirk (in PowerShell use `npx.cmd`; `npx.ps1` is blocked).
- Memory `website-plan-decisions` — the plan split and the Shop feature roadmap (next after this: shop branding on prints, drill job tickets, grip fit history).
